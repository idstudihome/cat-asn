import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Clock3 } from 'lucide-react';
import type { Attempt, Question } from '../types';

export interface SubtestTimeBlueprint {
  key: 'TWK' | 'TKP' | 'TIU';
  order: number;
  label: string;
  standardCount: number;
  standardMinutes: number;
  avgSecondsPerQuestion: number;
  tip: string;
}

export const SKD_SUBTEST_TIME_BLUEPRINT: readonly SubtestTimeBlueprint[] = [
  {
    key: 'TWK',
    order: 1,
    label: 'TWK',
    standardCount: 30,
    standardMinutes: 20,
    avgSecondsPerQuestion: 40,
    tip: 'Soal berbasis pemahaman dan hafalan; kalau tahu jawabannya bisa langsung klik tanpa menghitung.'
  },
  {
    key: 'TKP',
    order: 2,
    label: 'TKP',
    standardCount: 45,
    standardMinutes: 35,
    avgSecondsPerQuestion: 46,
    tip: 'Butuh ketelitian membaca kasus, tapi setiap opsi tetap punya poin (1–5) sehingga tidak perlu macet terlalu lama.'
  },
  {
    key: 'TIU',
    order: 3,
    label: 'TIU',
    standardCount: 35,
    standardMinutes: 45,
    avgSecondsPerQuestion: 77,
    tip: 'Paling menyita energi dan waktu karena berisi deret angka, hitungan cepat, silogisme, dan penalaran analitis.'
  }
] as const;

export function formatCountdownCompact(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  return `${pad(mins)}:${pad(secs)}`;
}

export function resolveTryoutTotalDurationSeconds(
  attempt: Pick<Attempt, 'started_at' | 'expires_at' | 'exam_blocks' | 'active_block_index'>,
  fallbackSeconds: number
): number {
  const blockIdx = attempt.active_block_index ?? 0;
  const activeBlock = attempt.exam_blocks?.[blockIdx];
  if (activeBlock && activeBlock.durationSeconds > 0) {
    return Math.round(activeBlock.durationSeconds);
  }
  const startMs = Date.parse(attempt.started_at);
  const endMs = Date.parse(attempt.expires_at);
  if (Number.isFinite(startMs) && Number.isFinite(endMs) && endMs > startMs) {
    return Math.max(1, Math.round((endMs - startMs) / 1000));
  }
  return Math.max(60, Math.round(fallbackSeconds || 600));
}

export function getTimerTier(
  pct: number,
  secondsLeft: number,
  totalSeconds?: number
): 'normal' | 'warning' | 'critical' {
  const safeTotal =
    typeof totalSeconds === 'number' && Number.isFinite(totalSeconds) && totalSeconds > 0
      ? totalSeconds
      : pct > 0
        ? (secondsLeft * 100) / pct
        : secondsLeft;
  if (pct <= 10 || (safeTotal >= 1200 && secondsLeft <= 180)) return 'critical';
  if (pct <= 25 || (safeTotal >= 2400 && secondsLeft <= 600)) return 'warning';
  return 'normal';
}

export interface ComputedSubtestBudget {
  blueprint: {
    key: string;
    order: number;
    label: string;
    tip: string;
  };
  questionCount: number;
  budgetSeconds: number;
  minutesLabel: number;
  avgSeconds: number;
}

export function computeSkdSubtestBudgets(
  questions: Pick<Question, 'category' | 'subTrack'>[],
  totalDurationSeconds: number
): ComputedSubtestBudget[] {
  const counts: Record<'TWK' | 'TKP' | 'TIU', number> = { TWK: 0, TKP: 0, TIU: 0 };
  for (const item of questions) {
    const raw = (item.subTrack || item.category || '').trim().toUpperCase();
    if (raw === 'TWK') counts.TWK += 1;
    else if (raw === 'TKP') counts.TKP += 1;
    else if (raw === 'TIU') counts.TIU += 1;
  }

  const totalSkdQuestions = counts.TWK + counts.TKP + counts.TIU;
  if (totalSkdQuestions === 0) return [];

  // Gunakan alokasi eksak 20/35/45 menit jika sesuai komposisi SKD standar 30/45/35
  const isExactSkd =
    counts.TWK === 30 && counts.TKP === 45 && counts.TIU === 35;

  if (isExactSkd) {
    return SKD_SUBTEST_TIME_BLUEPRINT.map(bp => ({
      blueprint: bp,
      questionCount: bp.standardCount,
      budgetSeconds: bp.standardMinutes * 60,
      minutesLabel: bp.standardMinutes,
      avgSeconds: bp.avgSecondsPerQuestion
    }));
  }

  const weightedTotal = SKD_SUBTEST_TIME_BLUEPRINT.reduce(
    (sum, bp) => sum + counts[bp.key] * bp.avgSecondsPerQuestion,
    0
  );

  return SKD_SUBTEST_TIME_BLUEPRINT.filter(bp => counts[bp.key] > 0).map(bp => {
    const count = counts[bp.key];
    const ratio =
      weightedTotal > 0
        ? (count * bp.avgSecondsPerQuestion) / weightedTotal
        : count / totalSkdQuestions;
    const budgetSeconds = Math.max(60, Math.round(totalDurationSeconds * ratio));
    const minutesLabel = Math.max(1, Math.round(budgetSeconds / 60));
    const avgSeconds = Math.max(1, Math.round(budgetSeconds / count));
    return {
      blueprint: bp,
      questionCount: count,
      budgetSeconds,
      minutesLabel,
      avgSeconds
    };
  });
}

