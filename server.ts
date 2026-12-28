import express from 'express';
import path from 'node:path';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  isAllowedCatProxyOrigin as checkAllowedCatProxyOrigin,
  resolveConfiguredCatFunctionUrl as resolveCatFnUrl
} from './src/engine/catProxyHelpers';
import { sanitizePublicCatalogPayload } from './src/engine/publicCatalogSync';
import {
  HTML_NO_STORE_CACHE_HEADER,
  SEO_PILLAR_ROUTES,
  SEO_SITE_ORIGIN,
  SEO_STATIC_CORE_PAGE_COUNT,
  buildQuestionPath,
  isBotProbePath,
  isCriticalMimeAssetPath,
  isPrivateSeoPath,
  isStrictStaticAssetPath
} from './src/engine/seoCatalog';
import {
  buildDeltaUrlsForCatalog,
  buildDeltaUrlsForQuestions,
  createDefaultAutoIndexState,
  runAutoIndexPush,
  type AutoIndexState
} from './functions/_lib/autoIndexEngine';
import {
  collectAuditPaywallReport,
  handleSeoEdgeRequest,
  loadSeoDataset,
  resolvePublicSeoPageResponse,
  type SeoEdgeEnv
} from './functions/_lib/seoEdge';
import { handleTrackVisitRequest } from './functions/api/track-visit';
import { handleAdminAnalyticsGet } from './functions/api/admin-analytics';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load local .env files if present (Node 22 built-in, no extra package needed)
for (const envFile of ['.env.local', '.env']) {
  const fullPath = path.resolve(__dirname, envFile);
  if (existsSync(fullPath) && typeof process.loadEnvFile === 'function') {
    try {
      process.loadEnvFile(fullPath);
    } catch {
      // Ignore malformed optional local env file
    }
  }
}

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Module-scope Gemini 3.8 TTS singleton configured with v1beta (required for speechMetadata & speechConfig)
let cachedTtsAi: GoogleGenAI | null = null;
let cachedTtsKey = '';

function getTtsAi(): GoogleGenAI | null {
  const key = (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim();
  if (!key) return null;
  if (!cachedTtsAi || cachedTtsKey !== key) {
    cachedTtsKey = key;
    cachedTtsAi = new GoogleGenAI({
      apiKey: key,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return cachedTtsAi;
}

// Bounded in-memory WAV cache so replaying a question explanation is instant
const MAX_TTS_CACHE = 80;
const ttsAudioCache = new Map<string, { audioBase64: string; mimeType: string }>();

// Lightweight per-IP rate limiter for TTS synthesis
const ttsRateMap = new Map<string, { count: number; resetAt: number }>();
const TTS_RATE_LIMIT = 45;
const TTS_RATE_WINDOW_MS = 60_000;

function checkTtsRateLimit(ip: string): boolean {
  const now = Date.now();
  if (ttsRateMap.size > 1000) {
    for (const [k, v] of ttsRateMap.entries()) {
      if (now > v.resetAt) ttsRateMap.delete(k);
    }
  }
  const entry = ttsRateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    ttsRateMap.set(ip, { count: 1, resetAt: now + TTS_RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= TTS_RATE_LIMIT) return false;
  entry.count += 1;
  return true;
}

function sanitizeSpokenText(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1400);
}

async function synthesizeWithGeminiTts(
  ttsAi: GoogleGenAI,
  text: string
): Promise<{ audioBase64: string; mimeType: string }> {
  let lastError: unknown = null;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text,
                speechMetadata: {
                  style:
                    'Tutor wanita Indonesia ultra natural, artikulasi sangat jernih, tempo pas dan lugas, langsung ke inti cara cepat menyelesaikan soal tanpa basa-basi'
                }
              }
            ]
          }
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }
            }
          }
        }
      });

      const parts = response.candidates?.[0]?.content?.parts || [];
      const inlinePart = parts.find(p => Boolean(p.inlineData?.data))?.inlineData;
      const base64Audio = inlinePart?.data;

      if (base64Audio) {
        return {
          audioBase64: base64Audio,
          mimeType: inlinePart?.mimeType || 'audio/wav'
        };
      }
      lastError = new Error('EMPTY_AUDIO_RESPONSE');
    } catch (err: unknown) {
      lastError = err;
      const msg = err instanceof Error ? err.message : '';
      const isNonRetryable =
        msg.includes('400') ||
        msg.includes('403') ||
        msg.includes('API_KEY_INVALID') ||
        msg.includes('PERMISSION_DENIED');
      if (isNonRetryable || attempt === 1) break;
      await new Promise(resolve => setTimeout(resolve, 450 * (attempt + 1)));
    }
  }

  throw lastError || new Error('TTS_SYNTHESIS_FAILED');
}

