import {
  isAllowedCatProxyOrigin,
  resolveConfiguredCatFunctionUrl
} from '../../src/engine/catProxyHelpers';
import { sanitizePublicCatalogPayload } from '../../src/engine/publicCatalogSync';
import {
  buildDeltaUrlsForCatalog,
  getAutoIndexMemoryState,
  runAutoIndexPush,
  setAutoIndexMemoryState
} from '../_lib/autoIndexEngine';
import {
  EDGE_CACHE_TTL_SECONDS,
  fetchRpcWithRetry,
  getOrSetEdgeJsonCache,
  purgeEdgeCacheKeys
} from '../_lib/edgeCache';
import { buildPublicCatalogCacheKey } from '../_lib/seoEdge';

interface Env {
  ALLOWED_ORIGINS?: string;
  SUPABASE_URL?: string;
  VITE_SUPABASE_URL?: string;
  VITE_API_FUNCTION_URL?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  SUPABASE_ANON_KEY?: string;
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
  const forwardedHost = request.headers.get('x-forwarded-host') || '';
  const strictOrigin = isProductionPagesEnv(env);
  const allowed = isAllowedCatProxyOrigin({
    origin,
    host,
    forwardedHost,
    allowedOriginsEnv: env.ALLOWED_ORIGINS,
    strictOrigin,
    cfPagesUrl: env.CF_PAGES_URL
  });
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, max-age=0',
    Pragma: 'no-cache',
    Vary: 'Origin',
    ...(origin && allowed
      ? {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
        }
      : {})
  };
}

function resolveUpstream(request: Request, env: Env): string {
  const strictOrigin = isProductionPagesEnv(env);
  return resolveConfiguredCatFunctionUrl({
    envFunctionUrl: env.VITE_API_FUNCTION_URL,
    envSupabaseUrl: env.VITE_SUPABASE_URL || env.SUPABASE_URL,
    headerFunctionUrl: request.headers.get('x-cat-function-url') || '',
    allowHeaderOverride: !strictOrigin
  });
}

function resolveAnonKey(request: Request, env: Env): string {
  return (
    request.headers.get('apikey') ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    env.SUPABASE_ANON_KEY ||
    ''
  ).trim();
}

