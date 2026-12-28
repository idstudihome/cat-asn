import type {
  HeroSlideConfig,
  PromoConfig2027,
  PublicContent2027,
  PurchaseNoticeItem,
  PurchaseNoticeMode,
  SalesPackage2027,
  Testimonial2027,
  TrialTrackId
} from '../types';
import { isPrivateSeoPath } from './seoCatalog';
import {
  sanitizePurchaseNoticeMode,
  sanitizePurchaseNotices
} from './purchaseNotices';

export const PUBLIC_CATALOG_SSE_PATH = '/api/public-catalog/stream';

export function isPublicSeoStaticPath(pathname: string): boolean {
  const clean =
    String(pathname || '/')
      .split('?')[0]
      .split('#')[0]
      .replace(/\/+$/, '') || '/';
  const lower = clean.toLowerCase();
  if (lower === '/' || lower === '/index.html') return false;
  if (isPrivateSeoPath(lower)) return false;
  return true;
}

export function shouldOpenPublicCatalogEventSource(
  pathname?: string,
  envOverride?: {
    isDev?: boolean;
    isProd?: boolean;
    hostname?: string;
    hasEventSource?: boolean;
  }
): boolean {
  const hasEventSource = envOverride?.hasEventSource ?? typeof EventSource === 'function';
  if (!hasEventSource) return false;

  const activePath =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  if (isPublicSeoStaticPath(activePath)) return false;

  const hostname =
    envOverride?.hostname ?? (typeof window !== 'undefined' ? window.location.hostname : '');
  if (
    /(^|\.)studihome\.id$/i.test(hostname) ||
    /\.pages\.dev$/i.test(hostname)
  ) {
    return false;
  }

  const isProd = envOverride?.isProd ?? Boolean(import.meta.env.PROD);
  const isDev = envOverride?.isDev ?? Boolean(import.meta.env.DEV);
  if (isProd || !isDev) return false;

  return true;
}

export interface PublicCatalogFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PublicCatalogPassingGradeItem {
  id: string;
  trackLabel: string;
  summary: string;
  legalBasis?: string;
}

export interface PublicCatalogSnapshot {
  version: number;
  revision?: number;
  updatedAt: string;
  salesPackages: SalesPackage2027[];
  promoConfig: Partial<PromoConfig2027>;
  publicContent?: Partial<PublicContent2027>;
  heroSlides?: HeroSlideConfig[];
  testimonials?: Testimonial2027[];
  faqItems?: PublicCatalogFaqItem[];
  passingGradeInfo?: PublicCatalogPassingGradeItem[];
  purchaseNotices?: PurchaseNoticeItem[];
  purchaseNoticeMode?: PurchaseNoticeMode;
  realPurchaseNotices?: PurchaseNoticeItem[];
}