function getGenericSubtestTip(key: string): string {
  switch (key) {
    case 'TWK':
      return 'Soal berbasis pemahaman dan hafalan; kalau tahu jawabannya bisa langsung klik tanpa menghitung.';
    case 'TKP':
      return 'Butuh ketelitian membaca kasus, tapi setiap opsi tetap punya poin (1–5) sehingga tidak perlu macet terlalu lama.';
    case 'TIU':
      return 'Paling menyita energi dan waktu karena berisi deret angka, hitungan cepat, silogisme, dan penalaran analitis.';
    case 'TEKNIS':
      return 'Fokus pada konsep inti bidang jabatan & prosedur kerja; tandai soal hitungan atau kasus panjang agar ritme tetap terjaga.';
    case 'MANAJERIAL':
      return 'Pilih langkah kolaboratif, akuntabel, dan berorientasi solusi (poin 1–4); jangan berlama-lama di satu kasus.';
    case 'SOSIOKULTURAL':
      return 'Utamakan sikap inklusif, empati, dan perekat bangsa; seluruh pilihan tetap bernilai sehingga mudah bergerak cepat.';
    case 'WAWANCARA':
      return 'Jawab jujur sesuai integritas & komitmen pelayanan publik dengan ritme cepat.';
    default:
      return 'Jaga ritme sesuai sisa waktu per subtes agar seluruh soal sempat diperiksa sebelum selesai.';
  }
}

export function computeGenericSubtestBudgets(
  questions: Pick<Question, 'category' | 'subTrack'>[],
  totalDurationSeconds: number
): ComputedSubtestBudget[] {
  const orderedKeys: string[] = [];
  const counts = new Map<string, number>();

  for (const item of questions) {
    const raw = (item.subTrack || item.category || 'UMUM').trim().toUpperCase();
    if (!counts.has(raw)) orderedKeys.push(raw);
    counts.set(raw, (counts.get(raw) || 0) + 1);
  }

  const totalCount = Math.max(1, questions.length);
  return orderedKeys.map((key, idx) => {
    const count = counts.get(key) || 1;
    const budgetSeconds = Math.max(
      45,
      Math.round((totalDurationSeconds * count) / totalCount)
    );
    const minutesLabel = Math.max(1, Math.round(budgetSeconds / 60));
    const avgSeconds = Math.max(1, Math.round(budgetSeconds / count));
    return {
      blueprint: {
        key,
        order: idx + 1,
        label: key,
        tip: getGenericSubtestTip(key)
      },
      questionCount: count,
      budgetSeconds,
      minutesLabel,
      avgSeconds
    };
  });
}

export interface TryoutCountdownStripProps {
  attemptId: string;
  questions: Pick<Question, 'category' | 'subTrack'>[];
  currentCategory: string;
  secondsRemaining: number;
  totalDurationSeconds: number;
  mode: 'exam' | 'learn';
}

