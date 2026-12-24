import type {
  ExamEdition,
  PackageCode,
  Question,
  SalesPackage2027,
  TrialTrackId
} from '../types';
import {
  classifyQuestionEdition,
  classifyQuestionTrack
} from '../data/dualModeBanks';
import { classifyQuestionSmart } from '../utils/questionClassifier';

/**
 * 6 Bidang / Jenis Tes Resmi untuk Modul & Bank Soal.
 * Mempertahankan 4 `TrialTrackId` asli di lapisan DB Supabase (`bank_track_id`)
 * sambil menghadirkan `UKOM_NAKES` (PKG-05) dan `SEKOLAH_KEDINASAN` (PKG-06)
 * secara penuh di antarmuka Modul, Bank Soal, Klasifikasi, dan Impor Admin.
 */
export type QuestionDomainId = TrialTrackId | 'UKOM_NAKES' | 'SEKOLAH_KEDINASAN';

export interface QuestionDomainMeta {
  id: QuestionDomainId;
  label: string;
  shortLabel: string;
  manualBtnLabel: string;
  subtitle: string;
  blueprintRef: string;
  blueprintSummary: string;
  subtestsLabel: string;
  passingSummary: string;
  packageCode: PackageCode;
  /** ID jalur kompatibel dengan CHECK constraint Supabase `bank_track_id` */
  dbTrackId: TrialTrackId;
  examTrack: NonNullable<Question['examTrack']>;
  codePrefix: string;
  defaultCategory: Question['category'];
  defaultSubTrack: NonNullable<Question['subTrack']>;
  isSharedDomain: boolean;
  sharedHint?: string;
}

