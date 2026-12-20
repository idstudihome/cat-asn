import type {
  Attempt,
  CpnsFormationCategory,
  ExamStageBlock,
  Option,
  PppkTeknisScoringMode,
  Question,
  Result
} from '../types';

export type CpnsFormationRule = {
  id: CpnsFormationCategory;
  label: string;
  shortLabel: string;
  durationSeconds: number;
  durationMinutes: number;
  twkMin: number | null;
  tiuMin: number;
  tkpMin: number | null;
  cumulativeMin: number | null;
  ruleSummary: string;
  legalRef: string;
};

export const CPNS_FORMATION_RULES: Record<CpnsFormationCategory, CpnsFormationRule> = {
  UMUM: {
    id: 'UMUM',
    label: 'Formasi Umum & Putra/Putri Kalimantan (IKN)',
    shortLabel: 'Umum (100 Menit)',
    durationSeconds: 6000,
    durationMinutes: 100,
    twkMin: 65,
    tiuMin: 80,
    tkpMin: 166,
    cumulativeMin: null,
    ruleSummary: 'TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166 (Durasi 100 menit · Maks 550)',
    legalRef: 'KepmenPANRB No. 321 Tahun 2024 (Standar SKD CPNS 2025–2027)'
  },
  CUMLAUDE_DIASPORA: {
    id: 'CUMLAUDE_DIASPORA',
    label: 'Kebutuhan Khusus Cumlaude & Diaspora',
    shortLabel: 'Cumlaude / Diaspora (100 Menit)',
    durationSeconds: 6000,
    durationMinutes: 100,
    twkMin: null,
    tiuMin: 85,
    tkpMin: null,
    cumulativeMin: 311,
    ruleSummary: 'Skor Kumulatif ≥ 311 · TIU ≥ 85 (Durasi 100 menit · Maks 550)',
    legalRef: 'KepmenPANRB No. 321 Tahun 2024 · Kebutuhan Khusus Lulusan Terbaik/Diaspora'
  },
  DISABILITAS_PAPUA: {
    id: 'DISABILITAS_PAPUA',
    label: 'Kebutuhan Khusus Penyandang Disabilitas & Putra/Putri Papua',
    shortLabel: 'Disabilitas / Papua (100 Menit)',
    durationSeconds: 6000,
    durationMinutes: 100,
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    cumulativeMin: 286,
    ruleSummary: 'Skor Kumulatif ≥ 286 · TIU ≥ 60 (Durasi 100 menit · Maks 550)',
    legalRef: 'KepmenPANRB No. 321 Tahun 2024 · Kebutuhan Khusus Disabilitas/Papua'
  },
  DISABILITAS_NETRA: {
    id: 'DISABILITAS_NETRA',
    label: 'Kebutuhan Khusus Penyandang Disabilitas Sensorik Netra',
    shortLabel: 'Disabilitas Netra (130 Menit)',
    durationSeconds: 7800,
    durationMinutes: 130,
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    cumulativeMin: 286,
    ruleSummary: 'Skor Kumulatif ≥ 286 · TIU ≥ 60 (Durasi Khusus 130 menit · Maks 550)',
    legalRef: 'KepmenPANRB No. 321 Tahun 2024 · Penyesuaian Waktu Disabilitas Netra (+30 Menit)'
  }
};

export const CPNS_FORMATION_LIST: CpnsFormationRule[] = [
  CPNS_FORMATION_RULES.UMUM,
  CPNS_FORMATION_RULES.CUMLAUDE_DIASPORA,
  CPNS_FORMATION_RULES.DISABILITAS_PAPUA,
  CPNS_FORMATION_RULES.DISABILITAS_NETRA
];

export const PPPK_OFFICIAL_BLUEPRINT = {
  totalQuestions: 145,
  kompetensiCount: 135,
  teknisCount: 90,
  manajerialCount: 25,
  sosiokulturalCount: 20,
  wawancaraCount: 10,
  block1DurationSeconds: 7200, // 120 menit (Teknis + Manajerial + Sosiokultural)
  block2DurationSeconds: 600, // 10 menit (Wawancara terpisah & terkunci)
  maxTeknis: 450, // 90 x 5
  maxManajerial: 100, // 25 x 4
  maxSosiokultural: 80, // 20 x 4
  maxManSos: 180, // 100 + 80
  maxWawancara: 40, // 10 x 4
  maxTotal: 670, // 450 + 180 + 40
  rankingPolicy:
    'Kelulusan Seleksi Kompetensi PPPK ditentukan berdasarkan Pemeringkatan (Peringkat Terbaik) formasi tanpa nilai ambang batas gugur, sesuai KepmenPANRB No. 347/348/349 Tahun 2024.'
} as const;

