import { createClient } from '@supabase/supabase-js';
import { isAllowedSupabaseFunctionUrl } from './engine/catProxyHelpers';

export function normalizeSupabaseUrl(raw?: string): string {
  return (raw || '').trim().replace(/\/+$/, '');
}

export function resolveApiFunctionUrl(
  supabaseUrl?: string,
  configuredFunctionUrl?: string
): string {
  const cleanBase = normalizeSupabaseUrl(supabaseUrl);
  const rawFn = (configuredFunctionUrl || '').trim();
  if (!rawFn) {
    return cleanBase ? `${cleanBase}/functions/v1/cat-api` : '/functions/v1/cat-api';
  }
  try {
    const parsed = new URL(rawFn);
    const cleanPath = parsed.pathname.replace(/\/+$/, '');
    if (!cleanPath) {
      return `${parsed.origin}/functions/v1/cat-api`;
    }
    if (cleanPath === '/functions/v1') {
      return `${parsed.origin}/functions/v1/cat-api`;
    }
    return `${parsed.origin}${cleanPath}${parsed.search}`;
  } catch {
    const cleanRaw = rawFn.replace(/\/+$/, '');
    if (cleanRaw.endsWith('/functions/v1')) {
      return `${cleanRaw}/cat-api`;
    }
    return cleanRaw;
  }
}

const url = normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL);
const key = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  ''
).trim();
const functionUrl = resolveApiFunctionUrl(
  url,
  import.meta.env.VITE_API_FUNCTION_URL
);

export const siteUrl =
  (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '') ||
  (typeof location !== 'undefined' ? location.origin : '');

export const configured = !!url && !!key;
export const supabase = configured ? createClient(url, key) : null;

let prodOverrideForTest: boolean | null = null;

export function setProdModeForTesting(value: boolean | null): void {
  prodOverrideForTest = value;
}

export function isProdMode(): boolean {
  if (prodOverrideForTest !== null) return prodOverrideForTest;
  return Boolean(import.meta.env.PROD);
}

const messages: Record<string, string> = {
  ACCESS_PENDING: 'Akun menunggu aktivasi pengelola.',
  AUTH_REQUIRED: 'Sesi login berakhir. Silakan masuk kembali.',
  ACTIVE_EXISTS: 'Masih ada sesi aktif. Lanjutkan dari Riwayat.',
  REVISION_CONFLICT:
    'Jawaban berubah di perangkat lain. Muat ulang sesi sebelum menyimpan.',
  WRITER_CONFLICT:
    'Sesi sedang digunakan tab lain. Klik Ambil alih sesi untuk melanjutkan di sini.',
  ANSWER_LOCKED: 'Jawaban latihan sudah diperiksa dan tidak dapat diubah.',
  ORIGIN_NOT_ALLOWED:
    'Alamat website belum diizinkan pada pengaturan backend.',
  PACKAGE_INCOMPLETE: 'Ada soal paket yang diarsipkan. Hubungi pengelola.',
  RATE_LIMIT: 'Terlalu banyak permintaan. Tunggu sebentar.',
  LOGIN_LOCKED:
    '5x percobaan kode tidak sesuai. Akses login dikunci 15 menit di server demi keamanan akun.',
  EXAM_TIME_EXCEEDED:
    'Batas waktu resmi ujian (termasuk toleransi jaringan 60 detik) telah berakhir.',
  BLOCK_LOCKED:
    'Blok soal sebelumnya sudah dikunci dan tidak dapat diubah lagi.',
  FORBIDDEN: 'Akun ini tidak memiliki izin.',
  INVALID_PACKAGE: 'Paket yang dipilih tidak dikenali oleh sistem.',
  AUTH_MISCONFIGURED:
    'Konfigurasi autentikasi server belum lengkap. Hubungi administrator.',
  INVALID_QUESTION:
    'Format soal belum valid. Periksa opsi, bobot, dan pembahasan.'
};

export const API_REQUEST_TIMEOUT_MS = 15000;
const JWT_REFRESH_BUFFER_SECONDS = 90;