export const QUESTION_DOMAINS: QuestionDomainMeta[] = [
  {
    id: 'CPNS_UMUM',
    label: 'SKD CPNS Umum',
    shortLabel: 'SKD CPNS Umum',
    manualBtnLabel: 'CPNS',
    subtitle: 'TWK, TIU, dan TKP standar CAT BKN (2025 · 2026 · Prediksi 2027)',
    blueprintRef: 'KepmenPANRB No. 674 Tahun 2026 & Kisi-kisi SKD 2027',
    blueprintSummary:
      'Standar Tryout CAT BKN: SKD 110 soal (30 TWK · 35 TIU · 45 TKP) · 100 menit (130m Netra) · Maks 550 · PG 65/80/166',
    subtestsLabel: 'TWK · TIU · TKP',
    passingSummary: 'Ambang Batas: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166',
    packageCode: 'PKG-01',
    dbTrackId: 'CPNS_UMUM',
    examTrack: 'CPNS',
    codePrefix: 'CPNS',
    defaultCategory: 'TWK',
    defaultSubTrack: 'TWK',
    isSharedDomain: false
  },
  {
    id: 'PPPK_GURU',
    label: 'CPNS - PPPK Guru',
    shortLabel: 'CPNS - PPPK Guru',
    manualBtnLabel: 'Guru',
    subtitle: 'SJT Pedagogik, Manajerial, Sosiokultural & Wawancara',
    blueprintRef: 'KepmenPANRB No. 348/2024 & Kebijakan Kemendikdasmen 2027',
    blueprintSummary:
      'Standar Tryout CAT BKN: 145 soal (90 SJT Guru 1–5 · 25 Manajerial 1–4 · 20 Sosiokultural 1–4 [120m] + 10 Wawancara Terkunci [10m]) · Maks 670',
    subtestsLabel: 'SJT Guru · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: SJT Pedagogik, Deep Learning 2027 & PPKSP',
    packageCode: 'PKG-02',
    dbTrackId: 'PPPK_GURU',
    examTrack: 'PPPK',
    codePrefix: 'GURU',
    defaultCategory: 'TKP',
    defaultSubTrack: 'TEKNIS',
    isSharedDomain: false
  },
  {
    id: 'PPPK_NAKES',
    label: 'CPNS - PPPK Nakes',
    shortLabel: 'CPNS - PPPK Nakes',
    manualBtnLabel: 'Nakes',
    subtitle: 'Teknis Klinis, Keselamatan Pasien, ManSos & Wawancara',
    blueprintRef: 'KepmenPANRB No. 349/2024 & UU Kesehatan No. 17/2023',
    blueprintSummary:
      'Standar Tryout CAT BKN: 145 soal (90 Teknis Klinis +5/0 · 25 Manajerial 1–4 · 20 Sosiokultural 1–4 [120m] + 10 Wawancara Terkunci [10m]) · Maks 670',
    subtestsLabel: 'Teknis Klinis · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: 6 SKP, Triase, ILP 5 Klaster & SATUSEHAT 2027',
    packageCode: 'PKG-03',
    dbTrackId: 'PPPK_NAKES',
    examTrack: 'PPPK',
    codePrefix: 'NAKES',
    defaultCategory: 'TWK',
    defaultSubTrack: 'TEKNIS',
    isSharedDomain: false
  },
  {
    id: 'PPPK_NONGURU_TEKNIS',
    label: 'PPPK Non-Guru & Teknis',
    shortLabel: 'PPPK Teknis & Non-Guru',
    manualBtnLabel: 'Non-Guru',
    subtitle: 'Teknis Administrasi, Layanan Operasional, ManSos & Wawancara',
    blueprintRef: 'KepmenPANRB No. 347/2024 & Arsitektur SPBE / INA Digital 2027',
    blueprintSummary:
      'Standar Tryout CAT BKN: 145 soal (90 Teknis Operasional +5/0 · 25 Manajerial 1–4 · 20 Sosiokultural 1–4 [120m] + 10 Wawancara Terkunci [10m]) · Maks 670',
    subtestsLabel: 'Teknis Operasional · Manajerial · Sosiokultural · Wawancara',
    passingSummary: 'Fokus: SRIKANDI, Pelayanan Publik, PBJ & INA Digital 2027',
    packageCode: 'PKG-04',
    dbTrackId: 'PPPK_NONGURU_TEKNIS',
    examTrack: 'NON_GURU_ASN',
    codePrefix: 'TEK',
    defaultCategory: 'TWK',
    defaultSubTrack: 'TEKNIS',
    isSharedDomain: false
  },
  {
    id: 'UKOM_NAKES',
    label: 'UKOM Nakes CBT',
    shortLabel: 'UKOM Nakes',
    manualBtnLabel: 'UKOM Nakes',
    subtitle: 'Vignette Exit Exam STR (Perawat, Bidan, Radiografer, Apoteker)',
    blueprintRef: 'UU No. 17/2023 tentang Kesehatan · Exit Exam Wajib STR',
    blueprintSummary:
      'Standar UKOM Nakes CBT (PKG-05): 180 vignette klinis · 180 menit (ritme 1 soal/menit) · Berbagi otomatis soal klinis Nakes (tanpa Manajerial/Soskul/Wawancara).',
    subtestsLabel: 'Vignette Klinis · Keselamatan Pasien · Kegawatdaruratan',
    passingSummary: 'Fokus: Vignette ABCDE, 6 SKP, High-Alert & Triase STR',
    packageCode: 'PKG-05',
    dbTrackId: 'PPPK_NAKES',
    examTrack: 'PPPK',
    codePrefix: 'UKOM',
    defaultCategory: 'TWK',
    defaultSubTrack: 'TEKNIS',
    isSharedDomain: true,
    sharedHint: 'Termasuk soal klinis Nakes terkurasi (non-ManSosWaw)'
  },
  {
    id: 'SEKOLAH_KEDINASAN',
    label: 'Sekolah Kedinasan',
    shortLabel: 'Kedinasan',
    manualBtnLabel: 'Kedinasan',
    subtitle: 'SKD STAN, IPDN, STIS, Poltekimipas & Kemenhub (TKP ≥ 156)',
    blueprintRef: 'KepmenPANRB No. 406 Tahun 2026 · SKD Sekolah Kedinasan (PG TKP 156)',
    blueprintSummary:
      'Standar SKD Sekolah Kedinasan (PKG-06): 110 soal (30 TWK · 35 TIU · 45 TKP) · 100 menit · Maks 550 · PG TWK 65 / TIU 80 / TKP 156 (KepmenPANRB 406/2026).',
    subtestsLabel: 'TWK · TIU · TKP (PG 156)',
    passingSummary: 'Ambang Batas: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 156',
    packageCode: 'PKG-06',
    dbTrackId: 'CPNS_UMUM',
    examTrack: 'CPNS',
    codePrefix: 'KED',
    defaultCategory: 'TWK',
    defaultSubTrack: 'TWK',
    isSharedDomain: true,
    sharedHint: 'Termasuk soal SKD TWK/TIU/TKP relevan (Kepmen 674/406)'
  }
];

