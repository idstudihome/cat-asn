import type { PromoConfig2027, SalesPackage2027, TrialTrackId } from '../types';

export interface PublicCatalogSnapshot {
  version: number;
  updatedAt: string;
  salesPackages: SalesPackage2027[];
  promoConfig: Partial<PromoConfig2027>;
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

export function isSafeCatalogImageUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  const val = raw.trim();
  if (!val) return true;
  if (val.length > MAX_QRIS_DATA_URL_LENGTH) return false;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  if (/^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,[a-z0-9+/=\s]+$/i.test(val)) {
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
    const qrisUrl = isSafeCatalogImageUrl(p.qrisImageUrl) ? p.qrisImageUrl.trim() : '';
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
  if (isSafeCatalogImageUrl(rawPromo.qrisImageUrl)) {
    promoConfig.qrisImageUrl = rawPromo.qrisImageUrl.trim();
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

  return {
    version: 1,
    updatedAt:
      typeof obj.updatedAt === 'string' && !Number.isNaN(Date.parse(obj.updatedAt))
        ? obj.updatedAt
        : new Date().toISOString(),
    salesPackages,
    promoConfig
  };
}

export async function fetchRemotePublicCatalog(): Promise<PublicCatalogSnapshot | null> {
  if (typeof fetch !== 'function') return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch('/api/public-catalog', {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal
    });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const body = (await res.json()) as { catalog?: unknown };
    if (!body || !body.catalog) return null;
    return sanitizePublicCatalogPayload(body.catalog);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function pushRemotePublicCatalog(params: {
  salesPackages: SalesPackage2027[];
  promoConfig: Partial<PromoConfig2027>;
}): Promise<boolean> {
  if (typeof fetch !== 'function') return false;
  const payload = sanitizePublicCatalogPayload({
    version: 1,
    updatedAt: new Date().toISOString(),
    salesPackages: params.salesPackages,
    promoConfig: params.promoConfig
  });
  if (!payload) return false;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch('/api/public-catalog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
