import type { Package, SalesPackage2027, TrialTrackId } from '../types';
import {
  DOMAIN_DEFAULT_MODULE_IDS,
  DOMAIN_DEFAULT_REGULATION,
  domainIdToTrackType,
  getQuestionDomainLabel,
  resolvePackageDomainId,
  toDbTrackId,
  type QuestionDomainId
} from './bankDomains';

export type PackageHealthStatus = 'synced' | 'needs_sync' | 'conflict';

export interface PackageBankHealth {
  status: PackageHealthStatus;
  domain: QuestionDomainId;
  domainLabel: string;
  dbTrackId: TrialTrackId;
  latihanCount: number;
  recommendedIds: string[];
  missingRecommendedIds: string[];
  extraModuleIds: string[];
  crossConflictIds: string[];
  activeCount: number;
  recommendedCount: number;
  totalTryoutQuestions: number;
  regulationMatches: boolean;
  summaryLabel: string;
}

export interface FleetHealthSummary {
  total: number;
  synced: number;
  needsSync: number;
  conflict: number;
}

const PPPK_OR_UKOM_ONLY_SET = new Set<string>([
  'pppk-guru-2027',
  'pppk-nakes-2027',
  'ukom-nakes-2024-2026-set',
  'non-guru-ke-asn-2027',
  'teknis-lainnya-2027',
  'pppk-resmi-145'
]);

const SKD_OR_KEDINASAN_ONLY_SET = new Set<string>([
  'simulasi-110',
  'twk-30',
  'tiu-35',
  'tkp-45',
  'latihan-100',
  'kedinasan-2024-2025-set',
  'kedinasan-2026-set'
]);

/**
 * Mengembalikan daftar ID modul yang berkonflik lintas bidang
 * (keluarga SKD CPNS/Kedinasan vs keluarga PPPK/UKOM).
 */
export function getCrossDomainModuleIds(
  domain: QuestionDomainId,
  selectedModuleIds: Iterable<string>
): string[] {
  const isSkdFamily = domain === 'CPNS_UMUM' || domain === 'SEKOLAH_KEDINASAN';
  const forbidden = isSkdFamily ? PPPK_OR_UKOM_ONLY_SET : SKD_OR_KEDINASAN_ONLY_SET;
  const result: string[] = [];
  const seen = new Set<string>();
  for (const id of selectedModuleIds) {
    if (seen.has(id)) continue;
    seen.add(id);
    if (forbidden.has(id)) {
      result.push(id);
    }
  }
  return result;
}

/**
 * Mengaudit kesiapan & konsistensi konfigurasi bank soal pada sebuah paket jual.
 */
export function auditPackageBankHealth(
  pkg: SalesPackage2027,
  allModules: readonly Package[],
  latihanCount = 0
): PackageBankHealth {
  const domain = resolvePackageDomainId(pkg);
  const dbTrackId = toDbTrackId(domain);
  const domainLabel = getQuestionDomainLabel(domain);
  const recommendedIds = [...(DOMAIN_DEFAULT_MODULE_IDS[domain] || [])];
  const recommendedSet = new Set(recommendedIds);

  const selectedIds = Array.from(new Set(pkg.examPackageIds || []));
  const selectedSet = new Set(selectedIds);

  const crossConflictIds = getCrossDomainModuleIds(domain, selectedIds);
  const missingRecommendedIds = recommendedIds.filter(id => !selectedSet.has(id));
  const extraModuleIds = selectedIds.filter(
    id => !recommendedSet.has(id) && !crossConflictIds.includes(id)
  );

  const moduleMap = new Map(allModules.map(m => [m.id, m]));
  let totalTryoutQuestions = 0;
  for (const id of selectedIds) {
    const mod = moduleMap.get(id);
    if (mod && mod.mode !== 'learn') {
      totalTryoutQuestions += mod.count || 0;
    }
  }

  const expectedRegulation = DOMAIN_DEFAULT_REGULATION[domain];
  const regulationMatches =
    Boolean(pkg.regulationLabel?.trim()) &&
    pkg.regulationLabel?.trim() === expectedRegulation;

  let status: PackageHealthStatus = 'synced';
  let summaryLabel = 'Sinkron & Siap';

  if (crossConflictIds.length > 0) {
    status = 'conflict';
    summaryLabel = `${crossConflictIds.length} konflik lintas bidang`;
  } else if (
    missingRecommendedIds.length > 0 ||
    pkg.bankTrackId !== dbTrackId ||
    pkg.demoTrackId !== dbTrackId ||
    pkg.trackType !== domainIdToTrackType(domain)
  ) {
    status = 'needs_sync';
    summaryLabel =
      missingRecommendedIds.length > 0
        ? `${missingRecommendedIds.length} modul kurang`
        : 'Perlu diselaraskan';
  }

  return {
    status,
    domain,
    domainLabel,
    dbTrackId,
    latihanCount,
    recommendedIds,
    missingRecommendedIds,
    extraModuleIds,
    crossConflictIds,
    activeCount: selectedIds.length,
    recommendedCount: recommendedIds.length,
    totalTryoutQuestions,
    regulationMatches,
    summaryLabel
  };
}

