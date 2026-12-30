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
  PACKAGE_UNAVAILABLE:
    'Modul tryout ini sedang disinkronkan di server. Silakan coba lagi atau hubungi Admin.',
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
    'Format soal belum valid. Periksa opsi, bobot, dan pembahasan.',
  ORDER_NOT_REJECTED:
    'Hanya order berstatus ditolak yang dapat dihapus permanen.',
  DEVICE_LIMIT_REACHED:
    'Kuota pindah perangkat (3x dalam 30 hari) untuk akun ini sudah habis. Hubungi Admin melalui WhatsApp untuk reset perangkat.',
  SESSION_REVOKED_OTHER_DEVICE:
    'Sesi Anda dihentikan karena akun baru saja masuk dari perangkat lain.',
  MIGRATION_REQUIRED:
    'Tabel/RPC database belum terpasang di Supabase. Jalankan migrasi SQL terkait lalu deploy ulang Edge Function cat-api.',
  UNKNOWN_ACTION:
    'Edge Function cat-api belum versi terbaru. Deploy ulang install/functions/index.ts di Supabase.',
  PAYLOAD_TOO_LARGE:
    'Ukuran data atau gambar QRIS terlalu besar. Gunakan gambar PNG/JPG/WebP lebih kecil atau tautan HTTPS langsung.',
  BODY_TOO_LARGE:
    'Ukuran data atau gambar QRIS terlalu besar. Gunakan gambar PNG/JPG/WebP lebih kecil atau tautan HTTPS langsung.',
  INVALID_PRICE_RANGE:
    'Harga promo tidak boleh lebih besar dari harga normal.',
  INVALID_CATALOG_PAYLOAD:
    'Format data katalog publik atau tautan gambar QRIS ditolak validasi server.',
  DB_TIMEOUT:
    'Koneksi database server melebihi batas waktu. Coba sinkronkan ulang beberapa saat lagi.',
  UPSTREAM_UNREACHABLE:
    'Server database sementara tidak terjangkau. Periksa koneksi lalu coba sinkronkan ulang.',
  SERVER_ERROR:
    'Server database mengembalikan SERVER_ERROR (500). Pastikan migrasi SQL terbaru sudah dijalankan dan Edge Function cat-api sudah di-deploy ulang.'
};

export class CatApiError extends Error {
  code?: string;
  status?: number;
  constructor(message: string, code?: string, status?: number) {
    super(message);
    this.name = 'CatApiError';
    this.code = code;
    this.status = status;
  }
}

export type DeviceSessionStatus = {
  allowed: boolean;
  unlimited: boolean;
  role?: string;
  switched?: boolean;
  previous_device_label?: string | null;
  switch_count?: number;
  switch_limit?: number | null;
  remaining_switches?: number | null;
  window_reset_at?: string | null;
  device_id?: string;
  device_label?: string;
};

const DEVICE_ID_STORAGE_KEY = 'cat_siap_asn_device_id';
const SESSION_TOKEN_STORAGE_KEY = 'cat_siap_asn_session_token';
let memoryDeviceId = '';
let memorySessionToken = '';

export function getOrCreateDeviceId(): string {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const existing = window.localStorage.getItem(DEVICE_ID_STORAGE_KEY)?.trim();
      if (existing && existing.length >= 8) {
        return existing.slice(0, 120);
      }
      const created = safeRandomUUID();
      window.localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
      return created;
    } catch {
      // Fallback ke memory if localStorage unavailable
    }
  }
  if (!memoryDeviceId) {
    memoryDeviceId = safeRandomUUID();
  }
  return memoryDeviceId;
}

