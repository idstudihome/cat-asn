import type { SalesPackage2027, TrialTrackId } from '../types';
import { resolvePackageIdWithLegacy } from './packageCatalog';

export interface ServerPackageEntitlementRow {
  id: string;
  title: string;
  badge?: string;
  bank_track_id?: string;
  regulation_label?: string;
  is_active?: boolean;
  sort_order?: number;
  updated_at?: string;
  exam_package_ids: string[];
}

export interface SavePackageEntitlementPayload {
  id: string;
  title: string;
  badge: string;
  bank_track_id: TrialTrackId;
  regulation_label: string;
  is_active: boolean;
  sort_order: number;
  exam_package_ids: string[];
}

const VALID_TRACKS = new Set<TrialTrackId>([
  'CPNS_UMUM',
  'PPPK_GURU',
  'PPPK_NAKES',
  'PPPK_NONGURU_TEKNIS'
]);

const VALID_ID_RE = /^[a-z0-9][a-z0-9_-]{1,79}$/;

export const CORE_DEFAULT_SALES_PACKAGE_IDS = new Set<string>([
  'pkg-01',
  'pkg-02',
  'pkg-03',
  'pkg-04',
  'pkg-05',
  'pkg-06'
]);

export function slugifySalesPackageId(raw: string): string {
  const slug = (raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '')
    .slice(0, 64);
  if (!slug) return '';
  return slug.length < 2 ? `paket-${slug}` : slug;
}

export function isValidPackageSlug(id: string): boolean {
  return VALID_ID_RE.test((id || '').trim().toLowerCase());
}

function toTrackType(
  track: TrialTrackId,
  pkgId?: string
): SalesPackage2027['trackType'] {
  if (pkgId === 'pkg-05') return 'ukom_nakes';
  if (pkgId === 'pkg-06') return 'kedinasan';
  if (track === 'PPPK_GURU') return 'pppk_guru_bidang';
  if (track === 'PPPK_NAKES') return 'pppk_nakes';
  if (track === 'PPPK_NONGURU_TEKNIS') return 'non_guru';
  return 'cpns_teknis';
}

export function buildPackageEntitlementPayloads(
  packages: SalesPackage2027[]
): SavePackageEntitlementPayload[] {
  return packages
    .map((sp, idx) => {
      const id = (sp.id || '').trim().toLowerCase();
      if (!isValidPackageSlug(id)) return null;
      const track: TrialTrackId =
        sp.bankTrackId && VALID_TRACKS.has(sp.bankTrackId)
          ? sp.bankTrackId
          : 'CPNS_UMUM';
      const examIds = Array.from(
        new Set(
          (sp.examPackageIds || [])
            .map(mid => String(mid || '').trim().toLowerCase())
            .filter(mid => isValidPackageSlug(mid))
        )
      ).slice(0, 100);
      return {
        id,
        title: String(sp.title || id).trim().slice(0, 160),
        badge: String(sp.badge || '').trim().slice(0, 60),
        bank_track_id: track,
        regulation_label: String(sp.regulationLabel || '').trim().slice(0, 200),
        is_active: true,
        sort_order: (idx + 1) * 10,
        exam_package_ids: examIds
      };
    })
    .filter((item): item is SavePackageEntitlementPayload => Boolean(item));
}

