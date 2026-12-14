/**
 * Batch 3 — Exam Reliability, Anti-Tampering Monotonic Timer,
 * Timestamp-Ordered Answer Merge & Serialized Auto-Save Engine.
 *
 * Pure, deterministic TypeScript module with zero DOM dependencies so it can be
 * exhaustively unit-tested and reused across local and server-backed CAT exams.
 */

export interface MonotonicExamClock {
  attemptId: string;
  blockIndex: number;
  serverAnchorMs: number;
  expiresAtMs: number;
  perfAnchorMs: number;
  wallAnchorMs: number;
  /** Initial server-computed remaining ms (upper bound that can never be exceeded). */
  initialRemainingMs: number;
  /** Highest elapsed ms ever observed (guarantees strictly non-increasing countdown). */
  highWaterElapsedMs: number;
  /** True if OS clock rollback or severe backward drift was detected. */
  clockTamperDetected: boolean;
}

export interface MonotonicClockSample {
  remainingSeconds: number;
  remainingMs: number;
  elapsedMs: number;
  clockTamperDetected: boolean;
}

export interface TimestampedAnswer {
  option: string;
  saved_at: string;
}

const BACKWARD_TAMPER_THRESHOLD_MS = 3000;

function safePerfNow(override?: number): number {
  if (typeof override === 'number' && Number.isFinite(override)) {
    return override;
  }
  if (
    typeof performance !== 'undefined' &&
    typeof performance.now === 'function'
  ) {
    return performance.now();
  }
  return Date.now();
}

/**
 * Creates a tamper-resistant monotonic clock anchored to server timestamps.
 *
 * Defense model:
 * 1. Normal tick uses `performance.now() - perfAnchorMs` (monotonic, immune to OS clock edits).
 * 2. If the OS wall clock jumps backwards (rollback attack), `wallForwardElapsed` is clamped
 *    to 0 and `clockTamperDetected` is flagged — zero extra seconds are ever granted.
 * 3. If the device sleeps / suspends (where some OSes pause `performance.now()`), real wall
 *    clock forward progress (`wallNowMs - wallAnchorMs`) is still counted via
 *    `Math.max(monoElapsed, wallForwardElapsed)` so sleeping cannot freeze server exam time.
 * 4. `highWaterElapsedMs` ensures the countdown is strictly non-increasing within a clock anchor.
 */
export function createMonotonicExamClock(params: {
  attemptId: string;
  blockIndex?: number;
  expiresAtIso: string;
  serverNowIso: string;
  perfNowMs?: number;
  wallNowMs?: number;
}): MonotonicExamClock {
  const perfAnchorMs = safePerfNow(params.perfNowMs);
  const wallAnchorMs =
    typeof params.wallNowMs === 'number' && Number.isFinite(params.wallNowMs)
      ? params.wallNowMs
      : Date.now();
  const parsedServerMs = Date.parse(params.serverNowIso);
  const serverAnchorMs = Number.isFinite(parsedServerMs)
    ? parsedServerMs
    : wallAnchorMs;
  const parsedExpiresMs = Date.parse(params.expiresAtIso);
  const expiresAtMs = Number.isFinite(parsedExpiresMs)
    ? parsedExpiresMs
    : serverAnchorMs;
  const initialRemainingMs = Math.max(0, expiresAtMs - serverAnchorMs);

  return {
    attemptId: params.attemptId,
    blockIndex: params.blockIndex ?? 0,
    serverAnchorMs,
    expiresAtMs,
    perfAnchorMs,
    wallAnchorMs,
    initialRemainingMs,
    highWaterElapsedMs: 0,
    clockTamperDetected: false
  };
}

/**
 * Samples the monotonic clock and returns remaining time.
 * Mutates `clock.highWaterElapsedMs` and `clock.clockTamperDetected` in place so
 * subsequent samples can never move backwards even if Date.now() is rolled back.
 */
