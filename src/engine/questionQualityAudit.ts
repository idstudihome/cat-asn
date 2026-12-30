import type { Question } from '../types';
import {
  isValidRichVisualQuestion,
  toPlainReadableText,
  validateRichQuestionContent
} from './richQuestionContent';
import { detectHallucinatedClaim } from './provenance';

export type QualityDefectCategory =
  | 'LENGTH_BIAS'
  | 'STRICT_LONGEST_KEY'
  | 'ABSURD_DISTRACTOR'
  | 'OBSOLETE_REGULATION'
  | 'OBSOLETE_TOPIC'
  | 'CLICHE_EXPLANATION'
  | 'OPTION_LETTER_REF'
  | 'WEAK_TIP'
  | 'INTEGRITY_ERROR';

export interface QualityIssue {
  category: QualityDefectCategory;
  severity: 'error' | 'warning';
  code: string;
  message: string;
}

export interface QuestionQualityReport {
  code: string;
  passed: boolean;
  needsReview: boolean;
  isProse: boolean;
  bestLetter: string;
  bestWords: number;
  avgDistractorWords: number;
  maxDistractorWords: number;
  lengthRatio: number;
  isStrictLongestKey: boolean;
  issues: QualityIssue[];
}

export interface BankQualitySummary {
  totalQuestions: number;
  proseQuestions: number;
  passedCount: number;
  failedCount: number;
  needsReviewCount: number;
  lengthBiasCount: number;
  strictLongestKeyCount: number;
  strictLongestKeyPct: number;
  absurdDistractorCount: number;
  obsoleteRegulationCount: number;
  obsoleteTopicCount: number;
  clicheExplanationCount: number;
  optionLetterRefCount: number;
  weakTipCount: number;
  weakExplanationOrTipCount: number;
  integrityErrorCount: number;
  duplicateCodeCount: number;
  duplicateStemCount: number;
  keyDist: Record<'A' | 'B' | 'C' | 'D' | 'E', number>;
  keySkew: string[];
  hasFiveOptionOnlySkew: boolean;
}

