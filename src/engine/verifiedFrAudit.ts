import type {
  Option,
  PackageCode,
  Question,
  QuestionExamYear,
  QuestionSourceType,
  TrialTrackId
} from '../types';
import { PACKAGE_CODE_META } from './packageCatalog';
import { detectHallucinatedClaim } from './provenance';

export type VerifiedFrImportConfig = {
  packageCode: PackageCode;
  examYear: QuestionExamYear;
  destinationMode: 'practice' | 'tryout';
  verifiedSourceNote: string;
  sourceType: QuestionSourceType;
};

export type AuditIssue = {
  severity: 'error' | 'warning';
  code: string;
  message: string;
};

export type VerifiedFrItemAudit = {
  index: number;
  code: string;
  stemPreview: string;
  passed: boolean;
  issues: AuditIssue[];
  question: Question;
};

export type VerifiedFrBatchAudit = {
  totalParsed: number;
  passedCount: number;
  rejectedCount: number;
  results: VerifiedFrItemAudit[];
  cleanQuestions: Question[];
  parseError?: string;
};

const CLICHE_PATTERNS = [
  /berdasarkan soal di atas/i,
  /dari uraian tersebut/i,
  /maka jawaban yang paling tepat adalah/i,
  /oleh karena itu,\s*dapat disimpulkan/i,
  /sebagai seorang asn yang profesional kita harus/i,
  /mari kita analisis satu per satu/i,
  /dari pernyataan di atas/i,
  /berdasarkan uraian di atas/i,
  /dengan demikian,\s*jawaban yang (paling )?tepat adalah/i,
  /jadi,\s*jawaban yang (paling )?tepat adalah/i,
  /dapat disimpulkan bahwa jawaban/i
];

const OBSOLETE_CPNS_674_RE =
  /\b(analogi\s+kata|padanan\s+kata|antonim|sinonim|lawan\s+kata|persamaan\s+kata|makna\s+kontekstual|ketidaksamaan\s*(gambar|pola|figural)?|odd[\s-]one[\s-]out)\b/i;

const OPTION_IDS = ['A', 'B', 'C', 'D', 'E'] as const;

