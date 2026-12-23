import type { PromoConfig2027, SalesPackage2027, TrialTrackId } from '../types';

export interface PublicCatalogSnapshot {
  version: number;
  revision?: number;
  updatedAt: string;
  salesPackages: SalesPackage2027[];
  promoConfig: Partial<PromoConfig2027>;
}

export interface PushCatalogResult {
  ok: boolean;
  status?: number;
  error?: string;
  catalog?: PublicCatalogSnapshot;
}

const VALID_TRACKS = new Set<TrialTrackId>([
  'CPNS_UMUM',
  'PPPK_GURU',
  'PPPK_NAKES',
  'PPPK_NONGURU_TEKNIS'
]);

const VALID_TRACK_TYPES = new Set<SalesPackage2027['trackType']>([
  'cpns_teknis',
  'pppk_guru_bidang',
  'pppk_nakes',
  'non_guru',
  'ukom_nakes',
  'kedinasan'
]);

const MAX_QRIS_DATA_URL_LENGTH = 1_200_000;
const SAFE_DATA_IMAGE_RE = /^data:image\/(png|jpeg|jpg|webp|gif|avif|svg\+xml);base64,[a-z0-9+/=\s]+$/i;
const GOOGLE_DRIVE_FILE_RE = /^https?:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})(?:\/|$|\?)/i;
const GOOGLE_DRIVE_ID_RE = /^https?:\/\/drive\.google\.com\/(?:open|uc|thumbnail)\?[^#]*\bid=([a-zA-Z0-9_-]{10,})/i;
const DROPBOX_RE = /^https?:\/\/(?:www\.)?dropbox\.com\/(s|scl\/fi)\/([^?#]+)(?:\?([^#]*))?/i;

export function normalizeCatalogImageUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';

  // Convert common Google Drive share links into direct image URLs
  const gdFileMatch = trimmed.match(GOOGLE_DRIVE_FILE_RE);
  if (gdFileMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${gdFileMatch[1]}`;
  }
  const gdIdMatch = trimmed.match(GOOGLE_DRIVE_ID_RE);
  if (gdIdMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${gdIdMatch[1]}`;
  }

  // Convert Dropbox share links (?dl=0 -> ?raw=1)
  const dbMatch = trimmed.match(DROPBOX_RE);
  if (dbMatch?.[1] && dbMatch?.[2]) {
    const params = new URLSearchParams(dbMatch[3] || '');
    params.delete('dl');
    params.set('raw', '1');
    return `https://www.dropbox.com/${dbMatch[1]}/${dbMatch[2]}?${params.toString()}`;
  }

  return trimmed;
}

export function isGoogleDriveOrShareUrl(raw: unknown): boolean {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  return GOOGLE_DRIVE_FILE_RE.test(trimmed) || GOOGLE_DRIVE_ID_RE.test(trimmed) || DROPBOX_RE.test(trimmed);
}

export function isSafeCatalogImageUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  const val = normalizeCatalogImageUrl(raw);
  if (!val) return true;
  if (val.length > MAX_QRIS_DATA_URL_LENGTH) return false;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  if (SAFE_DATA_IMAGE_RE.test(val)) {
    return true;
  }
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function clampString(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function clampStringArray(raw: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (const item of raw) {
    if (out.length >= maxItems) break;
    const clean = clampString(item, maxLen);
    if (clean) out.push(clean);
  }
  return out;
}

function clampPositiveInt(raw: unknown, fallback: number, min = 1000, max = 50_000_000): number {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n < min) return fallback;
  return Math.min(max, n);
}

export function sanitizePublicCatalogPayload(raw: unknown): PublicCatalogSnapshot | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const rawPackages = Array.isArray(obj.salesPackages) ? obj.salesPackages : [];
  if (rawPackages.length === 0 || rawPackages.length > 40) return null;

  const seenIds = new Set<string>();
  const salesPackages: SalesPackage2027[] = [];

  for (const item of rawPackages) {
    if (!item || typeof item !== 'object') continue;
    const p = item as Record<string, unknown>;
    const id = clampString(p.id, 80).toLowerCase().replace(/[^a-z0-9_-]/g, '');
    if (id.length < 2 || seenIds.has(id)) continue;
    seenIds.add(id);

    const title = clampString(p.title, 140);
    if (!title) continue;

    const origPrice = clampPositiveInt(p.originalPrice, 129000);
    const discPrice = Math.min(origPrice, clampPositiveInt(p.discountPrice, 49000));
    const trackTypeRaw = clampString(p.trackType, 32) as SalesPackage2027['trackType'];
    const trackType = VALID_TRACK_TYPES.has(trackTypeRaw) ? trackTypeRaw : 'cpns_teknis';
    const bankTrackRaw = clampString(p.bankTrackId, 32) as TrialTrackId;
    const bankTrackId = VALID_TRACKS.has(bankTrackRaw) ? bankTrackRaw : 'CPNS_UMUM';
    const demoTrackRaw = clampString(p.demoTrackId, 32) as TrialTrackId;
    const demoTrackId = VALID_TRACKS.has(demoTrackRaw) ? demoTrackRaw : bankTrackId;
    const normalizedQris = normalizeCatalogImageUrl(p.qrisImageUrl);
    const qrisUrl = isSafeCatalogImageUrl(normalizedQris) ? normalizedQris : '';
    const subtitle = clampString(p.subtitle, 400) || `Paket latihan & tryout ${title}.`;
    const cardSummary = clampString(p.cardSummary, 300) || subtitle;

    const sanitizedPkg: SalesPackage2027 = {
      id,
      trackType,
      badge: clampString(p.badge, 60) || 'Paket',
      title,
      subtitle,
      cardSummary,
      targetFields: clampString(p.targetFields, 240) || 'Seluruh Formasi ASN',
      originalPrice: origPrice,
      discountPrice: discPrice,
      promoPrice: discPrice,
      qrisImageUrl: qrisUrl,
      questionCountLabel: clampString(p.questionCountLabel, 140),
      passingGradeSummary: clampString(p.passingGradeSummary, 240),
      bestStrategy: clampString(p.bestStrategy, 280),
      formationResearch2027: clampString(p.formationResearch2027, 280),
      folderSubtracks: clampStringArray(p.folderSubtracks, 12, 100),
      features: clampStringArray(p.features, 16, 180),
      bankTrackId,
      demoTrackId,
      regulationLabel: clampString(p.regulationLabel, 200),
      examPackageIds: clampStringArray(p.examPackageIds, 60, 80)
    };

    const pkgCode = clampString(p.packageCode, 16);
    if (pkgCode) {
      sanitizedPkg.packageCode = pkgCode as SalesPackage2027['packageCode'];
    }
    salesPackages.push(sanitizedPkg);
  }

  if (salesPackages.length === 0) return null;

  const rawPromo =
    obj.promoConfig && typeof obj.promoConfig === 'object'
      ? (obj.promoConfig as Record<string, unknown>)
      : {};

  const promoConfig: Partial<PromoConfig2027> = {};
  const merchantName = clampString(rawPromo.merchantName, 120);
  const nmid = clampString(rawPromo.nmid, 60);
  const whatsappNumber = clampString(rawPromo.whatsappNumber, 32).replace(/[^0-9]/g, '');
  if (merchantName) promoConfig.merchantName = merchantName;
  if (nmid) promoConfig.nmid = nmid;
  if (whatsappNumber.length >= 8) promoConfig.whatsappNumber = whatsappNumber;
  const normalizedPromoQris = normalizeCatalogImageUrl(rawPromo.qrisImageUrl);
  if (typeof rawPromo.qrisImageUrl === 'string' && isSafeCatalogImageUrl(normalizedPromoQris)) {
    promoConfig.qrisImageUrl = normalizedPromoQris;
  }
  if (Number.isFinite(Number(rawPromo.originalPrice)) && Number(rawPromo.originalPrice) >= 1000) {
    promoConfig.originalPrice = clampPositiveInt(rawPromo.originalPrice, salesPackages[0].originalPrice);
  }
  if (Number.isFinite(Number(rawPromo.discountPrice)) && Number(rawPromo.discountPrice) >= 1000) {
    promoConfig.discountPrice = clampPositiveInt(rawPromo.discountPrice, salesPackages[0].discountPrice);
  }
  if (Number.isFinite(Number(rawPromo.quotaRemaining)) && Number(rawPromo.quotaRemaining) >= 1) {
    promoConfig.quotaRemaining = Math.max(1, Math.min(999, Math.round(Number(rawPromo.quotaRemaining))));
  }

  const rawRevision = Number(obj.revision);
  const revision = Number.isFinite(rawRevision) && rawRevision >= 1 ? Math.floor(rawRevision) : undefined;

  return {
    version: 1,
    ...(revision ? { revision } : {}),
    updatedAt:
      typeof obj.updatedAt === 'string' && !Number.isNaN(Date.parse(obj.updatedAt))
        ? obj.updatedAt
        : new Date().toISOString(),
    salesPackages,
    promoConfig
  };
}

export function canonicalPackageDigest(pkg: Partial<SalesPackage2027>): string {
  const normalizedQris = normalizeCatalogImageUrl(pkg.qrisImageUrl || '');
  return JSON.stringify({
    id: pkg.id || '',
    packageCode: pkg.packageCode || '',
    trackType: pkg.trackType || 'cpns_teknis',
    badge: (pkg.badge || '').trim(),
    title: (pkg.title || '').trim(),
    subtitle: (pkg.subtitle || '').trim(),
    cardSummary: (pkg.cardSummary || pkg.subtitle || '').trim(),
    targetFields: (pkg.targetFields || '').trim(),
    originalPrice: Math.round(Number(pkg.originalPrice) || 0),
    discountPrice: Math.round(Number(pkg.discountPrice) || 0),
    qrisImageUrl: normalizedQris,
    bankTrackId: pkg.bankTrackId || 'CPNS_UMUM',
    demoTrackId: pkg.demoTrackId || pkg.bankTrackId || 'CPNS_UMUM',
    regulationLabel: (pkg.regulationLabel || '').trim(),
    examPackageIds: Array.isArray(pkg.examPackageIds) ? pkg.examPackageIds : [],
    features: Array.isArray(pkg.features) ? pkg.features : [],
    folderSubtracks: Array.isArray(pkg.folderSubtracks) ? pkg.folderSubtracks : []
  });
}

export function computePublicCatalogDigest(
  salesPackages: SalesPackage2027[],
  promoConfig: Partial<PromoConfig2027>
): string {
  return JSON.stringify({
    packages: salesPackages.map(canonicalPackageDigest),
    merchantName: (promoConfig.merchantName || '').trim(),
    nmid: (promoConfig.nmid || '').trim(),
    whatsappNumber: (promoConfig.whatsappNumber || '').replace(/[^0-9]/g, ''),
    promoQris: normalizeCatalogImageUrl(promoConfig.qrisImageUrl || ''),
    originalPrice: Math.round(Number(promoConfig.originalPrice) || 0),
    discountPrice: Math.round(Number(promoConfig.discountPrice) || 0),
    quotaRemaining: Math.round(Number(promoConfig.quotaRemaining) || 0)
  });
}

export async function fetchRemotePublicCatalog(options?: {
  fallbackFetcher?: () => Promise<PublicCatalogSnapshot | null>;
}): Promise<PublicCatalogSnapshot | null> {
  if (typeof fetch === 'function') {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch('/api/public-catalog', {
        method: 'GET',
        cache: 'no-store',
        signal: controller.signal
      });
      if (res.ok) {
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const body = (await res.json()) as { catalog?: unknown };
          if (body && body.catalog) {
            const clean = sanitizePublicCatalogPayload(body.catalog);
            if (clean) return clean;
          }
        }
      }
    } catch {
      // Fall through to optional Supabase fallback fetcher
    } finally {
      clearTimeout(timer);
    }
  }
  if (options?.fallbackFetcher) {
    try {
      const fallback = await options.fallbackFetcher();
      if (fallback) return sanitizePublicCatalogPayload(fallback);
    } catch {
      return null;
    }
  }
  return null;
}