export interface BankQualityAuditResult {
  summary: BankQualitySummary;
  reports: QuestionQualityReport[];
  problematicCodes: string[];
  duplicateCodes: Array<{ code: string; firstIndex: number; dupIndex: number }>;
  duplicateStems: Array<{ code: string; matches: string }>;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const CLICHE_EXPLANATION_PATTERNS: ReadonlyArray<{ label: string; re: RegExp }> = [
  { label: 'berdasarkan_soal_di_atas', re: /\bberdasarkan soal di atas\b/i },
  { label: 'dari_uraian_tersebut', re: /\bdari uraian tersebut\b/i },
  { label: 'dari_pernyataan_di_atas', re: /\bdari pernyataan di atas\b/i },
  { label: 'berdasarkan_uraian_di_atas', re: /\bberdasarkan uraian di atas\b/i },
  { label: 'oleh_karena_itu', re: /(?<!['"“‘])\boleh karena itu\b(?!['"”’])/i },
  { label: 'maka_jawaban_paling_tepat', re: /\bmaka jawaban yang (paling )?tepat\b/i },
  { label: 'dengan_demikian_jawaban', re: /\bdengan demikian,?\s*jawaban yang (paling )?tepat\b/i },
  { label: 'jadi_jawaban_tepat', re: /\bjadi,?\s*jawaban yang (paling )?tepat\b/i },
  { label: 'dapat_disimpulkan', re: /\bdapat disimpulkan\b/i },
  { label: 'sebagai_asn_profesional', re: /\bsebagai (seorang )?asn yang profesional,?\s*kita\b/i },
  { label: 'mari_kita_analisis', re: /\bmari kita analisis satu per satu\b/i }
];

export const OPTION_LETTER_REF_PATTERNS: ReadonlyArray<{ label: string; re: RegExp }> = [
  { label: 'opsi_huruf', re: /\b(?:opsi|pilihan|kunci|jawaban)\s+[A-E]\b(?=\s*(?:[,.;:!?()—–-]|$|dan\b|atau\b|lebih\b|kurang\b|benar\b|salah\b|tepat\b|menunjukkan\b|merupakan\b|adalah\b|bernilai\b|skor\b|bobot\b|memuat\b|menekankan\b|langsung\b|paling\b|hanya\b|tidak\b|justru\b|karena\b|sebab\b|yaitu\b|yakni\b|sebagai\b|di\b|pada\b|yang\b|mengarah\b|menggunakan\b|memilih\b|melanggar\b|mengabaikan\b))/gi },
  { label: 'panah_huruf', re: /(?:→|->|=>)\s*(?:opsi\s+|pilihan\s+|kunci\s+)?[A-E]\b(?=\s*(?:[,.;:!?()—–-]|$))/g },
  { label: 'kunci_titik_dua', re: /\bkunci\s*:\s*[A-E]\b/gi }
];

export const ABSURD_DISTRACTOR_PATTERNS: ReadonlyArray<{ label: string; re: RegExp }> = [
  { label: 'berdiri_menghadap_tembok', re: /berdiri\s+menghadap\s+tembok/i },
  { label: 'main_gim', re: /\b(main|bermain)\s+(gim|game)\b/i },
  { label: 'memukul_kekerasan', re: /\b(memukul|menampar|menendang|mencaci\s+maki)\b/i },
  { label: 'memarahi_keras', re: /\b(memarahi\s+(dengan\s+)?keras|membentak\s+(keras|siswa|pasien|warga))\b/i },
  { label: 'mengusir', re: /\bmengusir\s+(siswa|murid|peserta\s+didik|pasien|warga|masyarakat|keluarga)\b/i },
  { label: 'tidur_sepanjang_hari', re: /\btidur\s+sepanjang\s+hari\b/i },
  { label: 'tidak_peduli_sama_sekali', re: /\btidak\s+peduli\s+sama\s+sekali\b/i },
  { label: 'menghapus_seluruh_data', re: /\bmenghapus\s+(seluruh|semua)\s+data\b/i },
  { label: 'membiarkan_pasien_mati', re: /\bmembiarkan\s+pasien\s+(mati|meninggal|kesakitan)\b/i },
  { label: 'menolak_semua_tugas', re: /\bmenolak\s+(semua|seluruh)\s+tugas\b/i },
  { label: 'tidak_mau_membantu', re: /\btidak\s+mau\s+membantu\s+sama\s+sekali\b/i },
  { label: 'bolos_bekerja', re: /\b(bolos\s+(bekerja|kerja|tugas)|kabur\s+dari\s+tugas)\b/i },
  { label: 'merusak_fasilitas', re: /\b(merusak\s+fasilitas|membakar\s+dokumen|mencuri\s+uang)\b/i },
  { label: 'mengunci_di_luar', re: /\bmengunci\s+(siswa|murid|anak)\s+di\s+luar\b/i },
  { label: 'mengabaikan_pasien_kritis', re: /\bmengabaikan\s+pasien\s+(kritis|gawat|darurat)\b/i },
  { label: 'pura_pura_tidak_tahu', re: /\bpura[-\s]pura\s+tidak\s+tahu\b/i },
  { label: 'menyuruh_pulang_selamanya', re: /\bmenyuruh\s+(siswa|murid)\s+pulang\s+selamanya\b/i }
];

export const OBSOLETE_REGULATION_PATTERNS: ReadonlyArray<{
  label: string;
  re: RegExp;
  replacement: string;
}> = [
  {
    label: 'kepmenpanrb_321_2024',
    re: /\b(?:kepmen\s*panrb|kepmenpan[-\s]*rb|kemen\s*panrb)?\s*(?:no\.?\s*)?321\s*(?:\/|\s+tahun\s+)\s*2024\b/i,
    replacement: 'KepmenPANRB No. 674/2026'
  },
  {
    label: 'kepmenpanrb_344_2024',
    re: /\b(?:kepmen\s*panrb|kepmenpan[-\s]*rb|kemen\s*panrb)?\s*(?:no\.?\s*)?344\s*(?:\/|\s+tahun\s+)\s*2024\b/i,
    replacement: 'KepmenPANRB No. 406/2026'
  }
];

export const OBSOLETE_FIGURAL_RE =
  /\bketidaksamaan\s*(gambar|pola|figural)?\b|\bfigural\s+ketidaksamaan\b|\bgambar\s+yang\s+berbeda\b|\bgambar\s+(asing|ganjil)\b|\btidak\s+sekelompok\b|\bodd[\s-]one[\s-]out\b|\bberbeda\s+dari\s+(keempat|empat|4)\s+gambar\b|\btidak\s+sama\s+dengan\s+keempat\s+gambar\b|\b4\s+rotasi\s+identik\b|\bbukan\s+rotasi\s+dari\b/i;

export const OBSOLETE_VERBAL_EXPLICIT_RE =
  /\bsinonim\b|\bantonim\b|\banalogi\s+kata\b|\bverbal\s+analogi\b|\banalogi\s+verbal\b|\bpadanan\s+kata\b|\bhubungan\s+kata\b|\bpersamaan\s+kata\b|\blawan\s+kata\b|\bperbandingan\s+kata\b|\bsetara\s+dengan\s+pasangan\s+kata\b|\bkalimat\s+analogi\b/i;

export const OBSOLETE_VERBAL_ANALOGY_RE =
  /\banalogi\b|\bpadanan\s+kata\b|\bhubungan\s+kata\b|\bhubungan\s+makna\s+yang\s+paling\s+setara\b|\bhubungan\s+objek\s+pada\s+kalimat\b|\bantonim\b|\bsinonim\b|\blawan\s+kata\b|\bpersamaan\s+kata\b|\banalogi\s+kata\b|\bverbal\s+analogi\b|\banalogi\s+verbal\b|\bmakna\s+kontekstual\b|\b[A-Z]{3,}\s*:\s*[A-Z]{3,}\s*(=|:)\s*[A-Z]{3,}/i;

const FIGURAL_INDICATOR_RE =
  /\bfigural\b|\bmatriks\b|\bserial\b|\brotasi\b|\bpencerminan\b|\bgeometri\b|\bgambar\b/i;

export function countWords(text: string): number {
  const clean = String(text || '').trim();
  if (!clean) return 0;
  return clean.split(/\s+/).filter(Boolean).length;
}

export function normalizeAuditText(text: string): string {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export function isSkdCpnsOrKedinasanItem(q: Question, sourceHint = ''): boolean {
  const code = String(q.code || '').toUpperCase();
  const cat = String(q.category || '').toUpperCase();
  const sub = String(q.subTrack || '').toUpperCase();
  const hint = sourceHint.toUpperCase();
  return (
    cat === 'TWK' ||
    cat === 'TIU' ||
    cat === 'TKP' ||
    sub.includes('TWK') ||
    sub.includes('TIU') ||
    sub.includes('TKP') ||
    hint.includes('SKD') ||
    hint.includes('CPNS') ||
    hint.includes('KEDINASAN') ||
    code.startsWith('SKD') ||
    code.startsWith('TWK') ||
    code.startsWith('TIU') ||
    code.startsWith('TKP') ||
    code.startsWith('KED')
  );
}

export function findOptionLetterRefs(explanation: string): string[] {
  const text = String(explanation || '');
  const hits: string[] = [];
  for (const pat of OPTION_LETTER_REF_PATTERNS) {
    pat.re.lastIndex = 0;
    const matches = text.match(pat.re);
    if (matches) {
      for (const m of matches) {
        // Ignore legitimate abbreviations like "Vitamin A", "Tipe A", "Kelas B", "Golongan A", "Huruf C", "Poin A"
        hits.push(m.trim());
      }
    }
  }
  return Array.from(new Set(hits));
}

export function isPppkOrGradedTrack(q: Question): boolean {
  const examTrack = String(q.examTrack || '').toUpperCase();
  const sub = String(q.subTrack || '').toUpperCase();
  const testTrack = String(q.testTrack || '').toUpperCase();
  const code = String(q.code || '').toUpperCase();
  return (
    examTrack === 'PPPK' ||
    examTrack === 'NON_GURU_ASN' ||
    ['MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA', 'TEKNIS', 'PPPK_KE_ASN', 'NON_GURU_ASN'].includes(sub) ||
    testTrack.startsWith('PPPK') ||
    code.includes('PPPK')
  );
}

export function auditSingleQuestionQuality(
  q: Question,
  options?: {
    sourceHint?: string;
    minTipLength?: number;
    strictLengthRatioMin?: number;
    strictLengthRatioMax?: number;
    proseMinAvgDistractorWords?: number;
  }
): QuestionQualityReport {
  const sourceHint = options?.sourceHint || '';
  const minTipLength = options?.minTipLength ?? 25;
  const minRatio = options?.strictLengthRatioMin ?? 0.85;
  const maxRatio = options?.strictLengthRatioMax ?? 1.15;
  const proseMinAvg = options?.proseMinAvgDistractorWords ?? 5;

  const code = String(q.code || '(tanpa-kode)').trim() || '(tanpa-kode)';
  const opts = Array.isArray(q.options) ? q.options : [];
  const issues: QualityIssue[] = [];
  const stemNorm = normalizeAuditText(q.stem || '');

  // 6. Integrity & score structure
  if (!q.stem || stemNorm.length < 10) {
    issues.push({
      category: 'INTEGRITY_ERROR',
      severity: 'error',
      code: 'STEM_TOO_SHORT',
      message: 'Teks soal kosong atau terlalu pendek (< 10 karakter).'
    });
  }
  if (opts.length < 4 || opts.length > 5) {
    issues.push({
      category: 'INTEGRITY_ERROR',
      severity: 'error',
      code: 'INVALID_OPTION_COUNT',
      message: `Jumlah opsi harus 4 atau 5 (ditemukan ${opts.length}).`
    });
  }

  const isVisualOptionsValid = isValidRichVisualQuestion(q);
  const normalizedOptTexts = opts.map(o => normalizeAuditText(o.text || ''));
  if (!isVisualOptionsValid && opts.length >= 2 && new Set(normalizedOptTexts.filter(Boolean)).size !== opts.length) {
    issues.push({
      category: 'INTEGRITY_ERROR',
      severity: 'error',
      code: 'DUPLICATE_OPTIONS',
      message: 'Ada teks opsi jawaban yang kosong atau kembar dalam satu soal.'
    });
  }

  // Visual & Rich Content Quality Audit (zero impact on legacy text questions)
  if (q.richContent || opts.some(o => Boolean(o.visual))) {
    const richIssues = validateRichQuestionContent(q.richContent, opts);
    for (const ri of richIssues) {
      issues.push({
        category: 'INTEGRITY_ERROR',
        severity: 'error',
        code: ri.code,
        message: ri.message
      });
    }
  }

  for (const o of opts) {
    const op = (String(o.text || '').match(/\(/g) || []).length;
    const cl = (String(o.text || '').match(/\)/g) || []).length;
    if (op !== cl) {
      issues.push({
        category: 'INTEGRITY_ERROR',
        severity: 'error',
        code: 'UNBALANCED_PAREN',
        message: `Tanda kurung tidak seimbang pada opsi ${o.id}.`
      });
    }
  }

  const scores = opts.map(o => Number(o.score ?? NaN));
  const scoresValid = opts.length > 0 && scores.every(s => Number.isFinite(s) && s >= 0 && s <= 5);
  let maxScore = 0;
  let minScore = 0;
  let bestIdx = -1;
  let bestLetter = '';

  if (!scoresValid) {
    issues.push({
      category: 'INTEGRITY_ERROR',
      severity: 'error',
      code: 'INVALID_SCORE_RANGE',
      message: 'Skor opsi wajib berupa angka valid antara 0 s.d. 5.'
    });
  } else {
    maxScore = Math.max(...scores);
    minScore = Math.min(...scores);
    bestIdx = scores.indexOf(maxScore);
    const bestOpt = opts[bestIdx];
    const candidateLetter = String(bestOpt?.id || OPTION_LETTERS[bestIdx] || '').toUpperCase();
    bestLetter = ['A', 'B', 'C', 'D', 'E'].includes(candidateLetter)
      ? candidateLetter
      : (OPTION_LETTERS[bestIdx] || '');

    if (maxScore <= 0) {
      issues.push({
        category: 'INTEGRITY_ERROR',
        severity: 'error',
        code: 'NO_POSITIVE_KEY',
        message: 'Tidak ada opsi dengan skor benar (> 0).'
      });
    }

    const cat = String(q.category || '').toUpperCase();
    const uniqueScores = new Set(scores);
    const isPppk = isPppkOrGradedTrack(q);
    const isGraded4 = isPppk && opts.length === 4 && uniqueScores.size === 4 && maxScore === 4 && minScore === 1;
    const isGraded5 = !isGraded4 && opts.length === 5 && uniqueScores.size === 5 && maxScore === 5 && minScore === 1;
    const isBinary5 = opts.length === 5 && maxScore === 5 && minScore === 0 && scores.filter(s => s === 5).length === 1 && scores.filter(s => s === 0).length === 4;

    if (cat === 'TKP' && !isPppk && !isGraded5) {
      issues.push({
        category: 'INTEGRITY_ERROR',
        severity: 'error',
        code: 'INVALID_TKP_WEIGHTS',
        message: `TKP CPNS/Kedinasan wajib 5 opsi dengan bobot unik 1–5 (ditemukan: ${scores.join(',')}).`
      });
    } else if (isPppk && cat === 'TKP' && !isGraded4 && !isGraded5) {
      issues.push({
        category: 'INTEGRITY_ERROR',
        severity: 'error',
        code: 'INVALID_PPPK_WEIGHTS',
        message: `SJT/Manajerial/Soskul/Wawancara wajib bobot unik 1–4 atau 1–5 (ditemukan: ${scores.join(',')}).`
      });
    } else if (!isGraded4 && !isGraded5 && !isBinary5) {
      issues.push({
        category: 'INTEGRITY_ERROR',
        severity: 'error',
        code: 'INVALID_BINARY_SCORES',
        message: `Soal biner/berjenjang wajib tepat satu opsi 5 dan sisanya 0 (5 opsi) atau skala penuh 1–5 / 1–4 (ditemukan: ${scores.join(',')}).`
      });
    }
  }

  // Anti-hallucination provenance check
  const claimBlob = `${q.topic || ''} ${q.regulationRef || ''} ${q.stem || ''} ${q.explanation || ''} ${q.verifiedSourceNote || ''}`;
  const hallucinations = detectHallucinatedClaim(claimBlob, q.sourceType);
  for (const h of hallucinations) {
    issues.push({
      category: 'INTEGRITY_ERROR',
      severity: 'error',
      code: `FALSE_CLAIM_${h.id.toUpperCase()}`,
      message: h.reason
    });
  }

  // 1. Strict Length Bias & STRICT_LONGEST_KEY
  let isProse = false;
  let bestWords = 0;
  let avgDistractorWords = 0;
  let maxDistractorWords = 0;
  let lengthRatio = 1;
  let isStrictLongestKey = false;

  if (opts.length >= 4 && bestIdx >= 0) {
    const wordCounts = opts.map(o => countWords(o.text || ''));
    bestWords = wordCounts[bestIdx];
    const distractors = wordCounts.filter((_, i) => i !== bestIdx);
    avgDistractorWords =
      distractors.length > 0
        ? distractors.reduce((a, b) => a + b, 0) / distractors.length
        : bestWords;
    maxDistractorWords = distractors.length > 0 ? Math.max(...distractors) : bestWords;
    lengthRatio = avgDistractorWords > 0 ? Number((bestWords / avgDistractorWords).toFixed(2)) : 1;

    if (!isVisualOptionsValid && avgDistractorWords >= proseMinAvg) {
      isProse = true;
      if (lengthRatio > maxRatio || lengthRatio < minRatio) {
        issues.push({
          category: 'LENGTH_BIAS',
          severity: 'error',
          code: 'LENGTH_BIAS',
          message: `Rasio panjang kunci (${lengthRatio.toFixed(2)}x; ${bestWords} kata vs rata-rata pengecoh ${avgDistractorWords.toFixed(1)} kata) di luar batas ketat ${minRatio.toFixed(2)}x–${maxRatio.toFixed(2)}x.`
        });
      }
      if (bestWords > maxDistractorWords && bestWords - maxDistractorWords >= 2) {
        isStrictLongestKey = true;
        issues.push({
          category: 'STRICT_LONGEST_KEY',
          severity: 'warning',
          code: 'STRICT_LONGEST_KEY',
          message: `Kunci jawaban paling panjang mutlak (${bestWords} kata vs maks pengecoh ${maxDistractorWords} kata, selisih +${bestWords - maxDistractorWords}).`
        });
      }
    }
  }

  // 2. Absurd / Strawman Distractor Detector (check distractors with score < maxScore)
  if (opts.length >= 4 && scoresValid) {
    for (const o of opts) {
      if (Number(o.score ?? 0) >= maxScore) continue;
      const optText = String(o.text || '');
      for (const pat of ABSURD_DISTRACTOR_PATTERNS) {
        if (pat.re.test(optText)) {
          issues.push({
            category: 'ABSURD_DISTRACTOR',
            severity: 'error',
            code: `ABSURD_${pat.label.toUpperCase()}`,
            message: `Pengecoh ekstrem/konyol terdeteksi pada opsi ${o.id}: "${pat.label.replace(/_/g, ' ')}".`
          });
          break;
        }
      }
    }
  }

  // 3. Obsolete regulation (321/2024 & 344/2024) + obsolete CPNS 674/2026 TIU topics
  const regBlob = `${q.regulationRef || ''} ${q.topic || ''} ${q.explanation || ''} ${q.tip || ''} ${q.stem || ''}`;
  for (const pat of OBSOLETE_REGULATION_PATTERNS) {
    if (pat.re.test(regBlob)) {
      issues.push({
        category: 'OBSOLETE_REGULATION',
        severity: 'error',
        code: `OBSOLETE_${pat.label.toUpperCase()}`,
        message: `Regulasi usang terdeteksi (${pat.label.replace(/_/g, ' ')}). Wajib perbarui ke ${pat.replacement}.`
      });
    }
  }

  const isTiuItem =
    String(q.category || '').toUpperCase() === 'TIU' ||
    String(q.subTrack || '').toUpperCase() === 'TIU';
  if (isSkdCpnsOrKedinasanItem(q, sourceHint) && isTiuItem) {
    const topicBlob = `${q.topic || ''} ${q.regulationRef || ''}`;
    const stemBlob = `${q.stem || ''}`;
    const combinedBlob = `${topicBlob} ${stemBlob}`;
    const isFigural =
      FIGURAL_INDICATOR_RE.test(topicBlob) ||
      Boolean(q.visual) ||
      q.richContent?.visual_type === 'matrix_3x3' ||
      q.richContent?.visual_type === 'figural_series' ||
      q.richContent?.visual_type === 'figural_analogy';
    if (OBSOLETE_FIGURAL_RE.test(combinedBlob)) {
      issues.push({
        category: 'OBSOLETE_TOPIC',
        severity: 'error',
        code: 'OBSOLETE_FIGURAL_674',
        message: 'Topik usang ketidaksamaan gambar/figural tidak sesuai KepmenPANRB No. 674/2026 (ganti ke Penalaran Matriks 3×3).'
      });
    } else if (
      OBSOLETE_VERBAL_EXPLICIT_RE.test(combinedBlob) ||
      (!isFigural && OBSOLETE_VERBAL_ANALOGY_RE.test(combinedBlob))
    ) {
      issues.push({
        category: 'OBSOLETE_TOPIC',
        severity: 'error',
        code: 'OBSOLETE_VERBAL_674',
        message: 'Topik usang sinonim/antonim/analogi kata/verbal analogi tidak sesuai KepmenPANRB No. 674/2026 (ganti ke Penalaran Induktif).'
      });
    }
  }

  // 4. Practical explanation (no clichés, no option letter refs) & concrete tip (>= 25 chars, distinct)
  const expText = String(q.explanation || '').trim();
  const tipText = String(q.tip || '').trim();

  if (expText.length < 20) {
    issues.push({
      category: 'CLICHE_EXPLANATION',
      severity: 'error',
      code: 'EXPLANATION_TOO_SHORT',
      message: 'Pembahasan terlalu singkat atau kosong (< 20 karakter).'
    });
  } else {
    for (const pat of CLICHE_EXPLANATION_PATTERNS) {
      if (pat.re.test(expText)) {
        issues.push({
          category: 'CLICHE_EXPLANATION',
          severity: 'error',
          code: `CLICHE_${pat.label.toUpperCase()}`,
          message: `Pembahasan mengandung klise "${pat.label.replace(/_/g, ' ')}".`
        });
      }
    }
  }

  const letterRefs = findOptionLetterRefs(expText);
  if (letterRefs.length > 0) {
    issues.push({
      category: 'OPTION_LETTER_REF',
      severity: 'error',
      code: 'OPTION_LETTER_REF',
      message: `Pembahasan menyebut huruf opsi (${letterRefs.slice(0, 3).join(', ')}); urutan opsi diacak sistem CAT.`
    });
  }

  if (tipText.length < minTipLength) {
    issues.push({
      category: 'WEAK_TIP',
      severity: 'error',
      code: 'TIP_TOO_SHORT_OR_EMPTY',
      message: `Trik cepat (tip) kosong atau terlalu pendek (< ${minTipLength} karakter).`
    });
  } else if (normalizeAuditText(tipText) === normalizeAuditText(expText)) {
    issues.push({
      category: 'WEAK_TIP',
      severity: 'error',
      code: 'TIP_EQUALS_EXPLANATION',
      message: 'Trik cepat (tip) tidak boleh identik dengan teks pembahasan.'
    });
  }

  const hasError = issues.some(i => i.severity === 'error');
  const needsReview = hasError || issues.length > 0;

  return {
    code,
    passed: !hasError,
    needsReview,
    isProse,
    bestLetter,
    bestWords,
    avgDistractorWords: Number(avgDistractorWords.toFixed(1)),
    maxDistractorWords,
    lengthRatio,
    isStrictLongestKey,
    issues
  };
}

export function auditQuestionBankQuality(
  questions: readonly Question[],
  options?: { sourceHint?: string; checkSkew?: boolean }
): BankQualityAuditResult {
  const reports: QuestionQualityReport[] = [];
  const seenCodes = new Map<string, number>();
  const seenStems = new Map<string, string>();
  const duplicateCodes: Array<{ code: string; firstIndex: number; dupIndex: number }> = [];
  const duplicateStems: Array<{ code: string; matches: string }> = [];
  const keyDist: Record<'A' | 'B' | 'C' | 'D' | 'E', number> = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0
  };
  let fiveOptionCount = 0;

  questions.forEach((q, idx) => {
    const report = auditSingleQuestionQuality(q, { sourceHint: options?.sourceHint });
    reports.push(report);

    const codeKey = report.code.toUpperCase();
    if (seenCodes.has(codeKey)) {
      duplicateCodes.push({
        code: report.code,
        firstIndex: seenCodes.get(codeKey) as number,
        dupIndex: idx
      });
    } else {
      seenCodes.set(codeKey, idx);
    }

    const stemNorm = normalizeAuditText(q.richContent ? toPlainReadableText(q.stem || '') : (q.stem || ''));
    if (stemNorm.length >= 20) {
      if (seenStems.has(stemNorm)) {
        duplicateStems.push({ code: report.code, matches: seenStems.get(stemNorm) as string });
      } else {
        seenStems.set(stemNorm, report.code);
      }
    }

    if (Array.isArray(q.options) && q.options.length === 5) fiveOptionCount += 1;
    if (report.bestLetter && report.bestLetter in keyDist) {
      keyDist[report.bestLetter as keyof typeof keyDist] += 1;
    }
  });

  const proseQuestions = reports.filter(r => r.isProse).length;
  const strictLongestKeyCount = reports.filter(r => r.isStrictLongestKey).length;
  const strictLongestKeyPct =
    proseQuestions > 0 ? Number(((strictLongestKeyCount / proseQuestions) * 100).toFixed(1)) : 0;

  const hasCat = (r: QuestionQualityReport, cat: QualityDefectCategory) =>
    r.issues.some(i => i.category === cat);

  const lengthBiasCount = reports.filter(r => hasCat(r, 'LENGTH_BIAS')).length;
  const absurdDistractorCount = reports.filter(r => hasCat(r, 'ABSURD_DISTRACTOR')).length;
  const obsoleteRegulationCount = reports.filter(r => hasCat(r, 'OBSOLETE_REGULATION')).length;
  const obsoleteTopicCount = reports.filter(r => hasCat(r, 'OBSOLETE_TOPIC')).length;
  const clicheExplanationCount = reports.filter(r => hasCat(r, 'CLICHE_EXPLANATION')).length;
  const optionLetterRefCount = reports.filter(r => hasCat(r, 'OPTION_LETTER_REF')).length;
  const weakTipCount = reports.filter(r => hasCat(r, 'WEAK_TIP')).length;
  const weakExplanationOrTipCount = reports.filter(
    r => hasCat(r, 'CLICHE_EXPLANATION') || hasCat(r, 'OPTION_LETTER_REF') || hasCat(r, 'WEAK_TIP')
  ).length;
  const integrityErrorCount = reports.filter(r => hasCat(r, 'INTEGRITY_ERROR')).length;
  const passedCount = reports.filter(r => r.passed).length;
  const failedCount = reports.length - passedCount;
  const needsReviewCount = reports.filter(r => r.needsReview).length;

  const keyTotal = Object.values(keyDist).reduce((a, b) => a + b, 0);
  const hasFiveOptionOnlySkew = fiveOptionCount === questions.length && keyTotal >= 25;
  const keySkew: string[] = [];
  if (keyTotal >= 25 && (options?.checkSkew ?? true)) {
    for (const k of OPTION_LETTERS) {
      if (k === 'E' && fiveOptionCount < questions.length) continue;
      const pct = (keyDist[k] / keyTotal) * 100;
      const upper = fiveOptionCount === questions.length ? 25 : 30;
      const lower = fiveOptionCount === questions.length ? 15 : 15;
      if (pct > upper || pct < lower) {
        keySkew.push(`${k}:${pct.toFixed(1)}%`);
      }
    }
  }

  return {
    summary: {
      totalQuestions: questions.length,
      proseQuestions,
      passedCount,
      failedCount,
      needsReviewCount,
      lengthBiasCount,
      strictLongestKeyCount,
      strictLongestKeyPct,
      absurdDistractorCount,
      obsoleteRegulationCount,
      obsoleteTopicCount,
      clicheExplanationCount,
      optionLetterRefCount,
      weakTipCount,
      weakExplanationOrTipCount,
      integrityErrorCount,
      duplicateCodeCount: duplicateCodes.length,
      duplicateStemCount: duplicateStems.length,
      keyDist,
      keySkew,
      hasFiveOptionOnlySkew
    },
    reports,
    problematicCodes: reports.filter(r => r.needsReview).map(r => r.code),
    duplicateCodes,
    duplicateStems
  };
}