export function normalizeCpnsFormation(value?: string | null): CpnsFormationCategory {
  if (
    value === 'UMUM' ||
    value === 'CUMLAUDE_DIASPORA' ||
    value === 'DISABILITAS_PAPUA' ||
    value === 'DISABILITAS_NETRA'
  ) {
    return value;
  }
  return 'UMUM';
}

export function isPppkTrack(
  examTrack?: string | null,
  packageId?: string | null
): boolean {
  if (
    examTrack === 'PPPK' ||
    examTrack === 'PPPK_KE_ASN' ||
    examTrack === 'NON_GURU_ASN'
  ) {
    return true;
  }
  const id = (packageId || '').toLowerCase();
  return (
    id.startsWith('pppk-') ||
    id.startsWith('non-guru-') ||
    id === 'teknis-lainnya-2027'
  );
}

export function isSkbRankingPackage(packageId?: string | null): boolean {
  const id = (packageId || '').toLowerCase();
  return id.startsWith('skb-');
}

export function getCpnsDurationSeconds(
  formation: CpnsFormationCategory = 'UMUM',
  fallbackDurationSeconds = 6000
): number {
  if (formation === 'DISABILITAS_NETRA') {
    return CPNS_FORMATION_RULES.DISABILITAS_NETRA.durationSeconds;
  }
  return fallbackDurationSeconds;
}

export function getQuestionMaxScore(question: Question): number {
  const numericScores = (question.options || [])
    .map(o => (typeof o.score === 'number' && Number.isFinite(o.score) ? o.score : null))
    .filter((v): v is number => v !== null);

  if (numericScores.length > 0) {
    return Math.max(...numericScores);
  }

  if (
    question.subTrack === 'MANAJERIAL' ||
    question.subTrack === 'SOSIOKULTURAL' ||
    question.subTrack === 'WAWANCARA'
  ) {
    return (question.options?.length || 4) <= 4 ? 4 : 5;
  }

  return 5;
}

export function isGraduatedQuestion(question: Question): boolean {
  const positiveCount = (question.options || []).filter(
    o => typeof o.score === 'number' && o.score > 0
  ).length;
  if (positiveCount > 1) return true;
  if (positiveCount === 1) return false;

  // Fallback when option scores are stripped during active exam mode
  if (
    question.subTrack === 'MANAJERIAL' ||
    question.subTrack === 'SOSIOKULTURAL' ||
    question.subTrack === 'WAWANCARA'
  ) {
    return true;
  }
  if (question.subTrack === 'TEKNIS') return false;
  return question.category === 'TKP';
}

export function getEffectiveSubtestKey(
  question: Question,
  isPppkAttempt: boolean
): 'TWK' | 'TIU' | 'TKP' | 'TEKNIS' | 'MANAJERIAL' | 'SOSIOKULTURAL' | 'WAWANCARA' {
  if (!isPppkAttempt) {
    return question.category;
  }
  if (
    question.subTrack === 'TEKNIS' ||
    question.subTrack === 'MANAJERIAL' ||
    question.subTrack === 'SOSIOKULTURAL' ||
    question.subTrack === 'WAWANCARA'
  ) {
    return question.subTrack;
  }
  if (question.subTrack === 'PPPK_KE_ASN' || question.subTrack === 'NON_GURU_ASN') {
    return 'TEKNIS';
  }
  // Any fallback CPNS question embedded in a PPPK package maps to its equivalent PPPK bucket
  if (question.category === 'TKP') return 'MANAJERIAL';
  return 'TEKNIS';
}

const FOUR_OPTION_IDS = ['A', 'B', 'C', 'D'] as const;
const FIVE_OPTION_IDS = ['A', 'B', 'C', 'D', 'E'] as const;

function rewriteScaleReason(
  reason: string | undefined,
  newScore: number,
  maxScore: number
): string | undefined {
  if (!reason) return reason;
  return reason.replace(/Bobot\s+\d+\s*\/\s*\d+/gi, `Bobot ${newScore}/${maxScore}`);
}

