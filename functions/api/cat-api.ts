import {
  isAllowedCatProxyOrigin,
  resolveConfiguredCatFunctionUrl
} from '../../src/engine/catProxyHelpers';
import {
  buildDeltaUrlsForCatalog,
  buildDeltaUrlsForQuestions,
  getAutoIndexMemoryState,
  persistAutoIndexLogToSupabase,
  runAutoIndexPush,
  setAutoIndexMemoryState
} from '../_lib/autoIndexEngine';
import { bumpEdgeCacheVersion, purgeEdgeCacheKeys } from '../_lib/edgeCache';
import { buildPublicCatalogCacheKey } from '../_lib/seoEdge';

interface Env {
  ALLOWED_ORIGINS?: string;
  SUPABASE_URL?: string;
  VITE_SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  VITE_API_FUNCTION_URL?: string;
  SITE_URL?: string;
  VITE_SITE_URL?: string;
  INDEXNOW_KEY?: string;
  CF_PAGES?: string;
  CF_PAGES_URL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
  waitUntil?: (promise: Promise<unknown>) => void;
}

function isProductionPagesEnv(env: Env): boolean {
  return env.CF_PAGES === '1' || Boolean((env.ALLOWED_ORIGINS || '').trim());
}

function buildCorsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = (request.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  const host = request.headers.get('Host') || '';
  const strictOrigin = isProductionPagesEnv(env);
  const allowed = isAllowedCatProxyOrigin({
    origin,
    host,
    allowedOriginsEnv: env.ALLOWED_ORIGINS,
    strictOrigin,
    cfPagesUrl: env.CF_PAGES_URL
  });
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
    ...(origin && allowed
      ? {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Headers': strictOrigin
            ? 'authorization, apikey, content-type, x-device-id, x-device-label, x-session-token'
            : 'authorization, apikey, content-type, x-cat-function-url, x-device-id, x-device-label, x-session-token',
          'Access-Control-Allow-Methods': 'POST, OPTIONS'
        }
      : {})
  };
}