function resolveConfiguredCatFunctionUrl(req: express.Request): string {
  return resolveCatFnUrl({
    envFunctionUrl: process.env.VITE_API_FUNCTION_URL,
    envSupabaseUrl: process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL,
    headerFunctionUrl: String(req.headers['x-cat-function-url'] || '')
  });
}

function isAllowedCatProxyOrigin(req: express.Request): boolean {
  return checkAllowedCatProxyOrigin({
    origin: String(req.headers.origin || ''),
    host: String(req.headers.host || ''),
    forwardedHost: String(req.headers['x-forwarded-host'] || ''),
    allowedOriginsEnv: process.env.ALLOWED_ORIGINS
  });
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');

  app.post(
    '/api/cat-api',
    express.json({ limit: '2mb' }),
    async (req, res) => {
      if (!isAllowedCatProxyOrigin(req)) {
        res.status(403).json({ error: 'ORIGIN_NOT_ALLOWED' });
        return;
      }
      const targetUrl = resolveConfiguredCatFunctionUrl(req);
      if (!targetUrl) {
        res.status(400).json({ error: 'INVALID_REQUEST' });
        return;
      }

      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body.action !== 'string') {
        res.status(422).json({ error: 'INVALID_REQUEST' });
        return;
      }

      const forwardHeaders: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      const auth = req.headers.authorization;
      if (typeof auth === 'string' && auth.trim()) {
        forwardHeaders.Authorization = auth.trim();
      }
      const apiKey = req.headers.apikey;
      if (typeof apiKey === 'string' && apiKey.trim()) {
        forwardHeaders.apikey = apiKey.trim();
      }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 14500);
      try {
        const upstream = await fetch(targetUrl, {
          method: 'POST',
          headers: forwardHeaders,
          body: JSON.stringify(body),
          signal: controller.signal
        });
        const text = await upstream.text();
        if (upstream.ok) {
          const actionName = String(body.action || '');
          const dataObj = ((body as { data?: Record<string, unknown> }).data || {}) as Record<string, unknown>;
          const envLike = getSeoEnv();
          if (actionName === 'admin_import' && Array.isArray(dataObj.questions)) {
            const items = dataObj.questions.map(q => {
              const obj = (q || {}) as Record<string, unknown>;
              return {
                code: String(obj.code || ''),
                packageCode: String(obj.packageCode || ''),
                domainId: String(obj.testTrack || ''),
                category: String(obj.category || '')
              };
            });
            void runAutoIndexPush({
              rawUrls: buildDeltaUrlsForQuestions(items, envLike.SITE_URL),
              trigger: items.length >= 10 ? `Auto: Unggah XLS (${items.length} soal)` : `Auto: Edit Soal (${items.length})`,
              env: envLike,
              state: readAutoIndexState(),
              saveState: saveAutoIndexState,
              publishWebSub: true
            }).catch(() => undefined);
          } else if (actionName === 'admin_archive' && typeof dataObj.code === 'string') {
            void runAutoIndexPush({
              rawUrls: buildDeltaUrlsForQuestions([{ code: dataObj.code }], envLike.SITE_URL),
              trigger: 'Auto: Arsip/Hapus Soal',
              env: envLike,
              state: readAutoIndexState(),
              saveState: saveAutoIndexState,
              publishWebSub: true
            }).catch(() => undefined);
          } else if (actionName === 'admin_save_public_catalog') {
            void runAutoIndexPush({
              rawUrls: buildDeltaUrlsForCatalog(envLike.SITE_URL),
              trigger: 'Auto: Simpan Katalog',
              env: envLike,
              state: readAutoIndexState(),
              saveState: saveAutoIndexState,
              publishWebSub: false
            }).catch(() => undefined);
          }
        }
        res
          .status(upstream.status)
          .type(upstream.headers.get('content-type') || 'application/json')
          .send(text);
      } catch {
        res.status(502).json({ error: 'UPSTREAM_UNREACHABLE' });
      } finally {
        clearTimeout(timer);
      }
    }
  );

  const publicCatalogDir = path.resolve(__dirname, '.data');
  const publicCatalogPath = path.join(publicCatalogDir, 'public-catalog.json');
  const autoIndexStatePath = path.join(publicCatalogDir, 'auto-index-state.json');
  const catalogSseClients = new Set<express.Response>();
  let catalogRevision = 0;
  let lastKnownCatalog: ReturnType<typeof sanitizePublicCatalogPayload> = null;
  let cachedAutoIndexState: AutoIndexState = createDefaultAutoIndexState();
  let viteServerRef: { transformIndexHtml: (url: string, html: string) => Promise<string> } | null = null;

  function getSeoEnv(): SeoEdgeEnv {
    return {
      SUPABASE_URL: process.env.SUPABASE_URL,
      VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL,
      SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
      VITE_SUPABASE_ANON_KEY: process.env.VITE_SUPABASE_ANON_KEY,
      VITE_SUPABASE_PUBLISHABLE_KEY: process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      VITE_API_FUNCTION_URL: process.env.VITE_API_FUNCTION_URL,
      SITE_URL: process.env.SITE_URL || process.env.VITE_SITE_URL || SEO_SITE_ORIGIN,
      VITE_SITE_URL: process.env.VITE_SITE_URL,
      INDEXNOW_KEY: process.env.INDEXNOW_KEY,
      ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS
    };
  }

  function readAutoIndexState(): AutoIndexState {
    try {
      if (existsSync(autoIndexStatePath)) {
        const raw = JSON.parse(readFileSync(autoIndexStatePath, 'utf8')) as Partial<AutoIndexState>;
        cachedAutoIndexState = {
          enabled: typeof raw.enabled === 'boolean' ? raw.enabled : true,
          lastWebSubAt: typeof raw.lastWebSubAt === 'number' ? raw.lastWebSubAt : 0,
          urlCooldownMap:
            raw.urlCooldownMap && typeof raw.urlCooldownMap === 'object' ? raw.urlCooldownMap : {},
          logs: Array.isArray(raw.logs) ? raw.logs.slice(0, 20) : [],
          retryAfterUntil: typeof raw.retryAfterUntil === 'number' ? raw.retryAfterUntil : 0
        };
      }
    } catch {
      // Keep memory state on read error
    }
    return cachedAutoIndexState;
  }

  function saveAutoIndexState(next: AutoIndexState): void {
    cachedAutoIndexState = next;
    try {
      mkdirSync(publicCatalogDir, { recursive: true });
      const tmpPath = `${autoIndexStatePath}.${process.pid}.${Date.now()}.tmp`;
      writeFileSync(tmpPath, JSON.stringify(next), 'utf8');
      renameSync(tmpPath, autoIndexStatePath);
    } catch {
      // Keep memory state even if filesystem is read-only
    }
  }

  function readStoredPublicCatalog() {
    try {
      if (!existsSync(publicCatalogPath)) return lastKnownCatalog;
      const raw = readFileSync(publicCatalogPath, 'utf8');
      const parsed = JSON.parse(raw);
      const clean = sanitizePublicCatalogPayload(parsed);
      if (clean) {
        if (typeof clean.revision === 'number' && clean.revision > catalogRevision) {
          catalogRevision = clean.revision;
        }
        lastKnownCatalog = clean;
      }
      return clean || lastKnownCatalog;
    } catch {
      return lastKnownCatalog;
    }
  }

  function broadcastCatalogUpdate(catalog: NonNullable<ReturnType<typeof sanitizePublicCatalogPayload>>) {
    const frame = `event: catalog\ndata: ${JSON.stringify({ ok: true, catalog })}\n\n`;
    for (const client of Array.from(catalogSseClients)) {
      if (client.writableEnded || client.destroyed) {
        catalogSseClients.delete(client);
        continue;
      }
      try {
        client.write(frame);
      } catch {
        catalogSseClients.delete(client);
      }
    }
  }

  app.get('/api/public-catalog', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('Pragma', 'no-cache');
    const catalog = readStoredPublicCatalog();
    res.json({ ok: true, catalog });
  });

  app.get('/api/public-seo-page', async (req, res) => {
    const rawPath = String(req.query.path || '/');
    try {
      const result = await resolvePublicSeoPageResponse(rawPath, getSeoEnv());
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      if (result.status === 404) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        res.setHeader('Cache-Control', 'public, max-age=60');
        res.status(404).json(result.payload);
        return;
      }
      res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
      res.status(200).json(result.payload);
    } catch {
      res.status(500).json({ kind: 'notfound', path: rawPath });
    }
  });

  app.get('/api/public-catalog/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    if (catalogSseClients.size >= 150) {
      const oldest = catalogSseClients.values().next().value;
      if (oldest) {
        catalogSseClients.delete(oldest);
        try {
          oldest.end();
        } catch {
          // Ignore closing stale stream
        }
      }
    }

    catalogSseClients.add(res);
    const current = readStoredPublicCatalog();
    if (current) {
      res.write(`event: catalog\ndata: ${JSON.stringify({ ok: true, catalog: current })}\n\n`);
    } else {
      res.write(': connected\n\n');
    }

    const heartbeat = setInterval(() => {
      if (res.writableEnded || res.destroyed) {
        clearInterval(heartbeat);
        catalogSseClients.delete(res);
        return;
      }
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(heartbeat);
        catalogSseClients.delete(res);
      }
    }, 20_000);

    const cleanup = () => {
      clearInterval(heartbeat);
      catalogSseClients.delete(res);
    };
    req.on('close', cleanup);
    res.on('close', cleanup);
  });

  app.post(
    '/api/public-catalog',
    express.json({ limit: '4mb' }),
    (req, res) => {
      if (!isAllowedCatProxyOrigin(req)) {
        res.status(403).json({ error: 'ORIGIN_NOT_ALLOWED' });
        return;
      }
      if (
        isProduction &&
        Boolean((process.env.ALLOWED_ORIGINS || '').trim()) &&
        Boolean((process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '').trim()) &&
        !String(req.headers.authorization || '').trim()
      ) {
        res.status(401).json({ error: 'AUTH_REQUIRED' });
        return;
      }
      const sanitized = sanitizePublicCatalogPayload(req.body);
      if (!sanitized) {
        res.status(422).json({ error: 'INVALID_CATALOG_PAYLOAD' });
        return;
      }
      try {
        const existing = readStoredPublicCatalog();
        catalogRevision = Math.max(catalogRevision, existing?.revision ?? 0) + 1;
        const nextCatalog = {
          ...sanitized,
          revision: catalogRevision,
          updatedAt: new Date().toISOString()
        };
        lastKnownCatalog = nextCatalog;
        mkdirSync(publicCatalogDir, { recursive: true });
        const tmpPath = `${publicCatalogPath}.${process.pid}.${Date.now()}.tmp`;
        writeFileSync(tmpPath, JSON.stringify(nextCatalog), 'utf8');
        renameSync(tmpPath, publicCatalogPath);
        broadcastCatalogUpdate(nextCatalog);
        const envLike = getSeoEnv();
        void runAutoIndexPush({
          rawUrls: buildDeltaUrlsForCatalog(envLike.SITE_URL),
          trigger: 'Auto: Simpan Katalog',
          env: envLike,
          state: readAutoIndexState(),
          saveState: saveAutoIndexState,
          publishWebSub: false
        }).catch(() => undefined);
        res.setHeader('Cache-Control', 'no-store, max-age=0');
        res.setHeader('Pragma', 'no-cache');
        res.json({ ok: true, catalog: nextCatalog });
      } catch {
        res.status(500).json({ error: 'CATALOG_WRITE_FAILED' });
      }
    }
  );

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      ttsConfigured: Boolean(
        (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim()
      )
    });
  });

  app.post('/api/track-visit', async (req, res) => {
    try {
      const envLike = getSeoEnv();
      const origin = String(req.headers.origin || `http://${req.headers.host || 'localhost:3000'}`);
      const webReq = new Request(`${origin.replace(/\/+$/, '')}/api/track-visit`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: String(req.headers.origin || ''),
          referer: String(req.headers.referer || ''),
          host: String(req.headers.host || ''),
          'user-agent': String(req.headers['user-agent'] || ''),
          'x-forwarded-for': String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '')
        },
        body: JSON.stringify(req.body || {})
      });
      await handleTrackVisitRequest(webReq, envLike);
    } catch {
      // Always silent 204
    }
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.status(204).end();
  });

  app.get('/api/admin-analytics', async (req, res) => {
    const envLike = getSeoEnv();
    const baseOrigin = `http://${req.headers.host || 'localhost:3000'}`;
    const webReq = new Request(`${baseOrigin}${req.originalUrl}`, {
      method: 'GET',
      headers: {
        origin: String(req.headers.origin || ''),
        host: String(req.headers.host || ''),
        authorization: String(req.headers.authorization || '')
      }
    });
    if (!isProduction && !envLike.SUPABASE_URL && !envLike.VITE_SUPABASE_URL) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(200).json({
        ok: false,
        migrationRequired: true,
        error: 'MIGRATION_REQUIRED',
        message:
          'Mode lokal tanpa Supabase: jalankan install/sql/24-visitor-analytics.sql di Supabase SQL Editor dan hubungkan env Supabase untuk menampilkan data trafik live.'
      });
      return;
    }
    try {
      const apiRes = await handleAdminAnalyticsGet(webReq, envLike);
      res.status(apiRes.status);
      apiRes.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });
      res.send(await apiRes.text());
    } catch {
      res.status(502).json({
        ok: false,
        error: 'ANALYTICS_NETWORK_ERROR',
        message: 'Gagal memuat data trafik.'
      });
    }
  });

  app.get('/api/seo-admin', async (req, res) => {
    if (
      isProduction &&
      Boolean((process.env.ALLOWED_ORIGINS || '').trim()) &&
      !String(req.headers.authorization || '').trim()
    ) {
      res.status(401).json({
        ok: false,
        error: 'AUTH_MISSING',
        message: '401 Sesi login admin tidak ditemukan — silakan muat ulang/login ulang.'
      });
      return;
    }
    try {
      const envLike = getSeoEnv();
      const dataset = await loadSeoDataset(envLike);
      const state = readAutoIndexState();
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        ok: true,
        enabled: state.enabled,
        indexNowConfigured: Boolean((envLike.INDEXNOW_KEY || '').trim()),
        totalQuestionUrls: dataset.totalUnique,
        countsByBidang: dataset.countsByBidang,
        totalSitemapUrls: dataset.totalUnique + SEO_STATIC_CORE_PAGE_COUNT,
        feedEntriesCount: dataset.feedEntries.length,
        source: dataset.source,
        sourceDetail: dataset.sourceDetail,
        logs: state.logs
      });
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: 'SEO_STATUS_FAILED',
        message: `500 Gagal memuat status SEO: ${err instanceof Error ? err.message.slice(0, 120) : 'galat server'}.`
      });
    }
  });

  app.post('/api/seo-admin', async (req, res) => {
    if (!isAllowedCatProxyOrigin(req)) {
      res.status(403).json({
        ok: false,
        error: 'ORIGIN_NOT_ALLOWED',
        message: '403 Origin permintaan tidak diizinkan oleh kebijakan keamanan server.'
      });
      return;
    }
    if (
      isProduction &&
      Boolean((process.env.ALLOWED_ORIGINS || '').trim()) &&
      !String(req.headers.authorization || '').trim()
    ) {
      res.status(401).json({
        ok: false,
        error: 'AUTH_MISSING',
        message: '401 Sesi login admin tidak ditemukan — silakan muat ulang/login ulang.'
      });
      return;
    }
    const envLike = getSeoEnv();
    const state = readAutoIndexState();
    const action = String(req.body?.action || '').trim();

    if (action === 'toggle') {
      const next: AutoIndexState = { ...state, enabled: Boolean(req.body?.enabled) };
      saveAutoIndexState(next);
      res.json({ ok: true, enabled: next.enabled, logs: next.logs });
      return;
    }

    if (action === 'audit_paywall') {
      const dataset = await loadSeoDataset(envLike);
      const siteOrigin = (envLike.SITE_URL || SEO_SITE_ORIGIN).replace(/\/+$/, '');
      const report = collectAuditPaywallReport(dataset, siteOrigin);
      res.json({
        ok: true,
        source: dataset.source,
        sourceDetail: dataset.sourceDetail,
        report
      });
      return;
    }

    if (action === 'push_all') {
      const indexNowKey = (envLike.INDEXNOW_KEY || '').trim();
      if (!indexNowKey) {
        res.status(400).json({
          ok: false,
          error: 'INDEXNOW_KEY_MISSING',
          message: '400 INDEXNOW_KEY belum terpasang di environment server.'
        });
        return;
      }
      const dataset = await loadSeoDataset(envLike);
      const siteOrigin = (envLike.SITE_URL || SEO_SITE_ORIGIN).replace(/\/+$/, '');
      const allUrls = [
        ...buildDeltaUrlsForCatalog(siteOrigin),
        ...SEO_PILLAR_ROUTES.flatMap(p =>
          (dataset.byBidang[p.slug] || []).map(
            q => `${siteOrigin}${buildQuestionPath(p.slug, q.code)}`
          )
        )
      ];
      const result = await runAutoIndexPush({
        rawUrls: allUrls,
        trigger: 'Manual Seed',
        env: envLike,
        state,
        saveState: saveAutoIndexState,
        force: true,
        publishWebSub: true
      });
      const logs = readAutoIndexState().logs;
      if (result.indexNowStatus === 429) {
        const waitSec = result.retryAfterSeconds ?? 600;
        res.setHeader('Retry-After', String(waitSec));
        res.status(429).json({
          ok: false,
          error: 'INDEXNOW_RATE_LIMITED',
          retryAfterSeconds: waitSec,
          message: `429 IndexNow meminta jeda ${waitSec} detik.`,
          result,
          logs
        });
        return;
      }
      if (!result.ok) {
        res.status(502).json({
          ok: false,
          error: 'INDEXNOW_PUSH_FAILED',
          message: `502 Initial push gagal: ${result.logEntry.note}`,
          result,
          logs
        });
        return;
      }
      res.json({
        ok: true,
        source: dataset.source,
        sourceDetail: dataset.sourceDetail,
        result,
        logs
      });
      return;
    }

    res.status(400).json({
      ok: false,
      error: 'UNKNOWN_ACTION',
      message: `400 Aksi SEO tidak dikenali: ${action || '(kosong)'}.`
    });
  });

  // SEO/GEO/SSR Edge-Parity Middleware for Express (dev + production Node)
  app.use(async (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const reqPath = req.path || '/';
    if (
      reqPath.startsWith('/api/') ||
      reqPath.startsWith('/@') ||
      reqPath.startsWith('/src/') ||
      reqPath.startsWith('/node_modules/')
    ) {
      next();
      return;
    }
    // Fast-reject common bot scanner probes immediately (zero DB hit)
    if (isBotProbePath(reqPath)) {
      res.status(404);
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.send('404 Not Found');
      return;
    }
    if (isPrivateSeoPath(reqPath)) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.setHeader('Cache-Control', HTML_NO_STORE_CACHE_HEADER);
      next();
      return;
    }
    const indexNowKey = (process.env.INDEXNOW_KEY || '').trim();
    // Skip Vite internal dev module paths safely
    const isViteInternal =
      !isProduction &&
      (reqPath.startsWith('/@vite') ||
        reqPath.startsWith('/@fs') ||
        reqPath.startsWith('/@id') ||
        reqPath.startsWith('/@react-refresh') ||
        reqPath.startsWith('/src/') ||
        reqPath.startsWith('/node_modules/'));
    if (isViteInternal) {
      next();
      return;
    }
    // Skip real static files, and block SPA text/html fallback for missing /assets/* files
    if (isStrictStaticAssetPath(reqPath, indexNowKey)) {
      if (isCriticalMimeAssetPath(reqPath, indexNowKey) && reqPath.startsWith('/assets/')) {
        const assetFullPath = path.resolve(
          __dirname,
          isProduction ? 'dist' : 'public',
          reqPath.replace(/^\/+/, '')
        );
        if (!existsSync(assetFullPath)) {
          res.status(404);
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          res.end('Asset not found');
          return;
        }
      }
      if (
        reqPath === '/sw.js' ||
        reqPath === '/asset-recovery.js' ||
        reqPath === '/manifest.webmanifest'
      ) {
        res.setHeader('Cache-Control', HTML_NO_STORE_CACHE_HEADER);
      }
      next();
      return;
    }

    // For '/' in dev, let Vite serve its transformed HTML except when bot/SSR query requests it
    const userAgent = String(req.headers['user-agent'] || '');
    const isBotOrCurl = /googlebot|bingbot|slurp|oai-searchbot|chatgpt-user|claude-searchbot|claude-user|perplexitybot|perplexity-user|applebot|google-extended|curl|wget/i.test(
      userAgent
    );
    if (reqPath === '/' && !isProduction && !isBotOrCurl) {
      next();
      return;
    }

    try {
      const envLike = getSeoEnv();
      const baseOrigin = envLike.SITE_URL || SEO_SITE_ORIGIN;
      const webReq = new Request(`${baseOrigin.replace(/\/+$/, '')}${req.originalUrl}`, {
        method: req.method,
        headers: { 'user-agent': userAgent }
      });
      const templatePath = isProduction
        ? path.resolve(__dirname, 'dist', 'index.html')
        : path.resolve(__dirname, 'index.html');
      const seoRes = await handleSeoEdgeRequest(webReq, envLike, async () => {
        try {
          if (existsSync(templatePath)) {
            return readFileSync(templatePath, 'utf8');
          }
        } catch {
          // Ignore template read errors
        }
        return '';
      });
      if (!seoRes) {
        next();
        return;
      }
      res.status(seoRes.status);
      seoRes.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });
      if (seoRes.status >= 300 && seoRes.status < 400) {
        res.end();
        return;
      }
      let bodyText = await seoRes.text();
      const contentType = seoRes.headers.get('content-type') || '';
      if (!isProduction && viteServerRef && contentType.includes('text/html')) {
        bodyText = await viteServerRef.transformIndexHtml(req.originalUrl, bodyText);
      }
      res.send(bodyText);
    } catch {
      next();
    }
  });

  app.post('/api/tts', async (req, res) => {
    const clientIp =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      'local';

    if (!checkTtsRateLimit(clientIp)) {
      res.status(429).json({
        code: 'RATE_LIMITED',
        error: 'Terlalu banyak permintaan audio. Tunggu sebentar lalu coba lagi.'
      });
      return;
    }

    const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
    const text = sanitizeSpokenText(rawText);
    if (text.length < 4) {
      res.status(400).json({
        code: 'INVALID_TEXT',
        error: 'Teks pembahasan terlalu pendek.'
      });
      return;
    }

    const ttsAi = getTtsAi();
    if (!ttsAi) {
      res.status(200).json({
        ok: false,
        fallback: 'browser_speech',
        code: 'MISSING_API_KEY',
        error: 'Menggunakan suara browser Indonesia.'
      });
      return;
    }

    const cacheKey = text;
    const cached = ttsAudioCache.get(cacheKey);
    if (cached) {
      res.json({ ok: true, ...cached, cached: true, model: 'gemini-3.8-flash-lite-tts' });
      return;
    }

    try {
      const payload = await synthesizeWithGeminiTts(ttsAi, text);

      if (ttsAudioCache.size >= MAX_TTS_CACHE) {
        const oldestKey = ttsAudioCache.keys().next().value;
        if (oldestKey) ttsAudioCache.delete(oldestKey);
      }
      ttsAudioCache.set(cacheKey, payload);

      res.json({ ok: true, ...payload, cached: false, model: 'gemini-3.8-flash-lite-tts' });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Gagal menghasilkan audio TTS.';
      const code =
        message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 'QUOTA_EXCEEDED'
          : message.includes('403') || message.includes('API_KEY_INVALID')
            ? 'INVALID_API_KEY'
            : 'UPSTREAM_ERROR';
      res.status(200).json({
        ok: false,
        fallback: 'browser_speech',
        code,
        error:
          code === 'QUOTA_EXCEEDED'
            ? 'Kuota audio Gemini sementara penuh. Beralih ke suara perangkat.'
            : 'Gagal memuat audio Gemini TTS. Beralih ke suara perangkat.'
      });
    }
  });

  if (!isProduction) {
    // Serve a clean WebSocket-free /@vite/client module because HMR WebSockets
    // are disabled in preview/proxy environments (prevents red WS console errors).
    app.get('/@vite/client', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {}
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}
export class ErrorOverlay extends HTMLElement {}
`);
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa'
    });
    viteServerRef = vite;
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders(res, filePath) {
          if (
            filePath.endsWith('sw.js') ||
            filePath.endsWith('asset-recovery.js') ||
            filePath.endsWith('manifest.webmanifest') ||
            filePath.endsWith('index.html')
          ) {
            res.setHeader('Cache-Control', HTML_NO_STORE_CACHE_HEADER);
          } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        }
      })
    );
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      const reqPath = String(req.path || '/');
      if (isCriticalMimeAssetPath(reqPath, (process.env.INDEXNOW_KEY || '').trim())) {
        res.status(404);
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        res.end('Asset not found');
        return;
      }
      res.setHeader('Cache-Control', HTML_NO_STORE_CACHE_HEADER);
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CAT Siap ASN server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