export function normalizeQuestionToBknScale(
  question: Question,
  pppkTeknisMode: PppkTeknisScoringMode = 'BINARY_5_0'
): Question {
  const cloned: Question = structuredClone(question);
  const sub = cloned.subTrack;

  // Official BKN PPPK scale for Manajerial, Sosiokultural, and Wawancara: 4 options (A-D) scored 1..4 (empty = 0)
  if (sub === 'MANAJERIAL' || sub === 'SOSIOKULTURAL' || sub === 'WAWANCARA') {
    const withRank = cloned.options.map((opt, idx) => ({
      opt,
      idx,
      score: typeof opt.score === 'number' ? opt.score : 0
    }));

    // Select top 4 options by score (dropping the weakest 5th option if 5 options exist)
    const sortedByScore = [...withRank].sort((a, b) => b.score - a.score || a.idx - b.idx);
    const kept = sortedByScore.slice(0, 4);
    const rankMap = new Map<number, number>();
    kept.forEach((item, rank) => {
      rankMap.set(item.idx, Math.max(1, 4 - rank));
    });

    // Preserve original relative order of kept options, re-labeled A..D
    const reordered = kept
      .sort((a, b) => a.idx - b.idx)
      .map((item, pos): Option => {
        const nextScore = rankMap.get(item.idx) ?? 1;
        return {
          ...item.opt,
          id: FOUR_OPTION_IDS[pos] || String.fromCharCode(65 + pos),
          score: nextScore,
          reason: rewriteScaleReason(item.opt.reason, nextScore, 4)
        };
      });

    cloned.options = reordered;
    return cloned;
  }

  // PPPK Kompetensi Teknis: BINARY_5_0 (+5/0) vs GURU_SJT_1_5 (graduated 1..5)
  if (sub === 'TEKNIS' || sub === 'PPPK_KE_ASN' || sub === 'NON_GURU_ASN') {
    const opts = cloned.options;
    const positiveCount = opts.filter(o => (o.score ?? 0) > 0).length;

    if (pppkTeknisMode === 'GURU_SJT_1_5') {
      // Ensure graduated 1..5 scale
      if (positiveCount <= 1 && opts.length >= 2) {
        const bestIdx = opts.reduce(
          (best, cur, idx, arr) =>
            (cur.score ?? 0) > (arr[best]?.score ?? -1) ? idx : best,
          0
        );
        let nextTier = 4;
        cloned.options = opts.slice(0, 5).map((opt, idx): Option => {
          const s = idx === bestIdx ? 5 : Math.max(1, nextTier--);
          return {
            ...opt,
            id: FIVE_OPTION_IDS[idx] || opt.id,
            score: s,
            reason:
              rewriteScaleReason(opt.reason, s, 5) ||
              (s === 5
                ? 'Bobot 5/5 (SJT Guru). Tindakan pedagogik paling berpusat pada murid dan sesuai standar profesi.'
                : `Bobot ${s}/5 (SJT Guru). Opsi alternatif dengan efektivitas tingkat ${s}.`)
          };
        });
      }
      return cloned;
    }

    // Default BINARY_5_0: best option = +5, all others = 0
    if (positiveCount > 1 && opts.length >= 2) {
      const bestIdx = opts.reduce(
        (best, cur, idx, arr) =>
          (cur.score ?? 0) > (arr[best]?.score ?? -1) ? idx : best,
        0
      );
      cloned.options = opts.map((opt, idx): Option => ({
        ...opt,
        score: idx === bestIdx ? 5 : 0
      }));
    }
    return cloned;
  }

  return cloned;
}

function expandPoolDeterministically(
  sourcePool: Question[],
  targetCount: number,
  targetSubTrack: 'TEKNIS' | 'MANAJERIAL' | 'SOSIOKULTURAL' | 'WAWANCARA',
  prefix: string,
  pppkTeknisMode: PppkTeknisScoringMode
): Question[] {
  if (sourcePool.length === 0 || targetCount <= 0) return [];
  const results: Question[] = [];
  for (let i = 0; i < targetCount; i++) {
    const base = sourcePool[i % sourcePool.length];
    const cycle = Math.floor(i / sourcePool.length);
    const cloned = structuredClone(base);
    cloned.subTrack = targetSubTrack;
    cloned.examTrack = 'PPPK';
    cloned.category = targetSubTrack === 'TEKNIS' ? 'TWK' : 'TKP';
    cloned.code =
      cycle === 0
        ? `${prefix}-${String(i + 1).padStart(3, '0')}`
        : `${prefix}-${String(i + 1).padStart(3, '0')}`;
    if (cycle > 0) {
      cloned.topic = `${base.topic} · Paket Kasus #${cycle + 1}`;
    }
    results.push(normalizeQuestionToBknScale(cloned, pppkTeknisMode));
  }
  return results;
}

