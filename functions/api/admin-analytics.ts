import { isAllowedCatProxyOrigin } from '../../src/engine/catProxyHelpers';
import { resolveSupabaseRuntimeConfig, type SeoEdgeEnv } from '../_lib/seoEdge';
import { verifyAdminAuthDetail } from './seo-admin';

interface PagesContext {
  request: Request;
  env: SeoEdgeEnv;
}

export type AnalyticsRange = '24h' | '7d' | '30d';

function isProductionPagesEnv(env: SeoEdgeEnv): boolean {
  return env.CF_PAGES === '1' || Boolean((env.ALLOWED_ORIGINS || '').trim());
}

function normalizeRange(raw: string | null): AnalyticsRange {
  const clean = String(raw || '24h').trim().toLowerCase();
  if (clean === '7d' || clean === '30d') return clean;
  return '24h';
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
    'X-Robots-Tag': 'noindex, nofollow',
    Vary: 'Origin',
    ...(origin && allowed
      ? {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
          'Access-Control-Allow-Methods': 'GET, OPTIONS'
        }
      : {})
  };
}

export async function handleAdminAnalyticsGet(
  request: Request,
  env: SeoEdgeEnv,
  fetchImpl: typeof fetch = fetch
): Promise<Response> {
  const headers = buildHeaders(request, env);
  const auth = await verifyAdminAuthDetail(request, env, fetchImpl);
  if (!auth.ok) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: auth.code,
        message: auth.message.replace(
          'SEO & Auto-Index',
          'Visitor Intelligence & Trafik'
        )
      }),
      { status: auth.status, headers }
    );
  }

  const runtime = resolveSupabaseRuntimeConfig(env);
  if (!runtime.supabaseUrl || !runtime.anonKey) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'SUPABASE_ENV_MISSING',
        message: 'Konfigurasi SUPABASE_URL / SUPABASE_ANON_KEY belum tersedia.'
      }),
      { status: 500, headers }
    );
  }

  const url = new URL(request.url);
  const range = normalizeRange(url.searchParams.get('range'));
  const rawLimit = Number(url.searchParams.get('limit') || '40');
  const recentLimit = Number.isFinite(rawLimit)
    ? Math.min(50, Math.max(1, Math.round(rawLimit)))
    : 40;

  try {
    const rpcRes = await fetchImpl(
      `${runtime.supabaseUrl}/rest/v1/rpc/cat_owner_traffic_stats`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: runtime.anonKey,
          Authorization: `Bearer ${auth.accessToken}`
        },
        body: JSON.stringify({
          p_range: range,
          p_recent_limit: recentLimit
        }),
        signal: AbortSignal.timeout(8_000)
      }
    );

    if (rpcRes.status === 401) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'AUTH_INVALID',
          message: 'Sesi Owner berakhir atau tidak valid. Silakan login ulang.'
        }),
        { status: 401, headers }
      );
    }

    if (rpcRes.status === 403) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'FORBIDDEN_ROLE',
          message: '403 Akses ditolak: fitur Trafik khusus Owner aktif.'
        }),
        { status: 403, headers }
      );
    }

    const text = await rpcRes.text();
    if (!rpcRes.ok) {
      const looksMissingMigration =
        rpcRes.status === 404 ||
        /PGRST202|cat_owner_traffic_stats|does not exist|Could not find the function/i.test(
          text
        );
      if (looksMissingMigration) {
        return new Response(
          JSON.stringify({
            ok: false,
            migrationRequired: true,
            error: 'MIGRATION_REQUIRED',
            message:
              'Jalankan migrasi SQL install/sql/24-visitor-analytics.sql satu kali di Supabase SQL Editor untuk mengaktifkan analitik trafik live.'
          }),
          { status: 200, headers }
        );
      }
      if (/FORBIDDEN_OWNER_ONLY|42501/i.test(text)) {
        return new Response(
          JSON.stringify({
            ok: false,
            error: 'FORBIDDEN_ROLE',
            message: '403 Akses ditolak: fitur Trafik khusus Owner aktif.'
          }),
          { status: 403, headers }
        );
      }
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'ANALYTICS_RPC_ERROR',
          message: `Gagal memuat data trafik (HTTP ${rpcRes.status}).`
        }),
        { status: 502, headers }
      );
    }

    const stats = text ? (JSON.parse(text) as Record<string, unknown>) : null;
    return new Response(
      JSON.stringify({
        ok: true,
        stats
      }),
      { status: 200, headers }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message.slice(0, 100) : 'timeout';
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'ANALYTICS_NETWORK_ERROR',
        message: `Gagal menghubungi Supabase Analytics (${msg}).`
      }),
      { status: 502, headers }
    );
  }
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  return handleAdminAnalyticsGet(context.request, context.env);
}

export async function onRequestOptions(context: PagesContext): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: buildHeaders(context.request, context.env)
  });
}
