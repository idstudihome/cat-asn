import {
  isAllowedCatProxyOrigin,
  resolveConfiguredCatFunctionUrl
} from '../../src/engine/catProxyHelpers';

interface Env {
  ALLOWED_ORIGINS?: string;
  SUPABASE_URL?: string;
  VITE_SUPABASE_URL?: string;
  VITE_API_FUNCTION_URL?: string;
  CF_PAGES?: string;
  CF_PAGES_URL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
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