async function fetchWithTimeout(
  input: string,
  init: RequestInit,
  options?: { timeoutMs?: number; signal?: AbortSignal }
): Promise<Response> {
  const timeoutMs = options?.timeoutMs ?? API_REQUEST_TIMEOUT_MS;
  const controller = new AbortController();
  const externalSignal = options?.signal;
  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      throw new Error('Permintaan dibatalkan.');
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

function isAbortLikeError(err: unknown): boolean {
  return (
    err instanceof Error &&
    (err.name === 'AbortError' || err.message === 'Permintaan dibatalkan.')
  );
}

let preferSameOriginProxy = false;

export function resetCatProxyPreferenceForTesting(): void {
  preferSameOriginProxy = false;
}

async function fetchViaSameOriginProxy(
  reqHeaders: Record<string, string>,
  bodyJson: string,
  options?: { timeoutMs?: number; signal?: AbortSignal }
): Promise<Response> {
  return fetchWithTimeout(
    '/api/cat-api',
    {
      method: 'POST',
      headers: {
        ...reqHeaders,
        'x-cat-function-url': functionUrl
      },
      body: bodyJson
    },
    options
  );
}

async function fetchCatApi(
  reqHeaders: Record<string, string>,
  payload: unknown,
  options?: { timeoutMs?: number; signal?: AbortSignal }
): Promise<Response> {
  const bodyJson = JSON.stringify(payload);
  const canUseSameOriginProxy =
    typeof window !== 'undefined' &&
    typeof window.location?.origin === 'string' &&
    /^https?:\/\//i.test(window.location.origin) &&
    isAllowedSupabaseFunctionUrl(functionUrl);

  if (canUseSameOriginProxy && preferSameOriginProxy) {
    try {
      const proxyRes = await fetchViaSameOriginProxy(reqHeaders, bodyJson, options);
      if (proxyRes.status !== 404 && proxyRes.status !== 405) {
        return proxyRes;
      }
      preferSameOriginProxy = false;
    } catch {
      preferSameOriginProxy = false;
    }
  }

  try {
    const directRes = await fetchWithTimeout(
      functionUrl,
      {
        method: 'POST',
        headers: reqHeaders,
        body: bodyJson
      },
      options
    );
    if (directRes.status === 403 && canUseSameOriginProxy) {
      const peek = await directRes.clone().text().catch(() => '');
      if (peek.includes('ORIGIN_NOT_ALLOWED')) {
        const proxyRes = await fetchViaSameOriginProxy(
          reqHeaders,
          bodyJson,
          options
        );
        if (proxyRes.status !== 404 && proxyRes.status !== 405) {
          preferSameOriginProxy = true;
          return proxyRes;
        }
      }
    }
    return directRes;
  } catch (err) {
    if (
      canUseSameOriginProxy &&
      !options?.signal?.aborted &&
      !isAbortLikeError(err)
    ) {
      try {
        const proxyRes = await fetchViaSameOriginProxy(
          reqHeaders,
          bodyJson,
          options
        );
        if (proxyRes.status !== 404 && proxyRes.status !== 405) {
          preferSameOriginProxy = true;
          return proxyRes;
        }
      } catch {
        // Throw original upstream network error below
      }
    }
    throw err;
  }
}

export function isAuthRequiredError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err || '');
  return (
    msg.includes('AUTH_REQUIRED') ||
    msg.includes(messages.AUTH_REQUIRED) ||
    msg.includes('Sesi login berakhir')
  );
}

export async function getFreshAccessToken(forceRefresh = false): Promise<string> {
  if (!supabase) throw new Error('Koneksi Supabase belum dikonfigurasi.');
  if (forceRefresh) {
    const { data: refreshed, error } = await supabase.auth.refreshSession();
    if (error || !refreshed.session?.access_token) {
      throw new Error(messages.AUTH_REQUIRED);
    }
    return refreshed.session.access_token;
  }
  const { data } = await supabase.auth.getSession();
  const current = data.session;
  if (!current?.access_token) throw new Error(messages.AUTH_REQUIRED);

  const nowSec = Math.floor(Date.now() / 1000);
  const isAlreadyExpired =
    typeof current.expires_at === 'number' && current.expires_at <= nowSec;
  if (
    typeof current.expires_at === 'number' &&
    current.expires_at - nowSec <= JWT_REFRESH_BUFFER_SECONDS
  ) {
    try {
      const { data: refreshed } = await supabase.auth.refreshSession();
      if (refreshed.session?.access_token) {
        return refreshed.session.access_token;
      }
      if (isAlreadyExpired) {
        throw new Error(messages.AUTH_REQUIRED);
      }
    } catch (err) {
      if (isAlreadyExpired || isAuthRequiredError(err)) {
        throw new Error(messages.AUTH_REQUIRED);
      }
      // Fall through to current token if not yet expired and refresh had transient failure
    }
  }
  return current.access_token;
}

