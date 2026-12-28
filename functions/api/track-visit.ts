import { isAllowedCatProxyOrigin } from '../../src/engine/catProxyHelpers';
import { resolveSupabaseRuntimeConfig, type SeoEdgeEnv } from '../_lib/seoEdge';
import {
  clampInt,
  classifyPageType,
  classifySourceChannel,
  classifyTrackSlug,
  extractCfGeo,
  extractReferrerHost,
  hashVisitorAnon,
  isBotUserAgent,
  isExcludedVisitPath,
  parseUserAgentTech,
  sanitizeIntentEvents,
  sanitizeShortText,
  sanitizeVisitPath
} from '../_lib/trafficHelpers';

interface PagesContext {
  request: Request;
  env: SeoEdgeEnv;
  waitUntil?: (promise: Promise<unknown>) => void;
}

const NO_CONTENT_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow'
};

function respond204(): Response {
  return new Response(null, { status: 204, headers: NO_CONTENT_HEADERS });
}

function isProductionPagesEnv(env: SeoEdgeEnv): boolean {
  return env.CF_PAGES === '1' || Boolean((env.ALLOWED_ORIGINS || '').trim());
}

async function postSupabaseRpcMinimal(
  rpcUrl: string,
  anonKey: string,
  payload: Record<string, unknown>,
  fetchImpl: typeof fetch = fetch
): Promise<void> {
  try {
    await fetchImpl(rpcUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(2_500)
    });
  } catch {
    // Silent non-blocking drop so public UX never stalls or logs errors
  }
}

export async function handleTrackVisitRequest(
  request: Request,
  env: SeoEdgeEnv,
  options?: {
    waitUntil?: (promise: Promise<unknown>) => void;
    fetchImpl?: typeof fetch;
  }
): Promise<Response> {
  if (request.method !== 'POST') {
    return respond204();
  }

  const origin = (request.headers.get('Origin') || '').trim();
  const referer = (request.headers.get('Referer') || '').trim();
  let candidateOrigin = origin;
  if (!candidateOrigin && referer) {
    try {
      candidateOrigin = new URL(referer).origin;
    } catch {
      candidateOrigin = '';
    }
  }

  const allowedOrigin = isAllowedCatProxyOrigin({
    origin: candidateOrigin,
    host: request.headers.get('Host') || '',
    forwardedHost: request.headers.get('x-forwarded-host') || '',
    allowedOriginsEnv: env.ALLOWED_ORIGINS,
    strictOrigin: isProductionPagesEnv(env),
    cfPagesUrl: env.CF_PAGES_URL
  });
  if (!allowedOrigin) {
    return respond204();
  }

  const userAgent = request.headers.get('User-Agent') || '';
  if (isBotUserAgent(userAgent)) {
    return respond204();
  }

  const runtime = resolveSupabaseRuntimeConfig(env);
  if (!runtime.supabaseUrl || !runtime.anonKey) {
    return respond204();
  }

  let rawText = '';
  try {
    rawText = await request.text();
    if (!rawText || rawText.length > 4096) {
      return respond204();
    }
  } catch {
    return respond204();
  }

  let body: Record<string, unknown> = {};
  try {
    body = (JSON.parse(rawText) || {}) as Record<string, unknown>;
  } catch {
    return respond204();
  }

  const kind = String(body.kind || '').trim().toLowerCase();
  const fetchImpl = options?.fetchImpl ?? fetch;

  const schedule = (task: Promise<unknown>) => {
    if (typeof options?.waitUntil === 'function') {
      options.waitUntil(task);
    } else {
      void task;
    }
  };

  if (kind === 'pageview') {
    const rawPath = String(body.path || '/');
    if (isExcludedVisitPath(rawPath)) {
      return respond204();
    }

    const visitKey = sanitizeShortText(body.visitKey, 64);
    const sessionId = sanitizeShortText(body.sessionId, 64);
    if (!visitKey || !sessionId) {
      return respond204();
    }

    const path = sanitizeVisitPath(rawPath);
    const pageType = classifyPageType(path);
    const trackSlug = classifyTrackSlug(path);
    const referrerHost = extractReferrerHost(String(body.referrer || ''));
    const utmSource = sanitizeShortText(body.utmSource, 64);
    const utmMedium = sanitizeShortText(body.utmMedium, 64);
    const utmCampaign = sanitizeShortText(body.utmCampaign, 80);
    const sourceChannel = classifySourceChannel({
      referrerHost,
      utmSource,
      utmMedium
    });

    const clientIp =
      request.headers.get('CF-Connecting-IP') ||
      request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
      '0.0.0.0';
    const visitorHash = await hashVisitorAnon(clientIp, userAgent);
    const geo = extractCfGeo(request);
    const tech = parseUserAgentTech(userAgent);

    const payload: Record<string, unknown> = {
      p_visit_key: visitKey,
      p_visitor_hash: visitorHash,
      p_session_id: sessionId,
      p_is_returning: body.isReturning === true,
      p_is_pwa: body.isPwa === true,
      p_path: path,
      p_page_type: pageType,
      p_track_slug: trackSlug,
      p_referrer_host: referrerHost,
      p_source_channel: sourceChannel,
      p_utm_source: utmSource,
      p_utm_medium: utmMedium,
      p_utm_campaign: utmCampaign,
      p_country: geo.country,
      p_region: geo.region,
      p_city: geo.city,
      p_timezone: geo.timezone,
      p_isp: geo.isp,
      p_device_type: tech.deviceType,
      p_os: tech.os,
      p_browser: tech.browser,
      p_viewport: sanitizeShortText(body.viewport, 24),
      p_connection_type: sanitizeShortText(body.connectionType, 24)
    };

    schedule(
      postSupabaseRpcMinimal(
        `${runtime.supabaseUrl}/rest/v1/rpc/cat_log_page_visit`,
        runtime.anonKey,
        payload,
        fetchImpl
      )
    );
    return respond204();
  }

  if (kind === 'engagement') {
    const visitKey = sanitizeShortText(body.visitKey, 64);
    if (!visitKey) {
      return respond204();
    }
    const payload: Record<string, unknown> = {
      p_visit_key: visitKey,
      p_dwell_seconds: clampInt(body.dwellSeconds, 0, 3600),
      p_max_scroll_pct: clampInt(body.maxScrollPct, 0, 100),
      p_intent_events: sanitizeIntentEvents(body.intentEvents)
    };
    schedule(
      postSupabaseRpcMinimal(
        `${runtime.supabaseUrl}/rest/v1/rpc/cat_update_visit_engagement`,
        runtime.anonKey,
        payload,
        fetchImpl
      )
    );
    return respond204();
  }

  return respond204();
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  return handleTrackVisitRequest(context.request, context.env, {
    waitUntil: context.waitUntil
  });
}

export async function onRequestOptions(): Promise<Response> {
  return respond204();
}
