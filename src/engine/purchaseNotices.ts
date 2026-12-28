import type {
  OrderRecord2027,
  PurchaseNoticeItem,
  PurchaseNoticeMode
} from '../types';

export const DEFAULT_PURCHASE_NOTICE_MODE: PurchaseNoticeMode = 'off';

const VALID_NOTICE_MODES = new Set<PurchaseNoticeMode>([
  'off',
  'real_orders_only',
  'custom_list'
]);

export function sanitizePurchaseNoticeMode(raw: unknown): PurchaseNoticeMode {
  if (typeof raw === 'string' && VALID_NOTICE_MODES.has(raw as PurchaseNoticeMode)) {
    return raw as PurchaseNoticeMode;
  }
  return DEFAULT_PURCHASE_NOTICE_MODE;
}

const PAID_ORDER_STATUSES = new Set(['approved', 'paid', 'active']);

/**
 * Builds anonymized purchase notices strictly from paid/approved/active real orders.
 * Never includes unpaid/pending/rejected orders, emails, or WhatsApp numbers.
 */
export function buildRealOrderPurchaseNotices(
  orders: readonly Partial<OrderRecord2027>[],
  maxItems = 50
): PurchaseNoticeItem[] {
  if (!Array.isArray(orders) || orders.length === 0) return [];
  const cap = Math.max(1, Math.min(MAX_PURCHASE_NOTICES, Math.floor(maxItems)));
  const eligible = orders
    .filter(order => {
      if (!order || typeof order !== 'object') return false;
      const status = String(order.status ?? '').trim().toLowerCase();
      if (!PAID_ORDER_STATUSES.has(status)) return false;
      const name = String(order.buyerName ?? '').trim();
      const pkg = String(order.packageTitle ?? '').trim();
      return name.length > 0 && pkg.length > 0;
    })
    .slice()
    .sort((a, b) => {
      const ta = Date.parse(String(a.createdAt ?? '')) || 0;
      const tb = Date.parse(String(b.createdAt ?? '')) || 0;
      return tb - ta;
    });

  const out: PurchaseNoticeItem[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < eligible.length && out.length < cap; i += 1) {
    const order = eligible[i];
    const buyerName = maskBuyerName(String(order.buyerName ?? ''));
    const packageName = stripControlChars(String(order.packageTitle ?? ''))
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 64);
    if (!buyerName || !packageName) continue;
    // Never leak emails or phone numbers if a buyer entered one as their name
    if (buyerName.includes('@') || /\d{8,}/.test(buyerName.replace(/\D/g, ''))) {
      continue;
    }
    const rawId = stripControlChars(String(order.id ?? ''))
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 32);
    const id = `real-${rawId || String(i + 1).padStart(2, '0')}`;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({ id, buyerName, packageName });
  }
  return out;
}

export const PURCHASE_NOTICE_PACKAGE_OPTIONS: readonly string[] = [
  'SKD CPNS 2027',
  'PPPK Guru 2027',
  'CPNS & PPPK Nakes 2027',
  'PPPK Teknis 2027',
  'UKOM Nakes CBT 2027',
  'Sekolah Kedinasan 2027'
] as const;

export const MAX_PURCHASE_NOTICES = 100;

export type NoticePackageGroup =
  | 'skd'
  | 'guru'
  | 'nakes'
  | 'teknis'
  | 'ukom'
  | 'kedinasan'
  | 'other';

/**
 * 65 default censored Indonesian buyer entries across all 6 packages:
 * - 25 SKD CPNS 2027 (20 awal + 5 acak tambahan)
 * - 13 PPPK Guru 2027 (8 awal + 5 acak tambahan)
 * - 12 CPNS & PPPK Nakes 2027 (7 awal + 5 acak tambahan)
 * - 5  PPPK Teknis 2027
 * - 5  UKOM Nakes CBT 2027
 * - 5  Sekolah Kedinasan 2027
 */
