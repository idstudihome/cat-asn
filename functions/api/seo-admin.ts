import {
  isAllowedCatProxyOrigin,
  resolveConfiguredCatFunctionUrl
} from '../../src/engine/catProxyHelpers';
import {
  SEO_PILLAR_ROUTES,
  SEO_SITE_ORIGIN,
  SEO_STATIC_CORE_PAGE_COUNT,
  buildQuestionPath
} from '../../src/engine/seoCatalog';
import {
  INDEXNOW_WAVE_SIZE,
  buildDeltaUrlsForCatalog,
  getAutoIndexMemoryState,
  loadAutoIndexLogsFromSupabase,
  mergeAutoIndexLogs,
  persistAutoIndexLogToSupabase,
  runAutoIndexPush,
  setAutoIndexMemoryState,
  type AutoIndexEnvLike
} from '../_lib/autoIndexEngine';
import {
  collectAuditPaywallReport,
  fetchAllSeoThinItemsForBidang,
  fetchSeoSummary,
  loadSeoDataset,
  resolveSupabaseRuntimeConfig,
  type SeoEdgeEnv
} from '../_lib/seoEdge';

interface PagesContext {
  request: Request;
  env: SeoEdgeEnv & AutoIndexEnvLike;
  waitUntil?: (promise: Promise<unknown>) => void;
}

export type AdminAuthResult =
  | { ok: true; userId: string; email: string; role: string; accessToken: string }
  | { ok: false; status: 401 | 403 | 500; code: string; message: string };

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