export interface PushCatalogResult {
  ok: boolean;
  status?: number;
  code?: string;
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

export const MAX_QRIS_DATA_URL_LENGTH = 550_000;
export const MAX_PUBLIC_CATALOG_BYTES = 2_000_000;
// Raster images only — SVG data URLs are blocked to prevent embedded script XSS.
const SAFE_DATA_IMAGE_RE = /^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i;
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
  if (/^data:image\/svg\+xml/i.test(val)) return false;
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

export function isSafeHeroAssetUrl(raw: unknown): boolean {
  if (typeof raw !== 'string') return false;
  const val = normalizeCatalogImageUrl(raw);
  if (!val || val.length > MAX_QRIS_DATA_URL_LENGTH) return false;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  if (/^data:image\/svg\+xml/i.test(val)) return false;
  if (SAFE_DATA_IMAGE_RE.test(val)) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function clampString(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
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

export function diagnoseCatalogSyncError(params: {
  code?: string;
  status?: number;
  message?: string;
}): string {
  const code = String(params.code || '').toUpperCase();
  const msg = String(params.message || '');
  const status = params.status;

  if (code === 'MIGRATION_REQUIRED' || /MIGRATION_REQUIRED|PGRST202|42883|42P01|cat_public_catalog_rpc/i.test(`${code} ${msg}`)) {
    return 'Tabel/RPC katalog publik belum terpasang di Supabase. Jalankan install/sql/18-public-catalog.sql di SQL Editor lalu deploy ulang Edge Function cat-api.';
  }
  if (code === 'UNKNOWN_ACTION' || /UNKNOWN_ACTION/i.test(`${code} ${msg}`)) {
    return 'Edge Function cat-api di server belum versi terbaru. Deploy ulang install/functions/index.ts dan pastikan migrasi install/sql/18-public-catalog.sql sudah dijalankan.';
  }
  if (code === 'PAYLOAD_TOO_LARGE' || code === 'BODY_TOO_LARGE' || status === 413 || /PAYLOAD_TOO_LARGE|BODY_TOO_LARGE|INVALID_BATCH/i.test(`${code} ${msg}`)) {
    return 'Ukuran data/gambar QRIS terlalu besar untuk dikirim ke server. Gunakan gambar lebih kecil (PNG/JPG/WebP) atau tautan HTTPS langsung.';
  }
  if (code === 'INVALID_PRICE_RANGE' || /INVALID_PRICE_RANGE/i.test(`${code} ${msg}`)) {
    return 'Harga promo tidak boleh lebih besar dari harga normal. Periksa kembali nominal harga paket.';
  }
  if (code === 'AUTH_REQUIRED' || code === 'SESSION_REVOKED_OTHER_DEVICE' || status === 401 || /AUTH_REQUIRED|Sesi login berakhir/i.test(`${code} ${msg}`)) {
    return 'Sesi Admin sudah berakhir atau masuk dari perangkat lain. Silakan login ulang dengan akun Admin.';
  }
  if (code === 'FORBIDDEN' || code === 'ORIGIN_NOT_ALLOWED' || status === 403 || /FORBIDDEN|ORIGIN_NOT_ALLOWED/i.test(`${code} ${msg}`)) {
    return 'Server menolak akses simpan (403). Pastikan akun Anda memiliki role owner/admin aktif dan domain website terdaftar di ALLOWED_ORIGINS.';
  }
  if (code === 'DB_TIMEOUT' || status === 504 || /DB_TIMEOUT|57014/i.test(`${code} ${msg}`)) {
    return 'Koneksi ke database server melebihi batas waktu (504). Tunggu sebentar lalu klik Coba Sinkronkan Ulang.';
  }
  if (code === 'SUPABASE_NOT_CONFIGURED' || status === 503) {
    return 'Penyimpanan katalog publik server belum siap (503). Periksa konfigurasi Supabase serta jalankan migrasi SQL 18 & deploy ulang cat-api.';
  }
  if (code === 'INVALID_CATALOG_PAYLOAD' || status === 422) {
    return 'Format data paket, teks publik, atau tautan gambar QRIS ditolak validasi server (422).';
  }
  if (code === 'UPSTREAM_UNREACHABLE' || status === 502) {
    return 'Server database Supabase sementara tidak terjangkau (502). Periksa koneksi lalu klik Coba Sinkronkan Ulang.';
  }
  if (code === 'SERVER_ERROR' || status === 500 || /SERVER_ERROR/i.test(`${code} ${msg}`)) {
    return 'Server database mengembalikan SERVER_ERROR (500). Kemungkinan migrasi install/sql/18-public-catalog.sql belum dijalankan atau Edge Function cat-api belum di-deploy ulang.';
  }
  return msg || `Gagal menyinkronkan ke server publik${code ? ` (${code})` : ''}.`;
}

function sanitizePublicContent(raw: unknown): Partial<PublicContent2027> | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const c = raw as Record<string, unknown>;
  const out: Partial<PublicContent2027> = {};
  const setStr = (key: keyof PublicContent2027, maxLen: number) => {
    const val = clampString(c[key], maxLen);
    if (val) out[key] = val;
  };
  setStr('pageEyebrow', 180);
  setStr('pageHeadline', 160);
  setStr('pageSubheadline', 360);
  setStr('heroBadge', 60);
  setStr('heroTitle', 220);
  setStr('heroDescription', 400);
  setStr('heroFootnote', 240);
  setStr('heroTargetScore', 40);
  const wa = clampString(c.whatsappAdmin, 32).replace(/[^0-9]/g, '');
  if (wa.length >= 8) out.whatsappAdmin = wa;
  return Object.keys(out).length > 0 ? out : undefined;
}

function sanitizeHeroSlides(raw: unknown): HeroSlideConfig[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined;
  const out: HeroSlideConfig[] = [];
  for (let i = 0; i < raw.length && out.length < 12; i += 1) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const s = item as Record<string, unknown>;
    const signatureName = clampString(s.signatureName, 80);
    const quote = clampString(s.quote, 420);
    if (!signatureName || !quote) continue;
    const id = clampString(s.id, 60).toLowerCase().replace(/[^a-z0-9_-]/g, '') || `alumni-${i + 1}`;
    const rawImg = normalizeCatalogImageUrl(s.imageSrc);
    const imageSrc = isSafeHeroAssetUrl(rawImg) ? rawImg : '';
    const autoInitials = signatureName
      .split(/\s+/)
      .map(part => part[0] || '')
      .join('')
      .slice(0, 3)
      .toUpperCase();
    out.push({
      id,
      signatureName,
      initials: (clampString(s.initials, 3).toUpperCase() || autoInitials || 'ASN').slice(0, 3),
      quote,
      packageId: clampString(s.packageId, 80).toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'pkg-01',
      ctaLabel: clampString(s.ctaLabel, 60) || 'Lihat Paket',
      uniformAlt: clampString(s.uniformAlt, 180) || `Potret ${signatureName}`,
      imageSrc
    });
  }
  return out.length > 0 ? out : undefined;
}

function sanitizeTestimonials(raw: unknown): Testimonial2027[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined;
  const out: Testimonial2027[] = [];
  for (let i = 0; i < raw.length && out.length < 40; i += 1) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const t = item as Record<string, unknown>;
    const name = clampString(t.name, 120);
    const text = clampString(t.text, 420);
    if (!name || !text) continue;
    const id = clampString(t.id, 60).replace(/[^a-zA-Z0-9_-]/g, '') || `testi-${i + 1}`;
    out.push({ id, name, text });
  }
  return out.length > 0 ? out : undefined;
}