export const QUESTION_DOMAIN_MAP: Record<QuestionDomainId, QuestionDomainMeta> =
  QUESTION_DOMAINS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<QuestionDomainId, QuestionDomainMeta>
  );

export const DOMAIN_DEFAULT_MODULE_IDS: Record<QuestionDomainId, string[]> = {
  CPNS_UMUM: [
    'simulasi-110',
    'skd-cpns-paket-a',
    'skd-cpns-paket-b',
    'cpns-fr-2024-set',
    'cpns-prediksi-2026-2027',
    'twk-30',
    'tiu-35',
    'tkp-45',
    'latihan-100'
  ],
  PPPK_GURU: [
    'pppk-guru-2027',
    'pppk-guru-paket-2',
    'pppk-guru-paket-b-2027',
    'pppk-guru-2024-2026-set',
    'skb-cpns-guru-paket-a',
    'skb-cpns-guru-paket-b',
    'pppk-ke-pns-2027'
  ],
  PPPK_NAKES: [
    'pppk-nakes-2027',
    'pppk-nakes-paket-2',
    'pppk-nakes-2024-2026-set',
    'skb-nakes-perawat-2027',
    'skb-nakes-bidan-2027',
    'skb-nakes-radiografer-2027',
    'pppk-nakes-mansoswaw-2027',
    'pppk-ke-pns-2027'
  ],
  PPPK_NONGURU_TEKNIS: [
    'pppk-resmi-145',
    'non-guru-ke-asn-2027',
    'teknis-lainnya-2027',
    'pppk-teknis-2024-2026-set'
  ],
  UKOM_NAKES: [
    'ukom-nakes-2024-2026-set',
    'skb-nakes-perawat-2027',
    'skb-nakes-bidan-2027',
    'skb-nakes-radiografer-2027',
    'pppk-nakes-2027'
  ],
  SEKOLAH_KEDINASAN: [
    'kedinasan-2024-2025-set',
    'kedinasan-2026-set',
    'simulasi-110',
    'skd-cpns-paket-a',
    'skd-cpns-paket-b',
    'twk-30',
    'tiu-35',
    'tkp-45',
    'latihan-100'
  ]
};

const NON_CLINICAL_SUBTRACKS = new Set([
  'MANAJERIAL',
  'SOSIOKULTURAL',
  'WAWANCARA'
]);

export function getQuestionDomainMeta(domain: QuestionDomainId): QuestionDomainMeta {
  return QUESTION_DOMAIN_MAP[domain] || QUESTION_DOMAIN_MAP.CPNS_UMUM;
}

export function getQuestionDomainLabel(domain: QuestionDomainId): string {
  return QUESTION_DOMAIN_MAP[domain]?.label || 'SKD CPNS Umum';
}

export function getDomainForPackageCode(pkgCode?: string | null): QuestionDomainId | null {
  switch (String(pkgCode || '').toUpperCase()) {
    case 'PKG-01':
      return 'CPNS_UMUM';
    case 'PKG-02':
      return 'PPPK_GURU';
    case 'PKG-03':
      return 'PPPK_NAKES';
    case 'PKG-04':
      return 'PPPK_NONGURU_TEKNIS';
    case 'PKG-05':
      return 'UKOM_NAKES';
    case 'PKG-06':
      return 'SEKOLAH_KEDINASAN';
    default:
      return null;
  }
}

