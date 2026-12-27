import React, { useEffect, useMemo, useState } from 'react';
import { Loader2, Square, Volume2 } from 'lucide-react';
import type { Question } from '../types';
import { isEligibleForNeuralTTS } from '../config/ttsPilot';
import { TRIAL_QUESTIONS_BY_TRACK } from '../demo';
import { ttsService, type TrialTtsSnapshot } from '../services/ttsService';

function buildTrialIndexMap(): Map<string, number> {
  const map = new Map<string, number>();
  let idx = 0;
  for (const list of Object.values(TRIAL_QUESTIONS_BY_TRACK)) {
    for (const item of list || []) {
      if (item?.code && !map.has(item.code)) {
        map.set(item.code, idx);
        idx += 1;
      }
    }
  }
  return map;
}

const TRIAL_GLOBAL_INDEX_MAP = buildTrialIndexMap();

function buildSpokenExplanationText(q: Question): string {
  const parts: string[] = [];
  const bestOption = [...(q.options || [])].sort(
    (a, b) => (b.score ?? 0) - (a.score ?? 0)
  )[0];
  if (bestOption?.id) {
    parts.push(`Jawaban terbaik adalah Opsi ${bestOption.id}.`);
  }
  if (q.explanation?.trim()) {
    parts.push(q.explanation.trim());
  }
  if (q.tip?.trim()) {
    parts.push(`Trik cepat: ${q.tip.trim()}`);
  }
  return parts.join(' ');
}

export interface TrialTtsButtonProps {
  q: Question;
  isTrial?: boolean;
}

export default function TrialTtsButton({ q, isTrial = true }: TrialTtsButtonProps) {
  const trialIndex = TRIAL_GLOBAL_INDEX_MAP.get(q.code) ?? -1;
  const eligible = isEligibleForNeuralTTS(q.code, isTrial, trialIndex);
  const [ttsState, setTtsState] = useState<TrialTtsSnapshot>(() =>
    ttsService.getState()
  );

  const spokenText = useMemo(() => buildSpokenExplanationText(q), [q]);

  useEffect(() => {
    const unsubscribe = ttsService.subscribe(setTtsState);
    return () => {
      unsubscribe();
      ttsService.stop();
    };
  }, []);

  // Hentikan audio otomatis setiap kali pindah soal atau keluar dari pembahasan
  useEffect(() => {
    ttsService.stop();
  }, [q.code]);

  if (!eligible || !spokenText) return null;

  const isThisActive = ttsState.activeSoalId === q.code;
  const isLoading = isThisActive && ttsState.status === 'loading';
  const isPlaying = isThisActive && ttsState.status === 'playing';

  const handleClick = () => {
    if (isLoading || isPlaying) {
      ttsService.stop();
      return;
    }
    void ttsService.playTrialAudio(q.code, spokenText);
  };

  return (
    <div className="trial-tts-bar" role="region" aria-label="Audio pembahasan soal uji coba">
      <button
        type="button"
        className={`trial-tts-btn${isPlaying ? ' is-playing' : ''}${isLoading ? ' is-loading' : ''}`}
        data-testid="trial-tts-btn"
        aria-pressed={isPlaying}
        aria-label={
          isLoading
            ? 'Memuat audio pembahasan'
            : isPlaying
              ? 'Hentikan audio pembahasan'
              : 'Dengar pembahasan soal ini'
        }
        onClick={handleClick}
      >
        {isLoading ? (
          <Loader2 size={15} strokeWidth={2} className="trial-tts-spin" aria-hidden="true" />
        ) : isPlaying ? (
          <Square size={13} strokeWidth={2.2} fill="currentColor" aria-hidden="true" />
        ) : (
          <Volume2 size={15} strokeWidth={2} aria-hidden="true" />
        )}
        <span>
          {isLoading ? 'Memuat...' : isPlaying ? 'Berhenti' : 'Dengar Pembahasan'}
        </span>
      </button>
      <span className="trial-tts-hint">
        {isLoading
          ? 'Menyiapkan suara tutor...'
          : isPlaying
            ? 'Sedang memutar pembahasan'
            : 'Audio tutor khusus uji coba'}
      </span>
    </div>
  );
}
