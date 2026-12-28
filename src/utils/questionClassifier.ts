import type {
  PackageCode,
  PackageCodeOrUnmapped,
  Question
} from '../types';
import { PACKAGE_CODES } from '../engine/packageCatalog';

export interface SmartClassificationResult {
  packageCode: PackageCodeOrUnmapped;
  packageCodes: PackageCode[];
  confidence: 'high' | 'medium' | 'none';
  ruleMatched: string;
}

export interface OrganizerDryRunSummary {
  total: number;
  byPackage: Record<PackageCode, number>;
  unmappedCount: number;
  unmappedCodes: string[];
  duplicateGroups: {
    stemHash: string;
    stemPreview: string;
    codes: string[];
  }[];
  duplicateRowsCount: number;
  items: {
    originalCode: string;
    canonicalCode: string;
    packageCode: PackageCodeOrUnmapped;
    packageCodes: PackageCode[];
    stemHash: string;
    confidence: 'high' | 'medium' | 'none';
    ruleMatched: string;
    isDuplicate: boolean;
  }[];
}

export function normalizeStemForHash(stem: string): string {
  return String(stem ?? '')
    .toLowerCase()
    .replace(/[.,!?;:"'()[\]{}…]/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Hash deterministik sinkron (dual FNV-1a 32-bit -> 16 hex char)
 * Aman digunakan di browser, Node, Vitest, dan Edge Function tanpa async WebCrypto.
 */
export function computeStemHash(stem: string): string {
  const normalized = normalizeStemForHash(stem);
  if (!normalized) return '0000000000000000';
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < normalized.length; i += 1) {
    const ch = normalized.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 ^= ch + (i & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
}

function getSubTrackSegment(row: {
  category?: string;
  subTrack?: string;
  sub_track?: string;
}): string {
  const raw = String(row.subTrack || row.sub_track || row.category || 'SOAL')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '');
  if (raw.startsWith('TWK')) return 'TWK';
  if (raw.startsWith('TIU')) return 'TIU';
  if (raw.startsWith('TKP')) return 'TKP';
  if (raw.startsWith('TEK')) return 'TEK';
  if (raw.startsWith('MAN')) return 'MAN';
  if (raw.startsWith('SOS')) return 'SOS';
  if (raw.startsWith('WAW')) return 'WAW';
  return (raw || 'GEN').slice(0, 4);
}

/**
 * Smart Classifier Engine — Deterministik, Prioritas Berurutan 1 -> 2 -> 3.
 * Tidak pernah mengubah `code` asli maupun menebak acak bila data ambigu (`UNMAPPED`).
 */
export function classifyQuestionSmart(row: {
  code?: string;
  category?: string;
  subTrack?: string;
  sub_track?: string;
  testTrack?: string;
  test_track?: string;
  topic?: string;
  stem?: string;
  regulationRef?: string;
  regulation_ref?: string;
}): SmartClassificationResult {
  const code = String(row.code ?? '').trim().toUpperCase();
  const subTrack = String(row.subTrack || row.sub_track || '')
    .trim()
    .toUpperCase();
  const testTrack = String(row.testTrack || row.test_track || '')
    .trim()
    .toUpperCase();
  const category = String(row.category ?? '').trim().toUpperCase();
  const topic = String(row.topic ?? '').trim().toLowerCase();
  const regRef = String(row.regulationRef || row.regulation_ref || '')
    .trim()
    .toLowerCase();
  const combinedText = `${topic} ${regRef}`.trim();

  // ---- PRIORITAS 1: Pencocokan Eksplisit sub_track / code prefix ----
  if (
    subTrack.includes('UKOM') ||
    code.includes('UKOM') ||
    /^PKG05[-_]/i.test(code)
  ) {
    return {
      packageCode: 'PKG-05',
      packageCodes: ['PKG-05'],
      confidence: 'high',
      ruleMatched: 'prefix:UKOM'
    };
  }
  if (
    subTrack.includes('KEDINASAN') ||
    subTrack.includes('DIKDIN') ||
    code.includes('KEDINASAN') ||
    code.includes('DIKDIN') ||
    /^KED(?:2[4-9])?[-_0-9]/i.test(code) ||
    /^PKG06[-_]/i.test(code) ||
    (!['TEKNIS', 'MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA'].includes(subTrack) &&
      testTrack !== 'PPPK_NONGURU_TEKNIS' &&
      testTrack !== 'PPPK_GURU' &&
      testTrack !== 'PPPK_NAKES' &&
      /\b(?:sekolah|skd|twk|tiu|tkp)\s+kedinasan\b/i.test(topic))
  ) {
    return {
      packageCode: 'PKG-06',
      packageCodes: ['PKG-06'],
      confidence: 'high',
      ruleMatched: 'prefix:KEDINASAN'
    };
  }

  // PPPK Guru & SKB CPNS Guru (checked before generic SKD/TO/CAT rules)
  if (
    subTrack.startsWith('PPPK_GURU') ||
    subTrack.startsWith('SKB_CPNS_GURU') ||
    /^PPPK(?:2[4-9][A-Z]?)?[-_]GURU/i.test(code) ||
    /^SKB(?:2[4-9][A-Z]?)?[-_]GURU/i.test(code) ||
    /^LAT(?:2[4-9])?[-_]P3KGURU/i.test(code) ||
    /^(?:FR|EXP)(?:2[4-9])?[-_]GURU/i.test(code) ||
    /^UC[-_]GURU/i.test(code) ||
    /^CAT(?:2[4-9])?[-_]GURU/i.test(code) ||
    /^TO\d+[-_]GURU/i.test(code) ||
    /^GURU(?:2[4-9])?[-_0-9]/i.test(code) ||
    code.startsWith('PKG02-')
  ) {
    return {
      packageCode: 'PKG-02',
      packageCodes: ['PKG-02'],
      confidence: 'high',
      ruleMatched: 'prefix:GURU'
    };
  }

  // Nakes Non-Teknis RS/Puskesmas (cukup PKG-03, tidak ikut UKOM)
  if (
    /^PPPK(?:2[4-9][A-Z]?)?[-_]NAKES/i.test(code) &&
    (code.includes('-MAN') ||
      code.includes('-SOS') ||
      code.includes('-WAW') ||
      subTrack === 'MANAJERIAL' ||
      subTrack === 'SOSIOKULTURAL' ||
      subTrack === 'WAWANCARA')
  ) {
    return {
      packageCode: 'PKG-03',
      packageCodes: ['PKG-03'],
      confidence: 'high',
      ruleMatched: 'prefix:PPPK-NAKES-NONTEKNIS'
    };
  }
  if (code.startsWith('PPPK27-NAKES')) {
    return {
      packageCode: 'PKG-03',
      packageCodes: ['PKG-03'],
      confidence: 'high',
      ruleMatched: 'prefix:PPPK27-NAKES-NONTEKNIS'
    };
  }

  // Nakes Klinis & Profesi Kesehatan (berbagi PKG-03 & PKG-05 UKOM)
  if (
    subTrack.startsWith('PPPK_NAKES') ||
    /^(?:NAKES|BIDAN|RAD|DOK|DRG|APT|PRW|PERAWAT|KES)(?:2[4-9])?[-_0-9]/i.test(code) ||
    /^PPPK(?:2[4-9][A-Z]?)?[-_]NAKES/i.test(code) ||
    /^SKB(?:2[4-9][A-Z]?)?[-_](?:NAKES|BIDAN|RAD|DOK|DRG|APT|PERAWAT|KES)/i.test(code) ||
    /^LAT(?:2[4-9])?[-_]P3KNAKES/i.test(code) ||
    /^(?:FR|EXP)(?:2[4-9])?[-_]NAKES/i.test(code) ||
    /^UC[-_]NAKES/i.test(code) ||
    /^CAT(?:2[4-9])?[-_]NAKES/i.test(code) ||
    /^TO\d+[-_]NAKES/i.test(code) ||
    code.startsWith('PKG03-') ||
    (subTrack.startsWith('SKB_PPPK_') &&
      /(perawat|bidan|rad|dok|drg|apt|kes|nakes|farmasi|medis)/i.test(
        subTrack
      ))
  ) {
    const isNonTeknis =
      subTrack === 'MANAJERIAL' ||
      subTrack === 'SOSIOKULTURAL' ||
      subTrack === 'WAWANCARA';
    return {
      packageCode: 'PKG-03',
      packageCodes: isNonTeknis ? ['PKG-03'] : ['PKG-03', 'PKG-05'],
      confidence: 'high',
      ruleMatched: isNonTeknis ? 'prefix:NAKES_NONTEKNIS' : 'prefix:NAKES_CLINICAL'
    };
  }

  // SKD CPNS & PPPK->PNS SKD (berbagi PKG-01 & PKG-06)
  if (
    subTrack.startsWith('SKD_CPNS') ||
    subTrack === 'SKD_PPPK_KE_PNS' ||
    /^SKD(?:2[4-9][A-Z]?)?[-_0-9]/i.test(code) ||
    /^LAT(?:2[4-9])?[-_](?:CPNS|P3KPNS)/i.test(code) ||
    /^CPNS(?:2[4-9])?[-_0-9]/i.test(code) ||
    /^(?:FR|EXP)(?:2[4-9])?[-_]CPNS/i.test(code) ||
    /^UC[-_]CPNS/i.test(code) ||
    /^CAT(?:2[4-9])?[-_](?:TWK|TIU|TKP)/i.test(code) ||
    /^CAT\d{2,4}$/i.test(code) ||
    /^TO\d+[-_](?:TWK|TIU|TKP|\d+)/i.test(code) ||
    /^(?:TWK|TIU|TKP)[-_0-9]/i.test(code) ||
    code.startsWith('PKG01-')
  ) {
    return {
      packageCode: 'PKG-01',
      packageCodes: ['PKG-01', 'PKG-06'],
      confidence: 'high',
      ruleMatched: 'prefix:SKD_CPNS'
    };
  }

  // PPPK Teknis & Operasional (termasuk PPPK001..PPPK025, CAT26/27-NONGURU-*, LAT27-PPPK-*)
  if (
    subTrack.startsWith('PPPK_TEKNIS') ||
    subTrack === 'PPPK_UMUM_INTI' ||
    /^PPPK(?:2[4-9][A-Z]?)?[-_](?:TEKNIS|TEK|MAN|SOS|WAW|UMUM|NONGURU)/i.test(code) ||
    /^PPPK\d{2,4}$/i.test(code) ||
    /^LAT(?:2[4-9])?[-_]PPPK/i.test(code) ||
    /^(?:FR|EXP)(?:2[4-9])?[-_]TEK/i.test(code) ||
    /^UC[-_]TEKNIS/i.test(code) ||
    /^CAT(?:2[4-9])?[-_](?:TEK|NONGURU)/i.test(code) ||
    /^TO\d+[-_](?:TEK|PPPK|NONGURU)/i.test(code) ||
    /^SKB(?:2[4-9][A-Z]?)?[-_]TEK/i.test(code) ||
    code.startsWith('PKG04-')
  ) {
    return {
      packageCode: 'PKG-04',
      packageCodes: ['PKG-04'],
      confidence: 'high',
      ruleMatched: 'prefix:PPPK_TEKNIS'
    };
  }

  // Explicit testTrack metadata fallback (from existing curated dataset)
  if (testTrack === 'PPPK_GURU') {
    return {
      packageCode: 'PKG-02',
      packageCodes: ['PKG-02'],
      confidence: 'high',
      ruleMatched: 'meta:testTrack:PPPK_GURU'
    };
  }
  if (testTrack === 'PPPK_NAKES') {
    const isNonTeknis =
      subTrack === 'MANAJERIAL' ||
      subTrack === 'SOSIOKULTURAL' ||
      subTrack === 'WAWANCARA';
    return {
      packageCode: 'PKG-03',
      packageCodes: isNonTeknis ? ['PKG-03'] : ['PKG-03', 'PKG-05'],
      confidence: 'high',
      ruleMatched: 'meta:testTrack:PPPK_NAKES'
    };
  }
  if (testTrack === 'PPPK_NONGURU_TEKNIS') {
    return {
      packageCode: 'PKG-04',
      packageCodes: ['PKG-04'],
      confidence: 'high',
      ruleMatched: 'meta:testTrack:PPPK_NONGURU_TEKNIS'
    };
  }

  // ---- PRIORITAS 2: Fallback Cerdas dari category & kata kunci topic ----
  if (
    /(perawat|bidan|radiografer|dokter|apoteker|kesehatan|klinis|triase|pasien|farmasi|faskes|puskesmas)/i.test(
      `${category} ${combinedText}`
    )
  ) {
    return {
      packageCode: 'PKG-03',
      packageCodes: ['PKG-03', 'PKG-05'],
      confidence: 'medium',
      ruleMatched: 'keyword:NAKES'
    };
  }

  if (
    /(pedagogik|sjt|bloom|iep|tpack|pppk guru|kurikulum|asesmen diagnostik|pembelajaran berdiferensiasi|guru kelas)/i.test(
      combinedText
    )
  ) {
    return {
      packageCode: 'PKG-02',
      packageCodes: ['PKG-02'],
      confidence: 'medium',
      ruleMatched: 'keyword:GURU'
    };
  }

  if (
    /(perkantoran|kearsipan|\bsop\b|\bbmn\b|layanan operasional|srikandi|tata naskah|pengadaan barang|arsip|manajemen asn|akuntabilitas kinerja|\bsakip\b|spbe|satu data|keterbukaan informasi|standar pelayanan|maklumat pelayanan|pengambilan keputusan|orientasi pada hasil|perekat bangsa|kearifan lokal|kesetaraan gender|anti-suap|etika kerahasiaan|netralitas)/i.test(
      combinedText
    )
  ) {
    return {
      packageCode: 'PKG-04',
      packageCodes: ['PKG-04'],
      confidence: 'medium',
      ruleMatched: 'keyword:PPPK_TEKNIS'
    };
  }

  if (category === 'TWK' || category === 'TIU' || category === 'TKP') {
    // Only auto-map SKD when subTrack isn't PPPK non-teknis/teknis
    if (
      subTrack === 'TEKNIS' ||
      subTrack === 'MANAJERIAL' ||
      subTrack === 'SOSIOKULTURAL' ||
      subTrack === 'WAWANCARA'
    ) {
      return {
        packageCode: 'UNMAPPED',
        packageCodes: [],
        confidence: 'none',
        ruleMatched: 'quarantine:ambiguous_pppk_category'
      };
    }
    return {
      packageCode: 'PKG-01',
      packageCodes: ['PKG-01', 'PKG-06'],
      confidence: 'medium',
      ruleMatched: `category:${category}`
    };
  }

  // ---- PRIORITAS 3: Karantina Aman (UNMAPPED) ----
  return {
    packageCode: 'UNMAPPED',
    packageCodes: [],
    confidence: 'none',
    ruleMatched: 'quarantine:unmapped'
  };
}

export function buildOrganizerDryRunReport(
  questions: Question[]
): OrganizerDryRunSummary {
  const byPackage: Record<PackageCode, number> = {
    'PKG-01': 0,
    'PKG-02': 0,
    'PKG-03': 0,
    'PKG-04': 0,
    'PKG-05': 0,
    'PKG-06': 0
  };
  const seqCounters: Record<string, number> = {};
  const hashToCodes = new Map<string, { stem: string; codes: string[] }>();
  const unmappedCodes: string[] = [];

  const preliminary = questions.map(q => {
    const res = classifyQuestionSmart(q);
    const stemHash = computeStemHash(q.stem);
    const existing = hashToCodes.get(stemHash);
    if (existing) {
      existing.codes.push(q.code);
    } else {
      hashToCodes.set(stemHash, { stem: q.stem, codes: [q.code] });
    }

    const pkgKey =
      res.packageCode === 'UNMAPPED'
        ? 'UNMAPPED'
        : res.packageCode.replace('-', '');
    const seg = getSubTrackSegment(q);
    const counterKey = `${pkgKey}-${seg}`;
    const nextNum = (seqCounters[counterKey] || 0) + 1;
    seqCounters[counterKey] = nextNum;
    const canonicalCode = `${pkgKey}-${seg}-${String(nextNum).padStart(3, '0')}`;

    if (res.packageCode === 'UNMAPPED') {
      unmappedCodes.push(q.code);
    } else {
      byPackage[res.packageCode] += 1;
    }

    return {
      originalCode: q.code,
      canonicalCode,
      packageCode: res.packageCode,
      packageCodes: res.packageCodes,
      stemHash,
      confidence: res.confidence,
      ruleMatched: res.ruleMatched
    };
  });

  const duplicateGroups = Array.from(hashToCodes.entries())
    .filter(([, entry]) => entry.codes.length > 1)
    .map(([stemHash, entry]) => ({
      stemHash,
      stemPreview: entry.stem.slice(0, 120),
      codes: entry.codes
    }));

  const dupCodeSet = new Set<string>();
  duplicateGroups.forEach(group => {
    group.codes.slice(1).forEach(code => dupCodeSet.add(code));
  });

  return {
    total: questions.length,
    byPackage,
    unmappedCount: unmappedCodes.length,
    unmappedCodes,
    duplicateGroups,
    duplicateRowsCount: dupCodeSet.size,
    items: preliminary.map(item => ({
      ...item,
      isDuplicate: dupCodeSet.has(item.originalCode)
    }))
  };
}

export function applySmartOrganizationToQuestions(
  questions: Question[]
): { organized: Question[]; report: OrganizerDryRunSummary } {
  const report = buildOrganizerDryRunReport(questions);
  const byCode = new Map(report.items.map(i => [i.originalCode, i]));
  const organized = questions.map(q => {
    const info = byCode.get(q.code);
    if (!info) return q;
    return {
      ...q,
      packageCode: info.packageCode,
      packageCodes: info.packageCodes,
      canonicalCode: info.canonicalCode,
      stemHash: info.stemHash
    };
  });
  return { organized, report };
}

export function buildNextCanonicalCode(
  pkgCode: PackageCode,
  subTrackOrCategory: string,
  existingCount: number
): string {
  const cleanPkg = pkgCode.replace('-', '');
  const seg = getSubTrackSegment({ subTrack: subTrackOrCategory });
  return `${cleanPkg}-${seg}-${String(existingCount + 1).padStart(3, '0')}`;
}

export function getPackageCodeLabel(code: PackageCodeOrUnmapped): string {
  switch (code) {
    case 'PKG-01':
      return 'SKD CPNS';
    case 'PKG-02':
      return 'Lengkap Guru';
    case 'PKG-03':
      return 'Lengkap Nakes';
    case 'PKG-04':
      return 'PPPK Teknis';
    case 'PKG-05':
      return 'UKOM Nakes';
    case 'PKG-06':
      return 'Kedinasan 2027';
    default:
      return 'Perlu Review';
  }
}

export function isValidPackageCode(val: string): val is PackageCode {
  return PACKAGE_CODES.includes(val as PackageCode);
}
