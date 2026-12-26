import { describe, expect, it } from 'vitest';
import rawSkdBank from '../install/bank-soal.json';
import { buildCleanSeedInPlaceUpdates } from '../src/engine/cleanSeedSync';
import { PPPK_2027_QUESTIONS } from '../src/data/bank2027';
import { CAT_2025_2026_2027_DEEP_BANK } from '../src/data/cat2025_2026_2027Bank';
import { FR_PREDIKSI_2027_BANK } from '../src/data/frPrediksi2027Bank';
import { FR_RECALL_CPNS_2025_BANK } from '../src/data/frRecallCpns2025Bank';
import { FR_RECALL_EXPANSION_2027 } from '../src/data/frRecallExpansion2027';
import { FR_2024_2025_PRACTICE_BANK } from '../src/data/memberPracticeBanks';
import { PPPK_GURU_2027_PAKET_B } from '../src/data/pppkGuru2027PaketBBank';
import { PPPK_KEPMEN_2027_BANK } from '../src/data/pppkKepmen2027Bank';
import { PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026 } from '../src/data/pppkNakesManSosWaw2026Bank';
import {
  SKB_CPNS_GURU_2026_PAKET_A,
  SKB_CPNS_GURU_2026_PAKET_B
} from '../src/data/skbCpnsGuru2026Bank';
import { SKB_PPPK_BIDAN_2026 } from '../src/data/skbNakesBidan2026Bank';
import { SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026 } from '../src/data/skbNakesPerawat2026Bank';
import { SKB_PPPK_RADIOGRAFER_2026 } from '../src/data/skbNakesRadiografer2026Bank';
import {
  SKD_CPNS_KEPMEN674_PAKET_A,
  SKD_CPNS_KEPMEN674_PAKET_B
} from '../src/data/skdCpnsKepmen674Bank';
import {
  KEDINASAN_FR_2024_2025_BANK,
  KEDINASAN_FR_2026_BANK,
  SKD_CPNS_FR_2024_BANK,
  SKD_CPNS_PREDIKSI_2026_2027_BANK
} from '../src/data/cpnsKedinasanProvenanceBanks';
import {
  PPPK_GURU_FR_2024_2026_BANK,
  PPPK_NAKES_FR_2024_2026_BANK,
  PPPK_TEKNIS_FR_2024_2026_BANK,
  UKOM_NAKES_FR_2024_2026_BANK
} from '../src/data/pppkUkomProvenanceBanks';
import { TRIAL_QUESTIONS_BY_TRACK } from '../src/data/trialBank2027';
import { detectHallucinatedClaim } from '../src/engine/provenance';
import {
  auditQuestionBankQuality,
  auditSingleQuestionQuality
} from '../src/engine/questionQualityAudit';
import type { Question } from '../src/types';