export function sampleMonotonicExamClock(
  clock: MonotonicExamClock,
  perfNowMs?: number,
  wallNowMs?: number
): MonotonicClockSample {
  const perfNow = safePerfNow(perfNowMs);
  const wallNow =
    typeof wallNowMs === 'number' && Number.isFinite(wallNowMs)
      ? wallNowMs
      : Date.now();

  const monoElapsed = Math.max(0, perfNow - clock.perfAnchorMs);
  const wallDelta = wallNow - clock.wallAnchorMs;

  // Detect OS clock rollback: wall clock moved backwards relative to anchor,
  // lagged significantly behind monotonic elapsed time, or stepped backwards
  // relative to previously observed highWaterElapsedMs.
  if (
    wallDelta < -BACKWARD_TAMPER_THRESHOLD_MS ||
    wallDelta < monoElapsed - BACKWARD_TAMPER_THRESHOLD_MS ||
    wallDelta < clock.highWaterElapsedMs - BACKWARD_TAMPER_THRESHOLD_MS
  ) {
    clock.clockTamperDetected = true;
  }

  const wallForwardElapsed = Math.max(0, wallDelta);
  // Count whichever advanced further (handles device sleep while blocking rollback)
  const effectiveElapsed = Math.max(
    clock.highWaterElapsedMs,
    monoElapsed,
    wallForwardElapsed
  );
  clock.highWaterElapsedMs = effectiveElapsed;

  const remainingMs = Math.max(0, clock.initialRemainingMs - effectiveElapsed);
  const remainingSeconds = Math.max(0, Math.ceil(remainingMs / 1000));

  return {
    remainingSeconds,
    remainingMs,
    elapsedMs: effectiveElapsed,
    clockTamperDetected: clock.clockTamperDetected
  };
}

/**
 * Determines whether client-side auto-pause is permitted for a given attempt.
 * Per official CAT BKN compliance, server-backed official exams NEVER pause on
 * tab switch or window blur because the authoritative server timer keeps running.
 */
export function shouldAllowClientAutoPause(params: {
  isLocal?: boolean;
  mode: 'learn' | 'exam';
}): boolean {
  return Boolean(params.isLocal);
}

/**
 * Merges two answer maps (`base` and `incoming`) per question code by comparing
 * ISO `saved_at` timestamps so stale local drafts never overwrite newer server answers
 * and newer offline answers are never lost during reconnect/reload.
 */
export function mergeAnswersByTimestamp(
  base: Record<string, TimestampedAnswer> | undefined,
  incoming: Record<string, TimestampedAnswer> | undefined
): Record<string, TimestampedAnswer> {
  const merged: Record<string, TimestampedAnswer> = {};
  const allCodes = new Set([
    ...Object.keys(base || {}),
    ...Object.keys(incoming || {})
  ]);

  for (const code of allCodes) {
    const a = base?.[code];
    const b = incoming?.[code];
    if (a && !b) {
      merged[code] = a;
      continue;
    }
    if (!a && b) {
      merged[code] = b;
      continue;
    }
    if (a && b) {
      const timeA = Date.parse(a.saved_at);
      const timeB = Date.parse(b.saved_at);
      if (Number.isFinite(timeA) && Number.isFinite(timeB)) {
        merged[code] = timeB >= timeA ? b : a;
      } else if (Number.isFinite(timeB)) {
        merged[code] = b;
      } else if (Number.isFinite(timeA)) {
        merged[code] = a;
      } else {
        merged[code] = b;
      }
    }
  }

  return merged;
}

export interface SerializedSaveTask {
  code: string;
  option: string;
  seq: number;
  run: () => Promise<void>;
}

/**
 * Serialized, race-free auto-save queue.
 * - Guarantees at most 1 in-flight network save at a time (prevents revision conflicts).
 * - Coalesces superseded pending saves for the same question code so rapid clicks
 *   (e.g., A -> B -> C) only transmit the latest selection.
 * - Supports clean `cancel()` on unmount/signout so orphaned promises never mutate state.
 */
export function createSerializedSaveQueue() {
  let seqCounter = 0;
  let running = false;
  let cancelled = false;
  const pendingByCode = new Map<string, SerializedSaveTask>();
  const order: string[] = [];
  let idleResolvers: Array<() => void> = [];

  const notifyIdle = () => {
    if (!running && order.length === 0) {
      const resolvers = idleResolvers;
      idleResolvers = [];
      resolvers.forEach(resolve => resolve());
    }
  };

  const pump = async () => {
    if (running || cancelled) return;
    running = true;
    try {
      while (!cancelled && order.length > 0) {
        const nextCode = order.shift()!;
        const task = pendingByCode.get(nextCode);
        if (!task) continue;
        pendingByCode.delete(nextCode);
        await task.run();
      }
    } finally {
      running = false;
      notifyIdle();
    }
  };

  return {
    enqueue(code: string, option: string, run: () => Promise<void>): number {
      if (cancelled) return seqCounter;
      seqCounter += 1;
      const hadExisting = pendingByCode.has(code);
      pendingByCode.set(code, { code, option, seq: seqCounter, run });
      if (!hadExisting) {
        order.push(code);
      }
      void pump();
      return seqCounter;
    },
    size(): number {
      return order.length + (running ? 1 : 0);
    },
    whenIdle(): Promise<void> {
      if (!running && order.length === 0) return Promise.resolve();
      return new Promise(resolve => {
        idleResolvers.push(resolve);
      });
    },
    cancel(): void {
      cancelled = true;
      pendingByCode.clear();
      order.length = 0;
      notifyIdle();
    }
  };
}