function sanitizeFaqItems(raw: unknown): PublicCatalogFaqItem[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined;
  const out: PublicCatalogFaqItem[] = [];
  for (let i = 0; i < raw.length && out.length < 24; i += 1) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const f = item as Record<string, unknown>;
    const question = clampString(f.question, 220);
    const answer = clampString(f.answer, 600);
    if (!question || !answer) continue;
    const id = clampString(f.id, 60).toLowerCase().replace(/[^a-z0-9_-]/g, '') || `faq-${i + 1}`;
    out.push({ id, question, answer });
  }
  return out.length > 0 ? out : undefined;
}

function sanitizePassingGradeInfo(raw: unknown): PublicCatalogPassingGradeItem[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined;
  const out: PublicCatalogPassingGradeItem[] = [];
  for (let i = 0; i < raw.length && out.length < 20; i += 1) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const g = item as Record<string, unknown>;
    const trackLabel = clampString(g.trackLabel, 120);
    const summary = clampString(g.summary, 400);
    if (!trackLabel || !summary) continue;
    const id = clampString(g.id, 60).toLowerCase().replace(/[^a-z0-9_-]/g, '') || `pg-${i + 1}`;
    const legalBasis = clampString(g.legalBasis, 160);
    out.push(legalBasis ? { id, trackLabel, summary, legalBasis } : { id, trackLabel, summary });
  }
  return out.length > 0 ? out : undefined;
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
    const cap = promoConfig.originalPrice ?? salesPackages[0].originalPrice;
    promoConfig.discountPrice = Math.min(cap, clampPositiveInt(rawPromo.discountPrice, salesPackages[0].discountPrice));
  }
  if (Number.isFinite(Number(rawPromo.quotaRemaining)) && Number(rawPromo.quotaRemaining) >= 1) {
    promoConfig.quotaRemaining = Math.max(1, Math.min(999, Math.round(Number(rawPromo.quotaRemaining))));
  }

  const publicContent = sanitizePublicContent(obj.publicContent);
  const heroSlides = sanitizeHeroSlides(obj.heroSlides);
  const testimonials = sanitizeTestimonials(obj.testimonials);
  const faqItems = sanitizeFaqItems(obj.faqItems);
  const passingGradeInfo = sanitizePassingGradeInfo(obj.passingGradeInfo);
  const purchaseNotices = sanitizePurchaseNotices(obj.purchaseNotices);
  const purchaseNoticeMode =
    obj.purchaseNoticeMode !== undefined
      ? sanitizePurchaseNoticeMode(obj.purchaseNoticeMode)
      : undefined;
  const realPurchaseNotices = Array.isArray(obj.realPurchaseNotices)
    ? (sanitizePurchaseNotices(obj.realPurchaseNotices) ?? [])
    : undefined;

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
    promoConfig,
    ...(publicContent ? { publicContent } : {}),
    ...(heroSlides ? { heroSlides } : {}),
    ...(testimonials ? { testimonials } : {}),
    ...(faqItems ? { faqItems } : {}),
    ...(passingGradeInfo ? { passingGradeInfo } : {}),
    ...(purchaseNotices ? { purchaseNotices } : {}),
    ...(purchaseNoticeMode ? { purchaseNoticeMode } : {}),
    ...(realPurchaseNotices !== undefined ? { realPurchaseNotices } : {})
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
  promoConfig: Partial<PromoConfig2027>,
  extras?: {
    publicContent?: Partial<PublicContent2027>;
    heroSlides?: HeroSlideConfig[];
    testimonials?: Testimonial2027[];
    faqItems?: PublicCatalogFaqItem[];
    purchaseNotices?: PurchaseNoticeItem[];
    purchaseNoticeMode?: PurchaseNoticeMode;
    realPurchaseNotices?: PurchaseNoticeItem[];
  }
): string {
  return JSON.stringify({
    packages: salesPackages.map(canonicalPackageDigest),
    merchantName: (promoConfig.merchantName || '').trim(),
    nmid: (promoConfig.nmid || '').trim(),
    whatsappNumber: (promoConfig.whatsappNumber || '').replace(/[^0-9]/g, ''),
    promoQris: normalizeCatalogImageUrl(promoConfig.qrisImageUrl || ''),
    originalPrice: Math.round(Number(promoConfig.originalPrice) || 0),
    discountPrice: Math.round(Number(promoConfig.discountPrice) || 0),
    quotaRemaining: Math.round(Number(promoConfig.quotaRemaining) || 0),
    ...(extras?.publicContent ? { publicContent: extras.publicContent } : {}),
    ...(extras?.heroSlides ? { heroSlides: extras.heroSlides } : {}),
    ...(extras?.testimonials ? { testimonials: extras.testimonials } : {}),
    ...(extras?.faqItems ? { faqItems: extras.faqItems } : {}),
    ...(extras?.purchaseNotices ? { purchaseNotices: extras.purchaseNotices } : {}),
    ...(extras?.purchaseNoticeMode ? { purchaseNoticeMode: extras.purchaseNoticeMode } : {}),
    ...(extras?.realPurchaseNotices ? { realPurchaseNotices: extras.realPurchaseNotices } : {})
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
  publicContent?: Partial<PublicContent2027>;
  heroSlides?: HeroSlideConfig[];
  testimonials?: Testimonial2027[];
  faqItems?: PublicCatalogFaqItem[];
  passingGradeInfo?: PublicCatalogPassingGradeItem[];
  purchaseNotices?: PurchaseNoticeItem[];
  purchaseNoticeMode?: PurchaseNoticeMode;
  realPurchaseNotices?: PurchaseNoticeItem[];
  authHeaders?: Record<string, string>;
}): Promise<PushCatalogResult> {
  if (typeof fetch !== 'function') {
    return {
      ok: false,
      code: 'NETWORK_UNAVAILABLE',
      error: 'Koneksi jaringan tidak tersedia di lingkungan ini.'
    };
  }
  const payload = sanitizePublicCatalogPayload({
    version: 1,
    updatedAt: new Date().toISOString(),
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
  });
  if (!payload) {
    return {
      ok: false,
      code: 'INVALID_CATALOG_PAYLOAD',
      error: 'Data paket atau URL gambar QRIS belum valid.'
    };
  }
  const serialized = JSON.stringify(payload);
  if (serialized.length > MAX_PUBLIC_CATALOG_BYTES) {
    return {
      ok: false,
      status: 413,
      code: 'PAYLOAD_TOO_LARGE',
      error: diagnoseCatalogSyncError({ code: 'PAYLOAD_TOO_LARGE', status: 413 })
    };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 14000);
  try {
    const res = await fetch('/api/public-catalog', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(params.authHeaders || {})
      },
      body: serialized,
      signal: controller.signal
    });
    const contentType = res.headers.get('content-type') || '';
    const json = contentType.includes('application/json')
      ? ((await res.json().catch(() => null)) as {
          ok?: boolean;
          error?: string;
          message?: string;
          catalog?: unknown;
        } | null)
      : null;

    if (!res.ok) {
      const code = json?.error || `HTTP_${res.status}`;
      const errorMsg =
        res.status === 413
          ? diagnoseCatalogSyncError({ code, status: 413 })
          : res.status === 401
            ? 'Sesi Admin berakhir. Silakan login ulang sebelum menyimpan katalog publik (401).'
            : res.status === 403
              ? 'Permintaan sinkronisasi ditolak kebijakan origin atau izin Admin server (403).'
              : res.status === 422
                ? 'Format data paket atau tautan QRIS ditolak server (422).'
                : res.status === 503
                  ? diagnoseCatalogSyncError({ code, status: 503, message: json?.message })
                  : diagnoseCatalogSyncError({ code, status: res.status, message: json?.message });
      return { ok: false, status: res.status, code, error: errorMsg };
    }

    const catalog = json?.catalog ? sanitizePublicCatalogPayload(json.catalog) || payload : payload;
    return { ok: true, status: res.status, catalog };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      code: isAbort ? 'TIMEOUT' : 'NETWORK_ERROR',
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
    const digest = computePublicCatalogDigest(clean.salesPackages, clean.promoConfig, {
      publicContent: clean.publicContent,
      heroSlides: clean.heroSlides,
      testimonials: clean.testimonials,
      faqItems: clean.faqItems,
      purchaseNotices: clean.purchaseNotices,
      purchaseNoticeMode: clean.purchaseNoticeMode,
      realPurchaseNotices: clean.realPurchaseNotices
    });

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

  // Primary realtime push channel: Server-Sent Events (SSE) — dev/SSE-capable non-SEO routes only
  let probeController: AbortController | null = null;
  if (shouldOpenPublicCatalogEventSource()) {
    probeController = new AbortController();
    const activeProbe = probeController;
    void fetch(PUBLIC_CATALOG_SSE_PATH, {
      method: 'GET',
      headers: { Accept: 'text/event-stream' },
      cache: 'no-store',
      signal: activeProbe.signal
    })
      .then(res => {
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        // Close probe stream immediately after reading response headers
        activeProbe.abort();
        if (disposed || !res.ok || !contentType.includes('text/event-stream')) {
          return;
        }
        try {
          es = new EventSource(PUBLIC_CATALOG_SSE_PATH);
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
            if (es && es.readyState === EventSource.CLOSED) {
              try {
                es.close();
              } catch {
                // Ignore already closed stream
              }
              es = null;
            }
          };
        } catch {
          es = null;
        }
      })
      .catch(() => {
        // Endpoint SSE tidak tersedia; gunakan polling /api/public-catalog + BroadcastChannel/storage
      });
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
    if (probeController) {
      try {
        probeController.abort();
      } catch {
        // Ignore abort error
      }
      probeController = null;
    }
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