export function buildOfficialPppk145Questions(
  pppkBank: Question[],
  skdBank: Question[],
  pppkTeknisMode: PppkTeknisScoringMode = 'BINARY_5_0',
  preferredTrackBank: Question[] = [],
  codePrefix = 'PPPK145'
): Question[] {
  const dedupe = (list: Question[]): Question[] => {
    const seen = new Set<string>();
    const out: Question[] = [];
    for (const q of list) {
      const key = q.code.toUpperCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(q);
    }
    return out;
  };

  const teknisPool = dedupe([
    ...preferredTrackBank.filter(
      q =>
        q.subTrack === 'TEKNIS' ||
        q.subTrack === 'PPPK_KE_ASN' ||
        q.subTrack === 'NON_GURU_ASN'
    ),
    ...pppkBank.filter(
      q =>
        q.subTrack === 'TEKNIS' ||
        q.subTrack === 'PPPK_KE_ASN' ||
        q.subTrack === 'NON_GURU_ASN'
    ),
    ...skdBank.filter(q => q.category === 'TWK').slice(0, 15)
  ]);
  const manajerialPool = dedupe([
    ...preferredTrackBank.filter(q => q.subTrack === 'MANAJERIAL'),
    ...pppkBank.filter(q => q.subTrack === 'MANAJERIAL'),
    ...skdBank.filter(q => q.category === 'TKP').slice(0, 15)
  ]);
  const sosiokulturalPool = dedupe([
    ...preferredTrackBank.filter(q => q.subTrack === 'SOSIOKULTURAL'),
    ...pppkBank.filter(q => q.subTrack === 'SOSIOKULTURAL'),
    ...skdBank.filter(q => q.category === 'TKP').slice(15, 30)
  ]);
  const wawancaraPool = dedupe([
    ...preferredTrackBank.filter(q => q.subTrack === 'WAWANCARA'),
    ...pppkBank.filter(q => q.subTrack === 'WAWANCARA'),
    ...skdBank.filter(q => q.category === 'TKP').slice(30, 40)
  ]);

  // Official BKN PPPK sequence:
  // Block 1 (135 soal · 120 menit): Teknis 90 + Manajerial 25 + Sosiokultural 20
  // Block 2 (10 soal · 10 menit, locked separately): Wawancara 10
  return [
    ...expandPoolDeterministically(
      teknisPool,
      PPPK_OFFICIAL_BLUEPRINT.teknisCount,
      'TEKNIS',
      `${codePrefix}-TEK`,
      pppkTeknisMode
    ),
    ...expandPoolDeterministically(
      manajerialPool,
      PPPK_OFFICIAL_BLUEPRINT.manajerialCount,
      'MANAJERIAL',
      `${codePrefix}-MAN`,
      pppkTeknisMode
    ),
    ...expandPoolDeterministically(
      sosiokulturalPool,
      PPPK_OFFICIAL_BLUEPRINT.sosiokulturalCount,
      'SOSIOKULTURAL',
      `${codePrefix}-SOS`,
      pppkTeknisMode
    ),
    ...expandPoolDeterministically(
      wawancaraPool,
      PPPK_OFFICIAL_BLUEPRINT.wawancaraCount,
      'WAWANCARA',
      `${codePrefix}-WAW`,
      pppkTeknisMode
    )
  ];
}