export async function onRequestOptions(context: PagesContext): Promise<Response> {
  const origin = context.request.headers.get('Origin') || '';
  const allowed = isAllowedCatProxyOrigin({
    origin,
    host: context.request.headers.get('Host') || '',
    allowedOriginsEnv: context.env.ALLOWED_ORIGINS,
    strictOrigin: isProductionPagesEnv(context.env),
    cfPagesUrl: context.env.CF_PAGES_URL
  });
  if (origin && !allowed) {
    return new Response(JSON.stringify({ error: 'ORIGIN_NOT_ALLOWED' }), {
      status: 403,
      headers: buildCorsHeaders(context.request, context.env)
    });
  }
  return new Response(null, {
    status: 204,
    headers: buildCorsHeaders(context.request, context.env)
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const strictOrigin = isProductionPagesEnv(env);
  const corsHeaders = buildCorsHeaders(request, env);
  const origin = request.headers.get('Origin') || '';

  if (
    !isAllowedCatProxyOrigin({
      origin,
      host: request.headers.get('Host') || '',
      allowedOriginsEnv: env.ALLOWED_ORIGINS,
      strictOrigin,
      cfPagesUrl: env.CF_PAGES_URL
    })
  ) {
    return new Response(JSON.stringify({ error: 'ORIGIN_NOT_ALLOWED' }), {
      status: 403,
      headers: corsHeaders
    });
  }

  const targetUrl = resolveConfiguredCatFunctionUrl({
    envFunctionUrl: env.VITE_API_FUNCTION_URL,
    envSupabaseUrl: env.VITE_SUPABASE_URL || env.SUPABASE_URL,
    headerFunctionUrl: request.headers.get('x-cat-function-url') || '',
    allowHeaderOverride: !strictOrigin
  });
  if (!targetUrl) {
    return new Response(JSON.stringify({ error: 'INVALID_REQUEST' }), {
      status: 400,
      headers: corsHeaders
    });
  }

  const rawBody = await request.text().catch(() => '');
  if (!rawBody || rawBody.length > 900_000) {
    return new Response(JSON.stringify({ error: 'INVALID_REQUEST' }), {
      status: rawBody.length > 900_000 ? 413 : 422,
      headers: corsHeaders
    });
  }

  let parsed: { action?: unknown } = {};
  try {
    parsed = JSON.parse(rawBody) as { action?: unknown };
  } catch {
    return new Response(JSON.stringify({ error: 'INVALID_REQUEST' }), {
      status: 422,
      headers: corsHeaders
    });
  }
  if (typeof parsed.action !== 'string') {
    return new Response(JSON.stringify({ error: 'INVALID_REQUEST' }), {
      status: 422,
      headers: corsHeaders
    });
  }

  const forwardHeaders: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  const auth = request.headers.get('Authorization');
  if (auth && auth.trim()) forwardHeaders.Authorization = auth.trim();
  const apiKey = request.headers.get('apikey');
  if (apiKey && apiKey.trim()) forwardHeaders.apikey = apiKey.trim();
  const deviceId = request.headers.get('x-device-id');
  if (deviceId && deviceId.trim()) {
    forwardHeaders['x-device-id'] = deviceId.trim().slice(0, 120);
  }
  const deviceLabel = request.headers.get('x-device-label');
  if (deviceLabel && deviceLabel.trim()) {
    forwardHeaders['x-device-label'] = deviceLabel.trim().slice(0, 120);
  }
  const sessionToken = request.headers.get('x-session-token');
  if (sessionToken && sessionToken.trim()) {
    forwardHeaders['x-session-token'] = sessionToken.trim().slice(0, 128);
  }

  try {
    const upstream = await fetch(targetUrl, {
      method: 'POST',
      headers: forwardHeaders,
      body: rawBody,
      signal: AbortSignal.timeout(14_500)
    });
    const text = await upstream.text();
    if (upstream.ok && typeof context.waitUntil === 'function') {
      const actionName = String(parsed.action || '');
      const dataObj = ((parsed as { data?: Record<string, unknown> }).data || {}) as Record<string, unknown>;
      const siteOrigin = (env.SITE_URL || env.VITE_SITE_URL || undefined);
      const authToken = forwardHeaders.Authorization || '';
      const pushAndPersist = (opts: Parameters<typeof runAutoIndexPush>[0]) =>
        runAutoIndexPush(opts)
          .then(res => {
            if (authToken) {
              return persistAutoIndexLogToSupabase(env, authToken, res.logEntry);
            }
            return false;
          })
          .catch(() => undefined);

      if (actionName === 'admin_import' && Array.isArray(dataObj.questions)) {
        bumpEdgeCacheVersion();
        const items = dataObj.questions.map(q => {
          const obj = (q || {}) as Record<string, unknown>;
          return {
            code: String(obj.code || ''),
            packageCode: String(obj.packageCode || ''),
            domainId: String(obj.testTrack || ''),
            category: String(obj.category || '')
          };
        });
        const supabaseBase = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
        const purgeTasks = supabaseBase
          ? purgeEdgeCacheKeys([
              `seo-summary:${supabaseBase}`,
              ...items.map(i => `seo-q:${supabaseBase}:${i.code.trim().toUpperCase()}`)
            ])
          : Promise.resolve();
        const trigger = items.length >= 10 ? `Auto: Unggah XLS (${items.length} soal)` : `Auto: Edit Soal (${items.length})`;
        context.waitUntil(
          Promise.all([
            purgeTasks,
            pushAndPersist({
              rawUrls: buildDeltaUrlsForQuestions(items, siteOrigin),
              trigger,
              env,
              state: getAutoIndexMemoryState(),
              saveState: next => setAutoIndexMemoryState(next),
              publishWebSub: true
            })
          ])
        );
      } else if (actionName === 'admin_archive' && typeof dataObj.code === 'string') {
        bumpEdgeCacheVersion();
        const supabaseBase = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
        const purgeTasks = supabaseBase
          ? purgeEdgeCacheKeys([
              `seo-summary:${supabaseBase}`,
              `seo-q:${supabaseBase}:${dataObj.code.trim().toUpperCase()}`
            ])
          : Promise.resolve();
        context.waitUntil(
          Promise.all([
            purgeTasks,
            pushAndPersist({
              rawUrls: buildDeltaUrlsForQuestions([{ code: dataObj.code }], siteOrigin),
              trigger: 'Auto: Arsip/Hapus Soal',
              env,
              state: getAutoIndexMemoryState(),
              saveState: next => setAutoIndexMemoryState(next),
              publishWebSub: true
            })
          ])
        );
      } else if (actionName === 'admin_save_public_catalog') {
        context.waitUntil(
          Promise.all([
            purgeEdgeCacheKeys([buildPublicCatalogCacheKey(targetUrl)]),
            pushAndPersist({
              rawUrls: buildDeltaUrlsForCatalog(siteOrigin),
              trigger: 'Auto: Simpan Katalog',
              env,
              state: getAutoIndexMemoryState(),
              saveState: next => setAutoIndexMemoryState(next),
              publishWebSub: false
            })
          ])
        );
      }
    }
    return new Response(text, {
      status: upstream.status,
      headers: {
        ...corsHeaders,
        'Content-Type':
          upstream.headers.get('content-type') || 'application/json; charset=utf-8'
      }
    });
  } catch {
    return new Response(JSON.stringify({ error: 'UPSTREAM_UNREACHABLE' }), {
      status: 502,
      headers: corsHeaders
    });
  }
}
