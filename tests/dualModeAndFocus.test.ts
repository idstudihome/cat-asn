// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import {
  ADMIN_DUAL_MODE_QUESTIONS,
  classifyQuestionEdition,
  classifyQuestionTrack,
  getQuestionsByTrackAndEdition,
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

function assertValidQuestion(q: Question) {
  expect(q.code).toMatch(/^[A-Za-z0-9_-]{1,40}$/);
  expect(q.stem.length).toBeGreaterThanOrEqual(10);
  expect((q.explanation || '').length).toBeGreaterThanOrEqual(10);
  expect(q.options).toHaveLength(5);
  const uniqueTexts = new Set(q.options.map(o => o.text.trim()));
  expect(uniqueTexts.size).toBe(5);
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

describe('Uji Coba 4-Jalur (6 Soal CAT 2025 + 4 Soal CAT 2027) & Bank Soal Dual-Mode Admin', () => {
  it('menyediakan tepat 4 jenis tes uji coba dengan komposisi presisi 6 soal CAT 2025 dan 4 soal CAT 2027 per jalur', () => {
    expect(TRIAL_TRACKS).toHaveLength(4);
    const allTrialCodes = new Set<string>();

    (Object.keys(TRIAL_QUESTIONS_BY_TRACK) as TrialTrackId[]).forEach(
      trackId => {
        const list = TRIAL_QUESTIONS_BY_TRACK[trackId];
        expect(list).toHaveLength(10);
        const count2025 = list.filter(q => q.examEdition === '2025').length;
        const count2027 = list.filter(q => q.examEdition === '2027').length;
        expect(count2025).toBe(6);
        expect(count2027).toBe(4);

        list.forEach(q => {
          expect(q.testTrack).toBe(trackId);
          expect(allTrialCodes.has(q.code)).toBe(false);
          allTrialCodes.add(q.code);
          assertValidQuestion(q);
        });
      }
    );
  });

  it('menyediakan bank soal Admin terklasifikasi untuk 4 jenis tes dan 2 mode (CAT 2025 & CAT 2027) yang 100% valid', () => {
    const codeSet = new Set<string>();
    ADMIN_DUAL_MODE_QUESTIONS.forEach(q => {
      expect(codeSet.has(q.code)).toBe(false);
      codeSet.add(q.code);
      assertValidQuestion(q);
      expect(['2025', '2026', '2027']).toContain(classifyQuestionEdition(q));
      expect([
        'CPNS_UMUM',
        'PPPK_GURU',
        'PPPK_NAKES',
        'PPPK_NONGURU_TEKNIS'
      ]).toContain(classifyQuestionTrack(q));
    });

    // Pastikan setiap jenis tes memiliki soal siap pakai di KEDUA mode (CAT 2025 & CAT 2027)
    TRIAL_TRACKS.forEach(track => {
      const bank2025 = getQuestionsByTrackAndEdition(
        ADMIN_DUAL_MODE_QUESTIONS,
        track.id,
        '2025'
      );
      const bank2027 = getQuestionsByTrackAndEdition(
        ADMIN_DUAL_MODE_QUESTIONS,
        track.id,
        '2027'
      );
      expect(bank2025.length).toBeGreaterThanOrEqual(6);
      expect(bank2027.length).toBeGreaterThanOrEqual(4);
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