export function buildPppkTwoStageBlocks(
  questions: Question[],
  nowMs: number,
  options?: { block1DurationSeconds?: number; block2DurationSeconds?: number }
): ExamStageBlock[] | undefined {
  if (!questions || questions.length === 0) return undefined;
  const firstWawancaraIdx = questions.findIndex(q => q.subTrack === 'WAWANCARA');
  if (firstWawancaraIdx <= 0 || firstWawancaraIdx >= questions.length) {
    return undefined;
  }

  const block1Duration =
    options?.block1DurationSeconds ?? PPPK_OFFICIAL_BLUEPRINT.block1DurationSeconds;
  const block2Duration =
    options?.block2DurationSeconds ?? PPPK_OFFICIAL_BLUEPRINT.block2DurationSeconds;

  return [
    {
      id: 'kompetensi',
      label: 'Blok 1 · Seleksi Kompetensi (Teknis · Manajerial · Sosiokultural)',
      startIndex: 0,
      endIndex: firstWawancaraIdx - 1,
      durationSeconds: block1Duration,
      locked: false,
      startedAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(nowMs + block1Duration * 1000).toISOString()
    },
    {
      id: 'wawancara',
      label: 'Blok 2 · Wawancara Berbasis Komputer (Terpisah)',
      startIndex: firstWawancaraIdx,
      endIndex: questions.length - 1,
      durationSeconds: block2Duration,
      locked: false
    }
  ];
}

export function getActiveExamBlock(attempt: Attempt): ExamStageBlock | null {
  if (!attempt.exam_blocks || attempt.exam_blocks.length === 0) return null;
  const idx = attempt.active_block_index ?? 0;
  return attempt.exam_blocks[idx] || null;
}

export function hasNextExamBlock(attempt: Attempt): boolean {
  if (!attempt.exam_blocks || attempt.exam_blocks.length <= 1) return false;
  const idx = attempt.active_block_index ?? 0;
  return idx < attempt.exam_blocks.length - 1;
}

export function isQuestionInActiveBlock(attempt: Attempt, questionCode: string): boolean {
  const activeBlock = getActiveExamBlock(attempt);
  if (!activeBlock) return true;
  const idx = attempt.questions.findIndex(q => q.code === questionCode);
  if (idx < 0) return false;
  return idx >= activeBlock.startIndex && idx <= activeBlock.endIndex;
}

export function advanceToNextExamBlock(
  attempt: Attempt,
  nowMs: number = Date.now()
): Attempt | null {
  if (!hasNextExamBlock(attempt) || !attempt.exam_blocks) {
    return null;
  }
  const currentIdx = attempt.active_block_index ?? 0;
  const nextIdx = currentIdx + 1;
  const nextBlocks = attempt.exam_blocks.map((block, idx) => {
    if (idx <= currentIdx) {
      return { ...block, locked: true };
    }
    if (idx === nextIdx) {
      return {
        ...block,
        locked: false,
        startedAt: new Date(nowMs).toISOString(),
        expiresAt: new Date(nowMs + block.durationSeconds * 1000).toISOString()
      };
    }
    return block;
  });

  const nextBlock = nextBlocks[nextIdx];
  return {
    ...attempt,
    exam_blocks: nextBlocks,
    active_block_index: nextIdx,
    server_now: new Date(nowMs).toISOString(),
    expires_at: nextBlock.expiresAt || new Date(nowMs + nextBlock.durationSeconds * 1000).toISOString()
  };
}

export function evaluateCpnsPassingGrade(
  scores: { TWK: number; TIU: number; TKP: number },
  formation: CpnsFormationCategory = 'UMUM'
): { passed: boolean; rule: CpnsFormationRule } {
  const rule = CPNS_FORMATION_RULES[normalizeCpnsFormation(formation)];
  const total = scores.TWK + scores.TIU + scores.TKP;

  if (rule.id === 'UMUM') {
    return {
      passed:
        scores.TWK >= (rule.twkMin ?? 65) &&
        scores.TIU >= rule.tiuMin &&
        scores.TKP >= (rule.tkpMin ?? 166),
      rule
    };
  }

  return {
    passed: total >= (rule.cumulativeMin ?? 311) && scores.TIU >= rule.tiuMin,
    rule
  };
}

