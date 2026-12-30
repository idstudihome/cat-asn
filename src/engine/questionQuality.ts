import type { Option, Question } from '../types';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function createRng(seed?: number): () => number {
  if (typeof seed !== 'number') {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      return () => {
        const buf = new Uint32Array(1);
        crypto.getRandomValues(buf);
        return buf[0] / 4294967296;
      };
    }
    return () => Math.random();
  }
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fisherYates<T>(items: readonly T[], rand: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Checks whether an option explicitly depends on positional letters (e.g. "A dan B benar" or "Semua jawaban benar").
 * Questions with positional references keep option order intact; all others are fairly shuffled.
 */
function hasPositionalOptionReference(options: readonly Option[]): boolean {
  return options.some(o =>
    /\b(semua\s+(jawaban|opsi|pilihan)\s+(benar|salah)|pilihan\s+[a-e]|[a-e]\s+dan\s+[a-e]\s+benar)\b/i.test(
      o.text || ''
    )
  );
}

/**
 * Fairly shuffles A–E options of a Question and reassigns clean display IDs ('A'..'E').
 * Never mutates the original question object.
 */
export function shuffleQuestionOptionsFairly(
  q: Question,
  seed?: number
): Question {
  if (!Array.isArray(q.options) || q.options.length < 2) {
    return structuredClone(q);
  }
  if (hasPositionalOptionReference(q.options)) {
    return structuredClone(q);
  }
  const rand = createRng(seed);
  const rcOptVis = q.richContent?.option_visuals;
  const enrichedOpts = q.options.map(opt => {
    const origId = String(opt.id || '').toUpperCase();
    const attachedVisual = opt.visual ?? (rcOptVis ? rcOptVis[origId] : undefined);
    return {
      ...structuredClone(opt),
      ...(attachedVisual !== undefined ? { visual: structuredClone(attachedVisual) } : {})
    };
  });
  const shuffledOpts = fisherYates(enrichedOpts, rand).map((opt, idx) => ({
    ...opt,
    id: OPTION_LETTERS[idx] || String.fromCharCode(65 + idx)
  }));
  const nextRichContent = q.richContent
    ? (() => {
        const cloned = structuredClone(q.richContent);
        if (cloned.option_visuals) {
          const remapped: NonNullable<typeof cloned.option_visuals> = {};
          for (const opt of shuffledOpts) {
            if (opt.visual) remapped[opt.id] = structuredClone(opt.visual);
          }
          cloned.option_visuals = remapped;
        }
        return cloned;
      })()
    : undefined;
  return {
    ...structuredClone(q),
    ...(nextRichContent ? { richContent: nextRichContent } : {}),
    options: shuffledOpts
  };
}

/**
 * Shuffles Tryout questions strictly WITHIN each contiguous CAT BKN subtest block
 * (preserving TWK -> TIU -> TKP or TEKNIS -> MANAJERIAL -> SOSIOKULTURAL -> WAWANCARA structure
 * and 2-stage PPPK locked interview boundaries) AND fairly shuffles each question's A–E options.
 */
export function shuffleTryoutWithinBlocks(
  questions: readonly Question[],
  seed?: number
): Question[] {
  if (questions.length === 0) return [];
  const rand = createRng(seed);

  // Split into contiguous subtest blocks so BKN section ordering & 2-stage Wawancara block indices remain intact
  const blocks: Question[][] = [];
  for (const q of questions) {
    const key = (q.subTrack || q.category || 'UMUM').toUpperCase();
    const prevBlock = blocks[blocks.length - 1];
    const prevKey = prevBlock
      ? (prevBlock[0].subTrack || prevBlock[0].category || 'UMUM').toUpperCase()
      : null;
    if (!prevBlock || prevKey !== key) {
      blocks.push([q]);
    } else {
      prevBlock.push(q);
    }
  }

  const result: Question[] = [];
  blocks.forEach((block, blockIdx) => {
    const shuffledBlock = fisherYates(block, rand);
    shuffledBlock.forEach((q, qIdx) => {
      const optSeed =
        typeof seed === 'number'
          ? (seed + blockIdx * 997 + qIdx * 31 + q.code.length * 13) >>> 0
          : undefined;
      result.push(shuffleQuestionOptionsFairly(q, optSeed));
    });
  });

  return result;
}

/**
 * Hydrates a stripped active-exam question back to authoritative scores/reasons/explanation
 * while preserving the EXACT shuffled option order (A–E) that the participant saw during Tryout.
 */
export function rehydrateShuffledQuestion(
  displayQuestion: Question,
  authoritative: Question
): Question {
  const norm = (s?: string) => (s || '').trim().replace(/\s+/g, ' ').toLowerCase();
  const visSig = (o: Option) => {
    const v = o.visual ?? o.visualTile;
    return v ? JSON.stringify(v) : '';
  };
  const usedAuthIdx = new Set<number>();

  const hydratedOptions: Option[] = displayQuestion.options.map((dispOpt, idx) => {
    const targetText = norm(dispOpt.text);
    const targetVis = visSig(dispOpt);
    let matchIdx = -1;
    if (targetVis) {
      matchIdx = authoritative.options.findIndex(
        (ao, aIdx) =>
          !usedAuthIdx.has(aIdx) &&
          (visSig(ao) === targetVis ||
            JSON.stringify(authoritative.richContent?.option_visuals?.[ao.id.toUpperCase()] || '') === targetVis)
      );
    }
    if (matchIdx === -1 && targetText) {
      matchIdx = authoritative.options.findIndex(
        (ao, aIdx) => !usedAuthIdx.has(aIdx) && norm(ao.text) === targetText
      );
    }
    if (matchIdx === -1) {
      matchIdx = authoritative.options.findIndex(
        (ao, aIdx) => !usedAuthIdx.has(aIdx) && ao.id === dispOpt.id
      );
    }
    if (matchIdx === -1) {
      matchIdx = Math.min(idx, authoritative.options.length - 1);
    }
    usedAuthIdx.add(matchIdx);
    const authOpt = authoritative.options[matchIdx];
    const resolvedVisual =
      dispOpt.visual ??
      authOpt?.visual ??
      (authOpt ? authoritative.richContent?.option_visuals?.[authOpt.id.toUpperCase()] : undefined);
    return {
      ...dispOpt,
      id: dispOpt.id,
      text: dispOpt.text,
      score: authOpt?.score ?? dispOpt.score ?? 0,
      reason: authOpt?.reason ?? dispOpt.reason,
      visualTile: dispOpt.visualTile ?? authOpt?.visualTile,
      ...(resolvedVisual !== undefined ? { visual: structuredClone(resolvedVisual) } : {})
    };
  });

  const clonedAuth = structuredClone(authoritative);
  if (clonedAuth.richContent?.option_visuals) {
    const remapped: NonNullable<typeof clonedAuth.richContent.option_visuals> = {};
    for (const o of hydratedOptions) {
      if (o.visual) remapped[o.id.toUpperCase()] = structuredClone(o.visual);
    }
    clonedAuth.richContent.option_visuals = remapped;
  }

  return {
    ...clonedAuth,
    options: hydratedOptions
  };
}

/**
 * Quality audit helper: ensures the highest-scoring option is NOT generically much longer
 * than the average of distractors (CAT BKN anti-length-bias check).
 */
export function auditOptionLengthBias(q: Question): {
  code: string;
  bestLength: number;
  avgDistractorLength: number;
  ratio: number;
  balanced: boolean;
} {
  const sorted = [...q.options].sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  const best = sorted[0];
  const distractors = sorted.slice(1);
  const bestLength = (best?.text || '').trim().length;
  const avgDistractorLength =
    distractors.length > 0
      ? distractors.reduce((acc, o) => acc + (o.text || '').trim().length, 0) /
        distractors.length
      : bestLength;

  // Short factual/numeric options (< 35 chars) naturally vary by a few digits; check ratio on longer prose options
  const ratio =
    avgDistractorLength > 0
      ? Number((bestLength / avgDistractorLength).toFixed(2))
      : 1;
  const balanced = bestLength <= 42 || ratio <= 1.65;

  return {
    code: q.code,
    bestLength,
    avgDistractorLength: Number(avgDistractorLength.toFixed(1)),
    ratio,
    balanced
  };
}