export async function pushRemotePublicCatalog(params: {
  salesPackages: SalesPackage2027[];
  promoConfig: Partial<PromoConfig2027>;
  authHeaders?: Record<string, string>;
}): Promise<PushCatalogResult> {
  if (typeof fetch !== 'function') {
    return { ok: false, error: 'Koneksi jaringan tidak tersedia di lingkungan ini.' };
  }
  const payload = sanitizePublicCatalogPayload({
    version: 1,
    updatedAt: new Date().toISOString(),
    salesPackages: params.salesPackages,
    promoConfig: params.promoConfig
  });
  if (!payload) {
    return { ok: false, error: 'Data paket atau URL gambar QRIS belum valid.' };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch('/api/public-catalog', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(params.authHeaders || {})
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const contentType = res.headers.get('content-type') || '';
    const json = contentType.includes('application/json')
      ? ((await res.json().catch(() => null)) as { ok?: boolean; error?: string; catalog?: unknown } | null)
      : null;

    if (!res.ok) {
      const code = json?.error || `HTTP_${res.status}`;
      const errorMsg =
        res.status === 413
          ? 'Ukuran gambar QRIS terlalu besar untuk dikirim ke server. Gunakan gambar lebih kecil atau tautan HTTPS.'
          : res.status === 401
            ? 'Sesi Admin berakhir. Silakan login ulang sebelum menyimpan katalog publik (401).'
            : res.status === 403
              ? 'Permintaan sinkronisasi ditolak kebijakan origin atau izin Admin server (403).'
              : res.status === 422
                ? 'Format data paket atau tautan QRIS ditolak server (422).'
                : res.status === 503
                  ? 'Penyimpanan katalog publik server belum terkonfigurasi (503). Pastikan migrasi SQL 18 & Supabase aktif.'
                  : `Gagal menyinkronkan ke server publik (${code}).`;
      return { ok: false, status: res.status, error: errorMsg };
    }

    const catalog = json?.catalog ? sanitizePublicCatalogPayload(json.catalog) || payload : payload;
    return { ok: true, status: res.status, catalog };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      error: isAbort
        ? 'Sinkronisasi ke server publik timeout. Periksa koneksi lalu coba simpan ulang.'
        : 'Server publik belum terjangkau saat menyimpan perubahan.'
    };
  } finally {
    clearTimeout(timer);
  }
}

