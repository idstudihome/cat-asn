// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import {
  ADMIN_DUAL_MODE_QUESTIONS,
  classifyQuestionEdition,
  classifyQuestionTrack,
  getQuestionsByTrackAndEdition,
  shuffleTrialQuestions,
  TRIAL_QUESTIONS_BY_TRACK,
  TRIAL_TRACKS
} from '../src/data/dualModeBanks';
import {
  clearActiveExamResume,
  computeResumedExpiresAt,
  loadActiveExamResume,
  saveActiveExamResume
} from '../src/engine/examFocusGuard';
import {
  resumeLocalAttemptWithRemainingSeconds,
  startLocalAttempt
} from '../src/engine/localCatStorage';
import type { Question, TrialTrackId } from '../src/types';

function assertValidQuestion(q: Question, allowPppkFourOption = false) {
  expect(q.code).toMatch(/^[A-Za-z0-9_-]{1,40}$/);
  expect(q.stem.length).toBeGreaterThanOrEqual(10);
  expect((q.explanation || '').length).toBeGreaterThanOrEqual(10);
  const isPppk4 =
    allowPppkFourOption &&
    q.options.length === 4 &&
    ['MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA'].includes(q.subTrack || '');
  const expectedLen = isPppk4 ? 4 : 5;
  expect(q.options).toHaveLength(expectedLen);
  const uniqueTexts = new Set(q.options.map(o => o.text.trim()));
  expect(uniqueTexts.size).toBe(expectedLen);
  if (isPppk4) {
    expect(q.options.filter(o => o.score === 4)).toHaveLength(1);
    q.options.forEach(o => {
      expect(Number.isInteger(o.score)).toBe(true);
      expect(o.score).toBeGreaterThanOrEqual(1);
      expect(o.score).toBeLessThanOrEqual(4);
    });
    return;
  }
  expect(q.options.filter(o => o.score === 5)).toHaveLength(1);
  if (q.category === 'TKP') {
    q.options.forEach(o => {
      expect(Number.isInteger(o.score)).toBe(true);
      expect(o.score).toBeGreaterThanOrEqual(1);
      expect(o.score).toBeLessThanOrEqual(5);
    });
  } else {
    q.options.forEach(o => {
      expect([0, 5]).toContain(o.score);
    });
  }
}

