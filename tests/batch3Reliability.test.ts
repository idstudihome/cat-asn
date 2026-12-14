import { beforeEach, describe, expect, it } from 'vitest';
import {
  buildBatchSubmitPayload,
  enqueuePendingBatchSubmit,
  flushPendingBatchSubmits,
  getPendingBatchSubmits,
  submitExamBatchWithRetry
} from '../src/engine/catExamEngine';
import {
  createMonotonicExamClock,
  createSerializedSaveQueue,
  mergeAnswersByTimestamp,
  sampleMonotonicExamClock,
  shouldAllowClientAutoPause
} from '../src/engine/examReliability';
import {
  buildPracticePdfFileName,
  createPracticePdfDocument,
  sanitizePdfText,
  sanitizePdfUrl
} from '../src/engine/practicePdfExport';
import type { Question } from '../src/types';

function installMockLocalStorage() {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => {
      store.set(k, String(v));
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => store.clear(),
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    get length() {
      return store.size;
    }
  };
  (globalThis as unknown as { window?: { localStorage: Storage } }).window = {
    localStorage: mockStorage as unknown as Storage
  };
  return mockStorage;
}

describe('Batch 3 — Anti-Tampering Monotonic Timer & Server Discipline', () => {
  it('blocks OS clock rollback attacks and flags clockTamperDetected without adding a single second', () => {
    const serverStartMs = Date.parse('2026-10-01T08:00:00.000Z');
    const expiresIso = new Date(serverStartMs + 6000 * 1000).toISOString(); // 100 minutes
    const clock = createMonotonicExamClock({
      attemptId: 'att-tamper-1',
      blockIndex: 0,
      expiresAtIso: expiresIso,
      serverNowIso: new Date(serverStartMs).toISOString(),
      perfNowMs: 1000,
      wallNowMs: serverStartMs
    });

    // Normal progression: 30 seconds elapsed
    const s1 = sampleMonotonicExamClock(clock, 31000, serverStartMs + 30000);
    expect(s1.remainingSeconds).toBe(5970);
    expect(s1.clockTamperDetected).toBe(false);

    // Attack: User sets OS clock backwards by 1 hour while 15 more monotonic seconds pass
    const s2 = sampleMonotonicExamClock(
      clock,
      46000,
      serverStartMs - 3600 * 1000
    );
    expect(s2.clockTamperDetected).toBe(true);
    expect(s2.remainingSeconds).toBe(5955); // Strictly decreased by 15s! Zero time gained.
    expect(s2.remainingSeconds).toBeLessThan(s1.remainingSeconds);
  });

  it('advances countdown across device sleep/suspend when wall clock jumps forward faster than performance.now()', () => {
    const serverStartMs = Date.parse('2026-10-01T08:00:00.000Z');
    const expiresIso = new Date(serverStartMs + 600 * 1000).toISOString(); // 10 minutes
    const clock = createMonotonicExamClock({
      attemptId: 'att-sleep-1',
      expiresAtIso: expiresIso,
      serverNowIso: new Date(serverStartMs).toISOString(),
      perfNowMs: 500,
      wallNowMs: serverStartMs
    });

    // Device slept 5 minutes: performance.now() only advanced 2s, wall clock advanced 300s
    const s1 = sampleMonotonicExamClock(clock, 2500, serverStartMs + 300000);
    expect(s1.remainingSeconds).toBe(300);

    // Subsequent tick cannot bounce back up even if user later rolls wall clock back
    const s2 = sampleMonotonicExamClock(clock, 3500, serverStartMs + 1000);
    expect(s2.remainingSeconds).toBe(300);
    expect(s2.clockTamperDetected).toBe(true);
  });

  it('disallows client auto-pause on server-backed official CAT exams while allowing local offline simulations', () => {
    expect(shouldAllowClientAutoPause({ isLocal: false, mode: 'exam' })).toBe(false);
    expect(shouldAllowClientAutoPause({ isLocal: false, mode: 'learn' })).toBe(false);
    expect(shouldAllowClientAutoPause({ isLocal: true, mode: 'exam' })).toBe(true);
  });
});