export const DEFAULT_PURCHASE_NOTICES: PurchaseNoticeItem[] = [
  // 20 Pembeli Awal Paket SKD CPNS 2027
  { id: 'pn-01', buyerName: 'Moh. R*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-02', buyerName: 'Suhar*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-03', buyerName: 'Muly*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-04', buyerName: 'H. Syah*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-05', buyerName: 'Tant*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-06', buyerName: 'Ir. Gun*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-07', buyerName: 'Enda*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-08', buyerName: 'Lest*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-09', buyerName: 'Kurn*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-10', buyerName: 'Wahy*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-11', buyerName: 'Syar*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-12', buyerName: 'Rohm*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-13', buyerName: 'Zain*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-14', buyerName: 'Yuli*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-15', buyerName: 'Bamb*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-16', buyerName: 'Dedi*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-17', buyerName: 'Nura*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-18', buyerName: 'Heri*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-19', buyerName: 'Fitr*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-20', buyerName: 'Slam*****', packageName: 'SKD CPNS 2027' },

  // 8 Pembeli Awal Paket PPPK Guru 2027
  { id: 'pn-21', buyerName: 'Hj. Mar*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-22', buyerName: 'Sumi*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-23', buyerName: 'Darm*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-24', buyerName: 'Wida*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-25', buyerName: 'Kart*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-26', buyerName: 'Supa*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-27', buyerName: 'Rohi*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-28', buyerName: 'Uswat*****', packageName: 'PPPK Guru 2027' },

  // 7 Pembeli Awal Paket CPNS & PPPK Nakes 2027
  { id: 'pn-29', buyerName: 'Ns. Irf*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-30', buyerName: 'Bd. Khot*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-31', buyerName: 'Sury*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-32', buyerName: 'Hasn*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-33', buyerName: 'Pram*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-34', buyerName: 'Mift*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-35', buyerName: 'Nuri*****', packageName: 'CPNS & PPPK Nakes 2027' },

  // +5 Tambahan Paket SKD CPNS 2027
  { id: 'pn-36', buyerName: 'Gatot*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-37', buyerName: 'Ngad*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-38', buyerName: 'Hendra*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-39', buyerName: 'Mukh*****', packageName: 'SKD CPNS 2027' },
  { id: 'pn-40', buyerName: 'Tegu*****', packageName: 'SKD CPNS 2027' },

  // +5 Tambahan Paket PPPK Guru 2027
  { id: 'pn-41', buyerName: 'Sugi*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-42', buyerName: 'Jumr*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-43', buyerName: 'Paen*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-44', buyerName: 'Rusm*****', packageName: 'PPPK Guru 2027' },
  { id: 'pn-45', buyerName: 'Anwa*****', packageName: 'PPPK Guru 2027' },

  // +5 Tambahan Paket CPNS & PPPK Nakes 2027
  { id: 'pn-46', buyerName: 'Apt. Han*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-47', buyerName: 'Bd. Marn*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-48', buyerName: 'Drg. Yuk*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-49', buyerName: 'Ns. Fird*****', packageName: 'CPNS & PPPK Nakes 2027' },
  { id: 'pn-50', buyerName: 'Wahid*****', packageName: 'CPNS & PPPK Nakes 2027' },

  // +5 Tambahan Paket PPPK Teknis 2027
  { id: 'pn-51', buyerName: 'Asep*****', packageName: 'PPPK Teknis 2027' },
  { id: 'pn-52', buyerName: 'Dadan*****', packageName: 'PPPK Teknis 2027' },
  { id: 'pn-53', buyerName: 'Lili*****', packageName: 'PPPK Teknis 2027' },
  { id: 'pn-54', buyerName: 'Iwan*****', packageName: 'PPPK Teknis 2027' },
  { id: 'pn-55', buyerName: 'Yaya*****', packageName: 'PPPK Teknis 2027' },

  // +5 Tambahan Paket UKOM Nakes CBT 2027
  { id: 'pn-56', buyerName: 'Ns. Mut*****', packageName: 'UKOM Nakes CBT 2027' },
  { id: 'pn-57', buyerName: 'Bd. Sula*****', packageName: 'UKOM Nakes CBT 2027' },
  { id: 'pn-58', buyerName: 'Apt. Rid*****', packageName: 'UKOM Nakes CBT 2027' },
  { id: 'pn-59', buyerName: 'dr. Hend*****', packageName: 'UKOM Nakes CBT 2027' },
  { id: 'pn-60', buyerName: 'Tars*****', packageName: 'UKOM Nakes CBT 2027' },

  // +5 Tambahan Paket Sekolah Kedinasan 2027
  { id: 'pn-61', buyerName: 'Bayu*****', packageName: 'Sekolah Kedinasan 2027' },
  { id: 'pn-62', buyerName: 'Yoga*****', packageName: 'Sekolah Kedinasan 2027' },
  { id: 'pn-63', buyerName: 'Ardi*****', packageName: 'Sekolah Kedinasan 2027' },
  { id: 'pn-64', buyerName: 'Reni*****', packageName: 'Sekolah Kedinasan 2027' },
  { id: 'pn-65', buyerName: 'Gilang*****', packageName: 'Sekolah Kedinasan 2027' }
];

const LEGACY_35_SIGNATURE = DEFAULT_PURCHASE_NOTICES.slice(0, 35)
  .map(item => `${item.id}:${item.buyerName}:${item.packageName}`)
  .join('|');

/**
 * Detects an unmodified legacy 35-item seed so clients seamlessly upgrade
 * to the expanded 65-item catalog while preserving any custom admin edits.
 */
export function isLegacy35PurchaseNoticesSeed(
  items: PurchaseNoticeItem[] | undefined
): boolean {
  if (!Array.isArray(items) || items.length !== 35) return false;
  const sig = items
    .map(item => `${item.id}:${item.buyerName}:${item.packageName}`)
    .join('|');
  return sig === LEGACY_35_SIGNATURE;
}

