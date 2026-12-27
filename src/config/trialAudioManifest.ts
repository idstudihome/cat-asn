/**
 * Manifest otomatis audio statis Uji Coba (43 file MP3, suara Leda).
 * Dihasilkan oleh scripts/generate-trial-tts.ts menggunakan gemini-3.8-flash-lite-tts.
 * Tidak memuat API key dan dapat langsung di-push ke Git / Cloudflare Pages.
 */
export const TRIAL_STATIC_AUDIO_MAP: Readonly<Record<string, string>> = {
  'UC-CPNS-25-01': '/audio/trial/uc-cpns-25-01.mp3',
  'UC-CPNS-25-02': '/audio/trial/uc-cpns-25-02.mp3',
  'UC-CPNS-25-03': '/audio/trial/uc-cpns-25-03.mp3',
  'UC-CPNS-25-04': '/audio/trial/uc-cpns-25-04.mp3',
  'UC-CPNS-26-01': '/audio/trial/uc-cpns-26-01.mp3',
  'UC-CPNS-26-02': '/audio/trial/uc-cpns-26-02.mp3',
  'UC-CPNS-26-03': '/audio/trial/uc-cpns-26-03.mp3',
  'UC-CPNS-27-01': '/audio/trial/uc-cpns-27-01.mp3',
  'UC-CPNS-27-02': '/audio/trial/uc-cpns-27-02.mp3',
  'UC-CPNS-27-03': '/audio/trial/uc-cpns-27-03.mp3',
  'UC-GURU-25-01': '/audio/trial/uc-guru-25-01.mp3',
  'UC-GURU-25-02': '/audio/trial/uc-guru-25-02.mp3',
  'UC-GURU-25-03': '/audio/trial/uc-guru-25-03.mp3',
  'UC-GURU-25-04': '/audio/trial/uc-guru-25-04.mp3',
  'UC-GURU-26-01': '/audio/trial/uc-guru-26-01.mp3',
  'UC-GURU-26-02': '/audio/trial/uc-guru-26-02.mp3',
  'UC-GURU-26-03': '/audio/trial/uc-guru-26-03.mp3',
  'UC-GURU-27-01': '/audio/trial/uc-guru-27-01.mp3',
  'UC-GURU-27-02': '/audio/trial/uc-guru-27-02.mp3',
  'UC-GURU-27-03': '/audio/trial/uc-guru-27-03.mp3',
  'UC-NAKES-25-01': '/audio/trial/uc-nakes-25-01.mp3',
  'UC-NAKES-25-02': '/audio/trial/uc-nakes-25-02.mp3',
  'UC-NAKES-25-03': '/audio/trial/uc-nakes-25-03.mp3',
  'UC-NAKES-25-04': '/audio/trial/uc-nakes-25-04.mp3',
  'UC-NAKES-26-01': '/audio/trial/uc-nakes-26-01.mp3',
  'UC-NAKES-26-02': '/audio/trial/uc-nakes-26-02.mp3',
  'UC-NAKES-26-03': '/audio/trial/uc-nakes-26-03.mp3',
  'UC-NAKES-27-01': '/audio/trial/uc-nakes-27-01.mp3',
  'UC-NAKES-27-02': '/audio/trial/uc-nakes-27-02.mp3',
  'UC-NAKES-27-03': '/audio/trial/uc-nakes-27-03.mp3',
  'UC-TEKNIS-25-01': '/audio/trial/uc-teknis-25-01.mp3',
  'UC-TEKNIS-25-02': '/audio/trial/uc-teknis-25-02.mp3',
  'UC-TEKNIS-25-03': '/audio/trial/uc-teknis-25-03.mp3',
  'UC-TEKNIS-25-04': '/audio/trial/uc-teknis-25-04.mp3',
  'UC-TEKNIS-26-01': '/audio/trial/uc-teknis-26-01.mp3',
  'UC-TEKNIS-26-02': '/audio/trial/uc-teknis-26-02.mp3',
  'UC-TEKNIS-26-03': '/audio/trial/uc-teknis-26-03.mp3',
  'UC-TEKNIS-27-01': '/audio/trial/uc-teknis-27-01.mp3',
  'UC-TEKNIS-27-02': '/audio/trial/uc-teknis-27-02.mp3',
  'UC-TEKNIS-27-03': '/audio/trial/uc-teknis-27-03.mp3',
  'UKOM24-VIG-01': '/audio/trial/ukom24-vig-01.mp3',
  'UKOM25-VIG-02': '/audio/trial/ukom25-vig-02.mp3',
  'UKOM26-VIG-01': '/audio/trial/ukom26-vig-01.mp3',
};

export function getTrialStaticAudioUrl(soalId: string): string | null {
  if (!soalId) return null;
  return TRIAL_STATIC_AUDIO_MAP[soalId] ?? null;
}