export function sanitizeDeviceLabel(raw?: string | null): string {
  const input = typeof raw === 'string' ? raw : '';
  const cleaned = input
    .replace(/(\s*(?:Ã¯Â¿Â½|ï¿½|Â·|\uFFFD)+\s*)+/g, ' · ')
    .replace(/\s+-\s+/g, ' · ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return cleaned.slice(0, 120);
}

function toAsciiDeviceHeader(label: string): string {
  return (
    label
      .replace(/[^\x20-\x7E]/g, '-')
      .replace(/\s*-+\s*/g, ' - ')
      .replace(/\s{2,}/g, ' ')
      .trim()
      .slice(0, 120) || 'Perangkat Web'
  );
}

export function getDeviceLabel(): string {
  if (typeof navigator === 'undefined') return 'Perangkat Web';
  const ua = navigator.userAgent || '';
  const os = /Android/i.test(ua)
    ? 'Android'
    : /iPhone/i.test(ua)
      ? 'iPhone'
      : /iPad/i.test(ua)
        ? 'iPad'
        : /Windows/i.test(ua)
          ? 'Windows'
          : /Macintosh|Mac OS X/i.test(ua)
            ? 'Mac'
            : /Linux/i.test(ua)
              ? 'Linux'
              : 'Perangkat';
  const browser = /Edg\//i.test(ua)
    ? 'Edge'
    : /OPR\//i.test(ua)
      ? 'Opera'
      : /Firefox\//i.test(ua)
        ? 'Firefox'
        : /Chrome\//i.test(ua)
          ? 'Chrome'
          : /Safari\//i.test(ua)
            ? 'Safari'
            : 'Browser';
  return `${os} · ${browser}`.slice(0, 120);
}

export function getActiveSessionToken(): string {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const stored = window.localStorage
        .getItem(SESSION_TOKEN_STORAGE_KEY)
        ?.trim();
      if (stored) return stored.slice(0, 128);
    } catch {
      // Ignore storage error
    }
  }
  return memorySessionToken || sessionToken;
}

export function setActiveSessionToken(token: string): void {
  const clean = (token || '').trim().slice(0, 128);
  memorySessionToken = clean;
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      if (clean) {
        window.localStorage.setItem(SESSION_TOKEN_STORAGE_KEY, clean);
      } else {
        window.localStorage.removeItem(SESSION_TOKEN_STORAGE_KEY);
      }
    } catch {
      // Ignore storage error
    }
  }
}

export function clearActiveSessionToken(): void {
  setActiveSessionToken('');
}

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

export function isDeviceLimitError(err: unknown): boolean {
  if (err instanceof CatApiError && err.code === 'DEVICE_LIMIT_REACHED') {
    return true;
  }
  const msg = err instanceof Error ? err.message : String(err || '');
  return (
    msg.includes('DEVICE_LIMIT_REACHED') ||
    msg.includes('Kuota pindah perangkat')
  );
}

export function isSessionRevokedOtherDeviceError(err: unknown): boolean {
  if (err instanceof CatApiError && err.code === 'SESSION_REVOKED_OTHER_DEVICE') {
    return true;
  }
  const msg = err instanceof Error ? err.message : String(err || '');
  return (
    msg.includes('SESSION_REVOKED_OTHER_DEVICE') ||
    msg.includes('masuk dari perangkat lain')
  );
}

export function isAuthRequiredError(err: unknown): boolean {
  if (isSessionRevokedOtherDeviceError(err)) return true;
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

export type ServerUserOrderSummary = {
  id: string;
  package_id: string;
  package_title: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  approved_at?: string | null;
};

export type ServerProfile = {
  role: string;
  enabled: boolean;
  full_name?: string;
  email?: string;
  whatsapp?: string;
  auth_provider?: 'google' | 'email' | string;
  email_verified?: boolean;
  package_id?: string;
  package_title?: string;
  login_code?: string;
  approved_at?: string | null;
  verified_package_ids?: string[];
  pending_orders?: ServerUserOrderSummary[];
  active_device_label?: string;
  device_switch_count?: number;
  device_switch_limit?: number | null;
  device_switch_remaining?: number | null;
  device_window_reset_at?: string | null;
  device_unlimited?: boolean;
};

export async function signInWithGoogleOAuth(): Promise<void> {
  if (!supabase || !configured || !key) {
    throw new Error('Layanan masuk Google sedang dalam pemeliharaan sistem.');
  }
  const redirectTo =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : undefined;

  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: {
        prompt: 'select_account',
        access_type: 'online'
      }
    }
  });
  if (error) {
    throw new Error(
      'Gagal membuka halaman masuk Google. Pastikan koneksi stabil dan coba kembali.'
    );
  }
}