export function getPrimaryQuestionPackages(q: Question): {
  primary: string;
  all: string[];
} {
  const smart = classifyQuestionSmart(q);
  const explicitPrimary =
    q.packageCode && q.packageCode !== 'UNMAPPED' ? q.packageCode : smart.packageCode;
  const set = new Set<string>();
  if (explicitPrimary && explicitPrimary !== 'UNMAPPED') {
    set.add(explicitPrimary);
  }
  if (Array.isArray(q.packageCodes) && q.packageCodes.length > 0) {
    q.packageCodes.forEach(c => set.add(c));
  }
  // Pertahankan tautan berbagi lintas paket dari Smart Classifier
  // hanya jika soal belum dikunci khusus ke UKOM/Kedinasan atau paket berbeda secara eksplisit.
  smart.packageCodes.forEach(c => set.add(c));
  return { primary: explicitPrimary, all: Array.from(set) };
}

/**
 * Mengidentifikasi 1 bidang utama sebuah soal (khusus untuk label baris & statistik eksklusif).
 * Soal `UKOM*`/`PKG-05` diberi label utama `UKOM_NAKES`;
 * soal `KED*`/`DIKDIN*`/`PKG-06` diberi label utama `SEKOLAH_KEDINASAN`.
 */
export function classifyQuestionPrimaryDomain(q: Question): QuestionDomainId {
  const code = String(q.code || '').trim().toUpperCase();
  const explicitPkg = String(q.packageCode || '').toUpperCase();
  const smart = classifyQuestionSmart(q);

  if (
    explicitPkg === 'PKG-05' ||
    smart.packageCode === 'PKG-05' ||
    code.startsWith('UKOM') ||
    code.startsWith('PKG05-')
  ) {
    return 'UKOM_NAKES';
  }
  if (
    explicitPkg === 'PKG-06' ||
    smart.packageCode === 'PKG-06' ||
    /^KED(?:2[4-9]|INASAN)?[-_]/i.test(code) ||
    code.startsWith('DIKDIN') ||
    code.startsWith('PKG06-')
  ) {
    return 'SEKOLAH_KEDINASAN';
  }
  if (explicitPkg === 'PKG-02') return 'PPPK_GURU';
  if (explicitPkg === 'PKG-03') return 'PPPK_NAKES';
  if (explicitPkg === 'PKG-04') return 'PPPK_NONGURU_TEKNIS';
  if (explicitPkg === 'PKG-01') return 'CPNS_UMUM';

  return classifyQuestionTrack(q);
}

/**
 * Logika Smart Filter per Bidang (untuk Admin Bank Soal & pratinjau Modul):
 * - 4 bidang inti (`CPNS_UMUM`, `PPPK_GURU`, `PPPK_NAKES`, `PPPK_NONGURU_TEKNIS`)
 *   menampilkan soal miliknya secara akurat (tanpa mencampur soal khusus UKOM/Kedinasan ke jalur lain).
 * - `UKOM_NAKES`: menampilkan semua soal khusus `UKOM_NAKES` (PKG-05)
 *   DITAMBAH soal klinis Nakes terkurasi yang relevan (Perawat, Bidan, Radiografer, FR klinis),
 *   dengan mengecualikan ketat subtes non-klinis (MANAJERIAL, SOSIOKULTURAL, WAWANCARA).
 * - `SEKOLAH_KEDINASAN`: menampilkan semua soal khusus `SEKOLAH_KEDINASAN` (PKG-06)
 *   DITAMBAH soal SKD TWK/TIU/TKP yang relevan (format sama: KepmenPANRB 674/2026 & 406/2026).
 */
export function questionMatchesDomain(
  q: Question,
  domain: QuestionDomainId | 'ALL'
): boolean {
  if (domain === 'ALL') return true;

  const primary = classifyQuestionPrimaryDomain(q);
  if (primary === domain) return true;

  const sub = String(q.subTrack || q.category || '').toUpperCase();
  const pkgs = getPrimaryQuestionPackages(q);

  if (domain === 'UKOM_NAKES') {
    if (NON_CLINICAL_SUBTRACKS.has(sub)) return false;
    return pkgs.all.includes('PKG-05');
  }

  if (domain === 'SEKOLAH_KEDINASAN') {
    // Hanya soal SKD murni (TWK/TIU/TKP) yang relevan untuk Kedinasan
    if (NON_CLINICAL_SUBTRACKS.has(sub) || sub === 'TEKNIS') return false;
    return pkgs.all.includes('PKG-06');
  }

  return false;
}