const ALL_BANKS: Array<{ name: string; questions: Question[] }> = [
  { name: 'src/data/bank2027.ts', questions: PPPK_2027_QUESTIONS },
  { name: 'src/data/cat2025_2026_2027Bank.ts', questions: CAT_2025_2026_2027_DEEP_BANK },
  {
    name: 'src/data/cpnsKedinasanProvenanceBanks.ts',
    questions: [
      ...SKD_CPNS_FR_2024_BANK,
      ...SKD_CPNS_PREDIKSI_2026_2027_BANK,
      ...KEDINASAN_FR_2024_2025_BANK,
      ...KEDINASAN_FR_2026_BANK
    ]
  },
  { name: 'src/data/frPrediksi2027Bank.ts', questions: FR_PREDIKSI_2027_BANK },
  { name: 'src/data/frRecallCpns2025Bank.ts', questions: FR_RECALL_CPNS_2025_BANK },
  { name: 'src/data/frRecallExpansion2027.ts', questions: FR_RECALL_EXPANSION_2027 },
  { name: 'src/data/memberPracticeBanks.ts', questions: FR_2024_2025_PRACTICE_BANK },
  { name: 'src/data/pppkGuru2027PaketBBank.ts', questions: PPPK_GURU_2027_PAKET_B },
  { name: 'src/data/pppkKepmen2027Bank.ts', questions: PPPK_KEPMEN_2027_BANK },
  {
    name: 'src/data/pppkNakesManSosWaw2026Bank.ts',
    questions: PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026
  },
  {
    name: 'src/data/pppkUkomProvenanceBanks.ts',
    questions: [
      ...PPPK_GURU_FR_2024_2026_BANK,
      ...PPPK_NAKES_FR_2024_2026_BANK,
      ...PPPK_TEKNIS_FR_2024_2026_BANK,
      ...UKOM_NAKES_FR_2024_2026_BANK
    ]
  },
  {
    name: 'src/data/skbCpnsGuru2026Bank.ts',
    questions: [...SKB_CPNS_GURU_2026_PAKET_A, ...SKB_CPNS_GURU_2026_PAKET_B]
  },
  { name: 'src/data/skbNakesBidan2026Bank.ts', questions: SKB_PPPK_BIDAN_2026 },
  { name: 'src/data/skbNakesPerawat2026Bank.ts', questions: SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026 },
  { name: 'src/data/skbNakesRadiografer2026Bank.ts', questions: SKB_PPPK_RADIOGRAFER_2026 },
  {
    name: 'src/data/skdCpnsKepmen674Bank.ts',
    questions: [...SKD_CPNS_KEPMEN674_PAKET_A, ...SKD_CPNS_KEPMEN674_PAKET_B]
  },
  {
    name: 'src/data/trialBank2027.ts',
    questions: Object.values(TRIAL_QUESTIONS_BY_TRACK).flat()
  },
  { name: 'install/bank-soal.json', questions: rawSkdBank as Question[] }
];

const CLICHE_PATTERNS = [
  /berdasarkan soal di atas/i,
  /dari uraian tersebut/i,
  /maka jawaban yang paling tepat adalah/i,
  /oleh karena itu,\s*dapat disimpulkan/i,
  /sebagai seorang asn yang profesional kita harus/i,
  /mari kita analisis satu per satu/i,
  /dari pernyataan di atas/i,
  /berdasarkan uraian di atas/i,
  /sebagai asn yang profesional,\s*kita/i,
  /dengan demikian,\s*jawaban yang (paling )?tepat adalah/i,
  /jadi,\s*jawaban yang (paling )?tepat adalah/i,
  /dapat disimpulkan bahwa jawaban/i
];

const OBSOLETE_FIGURAL_RE =
  /\bketidaksamaan\s*(gambar|pola|figural)?\b|\bfigural\s+ketidaksamaan\b|\bgambar\s+yang\s+berbeda\b|\bodd[\s-]one[\s-]out\b|\btidak\s+sama\s+dengan\s+keempat\s+gambar\b|\b4\s+rotasi\s+identik\b/i;

const OBSOLETE_VERBAL_ANALOGY_RE =
  /\banalogi\b|\bpadanan\s+kata\b|\bhubungan\s+kata\b|\bhubungan\s+makna\s+yang\s+paling\s+setara\b|\bhubungan\s+objek\s+pada\s+kalimat\b|\bantonim\b|\bsinonim\b|\blawan\s+kata\b|\bmakna\s+kontekstual\b|\b[A-Z]{3,}\s*:\s*[A-Z]{3,}\s*(=|:)\s*[A-Z]{3,}/i;

const FIGURAL_INDICATOR_RE = /\bfigural\b|\bmatriks\b|\bserial\b|\brotasi\b|\bpencerminan\b|\bgeometri\b|\bgambar\b/i;

