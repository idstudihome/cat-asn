import express from 'express';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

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

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      ttsConfigured: Boolean(
        (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim()
      )
    });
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
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders(res, filePath) {
          if (
            filePath.endsWith('sw.js') ||
            filePath.endsWith('manifest.webmanifest') ||
            filePath.endsWith('index.html')
          ) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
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
      res.setHeader('Cache-Control', 'no-cache');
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