export async function checkServerLoginGuard(
  identifier: string,
  options: { recordFailure?: boolean; reset?: boolean } = {}
): Promise<void> {
  if (!configured || !key) return;
  const reqHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    apikey: key,
    Authorization: `Bearer ${key}`
  };
  if (options.reset && supabase) {
    try {
      const { data } = await supabase.auth.getSession();
      if (data.session?.access_token) {
        reqHeaders.Authorization = `Bearer ${data.session.access_token}`;
      }
    } catch {
      // Abaikan jika sesi belum tersedia
    }
  }
  let response: Response;
  try {
    response = await fetchCatApi(reqHeaders, {
      action: 'login_guard',
      data: {
        identifier,
        record_failure: Boolean(options.recordFailure),
        reset: Boolean(options.reset)
      }
    });
  } catch {
    return;
  }
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    let body: { error?: string } = {};
    try {
      body = text ? (JSON.parse(text) as { error?: string }) : {};
    } catch {
      body = {};
    }
    if (body.error === 'LOGIN_LOCKED' || response.status === 429) {
      throw new Error(messages.LOGIN_LOCKED);
    }
  }
}

export type ServerProfile = {
  role: string;
  enabled: boolean;
  full_name?: string;
  email?: string;
  whatsapp?: string;
  package_id?: string;
  package_title?: string;
  login_code?: string;
  approved_at?: string | null;
  verified_package_ids?: string[];
};

export async function signInWithServerGuard(
  identifier: string,
  password: string
): Promise<{ accessToken: string }> {
  if (!supabase || !configured || !key) {
    throw new Error('Layanan autentikasi sedang dalam pemeliharaan sistem.');
  }

  const cleanId = identifier.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanId);

  // Seluruh login (Email maupun Nomor HP/WA) wajib melewati endpoint cat-api auth_login
  // agar IP rate-limit persisten & lockout 5x gagal berlaku merata tanpa celah bypass klien.
  let usedServerProxy = false;
  try {
    const res = await fetchCatApi(
      {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: `Bearer ${key}`
      },
      {
        action: 'auth_login',
        data: { identifier: cleanId, password }
      }
    );
    const text = await res.text().catch(() => '');
    let body: {
      error?: string;
      data?: { session?: { access_token?: string; refresh_token?: string } };
    } = {};
    try {
      body = text ? (JSON.parse(text) as typeof body) : {};
    } catch {
      body = {};
    }

    if (
      res.ok &&
      body.data?.session?.access_token &&
      body.data?.session?.refresh_token
    ) {
      usedServerProxy = true;
      const { data: setData, error: setErr } = await supabase.auth.setSession({
        access_token: body.data.session.access_token,
        refresh_token: body.data.session.refresh_token
      });
      if (setErr) throw setErr;
      return {
        accessToken:
          setData.session?.access_token || body.data.session.access_token
      };
    }

    if (body.error === 'LOGIN_LOCKED' || res.status === 429) {
      throw new Error(messages.LOGIN_LOCKED);
    }
    if (body.error === 'ORIGIN_NOT_ALLOWED') {
      throw new Error(messages.ORIGIN_NOT_ALLOWED);
    }
    if (body.error === 'AUTH_MISCONFIGURED') {
      throw new Error(messages.AUTH_MISCONFIGURED);
    }
    throw new Error(
      isEmail
        ? 'Email atau Kode Masuk belum sesuai, atau order belum disetujui Admin.'
        : 'Nomor HP/WA atau Kode Masuk belum sesuai, atau order belum disetujui Admin.'
    );
  } catch (err) {
    if (err instanceof Error) throw err;
    if (usedServerProxy) {
      throw new Error('Gagal menyimpan sesi login. Silakan coba kembali.');
    }
    throw new Error(
      isEmail
        ? 'Email atau Kode Masuk belum sesuai, atau order belum disetujui Admin.'
        : 'Nomor HP/WA atau Kode Masuk belum sesuai, atau order belum disetujui Admin.'
    );
  }
}