function countWords(text: string): number {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function isProseQuestion(q: Question): boolean {
  if (!Array.isArray(q.options) || q.options.length === 0) return false;
  const avg = q.options.reduce((sum, o) => sum + countWords(o.text), 0) / q.options.length;
  return avg >= 3.5;
}

function isSkdCpnsOrKedinasan(bankName: string, q: Question): boolean {
  const code = String(q.code || '').toUpperCase();
  const cat = String(q.category || '').toUpperCase();
  const sub = String(q.subTrack || '').toUpperCase();
  const upperName = bankName.toUpperCase();
  return (
    cat === 'TWK' ||
    cat === 'TIU' ||
    cat === 'TKP' ||
    sub.includes('TWK') ||
    sub.includes('TIU') ||
    sub.includes('TKP') ||
    upperName.includes('SKD') ||
    upperName.includes('CPNS') ||
    code.startsWith('SKD') ||
    code.startsWith('TWK') ||
    code.startsWith('TIU') ||
    code.startsWith('TKP')
  );
}

describe('Standar Psikometri & Kepatuhan Bank Soal CAT BKN (18 file)', () => {
  it('mempertahankan inventaris lengkap 18 bank soal dan 1.394 butir soal tanpa duplikat kode', () => {
    expect(ALL_BANKS).toHaveLength(18);
    const total = ALL_BANKS.reduce((sum, b) => sum + b.questions.length, 0);
    expect(total).toBe(1394);

    for (const bank of ALL_BANKS) {
      const seen = new Set<string>();
      for (const q of bank.questions) {
        expect(q.code, `${bank.name} kode kosong`).toBeTruthy();
        expect(seen.has(q.code), `Duplikat kode ${q.code} di ${bank.name}`).toBe(false);
        seen.add(q.code);
      }
    }
  });

  it('bebas dari materi usang KepmenPANRB No. 674/2026 (analogi verbal & ketidaksamaan figural) pada TIU CPNS/Kedinasan', () => {
    const violations: string[] = [];
    for (const bank of ALL_BANKS) {
      for (const q of bank.questions) {
        if (!isSkdCpnsOrKedinasan(bank.name, q)) continue;
        if (String(q.category || '').toUpperCase() !== 'TIU') continue;
        const topicBlob = `${q.topic || ''} ${q.regulationRef || ''}`;
        const combined = `${topicBlob} ${q.stem || ''}`;
        const isFigural = FIGURAL_INDICATOR_RE.test(topicBlob) || Boolean(q.visual);
        if (isFigural) {
          if (OBSOLETE_FIGURAL_RE.test(combined)) {
            violations.push(`${bank.name}:${q.code}:figural_usang`);
          }
        } else if (OBSOLETE_VERBAL_ANALOGY_RE.test(combined)) {
          violations.push(`${bank.name}:${q.code}:analogi_verbal_usang`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('menjamin integritas kunci jawaban, jumlah opsi (4-5), dan bobot unik TKP (1-5) / PPPK (1-4)', () => {
    const violations: string[] = [];
    for (const bank of ALL_BANKS) {
      for (const q of bank.questions) {
        const opts = Array.isArray(q.options) ? q.options : [];
        if (opts.length < 4 || opts.length > 5) {
          violations.push(`${bank.name}:${q.code}:option_count_${opts.length}`);
          continue;
        }
        const scores = opts.map(o => Number(o.score ?? 0));
        const maxScore = Math.max(...scores);
        const minScore = Math.min(...scores);
        if (maxScore <= 0) violations.push(`${bank.name}:${q.code}:no_positive_score`);

        const uniqueScores = new Set(scores);
        const cat = String(q.category || '').toUpperCase();
        const sub = String(q.subTrack || '').toUpperCase();
        const examTrack = String(q.examTrack || '').toUpperCase();
        const isPppkTrack =
          examTrack === 'PPPK' ||
          examTrack === 'NON_GURU_ASN' ||
          ['MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA', 'TEKNIS', 'PPPK_KE_ASN', 'NON_GURU_ASN'].includes(sub) ||
          String(q.testTrack || '').toUpperCase().startsWith('PPPK') ||
          String(q.code || '').toUpperCase().includes('PPPK');
        const isPppkGraded4 = isPppkTrack && opts.length === 4 && uniqueScores.size === 4 && maxScore === 4 && minScore === 1;
        const isGraded5 = !isPppkGraded4 && opts.length === 5 && uniqueScores.size === 5 && maxScore === 5 && minScore === 1;

        if (cat === 'TKP' && !isPppkTrack && !isGraded5) {
          violations.push(`${bank.name}:${q.code}:tkp_weights_${scores.join(',')}`);
        }
        if (isPppkTrack && cat === 'TKP' && !isPppkGraded4 && !isGraded5) {
          violations.push(`${bank.name}:${q.code}:pppk_weights_${scores.join(',')}`);
        }
        if (!isGraded5 && !isPppkGraded4 && maxScore === 5 && scores.filter(s => s === 5).length > 1) {
          violations.push(`${bank.name}:${q.code}:multi_top_key`);
        }

        for (const o of opts) {
          const op = (String(o.text || '').match(/\(/g) || []).length;
          const cl = (String(o.text || '').match(/\)/g) || []).length;
          if (op !== cl) violations.push(`${bank.name}:${q.code}:${o.id}:unbalanced_paren`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('bebas dari frasa klise pada pembahasan dan lulus anti-length-bias (ratio 0.82x-1.18x, LongKey <= 25%)', () => {
    const cliches: string[] = [];
    const biasViolations: string[] = [];
    let proseTotal = 0;
    let longestKeyTotal = 0;

    for (const bank of ALL_BANKS) {
      const keyDist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
      for (const q of bank.questions) {
        const expText = String(q.explanation || '');
        if (CLICHE_PATTERNS.some(re => re.test(expText))) {
          cliches.push(`${bank.name}:${q.code}`);
        }
        const scores = q.options.map(o => Number(o.score ?? 0));
        const maxScore = Math.max(...scores);
        const bestIdx = scores.indexOf(maxScore);
        const bestId = q.options[bestIdx]?.id;
        if (bestId && keyDist[bestId] !== undefined) keyDist[bestId] += 1;

        if (isProseQuestion(q) && bestIdx >= 0) {
          proseTotal += 1;
          const wcs = q.options.map(o => countWords(o.text));
          const bestW = wcs[bestIdx];
          const dist = wcs.filter((_, i) => i !== bestIdx);
          const avgDist = dist.reduce((a, b) => a + b, 0) / dist.length;
          const maxOther = Math.max(...dist);
          if (bestW > maxOther) longestKeyTotal += 1;
          const ratio = avgDist > 0 ? bestW / avgDist : 1;
          if (ratio > 1.18 || ratio < 0.82) {
            biasViolations.push(`${bank.name}:${q.code}:${ratio.toFixed(2)}`);
          }
        }
      }

      if (bank.questions.length >= 20) {
        const totalKeys = Object.values(keyDist).reduce((a, b) => a + b, 0);
        for (const [k, v] of Object.entries(keyDist)) {
          const pct = (v / totalKeys) * 100;
          expect(pct, `Distribusi kunci ${k} timpang di ${bank.name}: ${pct.toFixed(1)}%`).toBeLessThanOrEqual(30);
        }
      }
    }

    expect(cliches).toEqual([]);
    expect(biasViolations).toEqual([]);
    const longKeyPct = (longestKeyTotal / proseTotal) * 100;
    expect(longKeyPct).toBeLessThanOrEqual(25);
  });

  it('menjamin 0 LengthBias (0.85x-1.15x), 0 Absurd, 0 Regulasi Usang, 0 Klise, 0 Ref Huruf Opsi, 0 Tip Lemah & 0 STRICT_LONGEST_KEY lewat mesin audit bersama', () => {
    for (const bank of ALL_BANKS) {
      const res = auditQuestionBankQuality(bank.questions, {
        sourceHint: bank.name,
        checkSkew: true
      });
      expect(res.summary.lengthBiasCount, `${bank.name} LengthBias`).toBe(0);
      expect(res.summary.strictLongestKeyCount, `${bank.name} STRICT_LONGEST_KEY`).toBe(0);
      expect(res.summary.absurdDistractorCount, `${bank.name} AbsurdDistractor`).toBe(0);
      expect(res.summary.obsoleteRegulationCount, `${bank.name} ObsoleteReg`).toBe(0);
      expect(res.summary.obsoleteTopicCount, `${bank.name} ObsoleteTopic`).toBe(0);
      expect(res.summary.clicheExplanationCount, `${bank.name} Cliché`).toBe(0);
      expect(res.summary.optionLetterRefCount, `${bank.name} OptionLetterRef`).toBe(0);
      expect(res.summary.weakTipCount, `${bank.name} WeakTip`).toBe(0);
      expect(res.summary.integrityErrorCount, `${bank.name} Integrity`).toBe(0);
      expect(res.summary.duplicateCodeCount, `${bank.name} DupCode`).toBe(0);
      expect(res.summary.duplicateStemCount, `${bank.name} DupStem`).toBe(0);
      if (res.summary.hasFiveOptionOnlySkew) {
        expect(res.summary.keySkew, `${bank.name} Distribusi kunci timpang`).toEqual([]);
      }
    }
  });

  it('menangkap soal brain-friendly beropsi D panjang + pengecoh konyol + regulasi usang, lalu meluluskan versi revisi seimbang', () => {
    const badBrainFriendly: Question = {
      code: 'TEST-BRAIN-01',
      category: 'TKP',
      subTrack: 'TEKNIS',
      examTrack: 'PPPK',
      testTrack: 'PPPK_GURU',
      topic: 'Strategi Brain-Friendly',
      regulationRef: 'KepmenPANRB No. 321/2024',
      stem: 'Saat sesi kelas padat berlangsung lama dan siswa mulai lelah, strategi brain-friendly terbaik guru adalah ...',
      options: [
        { id: 'A', text: 'Membiarkan seluruh siswa bermain gim bebas.', score: 1 },
        { id: 'B', text: 'Terus berceramah nonstop selama jam pelajaran.', score: 2 },
        { id: 'C', text: 'Menyuruh siswa berdiri menghadap tembok kelas.', score: 3 },
        { id: 'D', text: 'Membagi sesi menjadi segmen-segmen fokus pendek lima belas sampai dua puluh menit lalu diselingi refleksi aktif singkat agar memori kerja pulih optimal', score: 5 },
        { id: 'E', text: 'Mempercepat seluruh tayangan slide presentasi materi.', score: 4 }
      ],
      explanation: 'Berdasarkan soal di atas, opsi D paling tepat karena membantu fokus siswa.',
      tip: 'Coba lagi'
    };

    const badReport = auditSingleQuestionQuality(badBrainFriendly);
    expect(badReport.passed).toBe(false);
    const badCats = new Set(badReport.issues.map(i => i.category));
    expect(badCats.has('LENGTH_BIAS')).toBe(true);
    expect(badCats.has('STRICT_LONGEST_KEY')).toBe(true);
    expect(badCats.has('ABSURD_DISTRACTOR')).toBe(true);
    expect(badCats.has('OBSOLETE_REGULATION')).toBe(true);
    expect(badCats.has('CLICHE_EXPLANATION')).toBe(true);
    expect(badCats.has('OPTION_LETTER_REF')).toBe(true);
    expect(badCats.has('WEAK_TIP')).toBe(true);

    const revisedBrainFriendly: Question = {
      ...badBrainFriendly,
      regulationRef: 'KepmenPANRB No. 674/2026 & Perdirjen GTK 2626/2023',
      options: [
        { id: 'A', text: 'Memberi waktu istirahat bebas tanpa aktivitas refleksi selama tiga puluh menit di tengah pelajaran', score: 3 },
        { id: 'B', text: 'Menyampaikan ceramah terstruktur secara berkelanjutan agar seluruh materi padat selesai dalam satu sesi', score: 4 },
        { id: 'C', text: 'Meminta siswa menyalin ulang seluruh catatan dari papan tulis hingga jam pelajaran berakhir', score: 2 },
        { id: 'D', text: 'Membagi sesi menjadi segmen terfokus 15–20 menit yang diselingi aktivitas pemrosesan aktif singkat', score: 5 },
        { id: 'E', text: 'Mempercepat penyampaian seluruh slide presentasi agar cakupan bab selesai tepat sebelum bel berbunyi', score: 1 }
      ],
      explanation: 'Pemecahan sesi (segmenting) dengan jeda aktif pendek mencegah kejenuhan memori kerja dan memperkuat konsolidasi konsep.',
      tip: 'Materi padat: pecah jadi segmen 15–20 menit diselingi kuis atau refleksi aktif.'
    };

    const goodReport = auditSingleQuestionQuality(revisedBrainFriendly);
    expect(goodReport.passed).toBe(true);
    expect(goodReport.issues).toEqual([]);
  });

  it('CAT033-CAT034 bebas sinonim/antonim dan CAT001-CAT003 memakai Trik Cepat + Paham Kilat', () => {
    const byCode = new Map((rawSkdBank as Question[]).map(q => [q.code, q]));
    expect(byCode.get('CAT033')?.topic).toContain('Penalaran Induktif');
    expect(byCode.get('CAT034')?.topic).toContain('Penalaran Analitis');
    for (const code of ['CAT001', 'CAT002', 'CAT003', 'CAT033', 'CAT034']) {
      const exp = String(byCode.get(code)?.explanation || '');
      expect(exp, `${code} wajib memuat Trik Cepat:`).toContain('Trik Cepat:');
      expect(exp, `${code} wajib memuat Paham Kilat:`).toContain('Paham Kilat:');
    }
  });

  it('bebas klaim palsu (anti-halusinasi verbatim BKN / FR SKD CPNS 2026)', () => {
    const hits: string[] = [];
    for (const bank of ALL_BANKS) {
      for (const q of bank.questions) {
        const found = detectHallucinatedClaim(
          `${q.topic} ${q.regulationRef || ''} ${q.stem} ${q.explanation || ''} ${q.verifiedSourceNote || ''}`,
          q.sourceType
        );
        if (found.length > 0) hits.push(`${bank.name}:${q.code}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it('deteksi ketat topik TIU usang 674/2026 (Sinonim/Antonim/Analogi Kata/Ketidaksamaan Gambar) sambil tetap mengizinkan Analogi Gambar Figural', () => {
    const baseOpts = [
      { id: 'A' as const, text: 'Pilihan satu dengan panjang cukup setara.', score: 5 },
      { id: 'B' as const, text: 'Pilihan dua dengan panjang cukup setara.', score: 0 },
      { id: 'C' as const, text: 'Pilihan tiga dengan panjang cukup setara.', score: 0 },
      { id: 'D' as const, text: 'Pilihan empat dengan panjang cukup setara.', score: 0 },
      { id: 'E' as const, text: 'Pilihan lima dengan panjang cukup setara.', score: 0 }
    ];
    const base: Question = {
      code: 'TIU-CHK-01',
      category: 'TIU',
      topic: 'TIU · Verbal',
      stem: 'Pertanyaan uji validasi topik sesuai KepmenPANRB 674/2026.',
      options: baseOpts,
      explanation: 'Analisis terstruktur tanpa klise dan tanpa menyebut huruf pilihan.',
      tip: 'Gunakan evaluasi terukur sesuai pola data pada soal.'
    };

    const cases: Array<{ label: string; q: Question; shouldFlag: boolean }> = [
      { label: 'Sinonim', q: { ...base, topic: 'TIU · Sinonim', stem: 'Persamaan makna kata berikut adalah ...' }, shouldFlag: true },
      { label: 'Antonim', q: { ...base, topic: 'TIU · Antonim', stem: 'Lawan makna kata berikut adalah ...' }, shouldFlag: true },
      { label: 'Analogi Kata', q: { ...base, topic: 'TIU Figural · Analogi Kata', stem: 'Pasangan kata yang memiliki hubungan setara adalah ...' }, shouldFlag: true },
      { label: 'Verbal Analogi', q: { ...base, topic: 'TIU · Verbal Analogi', stem: 'Pilih hubungan kata yang tepat.' }, shouldFlag: true },
      { label: 'Ketidaksamaan Gambar', q: { ...base, topic: 'TIU Figural · Ketidaksamaan Gambar', stem: 'Pilih satu gambar yang berbeda dari keempat lainnya.' }, shouldFlag: true },
      { label: 'Analogi Gambar Figural (ALLOWED)', q: { ...base, topic: 'TIU Figural · Analogi Gambar', stem: 'Amati transformasi pasangan gambar pertama lalu tentukan gambar berikutnya.' }, shouldFlag: false },
      { label: 'Penalaran Matriks 3x3 (ALLOWED)', q: { ...base, topic: 'TIU Figural · Penalaran Matriks 3×3', stem: 'Setiap baris dan kolom matriks 3×3 mengikuti aturan rotasi teratur.' }, shouldFlag: false }
    ];

    for (const c of cases) {
      const rep = auditSingleQuestionQuality(c.q);
      const flagged = rep.issues.some(i => i.category === 'OBSOLETE_TOPIC');
      expect(flagged, `${c.label} expected obsolete=${c.shouldFlag}`).toBe(c.shouldFlag);
    }
  });

  it('buildCleanSeedInPlaceUpdates hanya memperbarui kode seed yang cocok & melindungi soal non-seed .xls', () => {
    const cleanSeed: Question[] = [
      {
        code: 'CAT031',
        category: 'TIU',
        topic: 'Penalaran Induktif Evaluasi Audit',
        stem: 'Lima unit layanan menunjukkan daftar periksa menekan revisi dokumen.',
        options: [
          { id: 'A', text: 'Menghapus seluruh kekeliruan pegawai.', score: 0 },
          { id: 'B', text: 'Menurunkan anggaran tahunan unit.', score: 0 },
          { id: 'C', text: 'Daftar periksa menekan revisi laporan.', score: 5 },
          { id: 'D', text: 'Menambah durasi pemeriksaan berkas.', score: 0 },
          { id: 'E', text: 'Hanya berlaku bagi unit kecil.', score: 0 }
        ],
        explanation: 'Pilih simpulan proporsional sesuai data tanpa kata mutlak.',
        tip: 'Coret kata mutlak seperti pasti dan seluruh saat menyimpulkan data.',
        regulationRef: 'KepmenPANRB No. 674/2026'
      }
    ];
    const existingRows = [
      {
        code: 'CAT031',
        version: 2,
        archived: false,
        payload: {
          ...cleanSeed[0],
          topic: 'Sinonim Lama',
          stem: 'Sinonim kata EVOKASI adalah ...',
          packageCode: 'PKG-01',
          isFreeSample: true
        } as unknown as Question
      },
      {
        code: 'TO3-TIU-001',
        version: 1,
        archived: false,
        payload: {
          ...cleanSeed[0],
          code: 'TO3-TIU-001',
          stem: 'Soal unggahan admin TO3 wajib aman.'
        }
      },
      {
        code: 'UKOM27-CBT-001',
        version: 1,
        archived: false,
        payload: {
          ...cleanSeed[0],
          code: 'UKOM27-CBT-001',
          stem: 'Soal unggahan admin UKOM27 wajib aman.'
        }
      }
    ];

    const plan = buildCleanSeedInPlaceUpdates(existingRows, cleanSeed);
    expect(plan.matchedLiveCount).toBe(1);
    expect(plan.updates).toHaveLength(1);
    expect(plan.untouchedNonSeed).toBe(2);
    expect(plan.updates[0].code).toBe('CAT031');
    expect(plan.updates[0].topic).toBe('Penalaran Induktif Evaluasi Audit');
    expect((plan.updates[0] as unknown as Record<string, unknown>).packageCode).toBe('PKG-01');
    expect((plan.updates[0] as unknown as Record<string, unknown>).isFreeSample).toBe(true);
  });
});