describe('Uji Coba 4-Jalur (CAT 2025 · 2026 · Prediksi 2027), Acak Soal/Opsi & Bank Dual-Mode Admin', () => {
  it('menyediakan tepat 4 jenis tes uji coba dengan komposisi presisi 4 soal CAT 2025, 3 soal CAT 2026, dan 3 soal Prediksi 2027 per jalur dengan panjang opsi seimbang', () => {
    expect(TRIAL_TRACKS).toHaveLength(4);
    const allTrialCodes = new Set<string>();

    (Object.keys(TRIAL_QUESTIONS_BY_TRACK) as TrialTrackId[]).forEach(
      trackId => {
        const list = TRIAL_QUESTIONS_BY_TRACK[trackId];
        expect(list).toHaveLength(10);
        const count2025 = list.filter(q => q.examEdition === '2025').length;
        const count2026 = list.filter(q => q.examEdition === '2026').length;
        const count2027 = list.filter(q => q.examEdition === '2027').length;
        expect(count2025).toBe(4);
        expect(count2026).toBe(3);
        expect(count2027).toBe(3);

        list.forEach(q => {
          expect(q.testTrack).toBe(trackId);
          expect(allTrialCodes.has(q.code)).toBe(false);
          allTrialCodes.add(q.code);
          assertValidQuestion(q);

          // Pastikan jumlah kata antar opsi seimbang (tidak ada jawaban benar yang mencolok jauh lebih panjang)
          const wordCounts = q.options.map(o => o.text.trim().split(/\s+/).length);
          const avgWords = wordCounts.reduce((a, b) => a + b, 0) / wordCounts.length;
          expect(avgWords).toBeGreaterThanOrEqual(11);
          const maxWords = Math.max(...wordCounts);
          const minWords = Math.min(...wordCounts);
          expect(maxWords - minWords).toBeLessThanOrEqual(9);

          // Pembahasan tidak boleh hardcode huruf opsi karena opsi selalu diacak
          expect(q.explanation || '').not.toMatch(/\b(jawaban|opsi|pilihan)\s+[A-E]\b/i);

          // Kalimat soal wajib memakai gaya baku CAT BKN (akhiran EYD "...." atau "?", tanpa bocoran label meta)
          expect(q.stem.trim()).toMatch(/(\.{4}|\?)$/);
          expect(q.stem).not.toMatch(/strategi SJT|tahun 2027|GovTech \(INA Digital\) 2027/i);
        });
      }
    );
  });

  it('mengacak urutan soal sekaligus posisi pilihan jawaban (A–E) secara presisi tanpa mengubah bobot', () => {
    const source = TRIAL_QUESTIONS_BY_TRACK.CPNS_UMUM;
    let seed = 42;
    const seededRng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const shuffled = shuffleTrialQuestions(source, seededRng);
    expect(shuffled).toHaveLength(source.length);
    // Urutan soal berubah
    expect(shuffled.map(q => q.code)).not.toEqual(source.map(q => q.code));
    // Setiap soal tetap memiliki huruf opsi A, B, C, D, E terurut dengan skor benar utuh
    shuffled.forEach(q => {
      expect(q.options.map(o => o.id)).toEqual(['A', 'B', 'C', 'D', 'E']);
      expect(q.options.filter(o => o.score === 5)).toHaveLength(1);
    });
    // Minimal ada beberapa soal yang urutan teks opsinya ikut teracak
    const anyOptionOrderChanged = shuffled.some(sq => {
      const orig = source.find(oq => oq.code === sq.code)!;
      return sq.options.map(o => o.text).join('|') !== orig.options.map(o => o.text).join('|');
    });
    expect(anyOptionOrderChanged).toBe(true);
  });

  it('menyediakan bank soal Admin terklasifikasi untuk 4 jenis tes dan 3 edisi (CAT 2025, 2026 & 2027) yang 100% valid', () => {
    const codeSet = new Set<string>();
    ADMIN_DUAL_MODE_QUESTIONS.forEach(q => {
      expect(codeSet.has(q.code)).toBe(false);
      codeSet.add(q.code);
      assertValidQuestion(q, true);
      expect(['2025', '2026', '2027']).toContain(classifyQuestionEdition(q));
      expect([
        'CPNS_UMUM',
        'PPPK_GURU',
        'PPPK_NAKES',
        'PPPK_NONGURU_TEKNIS'
      ]).toContain(classifyQuestionTrack(q));
    });

    // Pastikan setiap jenis tes memiliki soal siap pakai di edisi CAT 2025, 2026 & 2027
    TRIAL_TRACKS.forEach(track => {
      const bank2025 = getQuestionsByTrackAndEdition(
        ADMIN_DUAL_MODE_QUESTIONS,
        track.id,
        '2025'
      );
      const bank2026 = getQuestionsByTrackAndEdition(
        ADMIN_DUAL_MODE_QUESTIONS,
        track.id,
        '2026'
      );
      const bank2027 = getQuestionsByTrackAndEdition(
        ADMIN_DUAL_MODE_QUESTIONS,
        track.id,
        '2027'
      );
      expect(bank2025.length).toBeGreaterThanOrEqual(4);
      expect(bank2026.length).toBeGreaterThanOrEqual(3);
      expect(bank2027.length).toBeGreaterThanOrEqual(3);
    });
  });
});

describe('Simulasi CAT Auto-Pause, Resume Soal Terakhir & Presisi Waktu', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('menyimpan, memulihkan, dan menghapus state auto-pause beserta indeks soal terakhir dengan akurat', () => {
    saveActiveExamResume({
      attemptId: 'local-test-123',
      packageId: 'simulasi-110',
      isLocal: true,
      lastQuestionIndex: 47,
      remainingSeconds: 3215,
      paused: true,
      pausedAt: 1700000000000
    });

    const loaded = loadActiveExamResume();
    expect(loaded).not.toBeNull();
    expect(loaded?.attemptId).toBe('local-test-123');
    expect(loaded?.lastQuestionIndex).toBe(47);
    expect(loaded?.remainingSeconds).toBe(3215);
    expect(loaded?.paused).toBe(true);

    clearActiveExamResume();
    expect(loadActiveExamResume()).toBeNull();
  });

  it('menghitung ulang expires_at saat resume sehingga nol detik terbuang selama aplikasi ditinggalkan', () => {
    const now = 1750000000000;
    const resumedIso = computeResumedExpiresAt(1800, now, 0);
    expect(Date.parse(resumedIso)).toBe(now + 1800 * 1000);

    const attempt = startLocalAttempt('simulasi-110');
    const restored = resumeLocalAttemptWithRemainingSeconds(attempt.id, 4200);
    expect(restored).not.toBeNull();
    expect(restored?.status).toBe('active');
    const diffSec = Math.round(
      (Date.parse(restored!.expires_at) - Date.now()) / 1000
    );
    expect(diffSec).toBeGreaterThanOrEqual(4198);
    expect(diffSec).toBeLessThanOrEqual(4202);
  });
});
