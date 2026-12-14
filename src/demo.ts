import {
  shuffleTrialQuestions,
  TRIAL_QUESTIONS_BY_TRACK,
  TRIAL_TRACKS,
  type TrialTrackMeta
} from './data/dualModeBanks';
import type { Question } from './types';

// Default Uji Coba (SKD CPNS Umum: CAT 2025 · CAT 2026 · Prediksi CAT 2027)
export const demo: Question[] = TRIAL_QUESTIONS_BY_TRACK.CPNS_UMUM;

export { shuffleTrialQuestions, TRIAL_QUESTIONS_BY_TRACK, TRIAL_TRACKS };
export type { TrialTrackMeta };
