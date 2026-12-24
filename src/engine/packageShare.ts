import type { SalesPackage2027 } from '../types';

export const PACKAGE_SHARE_STORAGE_KEY = 'cat_pkg_share_counts_v1';

interface ShareCountStoreV1 {
  schemaVersion: 1;
  extras: Record<string, number>;
}

/**
 * Nilai awal jumlah share organik (rentang 700–3.500) per bidang paket,
 * diurutkan dari bidang dengan peminat terbesar hingga spesifik.
 */
export const PACKAGE_BASE_SHARE_COUNTS: Record<string, number> = {
  'pkg-01': 3428, // SKD CPNS 2026/2027 (paling tinggi)
  'pkg-02': 2684, // Lengkap Guru
  'pkg-03': 2196, // Lengkap Nakes
  'pkg-04': 1547, // PPPK Teknis & Operasional
  'pkg-06': 1263, // Sekolah Kedinasan 2027
  'pkg-05': 784 // UKOM Nakes CBT
};

function resolveShareBucketKey(
  pkg: Partial<Pick<SalesPackage2027, 'id' | 'packageCode' | 'trackType'>>
): string {
  const idKey = String(pkg.id || '').trim().toLowerCase();
  if (idKey && idKey in PACKAGE_BASE_SHARE_COUNTS) return idKey;

  switch (String(pkg.packageCode || '').toUpperCase()) {
    case 'PKG-01':
      return 'pkg-01';
    case 'PKG-02':
      return 'pkg-02';
    case 'PKG-03':
      return 'pkg-03';
    case 'PKG-04':
      return 'pkg-04';
    case 'PKG-05':
      return 'pkg-05';
    case 'PKG-06':
      return 'pkg-06';
    default:
      break;
  }

  switch (pkg.trackType) {
    case 'cpns_teknis':
      return 'pkg-01';
    case 'pppk_guru_bidang':
      return 'pkg-02';
    case 'pppk_nakes':
      return 'pkg-03';
    case 'non_guru':
      return 'pkg-04';
    case 'kedinasan':
      return 'pkg-06';
    case 'ukom_nakes':
      return 'pkg-05';
    default:
      return idKey || 'pkg-01';
  }
}

export function getBasePackageShareCount(
  pkg: Partial<Pick<SalesPackage2027, 'id' | 'packageCode' | 'trackType'>>
): number {
  const key = resolveShareBucketKey(pkg);
  const direct = PACKAGE_BASE_SHARE_COUNTS[key];
  if (Number.isFinite(direct)) return direct;

  // Fallback deterministik dalam rentang 720–1180 untuk paket kustom baru
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return 720 + (hash % 461);
}

function readShareStore(): ShareCountStoreV1 {
  const empty: ShareCountStoreV1 = { schemaVersion: 1, extras: {} };
  if (typeof window === 'undefined') return empty;
  try {
    const raw = window.localStorage?.getItem(PACKAGE_SHARE_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<ShareCountStoreV1>;
    if (!parsed || typeof parsed !== 'object' || typeof parsed.extras !== 'object' || !parsed.extras) {
      return empty;
    }
    const cleanExtras: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed.extras)) {
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
        cleanExtras[k] = Math.min(100_000, Math.floor(v));
      }
    }
    return { schemaVersion: 1, extras: cleanExtras };
  } catch {
    return empty;
  }
}

function writeShareStore(store: ShareCountStoreV1): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage?.setItem(PACKAGE_SHARE_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Abaikan jika storage penuh atau diblokir mode privat
  }
}

export function getPackageShareCount(
  pkg: Partial<Pick<SalesPackage2027, 'id' | 'packageCode' | 'trackType'>>
): number {
  const key = String(pkg.id || resolveShareBucketKey(pkg)).trim().toLowerCase();
  const base = getBasePackageShareCount(pkg);
  const store = readShareStore();
  return base + (store.extras[key] || 0);
}

export function recordPackageShare(
  pkg: Partial<Pick<SalesPackage2027, 'id' | 'packageCode' | 'trackType'>>
): number {
  const key = String(pkg.id || resolveShareBucketKey(pkg)).trim().toLowerCase();
  const store = readShareStore();
  store.extras[key] = (store.extras[key] || 0) + 1;
  writeShareStore(store);
  return getBasePackageShareCount(pkg) + store.extras[key];
}

export function formatShareCountId(count: number): string {
  const safe = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  return safe.toLocaleString('id-ID');
}

export function buildPackageSharePayload(
  pkg: Pick<SalesPackage2027, 'id' | 'title' | 'subtitle' | 'cardSummary'>,
  origin?: string
): { title: string; text: string; url: string } {
  const fallbackOrigin = 'https://cat.siapasn.id';
  const rawOrigin =
    origin ||
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : fallbackOrigin);
  const safeOrigin = /^https?:\/\//i.test(rawOrigin) ? rawOrigin : fallbackOrigin;
  const url = `${safeOrigin}/#paket-belajar`;
  const summary = (pkg.cardSummary || pkg.subtitle || '').trim();
  const text = summary
    ? `Rekomendasi latihan CAT BKN: ${pkg.title} — ${summary}`
    : `Rekomendasi latihan CAT BKN: ${pkg.title}`;
  return {
    title: `${pkg.title} · CAT Siap ASN`,
    text,
    url
  };
}

export interface SharePackageResult {
  status: 'shared' | 'copied' | 'cancelled';
  count: number;
  message: string;
}

export async function sharePackageLink(
  pkg: Pick<SalesPackage2027, 'id' | 'packageCode' | 'trackType' | 'title' | 'subtitle' | 'cardSummary'>
): Promise<SharePackageResult> {
  const payload = buildPackageSharePayload(pkg);
  const nav = typeof navigator !== 'undefined' ? navigator : undefined;

  // 1. Native Web Share API (mobile & browser modern)
  if (nav && typeof nav.share === 'function') {
    try {
      await nav.share(payload);
      const nextCount = recordPackageShare(pkg);
      return {
        status: 'shared',
        count: nextCount,
        message: `Terima kasih sudah berbagi! Kini ${formatShareCountId(nextCount)} kali dibagikan.`
      };
    } catch (err) {
      const errName = err instanceof Error ? err.name : '';
      if (errName === 'AbortError') {
        const current = getPackageShareCount(pkg);
        return {
          status: 'cancelled',
          count: current,
          message: ''
        };
      }
      // Fallback ke clipboard bila native share gagal
    }
  }

  // 2. Clipboard API
  const copyText = `${payload.text}\n${payload.url}`;
  let copied = false;
  if (nav?.clipboard && typeof nav.clipboard.writeText === 'function') {
    try {
      await nav.clipboard.writeText(copyText);
      copied = true;
    } catch {
      copied = false;
    }
  }

  // 3. Fallback textarea copy untuk iframe/HTTP lama
  if (!copied && typeof document !== 'undefined') {
    try {
      const ta = document.createElement('textarea');
      ta.value = copyText;
      ta.setAttribute('readonly', 'true');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = Boolean(document.execCommand?.('copy'));
      document.body.removeChild(ta);
    } catch {
      copied = false;
    }
  }

  const nextCount = recordPackageShare(pkg);
  return {
    status: 'copied',
    count: nextCount,
    message: copied
      ? `Tautan paket disalin! Terima kasih ikut membagikan (${formatShareCountId(nextCount)} share).`
      : `Siap dibagikan! Total ${formatShareCountId(nextCount)} peserta ikut menyebarkan paket ini.`
  };
}
