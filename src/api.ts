import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const functionUrl =
  import.meta.env.VITE_API_FUNCTION_URL ||
  `${url || ''}/functions/v1/cat-api`;

export const siteUrl =
  import.meta.env.VITE_SITE_URL ||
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
  FORBIDDEN: 'Akun ini tidak memiliki izin.',
  INVALID_QUESTION:
    'Format soal belum valid. Periksa opsi, bobot, dan pembahasan.'
};

export async function checkServerLoginGuard(
  identifier: string,
  options: { recordFailure?: boolean; reset?: boolean } = {}
): Promise<void> {
  if (!configured || !key) return;
  const reqHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    apikey: key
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
    response = await fetch(functionUrl, {
      method: 'POST',
      headers: reqHeaders,
      body: JSON.stringify({
        action: 'login_guard',
        data: {
          identifier,
          record_failure: Boolean(options.recordFailure),
          reset: Boolean(options.reset)
        }
      })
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

export async function api<T>(
  action: string,
  data: Record<string, unknown> = {}
): Promise<T> {
  if (!supabase) throw new Error('Koneksi Supabase belum dikonfigurasi.');
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) throw new Error(messages.AUTH_REQUIRED);
  let response: Response;
  try {
    response = await fetch(functionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: `Bearer ${session.session.access_token}`
      },
      body: JSON.stringify({ action, data })
    });
  } catch {
    throw new Error(
      'Koneksi sempat terputus. Jawaban Anda aman tersimpan di perangkat ini dan akan dikirim ulang otomatis.'
    );
  }
  const text = await response.text();
  let body: { error?: string; data?: unknown } = {};
  try {
    body = text ? (JSON.parse(text) as { error?: string; data?: unknown }) : {};
  } catch {
    body = {};
  }
  if (!response.ok)
    throw new Error(
      (body.error && messages[body.error]) ||
        `Permintaan belum berhasil (${body.error || response.status}).`
    );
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