/**
 * Menyelaraskan 1 paket secara otomatis ke modul, jalur DB 4-nilai,
 * trackType 6-bidang, dan label regulasi standar tanpa mengubah harga/QRIS/judul.
 */
export function buildSmartAlignedPackage(pkg: SalesPackage2027): SalesPackage2027 {
  const domain = resolvePackageDomainId(pkg);
  const dbTrackId = toDbTrackId(domain);
  const nextTrackType = domainIdToTrackType(domain);
  const nextRegulation = DOMAIN_DEFAULT_REGULATION[domain];
  const nextModules = [...(DOMAIN_DEFAULT_MODULE_IDS[domain] || [])];

  return {
    ...pkg,
    bankTrackId: dbTrackId,
    demoTrackId: dbTrackId,
    trackType: nextTrackType,
    regulationLabel: nextRegulation,
    examPackageIds: nextModules
  };
}

/**
 * Menghapus semua modul lintas bidang yang berkonflik dari daftar ID modul aktif.
 */
export function removeCrossDomainModules(
  domain: QuestionDomainId,
  currentIds: Iterable<string>
): string[] {
  const conflicts = new Set(getCrossDomainModuleIds(domain, currentIds));
  const result: string[] = [];
  const seen = new Set<string>();
  for (const id of currentIds) {
    if (seen.has(id) || conflicts.has(id)) continue;
    seen.add(id);
    result.push(id);
  }
  return result;
}

/**
 * Menambah atau mengosongkan seluruh modul dalam satu grup secara atomik.
 */
export function toggleModuleGroupIds(
  currentIds: Iterable<string>,
  groupModuleIds: readonly string[],
  mode: 'add' | 'remove'
): string[] {
  const next = new Set(currentIds);
  if (mode === 'add') {
    for (const id of groupModuleIds) {
      next.add(id);
    }
  } else {
    for (const id of groupModuleIds) {
      next.delete(id);
    }
  }
  return Array.from(next);
}

/**
 * Menyelaraskan otomatis seluruh paket jual yang belum sinkron atau berkonflik.
 */
export function smartAlignAllPackages(packages: SalesPackage2027[]): {
  nextPackages: SalesPackage2027[];
  changedCount: number;
  changedIds: string[];
} {
  const changedIds: string[] = [];
  const nextPackages = packages.map(pkg => {
    const aligned = buildSmartAlignedPackage(pkg);
    const prevSet = new Set(pkg.examPackageIds || []);
    const nextSet = new Set(aligned.examPackageIds || []);
    const sameModules =
      prevSet.size === nextSet.size &&
      Array.from(nextSet).every(id => prevSet.has(id));
    const sameMeta =
      pkg.bankTrackId === aligned.bankTrackId &&
      pkg.demoTrackId === aligned.demoTrackId &&
      pkg.trackType === aligned.trackType &&
      (pkg.regulationLabel || '').trim() === (aligned.regulationLabel || '').trim();

    if (sameModules && sameMeta) {
      return pkg;
    }
    changedIds.push(pkg.id);
    return aligned;
  });

  return {
    nextPackages,
    changedCount: changedIds.length,
    changedIds
  };
}

/**
 * Menghitung ringkasan status kesiapan seluruh katalog paket.
 */
export function summarizeFleetHealth(
  packages: readonly SalesPackage2027[],
  allModules: readonly Package[],
  getLatihanCount?: (pkg: SalesPackage2027, domain: QuestionDomainId, dbTrack: TrialTrackId) => number
): FleetHealthSummary {
  let synced = 0;
  let needsSync = 0;
  let conflict = 0;

  for (const pkg of packages) {
    const domain = resolvePackageDomainId(pkg);
    const dbTrack = toDbTrackId(domain);
    const latihanCount = getLatihanCount ? getLatihanCount(pkg, domain, dbTrack) : 0;
    const health = auditPackageBankHealth(pkg, allModules, latihanCount);
    if (health.status === 'conflict') conflict += 1;
    else if (health.status === 'needs_sync') needsSync += 1;
    else synced += 1;
  }

  return {
    total: packages.length,
    synced,
    needsSync,
    conflict
  };
}
