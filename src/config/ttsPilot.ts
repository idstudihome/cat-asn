/**
 * Konfigurasi Pilot Neural TTS untuk 60 Soal Uji Coba (cat.studihome.id).
 * Tidak memengaruhi audio akun member pada paket tryout utama.
 */

export const TTS_PILOT_MODE = true;
export const TTS_PILOT_MAX_QUESTIONS = 60;
export const TTS_MODEL = 'gemini-3.8-flash-lite-tts';
export const TTS_VOICE_NAME = 'Leda';
export const TTS_SCOPE_TRIAL = 'trial-60';
export const TTS_EDGE_CACHE_PREFIX = 'pilot-g38-v1';
export const TTS_BROWSER_CACHE_NAME = 'cat-tts-pilot-v1';
export const TTS_ENDPOINT = '/api/tts';
export const TTS_SAMPLE_RATE = 24000;
export const TTS_MAX_TEXT_LENGTH = 2400;

/**
 * Mengembalikan true HANYA untuk maksimal 60 soal uji coba selama mode pilot aktif.
 */
export function isEligibleForNeuralTTS(
  soalId: string,
  isTrial: boolean,
  indexInTrial?: number
): boolean {
  if (!TTS_PILOT_MODE || !isTrial) return false;
  if (typeof soalId !== 'string' || !soalId.trim()) return false;
  if (indexInTrial === undefined) return true;
  return (
    Number.isInteger(indexInTrial) &&
    indexInTrial >= 0 &&
    indexInTrial < TTS_PILOT_MAX_QUESTIONS
  );
}