export interface DomainQuestionStats {
  total: number;
  direct: number;
  shared: number;
  practice: number;
  tryout: number;
  count2025: number;
  count2026: number;
  count2027: number;
}

export function computeQuestionDomainStats(
  items: Question[]
): Record<QuestionDomainId, DomainQuestionStats> {
  const init = (): DomainQuestionStats => ({
    total: 0,
    direct: 0,
    shared: 0,
    practice: 0,
    tryout: 0,
    count2025: 0,
    count2026: 0,
    count2027: 0
  });

  const stats: Record<QuestionDomainId, DomainQuestionStats> = {
    CPNS_UMUM: init(),
    PPPK_GURU: init(),
    PPPK_NAKES: init(),
    PPPK_NONGURU_TEKNIS: init(),
    UKOM_NAKES: init(),
    SEKOLAH_KEDINASAN: init()
  };

  for (const q of items) {
    const primary = classifyQuestionPrimaryDomain(q);
    const ed: ExamEdition = classifyQuestionEdition(q);
    const pool =
      q.questionPool === 'practice' || q.questionPool === 'tryout'
        ? q.questionPool
        : 'both';

    for (const meta of QUESTION_DOMAINS) {
      if (!questionMatchesDomain(q, meta.id)) continue;
      const bucket = stats[meta.id];
      bucket.total += 1;
      if (primary === meta.id) bucket.direct += 1;
      else bucket.shared += 1;
      if (pool !== 'tryout') bucket.practice += 1;
      if (pool !== 'practice') bucket.tryout += 1;
      if (ed === '2025') bucket.count2025 += 1;
      else if (ed === '2026') bucket.count2026 += 1;
      else bucket.count2027 += 1;
    }
  }

  return stats;
}

export function toDbTrackId(domain: QuestionDomainId): TrialTrackId {
  return getQuestionDomainMeta(domain).dbTrackId;
}

export function resolveDomainDefaultsForCreation(domain: QuestionDomainId): {
  domain: QuestionDomainId;
  dbTrackId: TrialTrackId;
  examTrack: NonNullable<Question['examTrack']>;
  packageCode: PackageCode;
  packageCodes: PackageCode[];
  category: Question['category'];
  subTrack: NonNullable<Question['subTrack']>;
  codePrefix: string;
  regulationRef: string;
} {
  const meta = getQuestionDomainMeta(domain);
  return {
    domain: meta.id,
    dbTrackId: meta.dbTrackId,
    examTrack: meta.examTrack,
    packageCode: meta.packageCode,
    packageCodes: [meta.packageCode],
    category: meta.defaultCategory,
    subTrack: meta.defaultSubTrack,
    codePrefix: meta.codePrefix,
    regulationRef: meta.blueprintRef
  };
}

export const DOMAIN_DEFAULT_REGULATION: Record<QuestionDomainId, string> = {
  CPNS_UMUM: 'SKD CPNS Umum · 110 Soal (100m) · PG TWK 65 / TIU 80 / TKP 166',
  PPPK_GURU:
    'Seleksi Kompetensi PPPK Guru · 145 Soal (120m+10m) · SJT 1–5',
  PPPK_NAKES:
    'Seleksi Kompetensi PPPK Tenaga Kesehatan · 145 Soal (120m+10m) · Teknis +5/0',
  PPPK_NONGURU_TEKNIS:
    'Seleksi Kompetensi PPPK Non-Guru & Teknis · 145 Soal (120m+10m) · Teknis +5/0',
  UKOM_NAKES:
    'UKOM Nakes CBT · 180 Vignette Klinis (180m) · Exit Exam Wajib STR',
  SEKOLAH_KEDINASAN:
    'SKD Sekolah Kedinasan · 110 Soal (100m) · PG TWK 65 / TIU 80 / TKP 156 (KepmenPANRB 406/2026)'
};

