import type {
  Attempt,
  BatchSubmitPayload,
  ExamSyncStatus,
  IntegrityTelemetry,
  Question
} from '../types';
import { mergeAnswersByTimestamp } from './examReliability';

const IDB_NAME = 'cat_siap_asn_exam_idb_v1';
const IDB_VERSION = 1;
const STORE_DRAFTS = 'attempt_sessions';
const STORE_BANK_CACHE = 'package_cache';
const STORE_SYNC_QUEUE = 'sync_queue';

const LS_DRAFT_PREFIX = 'cat_exam_draft_v1:';
const LS_ACTIVE_ID_KEY = 'cat_exam_active_id_v1';
const LS_BANK_CACHE_PREFIX = 'cat_bank_cache_v1:';
const LS_SYNC_QUEUE_KEY = 'cat_sync_queue_v1';

export const SERVER_GRACE_PERIOD_SECONDS = 60;

export type LocalExamDraft = {
  attemptId: string;
  packageId: string;
  title: string;
  mode: 'learn' | 'exam';
  officialFormat: boolean;
  startedAt: string;
  expiresAt: string;
  serverNow: string;
  clockOffsetMs: number;
  currentIndex: number;
  questions: Question[];
  answers: Record<string, { option: string; saved_at: string }>;
  flags: Record<string, boolean>;
  telemetry: IntegrityTelemetry;
  idempotencyKey: string;
  syncStatus: ExamSyncStatus;
  isLocal?: boolean;
  updatedAt: string;
};

export type CachedPackageBank = {
  packageId: string;
  bankVersion: number;
  questions: Question[];
  cachedAt: string;
};

const memoryFallback = new Map<string, string>();

function safeLocalStorageGet<T>(key: string): T | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(key);
      if (raw) return JSON.parse(raw) as T;
    }
    const mem = memoryFallback.get(key);
    return mem ? (JSON.parse(mem) as T) : null;
  } catch {
    return null;
  }
}

function safeLocalStorageSet(key: string, value: unknown): void {
  try {
    const serialized = JSON.stringify(value);
    memoryFallback.set(key, serialized);
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, serialized);
    }
  } catch {
    // Graceful fallback if storage quota is full or restricted
  }
}

function safeLocalStorageRemove(key: string): void {
  try {
    memoryFallback.delete(key);
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore
  }
}