describe('Batch 3 — Race-Free Auto-Save, Timestamp Merge & Reconnect Queue Flush', () => {
  beforeEach(() => {
    installMockLocalStorage();
  });

  it('merges answers strictly by latest ISO timestamp without losing newer offline or server edits', () => {
    const serverAnswers = {
      Q1: { option: 'A', saved_at: '2026-10-01T08:05:00.000Z' },
      Q2: { option: 'B', saved_at: '2026-10-01T08:01:00.000Z' }
    };
    const localDraftAnswers = {
      Q1: { option: 'C', saved_at: '2026-10-01T08:02:00.000Z' }, // older than server
      Q2: { option: 'D', saved_at: '2026-10-01T08:06:00.000Z' }, // newer than server
      Q3: { option: 'E', saved_at: '2026-10-01T08:07:00.000Z' } // offline only
    };
    const merged = mergeAnswersByTimestamp(serverAnswers, localDraftAnswers);
    expect(merged.Q1.option).toBe('A'); // Server newer wins
    expect(merged.Q2.option).toBe('D'); // Offline newer wins
    expect(merged.Q3.option).toBe('E'); // Offline addition preserved
  });

  it('serializes concurrent saves and coalesces rapid repeated changes to the same question', async () => {
    const queue = createSerializedSaveQueue();
    const executionLog: string[] = [];
    let inFlight = 0;
    let maxConcurrency = 0;

    const makeSave = (label: string, delayMs: number) => async () => {
      inFlight += 1;
      maxConcurrency = Math.max(maxConcurrency, inFlight);
      await new Promise(r => setTimeout(r, delayMs));
      executionLog.push(label);
      inFlight -= 1;
    };

    // First starts immediately; rapid B & C on Q1 coalesce so B is skipped and C runs after Q1-A
    queue.enqueue('Q1', 'A', makeSave('Q1:A', 20));
    queue.enqueue('Q1', 'B', makeSave('Q1:B', 5));
    queue.enqueue('Q1', 'C', makeSave('Q1:C', 5));
    queue.enqueue('Q2', 'D', makeSave('Q2:D', 5));

    await queue.whenIdle();
    expect(maxConcurrency).toBe(1);
    expect(executionLog).toEqual(['Q1:A', 'Q1:C', 'Q2:D']);
  });

  it('flushes queued exam batch submissions on reconnect and drops non-transient errors cleanly', async () => {
    const p1 = buildBatchSubmitPayload({
      attemptId: 'att-ok',
      writer: 'w1',
      answers: { Q1: { option: 'A', saved_at: '2026-10-01T08:00:00Z' } }
    });
    const p2 = buildBatchSubmitPayload({
      attemptId: 'att-expired',
      writer: 'w1',
      answers: { Q1: { option: 'B', saved_at: '2026-10-01T08:00:00Z' } }
    });
    const p3 = buildBatchSubmitPayload({
      attemptId: 'att-offline',
      writer: 'w1',
      answers: { Q1: { option: 'C', saved_at: '2026-10-01T08:00:00Z' } }
    });
    enqueuePendingBatchSubmit(p1);
    enqueuePendingBatchSubmit(p2);
    enqueuePendingBatchSubmit(p3);

    const res = await flushPendingBatchSubmits(async batch => {
      if (batch.attempt_id === 'att-ok') return { id: 'att-ok', status: 'finished' };
      if (batch.attempt_id === 'att-expired') throw new Error('EXAM_TIME_EXCEEDED');
      throw new Error('Network offline');
    });

    expect(res.synced).toHaveLength(1);
    expect(res.synced[0].attemptId).toBe('att-ok');
    expect(res.dropped).toHaveLength(1);
    expect(res.dropped[0].attemptId).toBe('att-expired');
    expect(res.remaining).toBe(1);
    expect(getPendingBatchSubmits().map(p => p.attempt_id)).toEqual(['att-offline']);
  });

  it('cancels retry backoff immediately when AbortSignal triggers (zero leaked timers)', async () => {
    const payload = buildBatchSubmitPayload({
      attemptId: 'att-abort',
      writer: 'w1',
      answers: {}
    });
    const controller = new AbortController();
    const startMs = Date.now();
    const promise = submitExamBatchWithRetry(
      payload,
      async () => {
        setTimeout(() => controller.abort(), 15);
        throw new Error('Transient network failure');
      },
      { maxRetries: 3, baseDelayMs: 5000, signal: controller.signal }
    );

    await expect(promise).rejects.toThrow('SYNC_ABORTED');
    expect(Date.now() - startMs).toBeLessThan(1000);
  });
});