const TITLE_PREFIX_RE = /^(moh\.|m\.|h\.|hj\.|dr\.|drg\.|ns\.|bd\.|apt\.|ir\.|drs\.|dra\.|ust\.|kh\.)\s+/i;

function stripControlChars(raw: string): string {
  return raw.replace(/[\u0000-\u001F\u007F]/g, '');
}

/**
 * Masks the back half of a buyer's name while preserving common Indonesian honorific/title prefixes.
 */
export function maskBuyerName(raw: string): string {
  const cleaned = stripControlChars(String(raw || ''))
    .trim()
    .replace(/\s+/g, ' ');
  if (!cleaned) return '';

  if (cleaned.includes('*')) {
    return cleaned.slice(0, 48);
  }

  let prefix = '';
  let rest = cleaned;
  const prefixMatch = cleaned.match(TITLE_PREFIX_RE);
  if (prefixMatch?.[0]) {
    prefix = prefixMatch[0];
    rest = cleaned.slice(prefix.length).trim();
  }

  if (!rest) return prefix.trim().slice(0, 48);

  const firstWord = rest.split(' ')[0] || rest;
  const hasMultipleWords = rest.includes(' ');
  const keepCount = prefix
    ? Math.min(3, Math.max(1, firstWord.length >= 5 ? 3 : 1))
    : hasMultipleWords
      ? Math.min(4, Math.max(2, firstWord.length - 1))
      : Math.min(5, Math.max(2, Math.ceil(firstWord.length * 0.45)));

  const visiblePart = firstWord.slice(0, keepCount);
  const maskedLen = Math.min(6, Math.max(4, firstWord.length - keepCount + 2));
  return `${prefix}${visiblePart}${'*'.repeat(maskedLen)}`.slice(0, 48);
}

export function sanitizePurchaseNotices(raw: unknown): PurchaseNoticeItem[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const out: PurchaseNoticeItem[] = [];
  const seenIds = new Set<string>();

  for (let i = 0; i < raw.length && out.length < MAX_PURCHASE_NOTICES; i += 1) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const buyerName = stripControlChars(String(obj.buyerName ?? ''))
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 48);
    const packageName = stripControlChars(String(obj.packageName ?? ''))
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 64);
    if (!buyerName || !packageName) continue;

    const rawId = stripControlChars(String(obj.id ?? ''))
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 40);
    const baseId = rawId || `pn-${String(i + 1).padStart(2, '0')}`;
    const id = seenIds.has(baseId) ? `${baseId}-${i + 1}` : baseId;
    seenIds.add(id);

    out.push({ id, buyerName, packageName });
  }

  return out.length > 0 ? out : undefined;
}

export function cloneDefaultPurchaseNotices(): PurchaseNoticeItem[] {
  return DEFAULT_PURCHASE_NOTICES.map(item => ({ ...item }));
}

export function classifyNoticePackageGroup(packageName: string): NoticePackageGroup {
  const lower = String(packageName || '').toLowerCase();
  if (lower.includes('ukom')) return 'ukom';
  if (lower.includes('kedinasan')) return 'kedinasan';
  if (lower.includes('teknis') || lower.includes('non-guru')) return 'teknis';
  if (lower.includes('guru')) return 'guru';
  if (lower.includes('nakes')) return 'nakes';
  if (lower.includes('skd') || lower.includes('cpns')) return 'skd';
  return 'other';
}

export function buildShuffledNoticeQueue(
  items: PurchaseNoticeItem[],
  rng: () => number = Math.random
): PurchaseNoticeItem[] {
  const pool = items.filter(
    item => item && item.buyerName.trim().length > 0 && item.packageName.trim().length > 0
  );
  const shuffled = pool.map(item => ({ ...item }));
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const raw = rng();
    const clamped = Number.isFinite(raw) ? Math.max(0, Math.min(0.999999, raw)) : 0;
    const j = Math.floor(clamped * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export interface NoticeTiming {
  delayBeforeShowMs: number;
  visibleDurationMs: number;
}

/**
 * Realistic randomized display timing for purchase notices:
 * - Initial appearance: 3.2s – 5.8s after opening Beranda, Modul, or Uji Coba
 * - Subsequent gap:     10.0s – 24.0s between notices (organic, never spammy)
 * - Visible duration:   5.0s – 7.5s on screen
 */
export function getNextNoticeTiming(
  isInitial: boolean,
  rng: () => number = Math.random
): NoticeTiming {
  const sample = () => {
    const v = rng();
    return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.5;
  };
  const delayBeforeShowMs = isInitial
    ? Math.round(3200 + sample() * 2600)
    : Math.round(10000 + sample() * 14000);
  const visibleDurationMs = Math.round(5000 + sample() * 2500);
  return { delayBeforeShowMs, visibleDurationMs };
}