function openExamIndexedDb(): Promise<IDBDatabase | null> {
  return new Promise(resolve => {
    try {
      if (typeof indexedDB === 'undefined' || !indexedDB) {
        resolve(null);
        return;
      }
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_DRAFTS)) {
          db.createObjectStore(STORE_DRAFTS, { keyPath: 'attemptId' });
        }
        if (!db.objectStoreNames.contains(STORE_BANK_CACHE)) {
          db.createObjectStore(STORE_BANK_CACHE, { keyPath: 'packageId' });
        }
        if (!db.objectStoreNames.contains(STORE_SYNC_QUEUE)) {
          db.createObjectStore(STORE_SYNC_QUEUE, { keyPath: 'attempt_id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPut<T>(storeName: string, value: T): Promise<boolean> {
  const db = await openExamIndexedDb();
  if (!db) return false;
  return new Promise(resolve => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      store.put(value);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

async function idbGet<T>(storeName: string, key: string): Promise<T | null> {
  const db = await openExamIndexedDb();
  if (!db) return null;
  return new Promise(resolve => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as T) ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

async function idbDelete(storeName: string, key: string): Promise<void> {
  const db = await openExamIndexedDb();
  if (!db) return;
  return new Promise(resolve => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

/**
 * 1. SERVER-AUTHORITATIVE CLOCK-SKEW TIMER
 * Menghitung selisih jam server terhadap jam perangkat (clock_offset = server_now - Date.now()).
 * Kebal terhadap manipulasi jam laptop/HP peserta.
 */
export function computeClockOffsetMs(
  serverNowIso: string,
  clientNowMs: number = Date.now()
): number {
  const parsedServerMs = Date.parse(serverNowIso);
  if (!Number.isFinite(parsedServerMs)) return 0;
  return parsedServerMs - clientNowMs;
}

export function computeServerRemainingSeconds(
  expiresAtIso: string,
  clockOffsetMs: number,
  clientNowMs: number = Date.now()
): number {
  const expiresMs = Date.parse(expiresAtIso);
  if (!Number.isFinite(expiresMs)) return 0;
  const authoritativeNowMs = clientNowMs + (Number.isFinite(clockOffsetMs) ? clockOffsetMs : 0);
  return Math.max(0, Math.ceil((expiresMs - authoritativeNowMs) / 1000));
}

export function isWithinServerGracePeriod(
  expiresAtIso: string,
  serverNowIso: string,
  graceSeconds: number = SERVER_GRACE_PERIOD_SECONDS
): boolean {
  const expiresMs = Date.parse(expiresAtIso);
  const serverNowMs = Date.parse(serverNowIso);
  if (!Number.isFinite(expiresMs) || !Number.isFinite(serverNowMs)) return false;
  return serverNowMs <= expiresMs + graceSeconds * 1000;
}

/**
 * 2. DETERMINISTIC QUESTION SHUFFLE (Seeded by attempt_id)
 * Menggunakan FNV-1a 32-bit hash + Mulberry32 PRNG + Fisher-Yates shuffle.
 * Urutan soal berbeda antar peserta, namun 100% konsisten saat halaman di-refresh.
 */
export function hashSeedToUint32(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seedUint32: number): () => number {
  let a = seedUint32 >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function deterministicShuffleQuestions<T extends { code: string }>(
  items: readonly T[],
  attemptIdSeed: string
): T[] {
  const copy = [...items];
  if (copy.length <= 1 || !attemptIdSeed) return copy;
  const rand = mulberry32(hashSeedToUint32(attemptIdSeed));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * 3. ZERO ANSWER LEAKAGE SANITIZER
 * Memastikan paket soal yang disimpan atau dikirim saat ujian aktif TIDAK memiliki
 * score, reason, explanation, maupun tip.
 */
export function stripQuestionSecretsForActiveExam(questions: Question[]): Question[] {
  return questions.map(q => ({
    code: q.code,
    category: q.category,
    subTrack: q.subTrack,
    examTrack: q.examTrack,
    topic: q.topic,
    regulationRef: q.regulationRef,
    difficulty: q.difficulty,
    stem: q.stem,
    ...(q.visual ? { visual: q.visual } : {}),
    ...(q.imageUrl ? { imageUrl: q.imageUrl } : {}),
    ...(q.imageAlt ? { imageAlt: q.imageAlt } : {}),
    options: q.options.map(o => ({
      id: o.id,
      text: o.text,
      ...(o.visualTile ? { visualTile: o.visualTile } : {})
    }))
  }));
}

/**
 * 4. NON-INTRUSIVE INTEGRITY TELEMETRY
 * Mencatat jumlah pindah tab/aplikasi dan durasi di luar layar ujian untuk laporan Admin.
 */
export function createInitialTelemetry(): IntegrityTelemetry {
  return {
    tab_switch_count: 0,
    blur_count: 0,
    away_duration_ms: 0,
    last_away_at: null
  };
}

export function recordAwayStart(
  telemetry: IntegrityTelemetry,
  kind: 'visibility' | 'blur',
  nowIso: string = new Date().toISOString()
): IntegrityTelemetry {
  return {
    ...telemetry,
    tab_switch_count:
      kind === 'visibility'
        ? telemetry.tab_switch_count + 1
        : telemetry.tab_switch_count,
    blur_count: kind === 'blur' ? telemetry.blur_count + 1 : telemetry.blur_count,
    last_away_at: telemetry.last_away_at || nowIso
  };
}

export function recordAwayReturn(
  telemetry: IntegrityTelemetry,
  nowMs: number = Date.now()
): IntegrityTelemetry {
  if (!telemetry.last_away_at) return telemetry;
  const startedMs = Date.parse(telemetry.last_away_at);
  const delta = Number.isFinite(startedMs) ? Math.max(0, nowMs - startedMs) : 0;
  return {
    ...telemetry,
    away_duration_ms: telemetry.away_duration_ms + delta,
    last_away_at: null
  };
}

/**
 * 5. LOCAL-FIRST EXAM DRAFT RECOVERY (IndexedDB + localStorage fallback)
 * Menyimpan setiap jawaban & flag ragu-ragu secara instan tanpa request network.
 */
export function createDraftFromAttempt(
  attempt: Attempt,
  clientNowMs: number = Date.now()
): LocalExamDraft {
  const existing = safeLocalStorageGet<LocalExamDraft>(
    `${LS_DRAFT_PREFIX}${attempt.id}`
  );
  const clockOffsetMs = computeClockOffsetMs(attempt.server_now, clientNowMs);
  const mergedAnswers = mergeAnswersByTimestamp(
    attempt.answers,
    existing?.answers
  );
  const safeQuestions =
    attempt.mode === 'exam' && attempt.status === 'active'
      ? stripQuestionSecretsForActiveExam(attempt.questions)
      : attempt.questions;
  return {
    attemptId: attempt.id,
    packageId: attempt.package_id || 'simulasi-110',
    title: attempt.title,
    mode: attempt.mode,
    officialFormat: attempt.official_format,
    startedAt: attempt.started_at,
    expiresAt: attempt.expires_at,
    serverNow: attempt.server_now,
    clockOffsetMs,
    currentIndex: existing?.currentIndex ?? 0,
    questions: safeQuestions,
    answers: mergedAnswers,
    flags: existing?.flags || {},
    telemetry: existing?.telemetry || attempt.telemetry || createInitialTelemetry(),
    idempotencyKey:
      existing?.idempotencyKey ||
      attempt.idempotency_key ||
      `submit-${attempt.id}`,
    syncStatus: existing?.syncStatus || 'local_saved',
    isLocal: attempt.is_local,
    updatedAt: new Date(clientNowMs).toISOString()
  };
}

function sanitizeDraftForStorage(draft: LocalExamDraft): LocalExamDraft {
  if (draft.mode !== 'exam') return draft;
  return {
    ...draft,
    questions: stripQuestionSecretsForActiveExam(draft.questions)
  };
}

export async function persistExamDraft(draft: LocalExamDraft): Promise<void> {
  const safeDraft = sanitizeDraftForStorage(draft);
  safeLocalStorageSet(`${LS_DRAFT_PREFIX}${safeDraft.attemptId}`, safeDraft);
  safeLocalStorageSet(LS_ACTIVE_ID_KEY, safeDraft.attemptId);
  await idbPut(STORE_DRAFTS, safeDraft);
}

export function persistExamDraftSync(draft: LocalExamDraft): void {
  const safeDraft = sanitizeDraftForStorage(draft);
  safeLocalStorageSet(`${LS_DRAFT_PREFIX}${safeDraft.attemptId}`, safeDraft);
  safeLocalStorageSet(LS_ACTIVE_ID_KEY, safeDraft.attemptId);
  void idbPut(STORE_DRAFTS, safeDraft);
}

export async function recoverExamDraft(
  attemptId?: string
): Promise<LocalExamDraft | null> {
  const targetId = attemptId || safeLocalStorageGet<string>(LS_ACTIVE_ID_KEY);
  if (!targetId) return null;
  const fromIdb = await idbGet<LocalExamDraft>(STORE_DRAFTS, targetId);
  const fromLs = safeLocalStorageGet<LocalExamDraft>(
    `${LS_DRAFT_PREFIX}${targetId}`
  );
  if (fromIdb && fromLs) {
    return Date.parse(fromLs.updatedAt) >= Date.parse(fromIdb.updatedAt)
      ? fromLs
      : fromIdb;
  }
  return fromLs || fromIdb || null;
}

export function recoverExamDraftSync(attemptId?: string): LocalExamDraft | null {
  const targetId = attemptId || safeLocalStorageGet<string>(LS_ACTIVE_ID_KEY);
  if (!targetId) return null;
  return safeLocalStorageGet<LocalExamDraft>(`${LS_DRAFT_PREFIX}${targetId}`);
}

export function saveAnswerInDraftSync(
  attemptId: string,
  code: string,
  option: string,
  currentIndex?: number
): LocalExamDraft | null {
  const draft = recoverExamDraftSync(attemptId);
  if (!draft) return null;
  const nowIso = new Date().toISOString();
  const next: LocalExamDraft = {
    ...draft,
    currentIndex: currentIndex ?? draft.currentIndex,
    answers: {
      ...draft.answers,
      [code]: { option, saved_at: nowIso }
    },
    syncStatus: 'local_saved',
    updatedAt: nowIso
  };
  persistExamDraftSync(next);
  return next;
}

export function toggleFlagInDraftSync(
  attemptId: string,
  code: string
): LocalExamDraft | null {
  const draft = recoverExamDraftSync(attemptId);
  if (!draft) return null;
  const nowIso = new Date().toISOString();
  const next: LocalExamDraft = {
    ...draft,
    flags: {
      ...draft.flags,
      [code]: !draft.flags[code]
    },
    updatedAt: nowIso
  };
  persistExamDraftSync(next);
  return next;
}

export async function clearExamDraft(attemptId: string): Promise<void> {
  safeLocalStorageRemove(`${LS_DRAFT_PREFIX}${attemptId}`);
  const activeId = safeLocalStorageGet<string>(LS_ACTIVE_ID_KEY);
  if (activeId === attemptId) {
    safeLocalStorageRemove(LS_ACTIVE_ID_KEY);
  }
  await idbDelete(STORE_DRAFTS, attemptId);
}

/**
 * 6. QUESTION BANK VERSION CACHE (Hemat Kuota Egress 5 GB/bulan Supabase Free)
 */
export async function getCachedPackageQuestions(
  packageId: string,
  expectedBankVersion: number
): Promise<Question[] | null> {
  const fromIdb = await idbGet<CachedPackageBank>(STORE_BANK_CACHE, packageId);
  if (fromIdb && fromIdb.bankVersion === expectedBankVersion) {
    return fromIdb.questions;
  }
  const fromLs = safeLocalStorageGet<CachedPackageBank>(
    `${LS_BANK_CACHE_PREFIX}${packageId}`
  );
  if (fromLs && fromLs.bankVersion === expectedBankVersion) {
    return fromLs.questions;
  }
  return null;
}

export async function setCachedPackageQuestions(
  packageId: string,
  bankVersion: number,
  questions: Question[]
): Promise<void> {
  const sanitized = stripQuestionSecretsForActiveExam(questions);
  const entry: CachedPackageBank = {
    packageId,
    bankVersion,
    questions: sanitized,
    cachedAt: new Date().toISOString()
  };
  safeLocalStorageSet(`${LS_BANK_CACHE_PREFIX}${packageId}`, entry);
  await idbPut(STORE_BANK_CACHE, entry);
}

/**
 * 7. IDEMPOTENT BATCH SUBMIT PAYLOAD & AUTO-RETRY QUEUE (Exponential Backoff)
 */
export function buildBatchSubmitPayload(params: {
  attemptId: string;
  writer: string;
  idempotencyKey?: string;
  answers: Record<string, { option: string; saved_at: string }>;
  flags?: Record<string, boolean>;
  telemetry?: IntegrityTelemetry;
}): BatchSubmitPayload {
  const compactAnswers: Record<string, string> = {};
  for (const [code, val] of Object.entries(params.answers || {})) {
    if (val?.option) {
      compactAnswers[code] = val.option;
    }
  }
  const compactFlags: Record<string, boolean> = {};
  for (const [code, flagged] of Object.entries(params.flags || {})) {
    if (flagged) {
      compactFlags[code] = true;
    }
  }
  return {
    attempt_id: params.attemptId,
    writer: params.writer,
    idempotency_key: params.idempotencyKey || `submit-${params.attemptId}`,
    answers: compactAnswers,
    flags: compactFlags,
    telemetry: params.telemetry || createInitialTelemetry(),
    client_submitted_at: new Date().toISOString()
  };
}

export function enqueuePendingBatchSubmit(payload: BatchSubmitPayload): void {
  const current =
    safeLocalStorageGet<BatchSubmitPayload[]>(LS_SYNC_QUEUE_KEY) || [];
  const filtered = current.filter(item => item.attempt_id !== payload.attempt_id);
  safeLocalStorageSet(LS_SYNC_QUEUE_KEY, [...filtered, payload]);
  void idbPut(STORE_SYNC_QUEUE, payload);
}

export function dequeuePendingBatchSubmit(attemptId: string): void {
  const current =
    safeLocalStorageGet<BatchSubmitPayload[]>(LS_SYNC_QUEUE_KEY) || [];
  safeLocalStorageSet(
    LS_SYNC_QUEUE_KEY,
    current.filter(item => item.attempt_id !== attemptId)
  );
  void idbDelete(STORE_SYNC_QUEUE, attemptId);
}

export function getPendingBatchSubmits(): BatchSubmitPayload[] {
  return safeLocalStorageGet<BatchSubmitPayload[]>(LS_SYNC_QUEUE_KEY) || [];
}

function waitWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) {
    return Promise.reject(new Error('SYNC_ABORTED'));
  }
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (signal) signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new Error('SYNC_ABORTED'));
    };
    if (signal) {
      signal.addEventListener('abort', onAbort, { once: true });
    }
  });
}

function isNonTransientSyncError(msg: string): boolean {
  return (
    msg.includes('WRITER_CONFLICT') ||
    msg.includes('REQUEST_CONFLICT') ||
    msg.includes('EXAM_TIME_EXCEEDED') ||
    msg.includes('AUTH_REQUIRED') ||
    msg.includes('FORBIDDEN') ||
    msg.includes('ORIGIN_NOT_ALLOWED')
  );
}

export async function submitExamBatchWithRetry<T>(
  payload: BatchSubmitPayload,
  sendFn: (batch: BatchSubmitPayload) => Promise<T>,
  options?: {
    maxRetries?: number;
    baseDelayMs?: number;
    signal?: AbortSignal;
    onStatusChange?: (status: ExamSyncStatus, attemptNum: number) => void;
  }
): Promise<T> {
  const maxRetries = options?.maxRetries ?? 3;
  const baseDelayMs = options?.baseDelayMs ?? 600;

  enqueuePendingBatchSubmit(payload);
  options?.onStatusChange?.('syncing', 0);

  let lastError: unknown;
  for (let attemptNum = 0; attemptNum <= maxRetries; attemptNum++) {
    if (options?.signal?.aborted) {
      throw new Error('SYNC_ABORTED');
    }
    try {
      const res = await sendFn(payload);
      dequeuePendingBatchSubmit(payload.attempt_id);
      options?.onStatusChange?.('synced', attemptNum);
      return res;
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === 'SYNC_ABORTED') {
        throw err;
      }
      // Do not retry non-transient domain errors
      if (isNonTransientSyncError(msg)) {
        dequeuePendingBatchSubmit(payload.attempt_id);
        throw err;
      }
      if (attemptNum < maxRetries) {
        options?.onStatusChange?.('retry_queued', attemptNum + 1);
        const backoff = baseDelayMs * Math.pow(2, attemptNum);
        await waitWithAbort(backoff, options?.signal);
      }
    }
  }

  options?.onStatusChange?.('retry_queued', maxRetries);
  throw lastError instanceof Error
    ? lastError
    : new Error(
        'Koneksi sedang tidak stabil. Jawaban Anda telah diamankan di perangkat dan akan dikirim ulang otomatis saat sinyal pulih.'
      );
}

export interface FlushPendingResult<T> {
  synced: Array<{ attemptId: string; result: T }>;
  dropped: Array<{ attemptId: string; reason: string }>;
  remaining: number;
}

/**
 * Automatically flushes queued batch submissions when connectivity recovers.
 * Keeps transient failures queued for the next reconnect, removes succeeded or
 * terminal non-transient items cleanly, and supports cancellation via AbortSignal.
 */
export async function flushPendingBatchSubmits<T>(
  sendFn: (batch: BatchSubmitPayload) => Promise<T>,
  options?: {
    signal?: AbortSignal;
    onStatusChange?: (status: ExamSyncStatus) => void;
  }
): Promise<FlushPendingResult<T>> {
  const queue = getPendingBatchSubmits();
  const synced: Array<{ attemptId: string; result: T }> = [];
  const dropped: Array<{ attemptId: string; reason: string }> = [];

  if (queue.length === 0) {
    return { synced, dropped, remaining: 0 };
  }

  options?.onStatusChange?.('syncing');

  for (const payload of queue) {
    if (options?.signal?.aborted) break;
    try {
      const result = await sendFn(payload);
      dequeuePendingBatchSubmit(payload.attempt_id);
      await clearExamDraft(payload.attempt_id);
      synced.push({ attemptId: payload.attempt_id, result });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (isNonTransientSyncError(msg)) {
        dequeuePendingBatchSubmit(payload.attempt_id);
        dropped.push({ attemptId: payload.attempt_id, reason: msg });
      } else {
        // Keep in queue for next online recovery
        options?.onStatusChange?.('retry_queued');
      }
    }
  }

  const remaining = getPendingBatchSubmits().length;
  if (remaining === 0) {
    options?.onStatusChange?.('synced');
  }
  return { synced, dropped, remaining };
}
