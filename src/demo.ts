import {
  TRIAL_QUESTIONS_BY_TRACK,
  TRIAL_TRACKS,
  type TrialTrackMeta
} from './data/dualModeBanks';
import type { Question } from './types';

// Default Uji Coba (SKD CPNS Umum: 6 soal CAT 2025 + 4 soal terbaru CAT 2027)
export const demo: Question[] = TRIAL_QUESTIONS_BY_TRACK.CPNS_UMUM;

export { TRIAL_QUESTIONS_BY_TRACK, TRIAL_TRACKS };
export type { TrialTrackMeta };