export function evaluateBknAttemptResult(
  attempt: Attempt,
  fullQuestions: Question[]
): Result {
  const isPppk = isPppkTrack(attempt.exam_track, attempt.package_id);
  const cpnsFormation = normalizeCpnsFormation(attempt.cpns_formation);

  let TWK = 0;
  let TIU = 0;
  let TKP = 0;
  let TEKNIS = 0;
  let MANAJERIAL = 0;
  let SOSIOKULTURAL = 0;
  let WAWANCARA = 0;
  let answered = 0;
  let maximum = 0;

  const counts: Record<string, number> = { TWK: 0, TIU: 0, TKP: 0 };
  const subtestMax: Record<string, number> = {
    TWK: 0,
    TIU: 0,
    TKP: 0,
    TEKNIS: 0,
    MANAJERIAL: 0,
    SOSIOKULTURAL: 0,
    WAWANCARA: 0
  };

  for (const q of fullQuestions) {
    const qMax = getQuestionMaxScore(q);
    maximum += qMax;
    counts[q.category] = (counts[q.category] || 0) + 1;
    subtestMax[q.category] = (subtestMax[q.category] || 0) + qMax;

    const effectiveSub = getEffectiveSubtestKey(q, isPppk);
    if (isPppk) {
      counts[effectiveSub] = (counts[effectiveSub] || 0) + 1;
      subtestMax[effectiveSub] = (subtestMax[effectiveSub] || 0) + qMax;
    } else if (q.subTrack && q.subTrack !== q.category) {
      counts[q.subTrack] = (counts[q.subTrack] || 0) + 1;
      subtestMax[q.subTrack] = (subtestMax[q.subTrack] || 0) + qMax;
    }

    const ans = attempt.answers[q.code];
    let pts = 0;
    if (ans?.option) {
      answered += 1;
      const opt = q.options.find(o => o.id === ans.option);
      pts = opt?.score ?? 0;
    }

    if (q.category === 'TWK') TWK += pts;
    else if (q.category === 'TIU') TIU += pts;
    else TKP += pts;

    if (isPppk) {
      if (effectiveSub === 'TEKNIS') TEKNIS += pts;
      else if (effectiveSub === 'MANAJERIAL') MANAJERIAL += pts;
      else if (effectiveSub === 'SOSIOKULTURAL') SOSIOKULTURAL += pts;
      else if (effectiveSub === 'WAWANCARA') WAWANCARA += pts;
    } else {
      if (q.subTrack === 'TEKNIS') TEKNIS += pts;
      else if (q.subTrack === 'MANAJERIAL') MANAJERIAL += pts;
      else if (q.subTrack === 'SOSIOKULTURAL') SOSIOKULTURAL += pts;
      else if (q.subTrack === 'WAWANCARA') WAWANCARA += pts;
    }
  }

  const total = TWK + TIU + TKP;
  let passed: boolean | null = null;
  let rankingMode = false;
  let pgSummary: string | undefined;
  let formationLabel: string | undefined;

  if (isPppk) {
    // Official CAT BKN 2025-2027 PPPK policy: Ranking Terbaik (no CPNS passing grade cutoff)
    passed = null;
    rankingMode = true;
    pgSummary =
      (attempt.package_id || '').toLowerCase() === 'pppk-nakes-mansoswaw-2027'
        ? 'Pelengkap Manajerial (25) · Sosial Kultural (20) · Wawancara (10) PPPK Nakes RS & Puskesmas · Skala 1–4 · Skor Maks 220 (Pemeringkatan)'
        : PPPK_OFFICIAL_BLUEPRINT.rankingPolicy;
  } else if (isSkbRankingPackage(attempt.package_id)) {
    passed = null;
    rankingMode = true;
    const isNakesSkb = (attempt.package_id || '').toLowerCase().startsWith('skb-nakes-');
    pgSummary = isNakesSkb
      ? 'Seleksi SKB CAT / Teknis PPPK Nakes · Benar +5 / Salah 0 · Skor Maks 500 (Pemeringkatan)'
      : 'Seleksi SKB CAT BKN · Benar +5 / Salah 0 · Skor Maks 500 (Integrasi 40% SKD + 60% SKB)';
  } else if (attempt.official_format) {
    const evalCpns = evaluateCpnsPassingGrade({ TWK, TIU, TKP }, cpnsFormation);
    passed = evalCpns.passed;
    formationLabel = evalCpns.rule.label;
    pgSummary = evalCpns.rule.ruleSummary;
  }

  return {
    TWK,
    TIU,
    TKP,
    TEKNIS,
    MANAJERIAL,
    SOSIOKULTURAL,
    WAWANCARA,
    total,
    maximum,
    answered,
    count: fullQuestions.length,
    counts,
    passed,
    finished_at: new Date().toISOString(),
    exam_track: attempt.exam_track || (isPppk ? 'PPPK' : 'CPNS'),
    cpns_formation: isPppk ? undefined : cpnsFormation,
    formation_label: formationLabel,
    pppk_teknis_mode: isPppk ? attempt.pppk_teknis_mode || 'BINARY_5_0' : undefined,
    ranking_mode: rankingMode,
    subtest_max: subtestMax,
    pg_summary: pgSummary
  };
}
