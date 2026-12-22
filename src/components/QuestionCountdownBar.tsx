import React, { useEffect, useMemo, useState } from 'react';
import { Clock3 } from 'lucide-react';
import type { Attempt } from '../types';

export interface QuestionTypeTiming {
  key: string;
  label: string;
  seconds: number;
  hint: string;
}

export const QUESTION_TYPE_TIMINGS: Readonly<Record<string, QuestionTypeTiming>> = {
  TWK: {
    key: 'TWK',
    label: 'TWK',
    seconds: 40,
    hint: 'Pemahaman & hafalan — kalau tahu, langsung klik.'
  },
  TKP: {
    key: 'TKP',
    label: 'TKP',
    seconds: 46,
    hint: 'Kasus pelayanan — tiap opsi bernilai 1–5.'
  },
  TIU: {
    key: 'TIU',
    label: 'TIU',
    seconds: 77,
    hint: 'Deret, hitungan & penalaran — kelola waktu dengan cermat.'
  },
  MANAJERIAL: {
    key: 'MANAJERIAL',
    label: 'Manajerial',
    seconds: 46,
    hint: 'Pilih langkah kolaboratif & berorientasi solusi.'
  },
  SOSIOKULTURAL: {
    key: 'SOSIOKULTURAL',
    label: 'Sosiokultural',
    seconds: 46,
    hint: 'Utamakan sikap inklusif & perekat bangsa.'
  },
  WAWANCARA: {
    key: 'WAWANCARA',
    label: 'Wawancara',
    seconds: 35,
    hint: 'Jawab sesuai integritas & pelayanan publik.'
  },
  TEKNIS: {
    key: 'TEKNIS',
    label: 'Teknis',
    seconds: 55,
    hint: 'Fokus pada konsep inti bidang jabatan.'
  }
};

export function getQuestionTypeTiming(
  rawCategory?: string,
  fallbackSeconds = 60
): QuestionTypeTiming {
  const key = (rawCategory || '').trim().toUpperCase();
  if (key && QUESTION_TYPE_TIMINGS[key]) {
    return QUESTION_TYPE_TIMINGS[key];
  }
  const safeFallback = Math.max(
    30,
    Math.min(120, Math.round(Number.isFinite(fallbackSeconds) ? fallbackSeconds : 60))
  );
  return {
    key: key || 'UMUM',
    label: key || 'Soal',
    seconds: safeFallback,
    hint: 'Jaga ritme sesuai waktu ideal tiap soal.'
  };
}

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
  if (pct <= 15 || (safeTotal >= 1200 && secondsLeft <= 180)) return 'critical';
  if (pct <= 35 || (safeTotal >= 2400 && secondsLeft <= 600)) return 'warning';
  return 'normal';
}

export function getPerQuestionTimerTier(
  secondsLeft: number,
  totalSeconds: number
): 'normal' | 'warning' | 'critical' | 'expired' {
  if (secondsLeft <= 0) return 'expired';
  const pct = (secondsLeft / Math.max(1, totalSeconds)) * 100;
  if (pct <= 20 || secondsLeft <= 8) return 'critical';
  if (pct <= 45) return 'warning';
  return 'normal';
}

export interface QuestionCountdownBarProps {
  /** Unique identifier for the active question instance; changing it resets the timer automatically. */
  questionKey: string;
  /** Question category or subTrack (e.g. TWK, TKP, TIU, TEKNIS, MANAJERIAL, etc.). */
  category?: string;
  /** Pause ticking when the question is already checked/locked in review or session finished. */
  paused?: boolean;
  /** Fallback seconds when the question category is not in the standard pacing table. */
  fallbackSeconds?: number;
}

const QuestionCountdownBar: React.FC<QuestionCountdownBarProps> = ({
  questionKey,
  category,
  paused = false,
  fallbackSeconds = 60
}) => {
  const timing = useMemo(
    () => getQuestionTypeTiming(category, fallbackSeconds),
    [category, fallbackSeconds]
  );

  const [timerState, setTimerState] = useState<{
    key: string;
    total: number;
    left: number;
  }>(() => ({
    key: questionKey,
    total: timing.seconds,
    left: timing.seconds
  }));

  const isSameQuestion =
    timerState.key === questionKey && timerState.total === timing.seconds;
  const secondsLeft = isSameQuestion ? timerState.left : timing.seconds;

  // Reset state tersinkron saat soal atau kategori berganti
  useEffect(() => {
    if (!isSameQuestion) {
      setTimerState({
        key: questionKey,
        total: timing.seconds,
        left: timing.seconds
      });
    }
  }, [isSameQuestion, questionKey, timing.seconds]);

  // Berjalan mundur otomatis tiap detik saat soal aktif
  useEffect(() => {
    if (paused) return;
    if (secondsLeft <= 0) return;

    const timerId = window.setInterval(() => {
      setTimerState(prev => {
        if (prev.key !== questionKey || prev.total !== timing.seconds) {
          return {
            key: questionKey,
            total: timing.seconds,
            left: Math.max(0, timing.seconds - 1)
          };
        }
        return {
          ...prev,
          left: prev.left <= 1 ? 0 : prev.left - 1
        };
      });
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, [questionKey, timing.seconds, paused, secondsLeft > 0]);

  const pct = Math.max(
    0,
    Math.min(100, (secondsLeft / Math.max(1, timing.seconds)) * 100)
  );
  const tier = getPerQuestionTimerTier(secondsLeft, timing.seconds);
  const isExpired = tier === 'expired';

  return (
    <div
      className={`q-timer-strip is-${tier}${paused ? ' is-paused' : ''}`}
      data-testid="question-countdown-bar"
      data-question-type={timing.key}
      data-seconds-total={timing.seconds}
      data-seconds-left={secondsLeft}
      aria-label={`Durasi soal ${timing.label}`}
    >
      <div className="q-timer-head">
        <div className="q-timer-left">
          <Clock3 size={14} aria-hidden="true" />
          <span className="q-timer-type">{timing.label}</span>
          <span className="q-timer-hint">
            {isExpired
              ? 'Waktu ideal habis — segera tentukan jawaban.'
              : paused
                ? 'Timer berhenti (jawaban sudah diperiksa).'
                : timing.hint}
          </span>
        </div>
        <strong
          className={`q-timer-digits tabular-num is-${tier}`}
          data-testid="question-countdown-digits"
          aria-live="off"
        >
          {isExpired ? '0 dtk' : `${secondsLeft} dtk`}
        </strong>
      </div>

      <div
        className="q-timer-track"
        role="progressbar"
        aria-label={`Sisa waktu soal ${timing.label}`}
        aria-valuemin={0}
        aria-valuemax={timing.seconds}
        aria-valuenow={secondsLeft}
        data-testid="question-countdown-track"
      >
        <div
          className={`q-timer-fill is-${tier}`}
          style={{ width: `${pct.toFixed(2)}%` }}
        />
      </div>
    </div>
  );
};

export default QuestionCountdownBar;