const TryoutCountdownStrip: React.FC<TryoutCountdownStripProps> = ({
  attemptId,
  questions,
  currentCategory,
  secondsRemaining,
  totalDurationSeconds,
  mode
}) => {
  const [showTips, setShowTips] = useState(true);
  const [elapsedBySubtest, setElapsedBySubtest] = useState<Record<string, number>>({});
  const lastAttemptRef = useRef<string>(attemptId);
  const lastSecondsRef = useRef<number>(secondsRemaining);

  const safeTotal = Math.max(1, totalDurationSeconds);
  const safeRemaining = Math.max(0, Math.min(safeTotal, secondsRemaining));
  const overallPct = Math.max(0, Math.min(100, (safeRemaining / safeTotal) * 100));
  const overallTier = getTimerTier(overallPct, safeRemaining, safeTotal);

  const activeKey = (currentCategory || '').trim().toUpperCase();

  const skdBudgets = useMemo(
    () => computeSkdSubtestBudgets(questions, safeTotal),
    [questions, safeTotal]
  );

  const budgets = useMemo(
    () =>
      skdBudgets.length > 0
        ? skdBudgets
        : computeGenericSubtestBudgets(questions, safeTotal),
    [skdBudgets, questions, safeTotal]
  );

  // Reset tracker waktu subtes saat ganti attempt
  useEffect(() => {
    if (lastAttemptRef.current !== attemptId) {
      lastAttemptRef.current = attemptId;
      lastSecondsRef.current = secondsRemaining;
      setElapsedBySubtest({});
    }
  }, [attemptId, secondsRemaining]);

  // Akumulasi detik berjalan mundur ke subtes yang sedang dikerjakan
  useEffect(() => {
    const prev = lastSecondsRef.current;
    const delta = prev - secondsRemaining;
    lastSecondsRef.current = secondsRemaining;
    if (delta > 0 && delta <= 10 && activeKey) {
      setElapsedBySubtest(current => ({
        ...current,
        [activeKey]: (current[activeKey] || 0) + delta
      }));
    }
  }, [secondsRemaining, activeKey]);

  const totalQuestionCount = Math.max(1, questions.length);
  const avgSecFallback = Math.max(1, Math.round(safeTotal / totalQuestionCount));
  const activeBudget = budgets.find(b => b.blueprint.key === activeKey);

  return (
    <section
      className={`tryout-countdown-panel is-${overallTier}`}
      data-testid="tryout-countdown-panel"
      aria-label="Penghitung waktu mundur dan alokasi waktu tryout"
    >
      {/* Bar Utama Waktu Mundur + Animasi Balok Menyusut */}
      <div className="tryout-countdown-main">
        <div className="tryout-countdown-meta">
          <span className="tryout-countdown-label">
            <Clock3 size={15} aria-hidden="true" />
            <span>{mode === 'exam' ? 'Waktu Tryout Berjalan Mundur' : 'Timer Sesi Belajar'}</span>
          </span>
          <strong
            className={`tryout-countdown-digits tabular-num is-${overallTier}`}
            data-testid="tryout-countdown-digits"
          >
            {formatCountdownCompact(safeRemaining)}
          </strong>
        </div>

        <div
          className="tryout-countdown-track"
          role="progressbar"
          aria-label="Balok sisa waktu tryout"
          aria-valuemin={0}
          aria-valuemax={safeTotal}
          aria-valuenow={Math.round(safeRemaining)}
          data-testid="tryout-countdown-bar"
        >
          <div
            className={`tryout-countdown-fill is-${overallTier}`}
            style={{ width: `${overallPct.toFixed(2)}%` }}
          />
        </div>

        <div className="tryout-countdown-submeta">
          <span className="tabular-num">
            {activeBudget
              ? `Bagian aktif ${activeBudget.blueprint.label}: ~${activeBudget.avgSeconds} detik/soal · ${activeBudget.questionCount} soal (${activeBudget.minutesLabel} menit)`
              : `Rata-rata ~${avgSecFallback} detik/soal · ${totalQuestionCount} soal`}
          </span>
          {budgets.length > 0 && (
            <button
              type="button"
              className="tryout-pacing-toggle"
              aria-expanded={showTips}
              onClick={() => setShowTips(prev => !prev)}
              data-testid="tryout-pacing-toggle"
            >
              <span>{showTips ? 'Sembunyikan Rincian' : 'Rincian Waktu'}</span>
              <ChevronDown
                size={14}
                className={showTips ? 'is-open' : undefined}
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </div>

      {/* Alokasi Waktu Berjalan Mundur per Subtes */}
      {budgets.length > 0 && (
        <div
          className={`tryout-subtest-pacing-grid${budgets.length === 1 ? ' is-single' : budgets.length === 2 ? ' is-two' : ''}`}
          data-testid="tryout-subtest-pacing-grid"
        >
          {budgets.map(item => {
            const isCurrent = item.blueprint.key === activeKey;
            const spent = elapsedBySubtest[item.blueprint.key] || 0;
            const subRemaining = Math.max(0, item.budgetSeconds - spent);
            const subPct = Math.max(
              0,
              Math.min(100, (subRemaining / Math.max(1, item.budgetSeconds)) * 100)
            );
            const subTier = getTimerTier(subPct, subRemaining, item.budgetSeconds);
            return (
              <div
                key={item.blueprint.key}
                className={`tryout-subtest-chip${isCurrent ? ' is-current' : ''} is-${subTier}`}
                data-testid={`tryout-pacing-${item.blueprint.key}`}
              >
                <div className="tryout-subtest-chip-top">
                  <strong>
                    {item.blueprint.order}. {item.blueprint.label}
                  </strong>
                  <span className="tryout-subtest-clock tabular-num">
                    {formatCountdownCompact(subRemaining)}
                  </span>
                </div>
                <div className="tryout-subtest-track" aria-hidden="true">
                  <div
                    className={`tryout-subtest-fill is-${subTier}`}
                    style={{ width: `${subPct.toFixed(2)}%` }}
                  />
                </div>
                <small className="tabular-num">
                  {item.questionCount} soal · {item.minutesLabel} menit · ~{item.avgSeconds} detik
                </small>
                {showTips && <p className="tryout-subtest-tip">{item.blueprint.tip}</p>}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default TryoutCountdownStrip;
