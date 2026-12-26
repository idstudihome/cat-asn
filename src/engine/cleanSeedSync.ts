import type { Question } from '../types';
import { toServerValidatedQuestion, type AdminQuestionRow } from './serverQuestionSync';

export interface CleanSeedSyncPlan {
  /** Baris hasil merge yang benar-benar berubah dan siap di-upsert in-place ke live DB. */
  updates: Question[];
  /** Jumlah soal seed yang cocok di DB live namun isinya sudah identik (dilewati). */
  skippedIdentical: number;
  /** Jumlah soal live non-seed (mis. unggahan .xls TO3-*, UKOM27-*, KED27-*) yang tidak tersentuh. */
  untouchedNonSeed: number;
  /** Total kode seed yang cocok di daftar soal live saat ini. */
  matchedLiveCount: number;
}

function stableOptionSnapshot(q: Question): string {
  const opts = Array.isArray(q.options) ? q.options : [];
  return JSON.stringify(
    opts.map(o => ({
      id: String(o.id || '').toUpperCase(),
      text: String(o.text || '').trim(),
      score: Number(o.score ?? 0),
      reason: String(o.reason || '').trim()
    }))
  );
}

function hasSeedContentDiff(existing: Question, seed: Question): boolean {
  if (String(existing.stem || '').trim() !== String(seed.stem || '').trim()) return true;
  if (String(existing.topic || '').trim() !== String(seed.topic || '').trim()) return true;
  if (String(existing.explanation || '').trim() !== String(seed.explanation || '').trim()) return true;
  if (seed.tip && String(existing.tip || '').trim() !== String(seed.tip || '').trim()) return true;
  if (
    seed.regulationRef &&
    String(existing.regulationRef || '').trim() !== String(seed.regulationRef || '').trim()
  ) {
    return true;
  }
  if (stableOptionSnapshot(existing) !== stableOptionSnapshot(seed)) return true;
  if (seed.visual && JSON.stringify(existing.visual || null) !== JSON.stringify(seed.visual)) {
    return true;
  }
  return false;
}

/**
 * Membangun rencana sinkronisasi seed bersih secara STRICT IN-PLACE BY CODE:
 * - HANYA memilih baris yang `code`-nya SUDAH ada di `existingRows` (case-insensitive).
 * - TIDAK PERNAH menyentuh, menghapus, mengubah kode, atau menambahkan soal non-seed
 *   seperti unggahan .xls (`TO3-*`, `UKOM27-*`, `KED27-*`).
 * - Mempertahankan metadata operasional yang sudah ada pada baris live (`packageCode`,
 *   `packageCodes`, `examTrack`, `testTrack`, `examEdition`, `questionPool`, `isFreeSample`, dll.)
 *   sambil mengganti isi soal bersih (`stem`, `options`, `topic`, `regulationRef`, `explanation`, `tip`, `visual`).
 */
export function buildCleanSeedInPlaceUpdates(
  existingRows: readonly AdminQuestionRow[],
  cleanSeedQuestions: readonly Question[]
): CleanSeedSyncPlan {
  const seedByCode = new Map<string, Question>();
  for (const q of cleanSeedQuestions) {
    const key = String(q.code || '').trim().toUpperCase();
    if (!key || seedByCode.has(key)) continue;
    seedByCode.set(key, q);
  }

  const updates: Question[] = [];
  let skippedIdentical = 0;
  let untouchedNonSeed = 0;
  let matchedLiveCount = 0;

  for (const row of existingRows) {
    const codeKey = String(row.code || row.payload?.code || '').trim().toUpperCase();
    const seedMatch = codeKey ? seedByCode.get(codeKey) : undefined;
    if (!seedMatch) {
      untouchedNonSeed += 1;
      continue;
    }
    matchedLiveCount += 1;
    const existingPayload = row.payload;
    if (!hasSeedContentDiff(existingPayload, seedMatch)) {
      skippedIdentical += 1;
      continue;
    }

    const merged: Question = {
      ...existingPayload,
      code: row.code, // Pertahankan casing & kode asli baris live agar 0 broken SEO URL
      stem: seedMatch.stem,
      options: seedMatch.options.map(o => ({ ...o })),
      topic: seedMatch.topic,
      explanation: seedMatch.explanation,
      tip: seedMatch.tip || existingPayload.tip,
      regulationRef: seedMatch.regulationRef || existingPayload.regulationRef,
      visual: seedMatch.visual ?? existingPayload.visual
    };
    updates.push(toServerValidatedQuestion(merged));
  }

  return {
    updates,
    skippedIdentical,
    untouchedNonSeed,
    matchedLiveCount
  };
}
