import type {
  Package,
  Question,
  QuestionExamYear,
  QuestionSourceType
} from '../types';

export type ProvenanceSummary = {
  sourceType: QuestionSourceType;
  examYear: QuestionExamYear;
  regulationRef: string;
  badgeLabel: string;
  shortNote: string;
  isVerifiedImport: boolean;
};

/**
 * Pola klaim palsu yang dilarang untuk soal rekonstruksi/kisi-kisi (anti-halusinasi).
 * Mengacu pada Peraturan BKN No. 5/2024 (naskah resmi rahasia negara) dan fakta
 * kalender Desember 2026 (SKD CPNS 2026 dijadwalkan Februari 2027).
 */
export const FALSE_CLAIM_PATTERNS: Array<{ id: string; re: RegExp; reason: string }> = [
  {
    id: 'fake_verbatim_official',
    re: /\b(soal asli verbatim|verbatim resmi bkn|naskah asli rahasia bkn|100%\s*soal asli bkn|bocoran resmi bkn)\b/i,
    reason: 'Naskah soal asli BKN bersifat rahasia negara (Peraturan BKN No. 5/2024) dan tidak boleh diklaim sebagai verbatim.'
  },
  {
    id: 'fake_cpns_2026_fr_already_out',
    re: /\bfr\s+skd\s+cpns\s+2026\s+(yang\s+)?(sudah\s+keluar|telah\s+terbit|resmi\s+terkini|bocor)\b/i,
    reason: 'Per Desember 2026, SKD CPNS 2026 dijadwalkan Februari 2027 sehingga FR SKD CPNS 2026 belum tersedia.'
  }
];

export function detectHallucinatedClaim(
  text: string,
  sourceType?: QuestionSourceType
): Array<{ id: string; reason: string }> {
  const clean = String(text || '');
  if (!clean) return [];
  const hits: Array<{ id: string; reason: string }> = [];
  for (const pat of FALSE_CLAIM_PATTERNS) {
    if (pat.re.test(clean)) {
      if (pat.id === 'fake_verbatim_official' && sourceType === 'VERIFIED_FR_IMPORT') {
        // Tetap blokir klaim verbatim resmi BKN meski impor terverifikasi
        hits.push({ id: pat.id, reason: pat.reason });
      } else {
        hits.push({ id: pat.id, reason: pat.reason });
      }
    }
  }
  return hits;
}

export function resolveQuestionProvenance(q: Question): ProvenanceSummary {
  const regRaw = String(q.regulationRef || '');
  const code = String(q.code || '').toUpperCase();
  const isKedinasan =
    regRaw.includes('406') ||
    code.includes('KED') ||
    String(q.topic || '').toLowerCase().includes('kedinasan');
  const isPppk =
    q.examTrack === 'PPPK' ||
    q.examTrack === 'NON_GURU_ASN' ||
    q.examTrack === 'PPPK_KE_ASN' ||
    ['TEKNIS', 'MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA', 'PPPK_KE_ASN', 'NON_GURU_ASN'].includes(
      String(q.subTrack || '')
    );
  const isUkom =
    code.includes('UKOM') ||
    String(q.topic || '').toLowerCase().includes('ukom') ||
    String(q.topic || '').toLowerCase().includes('vignette');

  const sourceType: QuestionSourceType =
    q.sourceType === 'VERIFIED_FR_IMPORT' && (q.verifiedSourceNote || '').trim().length > 0
      ? 'VERIFIED_FR_IMPORT'
      : q.sourceType === 'OFFICIAL_BLUEPRINT_2026_2027'
        ? 'OFFICIAL_BLUEPRINT_2026_2027'
        : q.sourceType === 'FR_PATTERN_RECONSTRUCTION'
          ? 'FR_PATTERN_RECONSTRUCTION'
          : q.source_type === 'original_2027_hots' ||
              q.review_status === 'verified_blueprint_2027' ||
              code.startsWith('SKD674') ||
              code.startsWith('SKB') ||
              code.startsWith('PRE27')
            ? 'OFFICIAL_BLUEPRINT_2026_2027'
            : 'FR_PATTERN_RECONSTRUCTION';

  const examYear: QuestionExamYear =
    q.examYear ||
    (q.examEdition === '2025'
      ? '2025'
      : q.examEdition === '2026'
        ? '2026'
        : isPppk
          ? '2024'
          : '2026/2027');

  const regulationRef =
    regRaw ||
    (isKedinasan
      ? 'KepmenPANRB No. 406 Tahun 2026'
      : isUkom
        ? 'UU No. 17 Tahun 2023 tentang Kesehatan'
        : isPppk
          ? 'KepmenPANRB No. 347/348/349 Tahun 2024'
          : 'KepmenPANRB No. 674 Tahun 2026');

  if (sourceType === 'VERIFIED_FR_IMPORT') {
    return {
      sourceType,
      examYear,
      regulationRef,
      badgeLabel: `FR Terverifikasi · ${examYear}`,
      shortNote: `Impor terverifikasi Admin (${q.verifiedSourceNote || 'catatan terlampir'}).`,
      isVerifiedImport: true
    };
  }

  if (sourceType === 'OFFICIAL_BLUEPRINT_2026_2027') {
    const shortReg = isKedinasan
      ? 'Kisi-Kisi 406/2026'
      : isUkom
        ? 'Kisi-Kisi UKOM 2026'
        : isPppk
          ? 'Kisi-Kisi 2026/2027'
          : 'Kisi-Kisi 674/2026';
    return {
      sourceType,
      examYear,
      regulationRef,
      badgeLabel: shortReg,
      shortNote: 'Rekonstruksi orisinal mengacu kisi-kisi regulasi resmi (bukan naskah verbatim BKN).',
      isVerifiedImport: false
    };
  }

  return {
    sourceType,
    examYear,
    regulationRef,
    badgeLabel: `Pola FR ${examYear}`,
    shortNote: 'Rekonstruksi pola materi historis peserta (bukan naskah verbatim BKN).',
    isVerifiedImport: false
  };
}

export function resolvePackageProvenanceLabel(pkg: Package): string {
  if (pkg.provenanceLabel) return pkg.provenanceLabel;
  if (pkg.sourceType === 'VERIFIED_FR_IMPORT') {
    return `FR Terverifikasi ${pkg.examYear || '2026'}`;
  }
  const id = (pkg.id || '').toLowerCase();
  if (id.includes('kedinasan-2026')) return 'Pola FR 2026 · 406/2026';
  if (id.includes('kedinasan-2024')) return 'Pola FR 2024–2025 · 406/2026';
  if (id.includes('cpns-fr-2024')) return 'Pola FR 2024';
  if (id.includes('cpns-prediksi-2026')) return 'Kisi-Kisi 674/2026';
  if (id.includes('skd-cpns-paket-')) return 'Kisi-Kisi 674/2026';
  if (id.includes('2024-2026') || id.includes('2026-update')) return 'Pola FR 2024–2026';
  if (pkg.exam_track === 'PPPK' || pkg.exam_track === 'NON_GURU_ASN' || pkg.exam_track === 'PPPK_KE_ASN') {
    return 'Pola FR & Kisi-Kisi PPPK';
  }
  return 'Kisi-Kisi 674/2026';
}

export const PROVENANCE_DISCLAIMER_SHORT =
  'Sesuai Peraturan BKN No. 5/2024, naskah soal resmi CAT BKN bersifat rahasia. Paket latihan ini merupakan rekonstruksi pola FR dan pemetaan kisi-kisi resmi, bukan naskah verbatim BKN.';
