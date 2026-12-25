import {
  isAllowedCatProxyOrigin,
  resolveConfiguredCatFunctionUrl
} from '../../src/engine/catProxyHelpers';
import { SEO_PILLAR_ROUTES, SEO_SITE_ORIGIN, buildQuestionPath } from '../../src/engine/seoCatalog';
import {
  buildDeltaUrlsForCatalog,
  getAutoIndexMemoryState,
  runAutoIndexPush,
  setAutoIndexMemoryState,
  type AutoIndexEnvLike
} from '../_lib/autoIndexEngine';
import {
  collectAuditPaywallReport,
  loadSeoDataset,
  type SeoEdgeEnv
} from '../_lib/seoEdge';

interface PagesContext {
  request: Request;
  env: SeoEdgeEnv & AutoIndexEnvLike;
  waitUntil: (promise: Promise<unknown>) => void;
}

function isProductionPagesEnv(env: SeoEdgeEnv): boolean {
  return env.CF_PAGES === '1' || Boolean((env.ALLOWED_ORIGINS || '').trim());
}

function buildHeaders(request: Request, env: SeoEdgeEnv): Record<string, string> {
  const origin = (request.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  const allowed = isAllowedCatProxyOrigin({
    origin,
    host: request.headers.get('Host') || '',
    forwardedHost: request.headers.get('x-forwarded-host') || '',
    allowedOriginsEnv: env.ALLOWED_ORIGINS,
    strictOrigin: isProductionPagesEnv(env),
    cfPagesUrl: env.CF_PAGES_URL
  });
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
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

async function verifyAdminAuth(request: Request, env: SeoEdgeEnv): Promise<boolean> {
  const auth = (request.headers.get('Authorization') || '').trim();
  if (!auth) return false;
  const targetUrl = resolveConfiguredCatFunctionUrl({
    envFunctionUrl: env.VITE_API_FUNCTION_URL,
    envSupabaseUrl: env.VITE_SUPABASE_URL || env.SUPABASE_URL,
    headerFunctionUrl: '',
    allowHeaderOverride: false
  });
  if (!targetUrl) return false;
  const anonKey = (
    env.SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: auth
  };
  if (anonKey) headers.apikey = anonKey;
  try {
    const res = await fetch(targetUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'profile', data: {} }),
      signal: AbortSignal.timeout(6_000)
    });
    if (!res.ok) return false;
    const json = (await res.json().catch(() => null)) as {
      data?: { user?: { role?: string }; profile?: { role?: string } };
    } | null;
    const role = String(json?.data?.user?.role || json?.data?.profile?.role || '').toLowerCase();
    return role === 'owner' || role === 'admin';
  } catch {
    return false;
  }
}

export async function onRequestOptions(context: PagesContext): Promise<Response> {
  return new Response(null, { status: 204, headers: buildHeaders(context.request, context.env) });
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const headers = buildHeaders(context.request, context.env);
  const dataset = await loadSeoDataset(context.env);
  const state = getAutoIndexMemoryState();
  return new Response(
    JSON.stringify({
      ok: true,
      enabled: state.enabled,
      indexNowConfigured: Boolean((context.env.INDEXNOW_KEY || '').trim()),
      totalQuestionUrls: dataset.totalUnique,
      countsByBidang: dataset.countsByBidang,
      totalSitemapUrls: dataset.totalUnique + 13,
      feedEntriesCount: dataset.feedEntries.length,
      logs: state.logs
    }),
    { status: 200, headers }
  );
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const headers = buildHeaders(request, env);
  const origin = request.headers.get('Origin') || '';
  const strictOrigin = isProductionPagesEnv(env);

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
    return new Response(JSON.stringify({ error: 'ORIGIN_NOT_ALLOWED' }), { status: 403, headers });
  }

  if (strictOrigin && !(await verifyAdminAuth(request, env))) {
    return new Response(JSON.stringify({ error: 'FORBIDDEN' }), { status: 403, headers });
  }

  const body = (await request.json().catch(() => ({}))) as {
    action?: string;
    enabled?: boolean;
  };
  const action = String(body.action || '').trim();
  const state = getAutoIndexMemoryState();

  if (action === 'toggle') {
    const next = { ...state, enabled: Boolean(body.enabled) };
    setAutoIndexMemoryState(next);
    return new Response(JSON.stringify({ ok: true, enabled: next.enabled, logs: next.logs }), {
      status: 200,
      headers
    });
  }

  if (action === 'audit_paywall') {
    const dataset = await loadSeoDataset(env);
    const report = collectAuditPaywallReport(dataset);
    return new Response(JSON.stringify({ ok: true, report }), { status: 200, headers });
  }

  if (action === 'push_all') {
    const dataset = await loadSeoDataset(env);
    const siteOrigin = (env.SITE_URL || env.VITE_SITE_URL || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
    const allUrls = [
      ...buildDeltaUrlsForCatalog(siteOrigin),
      ...SEO_PILLAR_ROUTES.flatMap(p =>
        (dataset.byBidang[p.slug] || []).map(q => `${siteOrigin}${buildQuestionPath(p.slug, q.code)}`)
      )
    ];
    const result = await runAutoIndexPush({
      rawUrls: allUrls,
      trigger: 'Manual Seed',
      env,
      state,
      saveState: next => setAutoIndexMemoryState(next),
      force: true,
      publishWebSub: true
    });
    return new Response(JSON.stringify({ ok: true, result, logs: getAutoIndexMemoryState().logs }), {
      status: 200,
      headers
    });
  }

  return new Response(JSON.stringify({ error: 'UNKNOWN_ACTION' }), { status: 400, headers });
}