export function mergeServerPackageConfigs(
  localPackages: SalesPackage2027[],
  serverRows: ServerPackageEntitlementRow[]
): SalesPackage2027[] {
  if (!Array.isArray(serverRows) || serverRows.length === 0) {
    return localPackages;
  }
  const serverById = new Map<string, ServerPackageEntitlementRow>();
  const legacyExamIdsByCanonical = new Map<string, string[]>();
  serverRows.forEach(row => {
    const rawKey = String(row.id || '').trim().toLowerCase();
    if (!rawKey) return;
    const canonicalKey = resolvePackageIdWithLegacy(rawKey);
    if (canonicalKey !== rawKey && Array.isArray(row.exam_package_ids)) {
      const prev = legacyExamIdsByCanonical.get(canonicalKey) || [];
      legacyExamIdsByCanonical.set(
        canonicalKey,
        Array.from(
          new Set([
            ...prev,
            ...row.exam_package_ids
              .map(mid => String(mid || '').trim().toLowerCase())
              .filter(Boolean)
          ])
        )
      );
      return;
    }
    serverById.set(rawKey, row);
  });

  const seen = new Set<string>();
  const merged: SalesPackage2027[] = localPackages.map(lp => {
    const key = lp.id.trim().toLowerCase();
    seen.add(key);
    const srv = serverById.get(key);
    const foldedLegacyIds = legacyExamIdsByCanonical.get(key) || [];
    if (!srv && foldedLegacyIds.length === 0) return lp;
    const rawTrack = String(srv?.bank_track_id || '').toUpperCase() as TrialTrackId;
    const resolvedTrack = VALID_TRACKS.has(rawTrack) ? rawTrack : lp.bankTrackId;
    const baseIds = Array.isArray(srv?.exam_package_ids)
      ? srv.exam_package_ids
      : lp.examPackageIds;
    const serverIds = Array.from(
      new Set(
        [...baseIds, ...foldedLegacyIds]
          .map(mid => String(mid || '').trim().toLowerCase())
          .filter(Boolean)
      )
    );
    return {
      ...lp,
      title: srv?.title || lp.title,
      badge: srv?.badge || lp.badge,
      bankTrackId: resolvedTrack,
      regulationLabel: srv?.regulation_label || lp.regulationLabel,
      examPackageIds: serverIds
    };
  });

  serverRows
    .slice()
    .sort((a, b) => (a.sort_order ?? 100) - (b.sort_order ?? 100))
    .forEach(srv => {
      const rawKey = String(srv.id || '').trim().toLowerCase();
      const key = resolvePackageIdWithLegacy(rawKey);
      if (!rawKey || key !== rawKey || seen.has(key)) return;
      seen.add(key);
      const rawTrack = String(srv.bank_track_id || '').toUpperCase() as TrialTrackId;
      const track: TrialTrackId = VALID_TRACKS.has(rawTrack)
        ? rawTrack
        : 'CPNS_UMUM';
      merged.push({
        id: key,
        trackType: toTrackType(track, key),
        badge: srv.badge || 'Paket Kustom',
        title: srv.title || key,
        subtitle: 'Paket formasi kustom yang dikonfigurasi melalui Dashboard Admin.',
        targetFields: 'Formasi sesuai pengaturan Admin',
        originalPrice: 499000,
        discountPrice: 149000,
        qrisImageUrl: '',
        questionCountLabel: `${srv.exam_package_ids?.length || 0} modul aktif`,
        passingGradeSummary: 'Mengikuti format masing-masing modul ujian CAT BKN.',
        bestStrategy: 'Kerjakan simulasi dan pembahasan secara rutin.',
        formationResearch2027: 'Konfigurasi dinamis dari Dashboard Admin.',
        features: [
          'Akses modul tryout & latihan sesuai bidang',
          'Update bank soal otomatis dari Dashboard Admin'
        ],
        bankTrackId: track,
        regulationLabel: srv.regulation_label || 'Konfigurasi Dinamis CAT BKN',
        examPackageIds: Array.isArray(srv.exam_package_ids)
          ? Array.from(
              new Set(
                srv.exam_package_ids
                  .map(mid => String(mid || '').trim().toLowerCase())
                  .filter(Boolean)
              )
            )
          : []
      });
    });

  return merged;
}

/**
 * Mengambil seluruh baris soal dari `admin_questions` dengan paginasi otomatis
 * agar tetap utuh walau server memiliki > 1.000 soal atau masih memakai limit 1000.
 */
export async function fetchAllAdminQuestions<T>(
  caller: (action: string, data?: Record<string, unknown>) => Promise<T[]>,
  pageSize = 1000,
  maxPages = 20
): Promise<T[]> {
  const safePageSize = Math.max(100, Math.min(2000, Math.floor(pageSize)));
  const all: T[] = [];
  for (let page = 0; page < maxPages; page += 1) {
    const batch = await caller('admin_questions', {
      limit: safePageSize,
      offset: page * safePageSize
    });
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < safePageSize) break;
  }
  return all;
}
