import { TTS_SAMPLE_RATE, TTS_SCOPE_TRIAL } from '../../src/config/ttsPilot';
import { normalizeTextForTts } from '../../src/utils/ttsNormalizer';

interface Env {
  GEMINI_API_KEY?: string;
  API_KEY?: string;
  ALLOWED_ORIGINS?: string;
  TTS_ALLOW_ALL?: string;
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
  waitUntil?: (promise: Promise<unknown>) => void;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_HITS = 20;
const ttsRateMap = new Map<string, { count: number; resetAt: number }>();

function checkBucketRateLimit(
  map: Map<string, { count: number; resetAt: number }>,
  key: string,
  maxHits: number
): boolean {
  const now = Date.now();
  if (map.size > 1000) {
    for (const [k, v] of map.entries()) {
      if (v.resetAt <= now) map.delete(k);
    }
  }
  const current = map.get(key);
  if (!current || current.resetAt <= now) {
    map.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (current.count >= maxHits) {
    return false;
  }
  current.count += 1;
  return true;
}

function checkTtsRateLimit(key: string): boolean {
  return checkBucketRateLimit(ttsRateMap, key, RATE_MAX_HITS);
}

function isAllowedHostname(hostname: string, requestHost: string): boolean {
  const host = hostname.trim().toLowerCase();
  if (!host) return false;
  if (host === 'cat.studihome.id') return true;
  if (host.endsWith('.pages.dev')) return true;
  if (host === 'localhost' || host === '127.0.0.1') return true;
  if (requestHost && host === requestHost.toLowerCase()) return true;
  return false;
}

/**
 * Validasi ketat Origin/Referer khusus mode pilot Trial-60.
 * Mengizinkan cat.studihome.id, *.pages.dev, localhost, 127.0.0.1,
 * serta origin eksplisit pada env.ALLOWED_ORIGINS.
 */
export function isAllowedPilotOrigin(request: Request, env: Env): boolean {
  const configured = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(item => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  let requestHost = '';
  try {
    requestHost = new URL(request.url).hostname;
  } catch {
    requestHost = '';
  }

  const origin = (request.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  if (origin) {
    if (configured.includes(origin)) return true;
    try {
      return isAllowedHostname(new URL(origin).hostname, requestHost);
    } catch {
      return false;
    }
  }

  const referer = (request.headers.get('Referer') || '').trim();
  if (referer) {
    try {
      const refUrl = new URL(referer);
      if (configured.includes(refUrl.origin)) return true;
      return isAllowedHostname(refUrl.hostname, requestHost);
    } catch {
      return false;
    }
  }

  const fetchSite = (request.headers.get('sec-fetch-site') || '').toLowerCase();
  return fetchSite === 'same-origin';
}

function buildPilotCorsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = (request.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  if (!origin || !isAllowedPilotOrigin(request, env)) {
    return { Vary: 'Origin' };
  }
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin'
  };
}

/**
 * Memastikan bytes audio memiliki header RIFF/WAVE yang valid (44 byte).
 * Jika Gemini mengembalikan PCM 16-bit mono 24 kHz mentah tanpa header RIFF,
 * fungsi ini membungkusnya agar dapat langsung diputar HTMLAudioElement.
 */
export function ensureWavBytes(
  bytes: Uint8Array,
  sampleRate: number = TTS_SAMPLE_RATE,
  channels: number = 1,
  bitsPerSample: number = 16
): Uint8Array {
  const isAlreadyWav =
    bytes.byteLength >= 12 &&
    bytes[0] === 0x52 && // R
    bytes[1] === 0x49 && // I
    bytes[2] === 0x46 && // F
    bytes[3] === 0x46 && // F
    bytes[8] === 0x57 && // W
    bytes[9] === 0x41 && // A
    bytes[10] === 0x56 && // V
    bytes[11] === 0x45; // E

  if (isAlreadyWav) {
    return bytes;
  }

  const dataSize = bytes.byteLength;
  const blockAlign = (channels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const wav = new Uint8Array(44 + dataSize);
  const view = new DataView(wav.buffer);

  // "RIFF"
  wav[0] = 0x52;
  wav[1] = 0x49;
  wav[2] = 0x46;
  wav[3] = 0x46;
  view.setUint32(4, 36 + dataSize, true);

  // "WAVE"
  wav[8] = 0x57;
  wav[9] = 0x41;
  wav[10] = 0x56;
  wav[11] = 0x45;

  // "fmt "
  wav[12] = 0x66;
  wav[13] = 0x6d;
  wav[14] = 0x74;
  wav[15] = 0x20;
  view.setUint32(16, 16, true); // PCM subchunk size
  view.setUint16(20, 1, true); // Audio format = PCM
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);

  // "data"
  wav[36] = 0x64;
  wav[37] = 0x61;
  wav[38] = 0x74;
  wav[39] = 0x61;
  view.setUint32(40, dataSize, true);

  wav.set(bytes, 44);
  return wav;
}

function pilotJsonReply(
  request: Request,
  env: Env,
  body: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...buildPilotCorsHeaders(request, env),
      ...extraHeaders
    }
  });
}