export function domainIdToTrackType(
  domain: QuestionDomainId
): SalesPackage2027['trackType'] {
  switch (domain) {
    case 'PPPK_GURU':
      return 'pppk_guru_bidang';
    case 'PPPK_NAKES':
      return 'pppk_nakes';
    case 'PPPK_NONGURU_TEKNIS':
      return 'non_guru';
    case 'UKOM_NAKES':
      return 'ukom_nakes';
    case 'SEKOLAH_KEDINASAN':
      return 'kedinasan';
    default:
      return 'cpns_teknis';
  }
}

/**
 * Mengidentifikasi bidang aktif (dari 6 bidang) sebuah SalesPackage2027
 * secara akurat sekaligus tetap mempertahankan `bankTrackId` 4-jalur SQL Supabase.
 */
export function resolvePackageDomainId(
  pkg?: Partial<
    Pick<SalesPackage2027, 'id' | 'packageCode' | 'trackType' | 'bankTrackId'>
  > | null
): QuestionDomainId {
  if (!pkg) return 'CPNS_UMUM';

  if (pkg.trackType === 'ukom_nakes') return 'UKOM_NAKES';
  if (pkg.trackType === 'kedinasan') return 'SEKOLAH_KEDINASAN';

  // Prioritaskan pilihan `trackType` bila Admin baru mengganti kategori bidang
  // atau fallback aman ke `bankTrackId` jika `trackType` tidak diset.
  if (pkg.bankTrackId === 'PPPK_GURU') return 'PPPK_GURU';
  if (pkg.bankTrackId === 'PPPK_NONGURU_TEKNIS') return 'PPPK_NONGURU_TEKNIS';
  if (pkg.bankTrackId === 'PPPK_NAKES') {
    if (
      !pkg.trackType &&
      (pkg.packageCode === 'PKG-05' || pkg.id === 'pkg-05')
    ) {
      return 'UKOM_NAKES';
    }
    return 'PPPK_NAKES';
  }
  if (pkg.bankTrackId === 'CPNS_UMUM') {
    if (
      !pkg.trackType &&
      (pkg.packageCode === 'PKG-06' || pkg.id === 'pkg-06')
    ) {
      return 'SEKOLAH_KEDINASAN';
    }
    return 'CPNS_UMUM';
  }

  if (pkg.trackType === 'pppk_guru_bidang') return 'PPPK_GURU';
  if (pkg.trackType === 'pppk_nakes') return 'PPPK_NAKES';
  if (pkg.trackType === 'non_guru') return 'PPPK_NONGURU_TEKNIS';

  if (pkg.packageCode === 'PKG-05' || pkg.id === 'pkg-05') return 'UKOM_NAKES';
  if (pkg.packageCode === 'PKG-06' || pkg.id === 'pkg-06') {
    return 'SEKOLAH_KEDINASAN';
  }

  return 'CPNS_UMUM';
}

const PPPK_OR_UKOM_ONLY_MODULE_IDS = [
  'pppk-guru-2027',
  'pppk-nakes-2027',
  'ukom-nakes-2024-2026-set',
  'non-guru-ke-asn-2027',
  'teknis-lainnya-2027',
  'pppk-resmi-145'
];

const SKD_OR_KEDINASAN_ONLY_MODULE_IDS = [
  'simulasi-110',
  'twk-30',
  'tiu-35',
  'tkp-45',
  'latihan-100',
  'kedinasan-2024-2025-set',
  'kedinasan-2026-set'
];

export function isCrossDomainModuleConflict(
  domain: QuestionDomainId,
  selectedModuleIds: Iterable<string>
): boolean {
  const selected = new Set(selectedModuleIds);
  const isSkdFamily = domain === 'CPNS_UMUM' || domain === 'SEKOLAH_KEDINASAN';
  if (isSkdFamily) {
    return PPPK_OR_UKOM_ONLY_MODULE_IDS.some(id => selected.has(id));
  }
  return SKD_OR_KEDINASAN_ONLY_MODULE_IDS.some(id => selected.has(id));
}