function countWords(text: string): number {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function normalizeStem(stem: string): string {
  return String(stem || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/**
 * Mencegah CSV Formula Injection saat file template diunduh & dibuka di Excel/Sheets.
 */
export function sanitizeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  const trimmedStart = str.replace(/^\s+/, '');
  const neutralized = /^[=+\-@\t\r]/.test(trimmedStart) ? `'${str}` : str;
  const escaped = neutralized.replace(/"/g, '""');
  return /[",\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
}

export function buildVerifiedFrCsvTemplate(): string {
  const headers = [
    'code',
    'category',
    'topic',
    'stem',
    'option_a',
    'option_b',
    'option_c',
    'option_d',
    'option_e',
    'scores',
    'explanation',
    'tip',
    'regulationRef'
  ];
  const sampleRow = [
    'FR-VER-001',
    'TIU',
    'TIU · Penalaran Induktif',
    'Evaluasi enam unit layanan menunjukkan penerapan antrean daring memangkas waktu tunggu di bawah 20 menit selama tiga bulan. Simpulan yang paling tepat adalah ...',
    'Layanan manual tidak memerlukan perbaikan penjadwalan petugas.',
    'Seluruh instansi negara pasti sudah bebas dari antrean panjang.',
    'Antrean daring berkaitan erat dengan turunnya waktu tunggu layanan.',
    'Waktu tunggu hanya berkurang pada hari kerja di ibu kota.',
    'Jumlah pemohon otomatis menurun setelah jadwal dibuat lebih rapi.',
    '0,0,5,0,0',
    'Trik Cepat: Ambil hubungan sesuai data sampel (6 unit, 3 bulan) → C. Paham Kilat: Jangan melompat ke klaim semua instansi nasional bila data hanya mengamati enam unit.',
    'Hindari kata mutlak seperti seluruh atau pasti pada simpulan induktif.'
    ,
    'KepmenPANRB No. 674 Tahun 2026'
  ];
  return [
    headers.map(sanitizeCsvCell).join(','),
    sampleRow.map(sanitizeCsvCell).join(',')
  ].join('\n');
}

export function buildVerifiedFrJsonTemplate(): string {
  const sample = [
    {
      code: 'FR-VER-001',
      category: 'TIU',
      topic: 'TIU · Penalaran Induktif',
      stem: 'Evaluasi enam unit layanan menunjukkan penerapan antrean daring memangkas waktu tunggu di bawah 20 menit selama tiga bulan. Simpulan yang paling tepat adalah ...',
      options: [
        { id: 'A', text: 'Layanan manual tidak memerlukan perbaikan penjadwalan petugas.', score: 0 },
        { id: 'B', text: 'Seluruh instansi negara pasti sudah bebas dari antrean panjang.', score: 0 },
        { id: 'C', text: 'Antrean daring berkaitan erat dengan turunnya waktu tunggu layanan.', score: 5 },
        { id: 'D', text: 'Waktu tunggu hanya berkurang pada hari kerja di ibu kota.', score: 0 },
        { id: 'E', text: 'Jumlah pemohon otomatis menurun setelah jadwal dibuat lebih rapi.', score: 0 }
      ],
      explanation:
        'Trik Cepat: Ambil hubungan sesuai data sampel (6 unit, 3 bulan) → C. Paham Kilat: Jangan melompat ke klaim semua instansi nasional bila data hanya mengamati enam unit.',
      tip: 'Hindari kata mutlak seperti seluruh atau pasti pada simpulan induktif.',
      regulationRef: 'KepmenPANRB No. 674 Tahun 2026'
    }
  ];
  return JSON.stringify(sample, null, 2);
}

/**
 * Parser CSV ringan RFC-4180 (mendukung tanda kutip ganda & koma di dalam teks).
 */
export function parseCsvRows(raw: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  const text = String(raw || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\n') {
      row.push(cell.trim());
      if (row.some(v => v.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some(v => v.length > 0)) rows.push(row);
  return rows;
}

function unquoteFormulaPrefix(val: string): string {
  if (val.length >= 2 && val[0] === "'" && /^[=+\-@\t\r]/.test(val[1])) {
    return val.slice(1);
  }
  return val;
}

function mapRawToQuestion(
  raw: Record<string, unknown>,
  fallbackIndex: number,
  config: VerifiedFrImportConfig
): Question {
  const pkgMeta = PACKAGE_CODE_META[config.packageCode];
  const isPppk =
    config.packageCode === 'PKG-02' ||
    config.packageCode === 'PKG-03' ||
    config.packageCode === 'PKG-04' ||
    config.packageCode === 'PKG-05';
  const catRaw = String(raw.category || (isPppk ? 'TKP' : 'TWK')).toUpperCase();
  const category: 'TWK' | 'TIU' | 'TKP' =
    catRaw === 'TIU' || catRaw === 'TKP' ? catRaw : 'TWK';

  let options: Option[] = [];
  if (Array.isArray(raw.options)) {
    options = raw.options.map((o, idx) => {
      const obj = (o && typeof o === 'object' ? o : {}) as Record<string, unknown>;
      return {
        id: String(obj.id || OPTION_IDS[idx] || String.fromCharCode(65 + idx)).toUpperCase(),
        text: String(obj.text ?? '').trim(),
        score: Number(obj.score ?? 0),
        reason: typeof obj.reason === 'string' ? obj.reason : undefined
      };
    });
  } else {
    const rawOpts = [
      raw.option_a,
      raw.option_b,
      raw.option_c,
      raw.option_d,
      raw.option_e
    ]
      .map(v => unquoteFormulaPrefix(String(v ?? '').trim()))
      .filter(v => v.length > 0);
    const scoreStr = String(raw.scores || raw.key || '').trim();
    const scoreParts = scoreStr.includes(',')
      ? scoreStr.split(',').map(s => Number(s.trim()))
      : null;
    const keyLetter = !scoreParts && /^[A-E]$/i.test(scoreStr) ? scoreStr.toUpperCase() : '';
    options = rawOpts.map((text, idx) => {
      const id = OPTION_IDS[idx] || String.fromCharCode(65 + idx);
      const score = scoreParts
        ? Number.isFinite(scoreParts[idx])
          ? scoreParts[idx]
          : 0
        : keyLetter === id
          ? 5
          : 0;
      return { id, text, score };
    });
  }

  const code = String(raw.code || `FR-${config.packageCode}-${String(fallbackIndex + 1).padStart(3, '0')}`)
    .trim()
    .toUpperCase();

  const defaultReg =
    config.packageCode === 'PKG-06'
      ? 'KepmenPANRB No. 406 Tahun 2026'
      : config.packageCode === 'PKG-01'
        ? 'KepmenPANRB No. 674 Tahun 2026'
        : config.packageCode === 'PKG-02'
          ? 'KepmenPANRB No. 348/2024 & PermenPANRB No. 7/2026'
          : config.packageCode === 'PKG-03'
            ? 'KepmenPANRB No. 349/2024 & UU No. 17/2023'
            : config.packageCode === 'PKG-05'
              ? 'UU No. 17 Tahun 2023 tentang Kesehatan'
              : 'KepmenPANRB No. 347 Tahun 2024';

  const trackId: TrialTrackId = pkgMeta.bankTrackId;
  const subTrackRaw = String(raw.subTrack || (isPppk ? 'TEKNIS' : category)).toUpperCase();

  return {
    code,
    category,
    subTrack: subTrackRaw as Question['subTrack'],
    examTrack: isPppk ? (config.packageCode === 'PKG-04' ? 'NON_GURU_ASN' : 'PPPK') : 'CPNS',
    testTrack: trackId,
    examEdition: config.examYear === '2026/2027' ? '2027' : (config.examYear as '2024' | '2025' | '2026' extends infer _ ? '2025' | '2026' : '2026'),
    examYear: config.examYear,
    sourceType: config.sourceType,
    verifiedSourceNote: config.verifiedSourceNote.trim(),
    questionPool: config.destinationMode,
    packageCode: config.packageCode,
    packageCodes: [config.packageCode],
    topic: unquoteFormulaPrefix(String(raw.topic || `${category} · Impor Terverifikasi`).trim()),
    regulationRef: unquoteFormulaPrefix(String(raw.regulationRef || defaultReg).trim()),
    stem: unquoteFormulaPrefix(String(raw.stem || '').trim()),
    options,
    explanation: unquoteFormulaPrefix(String(raw.explanation || '').trim()),
    tip: unquoteFormulaPrefix(String(raw.tip || '').trim()),
    source_type: config.sourceType,
    review_status: 'verified_admin_import'
  };
}

export function auditVerifiedFrBatch(
  rawInput: string,
  config: VerifiedFrImportConfig,
  existingQuestions: Question[]
): VerifiedFrBatchAudit {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) {
    return {
      totalParsed: 0,
      passedCount: 0,
      rejectedCount: 0,
      results: [],
      cleanQuestions: [],
      parseError: 'Tempel atau unggah data JSON/CSV terlebih dahulu.'
    };
  }

  let parsedRecords: Record<string, unknown>[] = [];
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const json = JSON.parse(trimmed);
      if (Array.isArray(json)) {
        parsedRecords = json.filter(x => x && typeof x === 'object') as Record<string, unknown>[];
      } else if (json && typeof json === 'object' && Array.isArray((json as { questions?: unknown[] }).questions)) {
        parsedRecords = (json as { questions: Record<string, unknown>[] }).questions;
      } else if (json && typeof json === 'object') {
        parsedRecords = [json as Record<string, unknown>];
      }
    } catch (err) {
      return {
        totalParsed: 0,
        passedCount: 0,
        rejectedCount: 0,
        results: [],
        cleanQuestions: [],
        parseError: `Format JSON tidak valid: ${err instanceof Error ? err.message : 'periksa kurung/koma'}.`
      };
    }
  } else {
    const csvRows = parseCsvRows(trimmed);
    if (csvRows.length < 2) {
      return {
        totalParsed: 0,
        passedCount: 0,
        rejectedCount: 0,
        results: [],
        cleanQuestions: [],
        parseError: 'CSV minimal harus memiliki 1 baris header dan 1 baris data soal.'
      };
    }
    const headers = csvRows[0].map(h => h.toLowerCase().trim());
    for (let i = 1; i < csvRows.length; i++) {
      const rec: Record<string, unknown> = {};
      headers.forEach((h, idx) => {
        rec[h] = csvRows[i][idx] ?? '';
      });
      if (rec.regulationref !== undefined && rec.regulationRef === undefined) {
        rec.regulationRef = rec.regulationref;
      }
      parsedRecords.push(rec);
    }
  }

  const existingCodes = new Set(existingQuestions.map(q => String(q.code || '').trim().toUpperCase()));
  const existingStems = new Set(existingQuestions.map(q => normalizeStem(q.stem)).filter(Boolean));
  const batchCodes = new Set<string>();
  const batchStems = new Set<string>();

  const isCpnsOrKedinasan = config.packageCode === 'PKG-01' || config.packageCode === 'PKG-06';
  const noteTrimmed = config.verifiedSourceNote.trim();

  const results: VerifiedFrItemAudit[] = parsedRecords.map((rec, index) => {
    const q = mapRawToQuestion(rec, index, config);
    const issues: AuditIssue[] = [];
    const stemNorm = normalizeStem(q.stem);

    // 1. Verified source note mandatory for VERIFIED_FR_IMPORT
    if (config.sourceType === 'VERIFIED_FR_IMPORT' && noteTrimmed.length < 5) {
      issues.push({
        severity: 'error',
        code: 'MISSING_SOURCE_NOTE',
        message: 'Catatan sumber FR terverifikasi minimal 5 karakter wajib diisi.'
      });
    }

    // 2. Anti-hallucination check
    const claimHits = detectHallucinatedClaim(
      `${q.topic} ${q.regulationRef || ''} ${q.stem} ${q.explanation || ''} ${noteTrimmed}`,
      config.sourceType
    );
    for (const hit of claimHits) {
      issues.push({
        severity: 'error',
        code: `HALLUCINATION_${hit.id.toUpperCase()}`,
        message: hit.reason
      });
    }

    // 3. Stem & options integrity
    if (stemNorm.length < 10) {
      issues.push({
        severity: 'error',
        code: 'STEM_TOO_SHORT',
        message: 'Teks soal minimal 10 karakter.'
      });
    }
    if (q.options.length < 4 || q.options.length > 5) {
      issues.push({
        severity: 'error',
        code: 'INVALID_OPTION_COUNT',
        message: `Jumlah opsi harus 4 atau 5 (terdeteksi ${q.options.length}).`
      });
    }

    // 4. Duplicate code / stem
    if (existingCodes.has(q.code) || batchCodes.has(q.code)) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_CODE',
        message: `Kode soal ${q.code} sudah ada di bank atau duplikat di batch.`
      });
    }
    if (stemNorm.length >= 20 && (existingStems.has(stemNorm) || batchStems.has(stemNorm))) {
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_STEM',
        message: 'Isi pertanyaan (stem) duplikat dengan soal yang sudah ada.'
      });
    }
    batchCodes.add(q.code);
    if (stemNorm.length >= 20) batchStems.add(stemNorm);

    // 5. Scores & key validation
    const scores = q.options.map(o => Number(o.score ?? NaN));
    if (scores.some(s => !Number.isFinite(s) || s < 0 || s > 5)) {
      issues.push({
        severity: 'error',
        code: 'INVALID_SCORE_RANGE',
        message: 'Skor opsi harus berupa angka 0 s.d. 5.'
      });
    } else if (q.options.length >= 4) {
      const maxS = Math.max(...scores);
      const minS = Math.min(...scores);
      const uniqueS = new Set(scores);
      if (maxS <= 0) {
        issues.push({
          severity: 'error',
          code: 'NO_POSITIVE_KEY',
          message: 'Tidak ada opsi dengan skor benar (> 0).'
        });
      }
      const isPppkTrack = !isCpnsOrKedinasan;
      const isPppk4 = isPppkTrack && q.options.length === 4 && uniqueS.size === 4 && maxS === 4 && minS === 1;
      const isGraded5 = q.options.length === 5 && uniqueS.size === 5 && maxS === 5 && minS === 1;

      if (!isPppkTrack && q.category === 'TKP' && !isGraded5) {
        issues.push({
          severity: 'error',
          code: 'INVALID_TKP_WEIGHTS',
          message: 'Soal TKP CPNS/Kedinasan wajib 5 opsi dengan bobot unik 1–5.'
        });
      } else if (isPppkTrack && q.category === 'TKP' && !isPppk4 && !isGraded5) {
        issues.push({
          severity: 'error',
          code: 'INVALID_PPPK_WEIGHTS',
          message: 'Soal SJT/Manajerial/Soskul/Wawancara PPPK wajib bobot unik 1–4 atau 1–5.'
        });
      } else if (!isPppk4 && !isGraded5 && scores.filter(s => s === maxS).length > 1) {
        issues.push({
          severity: 'error',
          code: 'MULTIPLE_TOP_KEYS',
          message: 'Soal biner tidak boleh memiliki lebih dari 1 opsi bernilai tertinggi.'
        });
      }
    }

    // 6. Length bias (> 1.18x or < 0.82x on prose items)
    if (q.options.length >= 4 && scores.every(Number.isFinite)) {
      const wordCounts = q.options.map(o => countWords(o.text));
      const avgWords = wordCounts.reduce((a, b) => a + b, 0) / wordCounts.length;
      if (avgWords >= 3.5) {
        const maxS = Math.max(...scores);
        const bestIdx = scores.indexOf(maxS);
        const bestW = wordCounts[bestIdx];
        const dist = wordCounts.filter((_, i) => i !== bestIdx);
        const avgDist = dist.reduce((a, b) => a + b, 0) / dist.length;
        const ratio = avgDist > 0 ? bestW / avgDist : 1;
        if (ratio > 1.18 || ratio < 0.82) {
          issues.push({
            severity: 'error',
            code: 'LENGTH_BIAS',
            message: `Rasio panjang opsi kunci (${ratio.toFixed(2)}x) di luar batas wajar 0.82x–1.18x.`
          });
        }
      }
    }

    // 7. Obsolete CPNS 674/2026 topics in TIU
    if (isCpnsOrKedinasan && q.category === 'TIU') {
      const blob = `${q.topic} ${q.stem}`;
      if (OBSOLETE_CPNS_674_RE.test(blob)) {
        issues.push({
          severity: 'error',
          code: 'OBSOLETE_TOPIC_674',
          message: 'Materi usang KepmenPANRB 674/2026 terdeteksi (Analogi Kata/Antonim/Sinonim/Makna Kontekstual/Ketidaksamaan Gambar).'
        });
      }
    }

    // 8. Cliché explanation detection
    if (CLICHE_PATTERNS.some(re => re.test(String(q.explanation || '')))) {
      issues.push({
        severity: 'error',
        code: 'CLICHE_EXPLANATION',
        message: 'Pembahasan mengandung frasa klise generik. Gunakan format ringkas Trik Cepat + Paham Kilat.'
      });
    }

    const passed = !issues.some(i => i.severity === 'error');
    return {
      index,
      code: q.code,
      stemPreview: q.stem.slice(0, 72) + (q.stem.length > 72 ? '…' : ''),
      passed,
      issues,
      question: q
    };
  });

  const cleanQuestions = results.filter(r => r.passed).map(r => r.question);
  return {
    totalParsed: results.length,
    passedCount: cleanQuestions.length,
    rejectedCount: results.length - cleanQuestions.length,
    results,
    cleanQuestions
  };
}
