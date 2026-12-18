interface Env {
  GEMINI_API_KEY?: string;
  API_KEY?: string;
  ALLOWED_ORIGINS?: string;
  SUPABASE_URL?: string;
  VITE_SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_HITS = 20;
const ttsRateMap = new Map<string, { count: number; resetAt: number }>();

function checkTtsRateLimit(key: string): boolean {
  const now = Date.now();
  if (ttsRateMap.size > 1000) {
    for (const [k, v] of ttsRateMap.entries()) {
      if (v.resetAt <= now) ttsRateMap.delete(k);
    }
  }
  const current = ttsRateMap.get(key);
  if (!current || current.resetAt <= now) {
    ttsRateMap.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (current.count >= RATE_MAX_HITS) {
    return false;
  }
  current.count += 1;
  return true;
}

function getAllowedOrigins(request: Request, env: Env): string[] {
  const configured = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(item => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  try {
    const reqOrigin = new URL(request.url).origin.replace(/\/+$/, '');
    if (reqOrigin && !configured.includes(reqOrigin)) {
      configured.push(reqOrigin);
    }
  } catch {
    // Ignore malformed URL
  }
  return configured;
}

function buildHeaders(
  request: Request,
  env: Env,
  extra: Record<string, string> = {}
): Record<string, string> {
  const origin = (request.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  const allowed = getAllowedOrigins(request, env);
  const corsHeaders: Record<string, string> =
    origin && allowed.includes(origin)
      ? {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Headers': 'authorization, content-type',
          'Access-Control-Allow-Methods': 'POST, OPTIONS'
        }
      : {};
  return {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
    ...corsHeaders,
    ...extra
  };
}

function jsonReply(
  context: PagesContext,
  body: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: buildHeaders(context.request, context.env, extraHeaders)
  });
}

function sanitizeSpokenText(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1400);
}

async function verifySupabaseBearer(
  request: Request,
  env: Env
): Promise<{ ok: true; userId: string | null } | { ok: false }> {
  const supabaseUrl = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  const supabaseKey = (
    env.SUPABASE_ANON_KEY ||
    env.SUPABASE_PUBLISHABLE_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();
  // Fail-closed: tolak permintaan jika konfigurasi Supabase Pages tidak lengkap
  if (!supabaseUrl || !supabaseKey) {
    return { ok: false };
  }
  const authHeader = request.headers.get('Authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return { ok: false };
  }
  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/user`, {
      method: 'GET',
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${token}`
      },
      signal: AbortSignal.timeout(5_000)
    });
    if (!res.ok) return { ok: false };
    const data = (await res.json().catch(() => null)) as { id?: string } | null;
    if (!data?.id) return { ok: false };
    return { ok: true, userId: data.id };
  } catch {
    return { ok: false };
  }
}

export async function onRequestOptions(context: PagesContext): Promise<Response> {
  const origin = context.request.headers.get('Origin') || '';
  const allowed = getAllowedOrigins(context.request, context.env);
  if (origin && !allowed.includes(origin)) {
    return jsonReply(context, { code: 'ORIGIN_NOT_ALLOWED', error: 'Origin tidak diizinkan.' }, 403);
  }
  return new Response(null, {
    status: 204,
    headers: buildHeaders(context.request, context.env)
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const origin = context.request.headers.get('Origin') || '';
  const allowed = getAllowedOrigins(context.request, context.env);
  if (origin && !allowed.includes(origin)) {
    return jsonReply(
      context,
      { code: 'ORIGIN_NOT_ALLOWED', error: 'Origin tidak diizinkan.' },
      403
    );
  }

  const authCheck = await verifySupabaseBearer(context.request, context.env);
  if (!authCheck.ok) {
    return jsonReply(
      context,
      { code: 'AUTH_REQUIRED', error: 'Silakan masuk akun untuk menggunakan audio tutor.' },
      401
    );
  }

  const clientIp =
    context.request.headers.get('cf-connecting-ip') ||
    context.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';
  const rateKey = authCheck.userId ? `user:${authCheck.userId}` : `ip:${clientIp}`;
  if (!checkTtsRateLimit(rateKey)) {
    return jsonReply(
      context,
      {
        ok: false,
        fallback: 'browser_speech',
        code: 'RATE_LIMIT',
        error: 'Permintaan audio terlalu cepat. Beralih ke suara perangkat.'
      },
      429,
      { 'Retry-After': '60' }
    );
  }

  const contentLength = Number(context.request.headers.get('content-length') || 0);
  if (contentLength > 64_000) {
    return jsonReply(context, { code: 'BODY_TOO_LARGE', error: 'Permintaan terlalu besar.' }, 413);
  }

  let parsed: { text?: unknown } = {};
  try {
    const rawBody = await context.request.text();
    if (rawBody.length > 64_000) {
      return jsonReply(context, { code: 'BODY_TOO_LARGE', error: 'Permintaan terlalu besar.' }, 413);
    }
    parsed = rawBody ? (JSON.parse(rawBody) as { text?: unknown }) : {};
  } catch {
    return jsonReply(context, { code: 'INVALID_REQUEST', error: 'Format permintaan tidak valid.' }, 400);
  }

  const rawText = typeof parsed.text === 'string' ? parsed.text : '';
  const text = sanitizeSpokenText(rawText);
  if (text.length < 4) {
    return jsonReply(context, { code: 'INVALID_TEXT', error: 'Teks pembahasan terlalu pendek.' }, 400);
  }

  const apiKey = (context.env.GEMINI_API_KEY || context.env.API_KEY || '').trim();
  if (!apiKey) {
    return jsonReply(context, {
      ok: false,
      fallback: 'browser_speech',
      code: 'MISSING_API_KEY',
      error: 'Menggunakan suara browser Indonesia.'
    });
  }

  const endpoint =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-lite-tts:generateContent';
  const payload = {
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
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' }
        }
      }
    }
  };

  let lastStatus = 500;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000)
      });

      lastStatus = upstream.status;
      if (upstream.ok) {
        const data = (await upstream.json()) as {
          candidates?: Array<{
            content?: {
              parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }>;
            };
          }>;
        };
        const parts = data.candidates?.[0]?.content?.parts || [];
        const inlinePart = parts.find(p => Boolean(p.inlineData?.data))?.inlineData;
        if (inlinePart?.data) {
          return jsonReply(context, {
            ok: true,
            audioBase64: inlinePart.data,
            mimeType: inlinePart.mimeType || 'audio/wav',
            cached: false,
            model: 'gemini-3.8-flash-lite-tts'
          });
        }
      }

      if (upstream.status === 400 || upstream.status === 403 || upstream.status === 429) {
        break;
      }
    } catch {
      lastStatus = 502;
    }
  }

  const code =
    lastStatus === 429
      ? 'QUOTA_EXCEEDED'
      : lastStatus === 403
        ? 'INVALID_API_KEY'
        : 'UPSTREAM_ERROR';

  return jsonReply(context, {
    ok: false,
    fallback: 'browser_speech',
    code,
    error:
      code === 'QUOTA_EXCEEDED'
        ? 'Kuota audio Gemini sementara penuh. Beralih ke suara perangkat.'
        : 'Gagal memuat audio Gemini TTS. Beralih ke suara perangkat.'
  });
}