describe('Batch 3 — PDF Export Hardening & PPPK 1-4 Scale Support', () => {
  it('sanitizes control characters, non-WinAnsi glyphs, and unsafe hyperlink schemes', () => {
    expect(sanitizePdfText('Skor ≥ 85 → Lulus\u0000\u200B“Resmi” — 2×3÷1', 100)).toBe(
      'Skor >= 85 -> Lulus "Resmi" - 2x3/1'
    );
    expect(sanitizePdfUrl('javascript:alert(1)')).toBe('https://studihome.id');
    expect(sanitizePdfUrl('data:text/html,<h1>xss</h1>')).toBe('https://studihome.id');
    expect(sanitizePdfUrl('https://cat.studihome.id/')).toBe('https://cat.studihome.id');
    expect(buildPracticePdfFileName('Paket <script>alert(1)</script> PPPK 2027')).toBe(
      'modul-latihan-paket-script-alert-1-script-pppk-2027-studihome.pdf'
    );
  });

  it('generates a clean, hardened A4 PDF for PPPK 4-option graduated questions and overly long metadata', () => {
    const pppkQuestions: Question[] = [
      {
        code: 'MAN-PPPK-01',
        category: 'TKP',
        subTrack: 'Manajerial',
        examTrack: 'PPPK',
        examEdition: '2027',
        topic: 'Pengambilan Keputusan Berbasis Data ≥ 90%',
        stem: 'Tim Anda menghadapi kendala koordinasi lintas bidang → langkah prioritas yang paling tepat adalah…',
        explanation: 'Prioritaskan sinergi objektif & indikator kinerja terukur.',
        tip: 'Pilih opsi berorientasi solusi kolaboratif (skor tertinggi 4).',
        options: [
          { id: 'A', text: 'Menyusun protokol kerja sama terukur bersama pimpinan unit.', score: 4 },
          { id: 'B', text: 'Mengadakan rapat koordinasi tanpa target waktu.', score: 3 },
          { id: 'C', text: 'Menunggu arahan tertulis tanpa inisiatif.', score: 2 },
          { id: 'D', text: 'Bekerja sendiri agar cepat selesai.', score: 1 }
        ]
      }
    ];

    const { doc, summary } = createPracticePdfDocument({
      packageTitle: 'Paket PPPK Resmi 145 Soal — '.repeat(10),
      memberName: 'Peserta\x00 Uji\u200B '.repeat(20),
      memberEmail: 'peserta@studihome.id',
      questions: pppkQuestions,
      watermarkText: 'studihome.id',
      siteUrl: 'javascript:evil()'
    });

    expect(summary.siteUrl).toBe('https://studihome.id');
    expect(summary.questionCount).toBe(1);
    expect(summary.pageCount).toBeGreaterThanOrEqual(1);
    const pdfData = doc.output('datauristring');
    expect(pdfData.startsWith('data:application/pdf')).toBe(true);
  });
});
