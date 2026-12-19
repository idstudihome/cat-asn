// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { FR_PREDIKSI_2027_BANK } from '../src/data/frPrediksi2027Bank';
import { FR_RECALL_EXPANSION_2027 } from '../src/data/frRecallExpansion2027';
import {
  FR_2025_HIGH_PROBABILITY_2027_CODES,
  FR_RECALL_CPNS_2025_BANK,
  getHighProbability2027FromFr2025
} from '../src/data/frRecallCpns2025Bank';
import { getOrderedPracticeQuestions } from '../src/data/memberPracticeBanks';
import {
  DEFAULT_SALES_PACKAGES_2027,
  finalizeLocalAttempt,
  saveLocalAnswer,
  startLocalAttempt,
  upsertBulkCustomAdminQuestions,
  upsertCustomAdminQuestion
} from '../src/engine/localCatStorage';
import {
  auditOptionLengthBias,
  rehydrateShuffledQuestion,
  shuffleQuestionOptionsFairly,
  shuffleTryoutWithinBlocks
} from '../src/engine/questionQuality';
import MemberLatihanView, {
  clearPracticeProgress,
  loadPracticeProgress
} from '../src/components/MemberLatihanView';
import type { Question, TrialTrackId } from '../src/types';

describe('Bank Soal 2027 Upgrade — FR Anti-Generic, Shuffled Tryout, Auto-Sync & Untimed Auto-Bookmark', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('covers all 4 tracks in FR_PREDIKSI_2027_BANK with unique codes and strictly balanced anti-generic option lengths', () => {
    const tracks: TrialTrackId[] = [
      'CPNS_UMUM',
      'PPPK_GURU',
      'PPPK_NAKES',
      'PPPK_NONGURU_TEKNIS'
    ];
    expect(FR_PREDIKSI_2027_BANK.length).toBeGreaterThanOrEqual(22);

    const codes = new Set(FR_PREDIKSI_2027_BANK.map(q => q.code));
    expect(codes.size).toBe(FR_PREDIKSI_2027_BANK.length);

    for (const track of tracks) {
      const count = FR_PREDIKSI_2027_BANK.filter(q => q.testTrack === track).length;
      expect(count).toBeGreaterThanOrEqual(5);
    }

    // Anti-generic check: best answer must NOT be disproportionately longer than distractors
    for (const q of FR_PREDIKSI_2027_BANK) {
      const audit = auditOptionLengthBias(q);
      expect(audit.balanced, `Question ${q.code} ratio ${audit.ratio}`).toBe(true);
    }
  });

  it('shuffles Tryout questions within BKN subtest blocks AND shuffles options A-E while accurately scoring hydrated answers', () => {
    const attempt = startLocalAttempt('simulasi-110');
    expect(attempt.questions).toHaveLength(110);

    // Block structure TWK(30) -> TIU(35) -> TKP(45) stays strictly intact after within-block shuffle
    expect(attempt.questions.slice(0, 30).every(q => q.category === 'TWK')).toBe(true);
    expect(attempt.questions.slice(30, 65).every(q => q.category === 'TIU')).toBe(true);
    expect(attempt.questions.slice(65, 110).every(q => q.category === 'TKP')).toBe(true);

    // Active exam remains secret-stripped
    expect(attempt.questions[0].options[0].score).toBeUndefined();
    expect(attempt.questions[0].explanation).toBeUndefined();

    // Pure option shuffle + rehydration preserves authoritative score onto shuffled letter
    const sample = FR_PREDIKSI_2027_BANK[0];
    const shuffled = shuffleQuestionOptionsFairly(sample, 1337);
    const stripped: Question = {
      ...shuffled,
      explanation: undefined,
      tip: undefined,
      options: shuffled.options.map(o => ({ id: o.id, text: o.text }))
    };
    const rehydrated = rehydrateShuffledQuestion(stripped, sample);
    const origBest = [...sample.options].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0];
    const rehydratedBest = [...rehydrated.options].sort(
      (a, b) => (b.score ?? 0) - (a.score ?? 0)
    )[0];
    expect(rehydratedBest.text).toBe(origBest.text);
    expect(rehydratedBest.score).toBe(origBest.score);

    // Within-block shuffle deterministically changes order for different seeds
    const blockA = shuffleTryoutWithinBlocks(FR_PREDIKSI_2027_BANK.slice(0, 12), 11);
    const blockB = shuffleTryoutWithinBlocks(FR_PREDIKSI_2027_BANK.slice(0, 12), 99);
    expect(blockA.map(q => q.code)).not.toEqual(blockB.map(q => q.code));

    // Answering and finalizing works accurately with shuffled active exam
    saveLocalAnswer(attempt.id, attempt.questions[0].code, attempt.questions[0].options[0].id);
    const finished = finalizeLocalAttempt(attempt.id);
    expect(finished.status).toBe('submitted');
    expect(finished.result?.answered).toBe(1);
    expect(finished.result?.maximum).toBe(550);
  });

  it('auto-increases Latihan question count for the exact field when Admin adds single or bulk Latihan questions', () => {
    const beforeGuru = getOrderedPracticeQuestions('paket-pppk-guru-bidang', {
      shuffle: false
    }).length;
    const beforeNakes = getOrderedPracticeQuestions('paket-pppk-nakes', {
      shuffle: false
    }).length;

    const customGuruLatihan: Question = {
      code: 'LAT27-GURU-CUSTOM1',
      category: 'TKP',
      subTrack: 'TEKNIS',
      examTrack: 'PPPK',
      testTrack: 'PPPK_GURU',
      examEdition: '2027',
      questionPool: 'practice',
      topic: 'SJT Guru · Literasi Numerasi Kelas',
      stem: 'Sebagian murid kesulitan memahami soal cerita literasi numerasi. Langkah terbaik Anda sebagai guru kelas adalah ...',
      options: [
        { id: 'A', text: 'Memetakan kesulitan membaca tiap murid lalu memberi panduan bertahap.', score: 5 },
        { id: 'B', text: 'Menyediakan latihan tambahan di kelas dengan pendampingan teman sebaya.', score: 4 },
        { id: 'C', text: 'Membagikan ringkasan rumus cepat untuk dihafalkan di rumah setiap hari.', score: 3 },
        { id: 'D', text: 'Mengulang penjelasan papan tulis dengan tempo yang sama tanpa latihan.', score: 2 },
        { id: 'E', text: 'Meminta murid yang tertinggal mencari bimbingan belajar di luar sekolah.', score: 1 }
      ],
      explanation: 'Pemetaan diagnostik diikuti scaffolding bertahap adalah praktik diferensiasi terbaik.',
      tip: 'Prioritaskan asesmen diagnostik lalu pendampingan langsung.'
    };

    upsertCustomAdminQuestion(customGuruLatihan);

    const afterGuru = getOrderedPracticeQuestions('paket-pppk-guru-bidang', {
      shuffle: false
    });
    const afterNakes = getOrderedPracticeQuestions('paket-pppk-nakes', {
      shuffle: false
    });
    expect(afterGuru.length).toBe(beforeGuru + 1);
    expect(afterGuru[0].code).toBe('LAT27-GURU-CUSTOM1');
    expect(afterNakes.length).toBe(beforeNakes); // isolated per field

    // Bulk add 2 Nakes Latihan questions + 1 Tryout-only question (Tryout-only must not enter Latihan)
    upsertBulkCustomAdminQuestions([
      {
        ...customGuruLatihan,
        code: 'LAT27-NAKES-BULK1',
        category: 'TWK',
        testTrack: 'PPPK_NAKES',
        questionPool: 'practice',
        options: [
          { id: 'A', text: 'Mencuci tangan sebelum kontak pasien sesuai protokol WHO.', score: 5 },
          { id: 'B', text: 'Menggunakan sarung tangan nonsteril tanpa cuci tangan awal.', score: 0 },
          { id: 'C', text: 'Menunggu selesai seluruh pemeriksaan baru mencuci tangan.', score: 0 },
          { id: 'D', text: 'Mengganti masker medis tanpa membersihkan kedua telapak tangan.', score: 0 },
          { id: 'E', text: 'Menyeka tangan dengan tisu kering sebelum menyentuh pasien.', score: 0 }
        ]
      },
      {
        ...customGuruLatihan,
        code: 'TO27-NAKES-ONLY1',
        category: 'TWK',
        testTrack: 'PPPK_NAKES',
        questionPool: 'tryout',
        options: [
          { id: 'A', text: 'Mencatat identitas nama lengkap serta tanggal lahir pasien.', score: 5 },
          { id: 'B', text: 'Menggunakan nomor ruang rawat sebagai identitas utama.', score: 0 },
          { id: 'C', text: 'Mencocokkan panggilan akrab pasien saat pergantian jaga.', score: 0 },
          { id: 'D', text: 'Mengandalkan ingatan perawat senior di bangsal rawat inap.', score: 0 },
          { id: 'E', text: 'Menanyakan nama keluarga pasien tanpa melihat gelang identitas.', score: 0 }
        ]
      }
    ]);

    const afterBulkNakes = getOrderedPracticeQuestions('paket-pppk-nakes', {
      shuffle: false
    });
    expect(afterBulkNakes.length).toBe(beforeNakes + 1);
    expect(afterBulkNakes.some(q => q.code === 'LAT27-NAKES-BULK1')).toBe(true);
    expect(afterBulkNakes.some(q => q.code === 'TO27-NAKES-ONLY1')).toBe(false);
  });

  it('auto-bookmarks the stopped question in untimed MemberLatihanView and restores directly to it on reopen', () => {
    const pkg = DEFAULT_SALES_PACKAGES_2027.find(p => p.id === 'paket-cpns-teknis')!;
    clearPracticeProgress(pkg.id);

    const firstRender = render(
      <MemberLatihanView
        orderedPackage={pkg}
        allSalesPackages={DEFAULT_SALES_PACKAGES_2027}
        isAdmin={false}
        textScale="comfort"
        onStepTextScale={() => {}}
      />
    );

    // Untimed header copy is visible and zero countdown timer is present
    expect(screen.getByText(/Tanpa Timer/i)).toBeTruthy();

    // Navigate to Question #3 via Daftar Nomor Soal button "3"
    const num3Buttons = screen.getAllByRole('button', { name: '3' });
    fireEvent.click(num3Buttons[0]);

    const stemAt3 = screen.getByTestId('latihan-question-stem').textContent || '';
    expect(screen.getByText(/Soal (?:No\.\s*)?3\b/i)).toBeTruthy();

    // Unmount (simulating user stopping/leaving before finishing all questions)
    firstRender.unmount();

    const saved = loadPracticeProgress(pkg.id);
    expect(saved?.schemaVersion).toBe(2);
    expect(saved?.lastQuestionIndex).toBe(2);
    expect(saved?.bookmarkCode).toBeTruthy();

    // Reopen MemberLatihanView -> restores directly to Soal #3 with exact same stem & auto-bookmark banner
    render(
      <MemberLatihanView
        orderedPackage={pkg}
        allSalesPackages={DEFAULT_SALES_PACKAGES_2027}
        isAdmin={false}
        textScale="comfort"
        onStepTextScale={() => {}}
      />
    );

    expect(screen.getByText(/Soal (?:No\.\s*)?3\b/i)).toBeTruthy();
    expect(screen.getByTestId('latihan-question-stem').textContent).toBe(stemAt3);
    expect(screen.getByTestId('latihan-auto-bookmark-banner')).toBeTruthy();
  });

  it('validates all 52 FR_RECALL_EXPANSION_2027 questions for anti-generic length balance, zero hardcoded option letters, and authentic BKN scales', () => {
    expect(FR_RECALL_EXPANSION_2027).toHaveLength(52);
    const codes = new Set(FR_RECALL_EXPANSION_2027.map(q => q.code));
    expect(codes.size).toBe(52);

    const hardcodedLetterRegex = /\b(kunci jawaban|jawaban tepat|skor 5 adalah|opsi|pilihan)\s+[A-E]\b/i;

    for (const q of FR_RECALL_EXPANSION_2027) {
      const audit = auditOptionLengthBias(q);
      expect(audit.balanced, `Expansion ${q.code} ratio ${audit.ratio}`).toBe(true);
      expect(
        hardcodedLetterRegex.test(q.explanation || ''),
        `Hardcoded option letter found in explanation of ${q.code}`
      ).toBe(false);

      if (
        q.subTrack === 'MANAJERIAL' ||
        q.subTrack === 'SOSIOKULTURAL' ||
        q.subTrack === 'WAWANCARA'
      ) {
        expect(q.options).toHaveLength(4);
        expect([...q.options.map(o => o.score)].sort((a, b) => (a ?? 0) - (b ?? 0))).toEqual([
          1, 2, 3, 4
        ]);
      } else {
        expect(q.options).toHaveLength(5);
      }
    }

    // Expanded Latihan depth per field
    expect(getOrderedPracticeQuestions('paket-cpns-teknis').length).toBeGreaterThanOrEqual(155);
    expect(getOrderedPracticeQuestions('paket-pppk-guru-bidang').length).toBeGreaterThanOrEqual(38);
    expect(getOrderedPracticeQuestions('paket-pppk-nakes').length).toBeGreaterThanOrEqual(35);
    expect(getOrderedPracticeQuestions('paket-non-guru').length).toBeGreaterThanOrEqual(70);
  });

  it('enforces exact CAT BKN Tryout counts, timers, 2-stage locked blocks, and max scores across all 4 fields', () => {
    // 1. PPPK Guru 145 soal (90 SJT 1-5 + 25 Man + 20 Sos [120m] + 10 Waw Terkunci [10m], maks 670)
    const guruAttempt = startLocalAttempt('pppk-guru-2027');
    expect(guruAttempt.questions).toHaveLength(145);
    expect(guruAttempt.exam_blocks).toHaveLength(2);
    expect(guruAttempt.exam_blocks![0].durationSeconds).toBe(7200);
    expect(guruAttempt.exam_blocks![0].endIndex).toBe(134);
    expect(guruAttempt.exam_blocks![1].durationSeconds).toBe(600);
    expect(guruAttempt.exam_blocks![1].startIndex).toBe(135);
    const guruDone = finalizeLocalAttempt(guruAttempt.id);
    expect(guruDone.result?.maximum).toBe(670);
    expect(guruDone.result?.subtest_max?.TEKNIS).toBe(450);
    expect(guruDone.result?.subtest_max?.MANAJERIAL).toBe(100);
    expect(guruDone.result?.subtest_max?.SOSIOKULTURAL).toBe(80);
    expect(guruDone.result?.subtest_max?.WAWANCARA).toBe(40);
    expect(guruDone.result?.ranking_mode).toBe(true);

    // 2. PPPK Nakes 145 soal (90 Teknis +5/0 + 25 Man + 20 Sos [120m] + 10 Waw [10m], maks 670)
    const nakesAttempt = startLocalAttempt('pppk-nakes-2027');
    expect(nakesAttempt.questions).toHaveLength(145);
    expect(nakesAttempt.exam_blocks).toHaveLength(2);
    expect(nakesAttempt.exam_blocks![0].durationSeconds).toBe(7200);
    expect(nakesAttempt.exam_blocks![1].durationSeconds).toBe(600);
    const nakesDone = finalizeLocalAttempt(nakesAttempt.id);
    expect(nakesDone.result?.maximum).toBe(670);
    expect(nakesDone.result?.ranking_mode).toBe(true);

    // 3. PPPK Non-Guru & Teknis 145 soal (90 Teknis +5/0 + 25 Man + 20 Sos [120m] + 10 Waw [10m], maks 670)
    const nonGuruAttempt = startLocalAttempt('non-guru-ke-asn-2027');
    expect(nonGuruAttempt.questions).toHaveLength(145);
    expect(nonGuruAttempt.exam_blocks).toHaveLength(2);
    expect(nonGuruAttempt.exam_blocks![0].durationSeconds).toBe(7200);
    expect(nonGuruAttempt.exam_blocks![1].durationSeconds).toBe(600);
    const nonGuruDone = finalizeLocalAttempt(nonGuruAttempt.id);
    expect(nonGuruDone.result?.maximum).toBe(670);
    expect(nonGuruDone.result?.ranking_mode).toBe(true);

    const teknisAttempt = startLocalAttempt('teknis-lainnya-2027');
    expect(teknisAttempt.questions).toHaveLength(145);
    expect(teknisAttempt.exam_blocks![0].durationSeconds).toBe(7200);
    expect(teknisAttempt.exam_blocks![1].durationSeconds).toBe(600);
    const teknisDone = finalizeLocalAttempt(teknisAttempt.id);
    expect(teknisDone.result?.maximum).toBe(670);
  });

  it('validates all 60 FR_RECALL_CPNS_2025_BANK questions for exact field split, anti-generic balance, zero hardcoded option letters, and 2027 high-probability filtering', () => {
    expect(FR_RECALL_CPNS_2025_BANK).toHaveLength(60);
    const codes = new Set(FR_RECALL_CPNS_2025_BANK.map(q => q.code));
    expect(codes.size).toBe(60);

    // Exact per-field distribution: 36 CPNS, 8 PPPK Guru, 8 PPPK Nakes, 8 PPPK Non-Guru/Teknis
    expect(FR_RECALL_CPNS_2025_BANK.filter(q => q.testTrack === 'CPNS_UMUM')).toHaveLength(36);
    expect(FR_RECALL_CPNS_2025_BANK.filter(q => q.testTrack === 'PPPK_GURU')).toHaveLength(8);
    expect(FR_RECALL_CPNS_2025_BANK.filter(q => q.testTrack === 'PPPK_NAKES')).toHaveLength(8);
    expect(FR_RECALL_CPNS_2025_BANK.filter(q => q.testTrack === 'PPPK_NONGURU_TEKNIS')).toHaveLength(8);

    const hardcodedLetterRegex = /\b(kunci jawaban|jawaban tepat|skor 5 adalah|opsi|pilihan)\s+[A-E]\b/i;

    for (const q of FR_RECALL_CPNS_2025_BANK) {
      const audit = auditOptionLengthBias(q);
      expect(audit.balanced, `FR25 ${q.code} ratio ${audit.ratio}`).toBe(true);
      expect(
        hardcodedLetterRegex.test(q.explanation || ''),
        `Hardcoded option letter found in explanation of ${q.code}`
      ).toBe(false);
      expect(
        hardcodedLetterRegex.test(q.tip || ''),
        `Hardcoded option letter found in tip of ${q.code}`
      ).toBe(false);

      if (
        q.subTrack === 'MANAJERIAL' ||
        q.subTrack === 'SOSIOKULTURAL' ||
        q.subTrack === 'WAWANCARA'
      ) {
        expect(q.options).toHaveLength(4);
        expect([...q.options.map(o => o.score)].sort((a, b) => (a ?? 0) - (b ?? 0))).toEqual([
          1, 2, 3, 4
        ]);
      } else {
        expect(q.options).toHaveLength(5);
      }
    }

    // Filtered high-probability 2027 subset spans all 4 fields and matches questionPool: 'both'
    const highProb2027 = getHighProbability2027FromFr2025();
    expect(highProb2027.length).toBe(FR_2025_HIGH_PROBABILITY_2027_CODES.size);
    expect(highProb2027.length).toBeGreaterThanOrEqual(24);
    expect(highProb2027.every(q => q.questionPool === 'both')).toBe(true);
    expect(getHighProbability2027FromFr2025('CPNS_UMUM').length).toBeGreaterThanOrEqual(12);
    expect(getHighProbability2027FromFr2025('PPPK_GURU').length).toBeGreaterThanOrEqual(4);
    expect(getHighProbability2027FromFr2025('PPPK_NAKES').length).toBeGreaterThanOrEqual(4);
    expect(getHighProbability2027FromFr2025('PPPK_NONGURU_TEKNIS').length).toBeGreaterThanOrEqual(4);

    // Practice bank source filters isolate Recall FR 2025 and Potensi 2027 cleanly per field
    const cpnsFr25 = getOrderedPracticeQuestions('paket-cpns-teknis', {
      shuffle: false,
      sourceFilter: 'FR_2025'
    });
    const cpnsPot27 = getOrderedPracticeQuestions('paket-cpns-teknis', {
      shuffle: false,
      sourceFilter: 'POTENSI_2027'
    });
    expect(cpnsFr25.length).toBeGreaterThanOrEqual(36);
    expect(
      cpnsFr25.filter(q => q.code.startsWith('FR25-CPNS-')).length
    ).toBe(36);
    expect(
      cpnsFr25.every(
        q =>
          q.code.startsWith('FR25-') ||
          q.code.startsWith('FR24-') ||
          q.examEdition === '2025' ||
          (q.topic || '').toLowerCase().includes('2025')
      )
    ).toBe(true);
    expect(cpnsPot27.length).toBeGreaterThanOrEqual(18);
    expect(
      cpnsPot27.some(q => FR_2025_HIGH_PROBABILITY_2027_CODES.has(q.code))
    ).toBe(true);

    // UI source filter buttons work in MemberLatihanView without crash
    const pkg = DEFAULT_SALES_PACKAGES_2027.find(p => p.id === 'paket-cpns-teknis')!;
    clearPracticeProgress(pkg.id);
    render(
      <MemberLatihanView
        orderedPackage={pkg}
        allSalesPackages={DEFAULT_SALES_PACKAGES_2027}
        isAdmin={false}
        textScale="comfort"
        onStepTextScale={() => {}}
      />
    );
    fireEvent.click(screen.getByTestId('latihan-soal-modal-trigger'));
    expect(screen.getByTestId('latihan-source-filter')).toBeTruthy();
    fireEvent.click(screen.getByTestId('latihan-filter-fr2025'));
    expect(screen.getByTestId('latihan-question-stem').textContent).toBeTruthy();
    fireEvent.click(screen.getByTestId('latihan-filter-potensi2027'));
    expect(screen.getByTestId('latihan-question-stem').textContent).toBeTruthy();
  });
});