export async function signInWithServerGuard(
  identifier: string,
  password: string
): Promise<{ accessToken: string; deviceStatus: DeviceSessionStatus | null }> {
  if (!supabase || !configured || !key) {
    throw new Error('Layanan autentikasi sedang dalam pemeliharaan sistem.');
  }

  const cleanId = identifier.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanId);
  const deviceId = getOrCreateDeviceId();
  const deviceLabel = getDeviceLabel();

  // Seluruh login (Email maupun Nomor HP/WA) wajib melewati endpoint cat-api auth_login
  // agar IP rate-limit persisten, lockout 5x gagal, & Hybrid Single-Device Lock berlaku merata.
  let usedServerProxy = false;
  try {
    const res = await fetchCatApi(
      {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: `Bearer ${key}`,
        'X-Device-Id': deviceId,
        'X-Device-Label': toAsciiDeviceHeader(deviceLabel)
      },
      {
        action: 'auth_login',
        data: {
          identifier: cleanId,
          password,
          device_id: deviceId,
          device_label: deviceLabel
        }
      }
    );
    const text = await res.text().catch(() => '');
    let body: {
      error?: string;
      message?: string;
      data?: {
        session?: { access_token?: string; refresh_token?: string };
        session_token?: string;
        device_status?: DeviceSessionStatus | null;
      };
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
      if (body.data.session_token) {
        setActiveSessionToken(body.data.session_token);
      }
      const { data: setData, error: setErr } = await supabase.auth.setSession({
        access_token: body.data.session.access_token,
        refresh_token: body.data.session.refresh_token
      });
      if (setErr) throw setErr;
      return {
        accessToken:
          setData.session?.access_token || body.data.session.access_token,
        deviceStatus: body.data.device_status ?? null
      };
    }

    if (body.error === 'DEVICE_LIMIT_REACHED') {
      throw new CatApiError(
        body.message || messages.DEVICE_LIMIT_REACHED,
        'DEVICE_LIMIT_REACHED'
      );
    }
    if (body.error === 'LOGIN_LOCKED' || res.status === 429) {
      throw new CatApiError(messages.LOGIN_LOCKED, 'LOGIN_LOCKED');
    }
    if (body.error === 'ORIGIN_NOT_ALLOWED') {
      throw new CatApiError(messages.ORIGIN_NOT_ALLOWED, 'ORIGIN_NOT_ALLOWED');
    }
    if (body.error === 'AUTH_MISCONFIGURED') {
      throw new CatApiError(messages.AUTH_MISCONFIGURED, 'AUTH_MISCONFIGURED');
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
    let authHeader = `Bearer ${key}`;
    if (supabase) {
      try {
        const { data } = await supabase.auth.getSession();
        if (data.session?.access_token) {
          authHeader = `Bearer ${data.session.access_token}`;
        }
      } catch {
        // Tetap kirim sebagai anon jika sesi tidak tersedia
      }
    }
    const res = await fetchCatApi(
      {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: authHeader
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

  const activeTok = getActiveSessionToken();
  const deviceId = getOrCreateDeviceId();
  const deviceLabel = getDeviceLabel();

  const scopedData = {
    ...(SESSION_BOUND_ACTIONS.has(action) && !('session_token' in data)
      ? { ...data, session_token: activeTok }
      : data),
    ...(action === 'oauth_complete_login' && !('device_label' in data)
      ? { device_id: deviceId, device_label: deviceLabel }
      : {})
  };

  const executeRequest = async (accessToken: string): Promise<Response> => {
    try {
      return await fetchCatApi(
        {
          'Content-Type': 'application/json',
          apikey: key,
          Authorization: `Bearer ${accessToken}`,
          'X-Device-Id': deviceId,
          'X-Device-Label': toAsciiDeviceHeader(deviceLabel),
          'X-Session-Token': activeTok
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
  let text = await response.text();
  let body: { error?: string; message?: string; data?: unknown } = {};
  try {
    body = text ? (JSON.parse(text) as typeof body) : {};
  } catch {
    body = {};
  }

  // If a long CAT exam (100-130m) outlived the 60m access token, refresh once and retry transparently
  // EXCEPT when session was revoked by login on another device (401 SESSION_REVOKED_OTHER_DEVICE).
  if (
    response.status === 401 &&
    body.error !== 'SESSION_REVOKED_OTHER_DEVICE'
  ) {
    try {
      accessToken = await getFreshAccessToken(true);
      response = await executeRequest(accessToken);
      text = await response.text();
      body = text ? (JSON.parse(text) as typeof body) : {};
    } catch {
      // Keep original 401 response for standard AUTH_REQUIRED handling below
    }
  }

  if (!response.ok) {
    if (body.error === 'SESSION_REVOKED_OTHER_DEVICE') {
      throw new CatApiError(
        body.message || messages.SESSION_REVOKED_OTHER_DEVICE,
        'SESSION_REVOKED_OTHER_DEVICE',
        response.status
      );
    }
    if (response.status === 401 && !body.error) {
      throw new CatApiError(messages.AUTH_REQUIRED, 'AUTH_REQUIRED', response.status);
    }
    throw new CatApiError(
      (body.error && messages[body.error]) ||
        body.message ||
        `Permintaan belum berhasil (${body.error || response.status}).`,
      body.error,
      response.status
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

export async function getAdminCatalogAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {};
  if (key) headers.apikey = key;
  if (configured && supabase) {
    try {
      const token = await getFreshAccessToken(false);
      if (token) headers.Authorization = `Bearer ${token}`;
    } catch {
      // Caller handles unauthenticated state if remote write is required
    }
  }
  return headers;
}

let remoteCatalogFallbackBackoffUntil = 0;

export function resetRemoteCatalogBackoff(): void {
  remoteCatalogFallbackBackoffUntil = 0;
}

export async function fetchPublicCatalogFromServer(): Promise<
  import('./engine/publicCatalogSync').PublicCatalogSnapshot | null
> {
  if (!configured || !key) return null;
  if (Date.now() < remoteCatalogFallbackBackoffUntil) return null;
  try {
    const canUseProxy =
      typeof window !== 'undefined' &&
      typeof window.location?.origin === 'string' &&
      /^https?:\/\//i.test(window.location.origin) &&
      isAllowedSupabaseFunctionUrl(functionUrl);

    const payloadJson = JSON.stringify({
      action: 'public_get_catalog',
      data: {}
    });
    const reqHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`
    };

    const response = canUseProxy
      ? await fetchViaSameOriginProxy(reqHeaders, payloadJson, { timeoutMs: 8000 })
      : await fetchCatApi(reqHeaders, { action: 'public_get_catalog', data: {} }, { timeoutMs: 8000 });

    if (!response.ok) {
      if (
        response.status === 401 ||
        response.status === 403 ||
        response.status === 404 ||
        response.status === 422 ||
        response.status === 501 ||
        response.status === 503
      ) {
        remoteCatalogFallbackBackoffUntil = Date.now() + 5 * 60_000;
      }
      return null;
    }
    const body = (await response.json().catch(() => null)) as {
      error?: string;
      data?: { catalog?: unknown };
      catalog?: unknown;
    } | null;
    if (body?.error === 'UNKNOWN_ACTION' || body?.error === 'MIGRATION_REQUIRED') {
      remoteCatalogFallbackBackoffUntil = Date.now() + 5 * 60_000;
      return null;
    }
    const rawCatalog = body?.data?.catalog ?? body?.catalog ?? null;
    if (!rawCatalog) return null;
    const { sanitizePublicCatalogPayload } = await import('./engine/publicCatalogSync');
    return sanitizePublicCatalogPayload(rawCatalog);
  } catch {
    remoteCatalogFallbackBackoffUntil = Date.now() + 60_000;
    return null;
  }
}

export async function savePublicCatalogToServer(params: {
  salesPackages: import('./types').SalesPackage2027[];
  promoConfig: Partial<import('./types').PromoConfig2027>;
  publicContent?: Partial<import('./types').PublicContent2027>;
  heroSlides?: import('./types').HeroSlideConfig[];
  testimonials?: import('./types').Testimonial2027[];
  faqItems?: import('./engine/publicCatalogSync').PublicCatalogFaqItem[];
  passingGradeInfo?: import('./engine/publicCatalogSync').PublicCatalogPassingGradeItem[];
  purchaseNotices?: import('./types').PurchaseNoticeItem[];
  purchaseNoticeMode?: import('./types').PurchaseNoticeMode;
  realPurchaseNotices?: import('./types').PurchaseNoticeItem[];
}): Promise<import('./engine/publicCatalogSync').PushCatalogResult> {
  if (!configured) {
    return {
      ok: false,
      code: 'SUPABASE_NOT_CONFIGURED',
      error: 'Koneksi Supabase belum dikonfigurasi pada aplikasi ini.'
    };
  }
  const { diagnoseCatalogSyncError, MAX_PUBLIC_CATALOG_BYTES } = await import(
    './engine/publicCatalogSync'
  );
  const payload: Record<string, unknown> = {
    salesPackages: params.salesPackages,
    promoConfig: params.promoConfig,
    ...(params.publicContent ? { publicContent: params.publicContent } : {}),
    ...(params.heroSlides ? { heroSlides: params.heroSlides } : {}),
    ...(params.testimonials ? { testimonials: params.testimonials } : {}),
    ...(params.faqItems ? { faqItems: params.faqItems } : {}),
    ...(params.passingGradeInfo ? { passingGradeInfo: params.passingGradeInfo } : {}),
    ...(params.purchaseNotices ? { purchaseNotices: params.purchaseNotices } : {}),
    ...(params.purchaseNoticeMode ? { purchaseNoticeMode: params.purchaseNoticeMode } : {}),
    ...(params.realPurchaseNotices !== undefined ? { realPurchaseNotices: params.realPurchaseNotices } : {})
  };
  if (JSON.stringify(payload).length > MAX_PUBLIC_CATALOG_BYTES) {
    return {
      ok: false,
      status: 413,
      code: 'PAYLOAD_TOO_LARGE',
      error: diagnoseCatalogSyncError({ code: 'PAYLOAD_TOO_LARGE', status: 413 })
    };
  }
  try {
    const res = await api<{
      ok?: boolean;
      catalog?: import('./engine/publicCatalogSync').PublicCatalogSnapshot;
    }>('admin_save_public_catalog', payload);
    remoteCatalogFallbackBackoffUntil = 0;
    return { ok: Boolean(res?.ok !== false), catalog: res?.catalog };
  } catch (err) {
    const code = err instanceof CatApiError ? err.code : undefined;
    const status = err instanceof CatApiError ? err.status : undefined;
    const rawMessage =
      err instanceof Error ? err.message : 'Gagal menyimpan katalog ke database server.';
    return {
      ok: false,
      status,
      code: code || (status ? `HTTP_${status}` : undefined),
      error: diagnoseCatalogSyncError({ code, status, message: rawMessage })
    };
  }
}