export function subscribeRemotePublicCatalog(
  onUpdate: (catalog: PublicCatalogSnapshot) => void,
  options?: {
    pollIntervalMs?: number;
    fallbackFetcher?: () => Promise<PublicCatalogSnapshot | null>;
  }
): () => void {
  if (typeof window === 'undefined') return () => {};

  const pollIntervalMs = Math.max(4000, options?.pollIntervalMs ?? 10000);
  let disposed = false;
  let lastRevision = 0;
  let lastUpdatedMs = 0;
  let lastDigest = '';
  let es: EventSource | null = null;
  let pollTimer: number | null = null;
  let fetchInFlight = false;

  const deliverIfNewer = (raw: unknown) => {
    if (disposed) return;
    const clean = sanitizePublicCatalogPayload(raw);
    if (!clean) return;
    const rev = clean.revision ?? 0;
    const updatedMs = Date.parse(clean.updatedAt) || 0;
    const digest = computePublicCatalogDigest(clean.salesPackages, clean.promoConfig);

    // Ignore stale snapshots when revision or timestamp clearly regresses
    if (rev > 0 && lastRevision > 0 && rev < lastRevision) return;
    if (rev === 0 && lastUpdatedMs > 0 && updatedMs > 0 && updatedMs < lastUpdatedMs) return;
    if (digest === lastDigest && rev <= lastRevision) return;

    lastRevision = Math.max(lastRevision, rev);
    lastUpdatedMs = Math.max(lastUpdatedMs, updatedMs);
    lastDigest = digest;
    onUpdate(clean);
  };

  const pollNow = async () => {
    if (disposed || fetchInFlight) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    fetchInFlight = true;
    try {
      const latest = await fetchRemotePublicCatalog({
        fallbackFetcher: options?.fallbackFetcher
      });
      if (latest) deliverIfNewer(latest);
    } finally {
      fetchInFlight = false;
    }
  };

  // Immediate sync on mount
  void pollNow();

  // Primary realtime push channel: Server-Sent Events (SSE)
  if (typeof EventSource === 'function') {
    try {
      es = new EventSource('/api/public-catalog/stream');
      es.addEventListener('catalog', event => {
        if (disposed) return;
        try {
          const parsed = JSON.parse((event as MessageEvent).data) as { catalog?: unknown };
          if (parsed?.catalog) {
            deliverIfNewer(parsed.catalog);
          }
        } catch {
          // Ignore malformed SSE event payloads
        }
      });
      es.onerror = () => {
        // Browser EventSource reconnects automatically; polling fallback covers buffered proxies.
      };
    } catch {
      es = null;
    }
  }

  const onVisibilityOrFocus = () => {
    if (typeof document === 'undefined' || document.visibilityState === 'visible') {
      void pollNow();
    }
  };
  window.addEventListener('focus', onVisibilityOrFocus);
  document.addEventListener('visibilitychange', onVisibilityOrFocus);
  pollTimer = window.setInterval(() => {
    void pollNow();
  }, pollIntervalMs);

  return () => {
    disposed = true;
    window.removeEventListener('focus', onVisibilityOrFocus);
    document.removeEventListener('visibilitychange', onVisibilityOrFocus);
    if (pollTimer !== null) {
      window.clearInterval(pollTimer);
      pollTimer = null;
    }
    if (es) {
      try {
        es.close();
      } catch {
        // Ignore already closed stream
      }
      es = null;
    }
  };
}