export async function onRequestOptions(context: PagesContext): Promise<Response> {
  const origin = context.request.headers.get('Origin') || '';
  const allowed = isAllowedCatProxyOrigin({
    origin,
    host: context.request.headers.get('Host') || '',
    forwardedHost: context.request.headers.get('x-forwarded-host') || '',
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

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const corsHeaders = buildCorsHeaders(request, env);
  const targetUrl = resolveUpstream(request, env);
  if (!targetUrl) {
    return new Response(JSON.stringify({ ok: true, catalog: null }), {
      status: 200,
      headers: corsHeaders
    });
  }
  const anonKey = resolveAnonKey(request, env);
  const forwardHeaders: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  if (anonKey) {
    forwardHeaders.apikey = anonKey;
    forwardHeaders.Authorization = `Bearer ${anonKey}`;
  }
  const cacheKey = buildPublicCatalogCacheKey(targetUrl);
  const { data: catalog, cacheStatus } = await getOrSetEdgeJsonCache(
    cacheKey,
    EDGE_CACHE_TTL_SECONDS.PUBLIC_CATALOG,
    async () => {
      try {
        const upstream = await fetchRpcWithRetry(
          targetUrl,
          {
            method: 'POST',
            headers: forwardHeaders,
            body: JSON.stringify({ action: 'public_get_catalog', data: {} })
          },
          12_000,
          1
        );
        if (!upstream.ok) return null;
        const body = (await upstream.json().catch(() => null)) as {
          data?: { catalog?: unknown };
          catalog?: unknown;
        } | null;
        const rawCatalog = body?.data?.catalog ?? body?.catalog ?? null;
        return rawCatalog ? sanitizePublicCatalogPayload(rawCatalog) : null;
      } catch {
        return null;
      }
    }
  );
  return new Response(JSON.stringify({ ok: true, catalog: catalog ?? null }), {
    status: 200,
    headers: {
      ...corsHeaders,
      'X-Edge-Cache': cacheStatus
    }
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
      forwardedHost: request.headers.get('x-forwarded-host') || '',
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

  const targetUrl = resolveUpstream(request, env);
  if (!targetUrl) {
    return new Response(
      JSON.stringify({ error: 'SUPABASE_NOT_CONFIGURED' }),
      { status: 503, headers: corsHeaders }
    );
  }

  const auth = (request.headers.get('Authorization') || '').trim();
  if (!auth) {
    return new Response(JSON.stringify({ error: 'AUTH_REQUIRED' }), {
      status: 401,
      headers: corsHeaders
    });
  }

  const rawBody = await request.text().catch(() => '');
  if (!rawBody || rawBody.length > 2_000_000) {
    return new Response(
      JSON.stringify({
        error: rawBody.length > 2_000_000 ? 'PAYLOAD_TOO_LARGE' : 'INVALID_CATALOG_PAYLOAD'
      }),
      {
        status: rawBody.length > 2_000_000 ? 413 : 422,
        headers: corsHeaders
      }
    );
  }

  let parsed: unknown = null;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return new Response(JSON.stringify({ error: 'INVALID_CATALOG_PAYLOAD' }), {
      status: 422,
      headers: corsHeaders
    });
  }

  const sanitized = sanitizePublicCatalogPayload(parsed);
  if (!sanitized) {
    return new Response(JSON.stringify({ error: 'INVALID_CATALOG_PAYLOAD' }), {
      status: 422,
      headers: corsHeaders
    });
  }

  const forwardHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: auth
  };
  const anonKey = resolveAnonKey(request, env);
  if (anonKey) forwardHeaders.apikey = anonKey;

  try {
    const upstream = await fetch(targetUrl, {
      method: 'POST',
      headers: forwardHeaders,
      body: JSON.stringify({
        action: 'admin_save_public_catalog',
        data: {
          salesPackages: sanitized.salesPackages,
          promoConfig: sanitized.promoConfig,
          ...(sanitized.publicContent ? { publicContent: sanitized.publicContent } : {}),
          ...(sanitized.heroSlides ? { heroSlides: sanitized.heroSlides } : {}),
          ...(sanitized.testimonials ? { testimonials: sanitized.testimonials } : {}),
          ...(sanitized.faqItems ? { faqItems: sanitized.faqItems } : {}),
          ...(sanitized.passingGradeInfo ? { passingGradeInfo: sanitized.passingGradeInfo } : {})
        }
      }),
      signal: AbortSignal.timeout(14_500)
    });
    const text = await upstream.text();
    let json: { error?: string; data?: { catalog?: unknown } } = {};
    try {
      json = text ? (JSON.parse(text) as typeof json) : {};
    } catch {
      json = {};
    }
    if (!upstream.ok) {
      return new Response(
        JSON.stringify({ error: json.error || `UPSTREAM_${upstream.status}` }),
        { status: upstream.status, headers: corsHeaders }
      );
    }
    const savedCatalog = json.data?.catalog
      ? sanitizePublicCatalogPayload(json.data.catalog) || sanitized
      : sanitized;
    const purgePromise = purgeEdgeCacheKeys([buildPublicCatalogCacheKey(targetUrl)]).catch(
      () => undefined
    );
    const pushPromise = runAutoIndexPush({
      rawUrls: buildDeltaUrlsForCatalog(env.SITE_URL || env.VITE_SITE_URL),
      trigger: 'Auto: Simpan Katalog',
      env,
      state: getAutoIndexMemoryState(),
      saveState: next => setAutoIndexMemoryState(next),
      publishWebSub: false
    }).catch(() => undefined);
    if (typeof context.waitUntil === 'function') {
      context.waitUntil(Promise.all([purgePromise, pushPromise]));
    } else {
      await purgePromise;
    }
    return new Response(JSON.stringify({ ok: true, catalog: savedCatalog }), {
      status: 200,
      headers: corsHeaders
    });
  } catch {
    return new Response(JSON.stringify({ error: 'UPSTREAM_UNREACHABLE' }), {
      status: 502,
      headers: corsHeaders
    });
  }
}