async function handleTrialPilotPost(
  context: PagesContext,
  parsed: { text?: unknown; soalId?: unknown; scope?: unknown }
): Promise<Response> {
  const { request, env } = context;

  if (!isAllowedPilotOrigin(request, env)) {
    return pilotJsonReply(
      request,
      env,
      { ok: false, code: 'ORIGIN_NOT_ALLOWED', error: 'Origin tidak diizinkan.' },
      403
    );
  }

  const scope = typeof parsed.scope === 'string' ? parsed.scope.trim() : '';
  if (env.TTS_ALLOW_ALL !== 'true' && scope !== TTS_SCOPE_TRIAL) {
    return pilotJsonReply(
      request,
      env,
      {
        ok: false,
        code: 'PILOT_SCOPE_ONLY',
        error: 'Audio neural pilot hanya aktif untuk 60 soal uji coba.'
      },
      403
    );
  }

  const rawText = typeof parsed.text === 'string' ? parsed.text : '';
  if (!rawText.trim() || rawText.length > 2500) {
    return pilotJsonReply(
      request,
      env,
      {
        ok: false,
        code: 'INVALID_TEXT',
        error: 'Teks pembahasan harus antara 1 hingga 2500 karakter.'
      },
      400
    );
  }

  const normalized = normalizeTextForTts(rawText);
  if (!normalized) {
    return pilotJsonReply(
      request,
      env,
      { ok: false, code: 'INVALID_TEXT', error: 'Teks pembahasan tidak valid.' },
      400
    );
  }

  // Cabang publik Uji Coba telah beralih ke file MP3 statis permanen (/audio/trial/*.mp3)
  // sehingga tidak memanggil Gemini API maupun memakai kuota runtime.
  return pilotJsonReply(
    request,
    env,
    { fallback: true, reason: 'STATIC_AUDIO_ONLY' },
    503
  );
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
  const pilotAllowed = origin ? isAllowedPilotOrigin(context.request, context.env) : true;
  if (origin && !allowed.includes(origin) && !pilotAllowed) {
    return jsonReply(context, { code: 'ORIGIN_NOT_ALLOWED', error: 'Origin tidak diizinkan.' }, 403);
  }
  return new Response(null, {
    status: 204,
    headers: allowed.includes(origin) || !origin
      ? buildHeaders(context.request, context.env)
      : buildPilotCorsHeaders(context.request, context.env)
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const contentLength = Number(context.request.headers.get('content-length') || 0);
  if (contentLength > 64_000) {
    return jsonReply(context, { code: 'BODY_TOO_LARGE', error: 'Permintaan terlalu besar.' }, 413);
  }

  let parsed: { text?: unknown; soalId?: unknown; scope?: unknown } = {};
  try {
    const rawBody = await context.request.text();
    if (rawBody.length > 64_000) {
      return jsonReply(context, { code: 'BODY_TOO_LARGE', error: 'Permintaan terlalu besar.' }, 413);
    }
    parsed = rawBody ? (JSON.parse(rawBody) as { text?: unknown; soalId?: unknown; scope?: unknown }) : {};
  } catch {
    return jsonReply(context, { code: 'INVALID_REQUEST', error: 'Format permintaan tidak valid.' }, 400);
  }

  // Cabang A: Pilot publik khusus 60 soal uji coba (WAV + Cloudflare Edge Cache + suara Leda)
  const isPilotRequest =
    typeof parsed.scope === 'string' || typeof parsed.soalId === 'string';
  if (isPilotRequest) {
    return handleTrialPilotPost(context, parsed);
  }

  // Cabang B (Legacy): Autentikasi Supabase untuk soal paket tryout utama (100% utuh)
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