export async function submitPublicOrderToServer(payload: {
  id: string;
  buyerName: string;
  buyerEmail: string;
  buyerWhatsapp: string;
  packageId: string;
  packageTitle: string;
  amount: number;
}): Promise<boolean> {
  if (!configured || !key) return false;
  try {
    const res = await fetchCatApi(
      {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: `Bearer ${key}`
      },
      {
        action: 'public_order',
        data: payload
      },
      { timeoutMs: 12000 }
    );
    return res.ok;
  } catch {
    return false;
  }
}

const SESSION_BOUND_ACTIONS = new Set([
  'start',
  'takeover',
  'save',
  'submit_batch',
  'finalize',
  'advance_block',
  'sync_draft'
]);

export async function api<T>(
  action: string,
  data: Record<string, unknown> = {},
  options?: { timeoutMs?: number; signal?: AbortSignal; accessToken?: string }
): Promise<T> {
  if (!supabase) throw new Error('Koneksi Supabase belum dikonfigurasi.');

  const scopedData =
    SESSION_BOUND_ACTIONS.has(action) && !('session_token' in data)
      ? { ...data, session_token: sessionToken }
      : data;

  const executeRequest = async (accessToken: string): Promise<Response> => {
    try {
      return await fetchCatApi(
        {
          'Content-Type': 'application/json',
          apikey: key,
          Authorization: `Bearer ${accessToken}`
        },
        { action, data: scopedData },
        options
      );
    } catch (err) {
      if (options?.signal?.aborted) {
        throw new Error('Permintaan dibatalkan.');
      }
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      const isExamMutation =
        action === 'save' ||
        action === 'submit_batch' ||
        action === 'finalize' ||
        action === 'start' ||
        action === 'advance_block' ||
        action === 'sync_draft';
      if (!isExamMutation) {
        throw new Error(
          isTimeout
            ? 'Koneksi ke server melambat melewati batas tunggu. Silakan coba beberapa saat lagi.'
            : 'Gagal terhubung ke server CAT. Periksa koneksi internet atau pengaturan URL fungsi & CORS domain.'
        );
      }
      throw new Error(
        isTimeout
          ? 'Koneksi melambat melewati batas tunggu. Jawaban Anda aman tersimpan di perangkat ini dan akan dikirim ulang otomatis.'
          : 'Koneksi sempat terputus. Jawaban Anda aman tersimpan di perangkat ini dan akan dikirim ulang otomatis.'
      );
    }
  };

  let accessToken =
    options?.accessToken?.trim() || (await getFreshAccessToken(false));
  let response = await executeRequest(accessToken);

  // If a long CAT exam (100-130m) outlived the 60m access token, refresh once and retry transparently
  if (response.status === 401) {
    try {
      accessToken = await getFreshAccessToken(true);
      response = await executeRequest(accessToken);
    } catch {
      // Keep original 401 response for standard AUTH_REQUIRED handling below
    }
  }

  const text = await response.text();
  let body: { error?: string; data?: unknown } = {};
  try {
    body = text ? (JSON.parse(text) as { error?: string; data?: unknown }) : {};
  } catch {
    body = {};
  }
  if (!response.ok) {
    if (response.status === 401 && !body.error) {
      throw new Error(messages.AUTH_REQUIRED);
    }
    throw new Error(
      (body.error && messages[body.error]) ||
        `Permintaan belum berhasil (${body.error || response.status}).`
    );
  }
  if (!('data' in body))
    throw new Error(
      'Respons server sedang diperbarui. Silakan muat ulang halaman atau coba beberapa saat lagi.'
    );
  return body.data as T;
}

export function safeRandomUUID(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export const writer = safeRandomUUID();
export const sessionToken = safeRandomUUID();

export function remaining(
  expires: string,
  server: string,
  anchor: number,
  now = performance.now()
) {
  return Math.max(
    0,
    Math.ceil(
      (Date.parse(expires) - Date.parse(server) - (now - anchor)) / 1000
    )
  );
}

export function clock(n: number) {
  return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
}