function extractBearerToken(request: Request): string {
  const raw = (request.headers.get('Authorization') || '').trim();
  if (!raw) return '';
  const match = raw.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

export async function verifyAdminAuthDetail(
  request: Request,
  env: SeoEdgeEnv,
  fetchImpl: typeof fetch = fetch
): Promise<AdminAuthResult> {
  const accessToken = extractBearerToken(request);
  if (!accessToken) {
    return {
      ok: false,
      status: 401,
      code: 'AUTH_MISSING',
      message: '401 Sesi login admin tidak ditemukan — silakan muat ulang/login ulang.'
    };
  }

  const runtime = resolveSupabaseRuntimeConfig(env);
  if (!runtime.supabaseUrl || !runtime.anonKey) {
    return {
      ok: false,
      status: 500,
      code: 'SUPABASE_ENV_MISSING',
      message: '500 Konfigurasi runtime SUPABASE_URL / SUPABASE_ANON_KEY belum terpasang di Cloudflare Pages.'
    };
  }

  const functionUrl =
    resolveConfiguredCatFunctionUrl({
      envFunctionUrl: env.VITE_API_FUNCTION_URL,
      envSupabaseUrl: runtime.supabaseUrl,
      headerFunctionUrl: '',
      allowHeaderOverride: false
    }) || runtime.functionUrl;

  if (!functionUrl) {
    return {
      ok: false,
      status: 500,
      code: 'FUNCTION_URL_MISSING',
      message: '500 Gagal verifikasi ke Supabase: endpoint cat-api tidak dapat ditentukan.'
    };
  }

  // Step 1: Verify JWT directly against Supabase Auth without requiring SUPABASE_SERVICE_ROLE_KEY
  let verifiedUserId = '';
  let verifiedEmail = '';
  try {
    const userRes = await fetchImpl(`${runtime.supabaseUrl}/auth/v1/user`, {
      method: 'GET',
      headers: {
        apikey: runtime.anonKey,
        Authorization: `Bearer ${accessToken}`
      },
      signal: AbortSignal.timeout(6_000)
    });
    if (userRes.status === 401 || userRes.status === 403) {
      return {
        ok: false,
        status: 401,
        code: 'AUTH_INVALID',
        message: '401 Sesi login admin tidak valid atau kedaluwarsa — silakan login ulang.'
      };
    }
    if (!userRes.ok) {
      const errDetail = (await userRes.text().catch(() => '')).slice(0, 120);
      return {
        ok: false,
        status: 500,
        code: 'SUPABASE_AUTH_ERROR',
        message: `500 Gagal verifikasi ke Supabase: Auth HTTP ${userRes.status}${errDetail ? ` (${errDetail})` : ''}.`
      };
    }
    const userJson = (await userRes.json().catch(() => null)) as {
      id?: string;
      email?: string;
    } | null;
    if (!userJson?.id) {
      return {
        ok: false,
        status: 401,
        code: 'AUTH_INVALID',
        message: '401 Sesi login admin tidak valid atau kedaluwarsa — silakan login ulang.'
      };
    }
    verifiedUserId = String(userJson.id);
    verifiedEmail = String(userJson.email || '');
  } catch (err) {
    const msg = err instanceof Error ? err.message.slice(0, 100) : 'timeout/jaringan';
    return {
      ok: false,
      status: 500,
      code: 'SUPABASE_AUTH_NETWORK',
      message: `500 Gagal verifikasi ke Supabase: ${msg}.`
    };
  }

  // Step 2: Check active owner/admin role via cat-api profile action forwarding the admin's Bearer JWT
  try {
    const profileRes = await fetchImpl(functionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: runtime.anonKey,
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({ action: 'profile', data: {} }),
      signal: AbortSignal.timeout(6_000)
    });
    if (profileRes.status === 401) {
      return {
        ok: false,
        status: 401,
        code: 'AUTH_INVALID',
        message: '401 Sesi login admin tidak valid atau kedaluwarsa — silakan login ulang.'
      };
    }
    if (!profileRes.ok) {
      const errDetail = (await profileRes.text().catch(() => '')).slice(0, 120);
      return {
        ok: false,
        status: 500,
        code: 'SUPABASE_PROFILE_ERROR',
        message: `500 Gagal verifikasi ke Supabase: cat-api profile HTTP ${profileRes.status}${errDetail ? ` (${errDetail})` : ''}.`
      };
    }
    const json = (await profileRes.json().catch(() => null)) as {
      data?: {
        role?: string;
        enabled?: boolean;
        email?: string;
        user?: { role?: string; enabled?: boolean; email?: string };
        profile?: { role?: string; enabled?: boolean; email?: string };
      };
    } | null;
    // cat-api returns data.role and data.enabled directly; keep nested fallbacks for compatibility
    const rawRole = json?.data?.role ?? json?.data?.user?.role ?? json?.data?.profile?.role ?? '';
    const role = String(rawRole).trim().toLowerCase();
    const rawEnabled =
      json?.data?.enabled ?? json?.data?.user?.enabled ?? json?.data?.profile?.enabled;
    const enabled = rawEnabled === true;
    if (!enabled || role !== 'owner') {
      return {
        ok: false,
        status: 403,
        code: 'FORBIDDEN_ROLE',
        message: '403 Akses ditolak: fitur SEO & Auto-Index khusus Owner aktif.'
      };
    }
    return {
      ok: true,
      userId: verifiedUserId,
      email: String(json?.data?.email || json?.data?.user?.email || json?.data?.profile?.email || verifiedEmail),
      role,
      accessToken
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message.slice(0, 100) : 'timeout/jaringan';
    return {
      ok: false,
      status: 500,
      code: 'SUPABASE_PROFILE_NETWORK',
      message: `500 Gagal verifikasi ke Supabase: ${msg}.`
    };
  }
}

export async function onRequestOptions(context: PagesContext): Promise<Response> {
  return new Response(null, { status: 204, headers: buildHeaders(context.request, context.env) });
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const headers = buildHeaders(request, env);
  const strictAuth = isProductionPagesEnv(env);
  let verifiedToken = '';

  if (strictAuth) {
    const auth = await verifyAdminAuthDetail(request, env);
    if (!auth.ok) {
      return new Response(
        JSON.stringify({ ok: false, error: auth.code, message: auth.message }),
        { status: auth.status, headers }
      );
    }
    verifiedToken = auth.accessToken;
  } else {
    verifiedToken = extractBearerToken(request);
  }

  const summary = await fetchSeoSummary(env);
  const state = getAutoIndexMemoryState();
  const remoteLogs = verifiedToken
    ? await loadAutoIndexLogsFromSupabase(env, verifiedToken)
    : null;
  const logs = remoteLogs ? mergeAutoIndexLogs(remoteLogs, state.logs) : state.logs;

  return new Response(
    JSON.stringify({
      ok: true,
      enabled: state.enabled,
      indexNowConfigured: Boolean((env.INDEXNOW_KEY || '').trim()),
      totalQuestionUrls: summary.totalUnique,
      countsByBidang: summary.countsByBidang,
      totalSitemapUrls: summary.totalUnique + SEO_STATIC_CORE_PAGE_COUNT,
      feedEntriesCount: Math.min(100, summary.totalUnique),
      source: summary.source,
      sourceDetail: summary.sourceDetail,
      egressMode: 'rpc_hemat_edge_cache',
      logs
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
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'ORIGIN_NOT_ALLOWED',
        message: '403 Origin permintaan tidak diizinkan oleh kebijakan keamanan server.'
      }),
      { status: 403, headers }
    );
  }

  let verifiedToken = '';
  if (strictOrigin) {
    const auth = await verifyAdminAuthDetail(request, env);
    if (!auth.ok) {
      return new Response(
        JSON.stringify({ ok: false, error: auth.code, message: auth.message }),
        { status: auth.status, headers }
      );
    }
    verifiedToken = auth.accessToken;
  } else {
    verifiedToken = extractBearerToken(request);
  }

  const body = (await request.json().catch(() => ({}))) as {
    action?: string;
    enabled?: boolean;
    cursor?: number;
    batchSize?: number;
  };
  const action = String(body.action || '').trim();
  const state = getAutoIndexMemoryState();

  if (action === 'toggle') {
    const next = { ...state, enabled: Boolean(body.enabled) };
    setAutoIndexMemoryState(next);
    const remoteLogs = verifiedToken
      ? await loadAutoIndexLogsFromSupabase(env, verifiedToken)
      : null;
    const logs = remoteLogs ? mergeAutoIndexLogs(remoteLogs, next.logs) : next.logs;
    return new Response(JSON.stringify({ ok: true, enabled: next.enabled, logs }), {
      status: 200,
      headers
    });
  }

  if (action === 'audit_paywall') {
    const dataset = await loadSeoDataset(env);
    const siteOrigin = (env.SITE_URL || env.VITE_SITE_URL || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
    const report = collectAuditPaywallReport(dataset, siteOrigin);
    return new Response(
      JSON.stringify({
        ok: true,
        source: dataset.source,
        sourceDetail: dataset.sourceDetail,
        report
      }),
      { status: 200, headers }
    );
  }

  if (action === 'push_all') {
    const siteOrigin = (env.SITE_URL || env.VITE_SITE_URL || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
    const indexNowKey = (env.INDEXNOW_KEY || '').trim();
    if (!indexNowKey) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'INDEXNOW_KEY_MISSING',
          message: '400 INDEXNOW_KEY belum terpasang di environment runtime Cloudflare Pages.'
        }),
        { status: 400, headers }
      );
    }

    const [summary, sliceResults] = await Promise.all([
      fetchSeoSummary(env),
      Promise.all(
        SEO_PILLAR_ROUTES.map(async p => {
          const res = await fetchAllSeoThinItemsForBidang(env, p.slug);
          return {
            slug: p.slug,
            source: res.source,
            items: res.items
          };
        })
      )
    ]);
    const allLive = sliceResults.every(r => r.source === 'supabase_live');
    const datasetSource = allLive ? 'supabase_live' : 'fallback_seed';
    const totalThinItems = sliceResults.reduce((s, r) => s + r.items.length, 0);
    const datasetDetail = allLive
      ? `Mode Hemat Egress: thin sitemap slice (${totalThinItems} soal).`
      : 'Fallback seed lokal (thin sitemap slice).';

    // Priority order: 16 core pages -> up to 60 free samples -> newest live questions
    const orderedUrlSet = new Set<string>();
    for (const coreUrl of buildDeltaUrlsForCatalog(siteOrigin)) {
      orderedUrlSet.add(coreUrl);
    }
    for (const freeQ of summary.freeSamples.slice(0, 60)) {
      orderedUrlSet.add(`${siteOrigin}${buildQuestionPath(freeQ.bidangSlug, freeQ.code)}`);
    }
    const remainingThin = sliceResults
      .flatMap(r => r.items.map(item => ({ slug: r.slug, item })))
      .sort((a, b) => Date.parse(b.item.updatedAt) - Date.parse(a.item.updatedAt));
    for (const { slug, item } of remainingThin) {
      orderedUrlSet.add(`${siteOrigin}${buildQuestionPath(slug, item.code)}`);
    }

    const allUrls = Array.from(orderedUrlSet);
    const totalUrls = allUrls.length;
    const rawBatchSize = Number(body.batchSize);
    const waveSize =
      Number.isFinite(rawBatchSize) && rawBatchSize > 0
        ? Math.min(INDEXNOW_WAVE_SIZE, Math.max(1, Math.floor(rawBatchSize)))
        : INDEXNOW_WAVE_SIZE;
    const rawCursor = Number(body.cursor);
    const cursor =
      Number.isFinite(rawCursor) && rawCursor >= 0 && rawCursor < totalUrls
        ? Math.floor(rawCursor)
        : 0;
    const waveUrls = allUrls.slice(cursor, cursor + waveSize);
    const nextCursor = cursor + waveUrls.length;
    const remainingUrls = Math.max(0, totalUrls - nextCursor);
    const done = remainingUrls === 0;
    const wave = {
      cursor,
      nextCursor,
      sentInWave: waveUrls.length,
      totalUrls,
      remainingUrls,
      done
    };

    const result = await runAutoIndexPush({
      rawUrls: waveUrls,
      trigger: `Manual Seed (Gelombang ${cursor + 1}–${nextCursor}/${totalUrls})`,
      env,
      state,
      saveState: next => setAutoIndexMemoryState(next),
      force: true,
      publishWebSub: true
    });

    if (verifiedToken) {
      const persistTask = persistAutoIndexLogToSupabase(env, verifiedToken, result.logEntry);
      if (typeof context.waitUntil === 'function') {
        context.waitUntil(persistTask);
      } else {
        await persistTask;
      }
    }

    const remoteLogs = verifiedToken
      ? await loadAutoIndexLogsFromSupabase(env, verifiedToken)
      : null;
    const logs = remoteLogs
      ? mergeAutoIndexLogs([result.logEntry, ...remoteLogs], getAutoIndexMemoryState().logs)
      : getAutoIndexMemoryState().logs;

    if (result.indexNowStatus === 429) {
      const waitSec = result.retryAfterSeconds ?? 600;
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'INDEXNOW_RATE_LIMITED',
          retryAfterSeconds: waitSec,
          message: `429 IndexNow meminta jeda ${waitSec} detik.`,
          wave,
          result,
          logs
        }),
        {
          status: 429,
          headers: { ...headers, 'Retry-After': String(waitSec) }
        }
      );
    }

    if (!result.ok) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'INDEXNOW_PUSH_FAILED',
          message: `502 Initial push gagal: ${result.logEntry.note}`,
          wave,
          result,
          logs
        }),
        { status: 502, headers }
      );
    }

    return new Response(
      JSON.stringify({
        ok: true,
        source: datasetSource,
        sourceDetail: datasetDetail,
        wave,
        result,
        logs
      }),
      { status: 200, headers }
    );
  }

  return new Response(
    JSON.stringify({
      ok: false,
      error: 'UNKNOWN_ACTION',
      message: `400 Aksi SEO tidak dikenali: ${action || '(kosong)'}.`
    }),
    { status: 400, headers }
  );
}
