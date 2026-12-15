// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { FR_PREDIKSI_2027_BANK } from '../src/data/frPrediksi2027Bank';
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
    expect(screen.getByText(/Soal 3 \//i)).toBeTruthy();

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

    expect(screen.getByText(/Soal 3 \//i)).toBeTruthy();
    expect(screen.getByTestId('latihan-question-stem').textContent).toBe(stemAt3);
    expect(screen.getByTestId('latihan-auto-bookmark-banner')).toBeTruthy();
  });
});
