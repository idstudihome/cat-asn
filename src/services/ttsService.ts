import { TTS_BROWSER_CACHE_NAME } from '../config/ttsPilot';
import { getTrialStaticAudioUrl } from '../config/trialAudioManifest';
import { normalizeTextForTts } from '../utils/ttsNormalizer';

export type TrialTtsStatus = 'idle' | 'loading' | 'playing';
export type TrialTtsSource = 'static' | 'cache' | 'network' | 'speech' | null;

export interface TrialTtsSnapshot {
  status: TrialTtsStatus;
  activeSoalId: string | null;
  source: TrialTtsSource;
}

export interface TtsPlaybackCallbacks {
  onStateChange?: (state: TrialTtsSnapshot) => void;
}

const REQUEST_TIMEOUT_MS = 20_000;

function pickIndonesianFemaleVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const idVoices = voices.filter(v =>
    (v.lang || '').toLowerCase().replace('_', '-').startsWith('id')
  );
  if (!idVoices.length) return null;

  const preferredFemaleHints = ['gadis', 'damayanti', 'female', 'wanita', 'perempuan', 'google bahasa indonesia'];
  for (const hint of preferredFemaleHints) {
    const match = idVoices.find(v => (v.name || '').toLowerCase().includes(hint));
    if (match) return match;
  }
  return idVoices[0];
}

class TrialTtsService {
  private currentAudio: HTMLAudioElement | null = null;
  private currentObjectUrl: string | null = null;
  private currentAbort: AbortController | null = null;
  private currentTimeoutId: number | null = null;
  private activeToken = 0;
  private snapshot: TrialTtsSnapshot = {
    status: 'idle',
    activeSoalId: null,
    source: null
  };
  private listeners = new Set<(state: TrialTtsSnapshot) => void>();

  getState(): TrialTtsSnapshot {
    return { ...this.snapshot };
  }

  subscribe(listener: (state: TrialTtsSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(next: TrialTtsSnapshot, cb?: TtsPlaybackCallbacks): void {
    this.snapshot = next;
    cb?.onStateChange?.(this.getState());
    for (const listener of this.listeners) {
      listener(this.getState());
    }
  }

  private clearPendingTimer(): void {
    if (this.currentTimeoutId !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.currentTimeoutId);
    }
    this.currentTimeoutId = null;
  }

  stop(): void {
    this.activeToken += 1;
    this.clearPendingTimer();

    if (this.currentAbort) {
      try {
        this.currentAbort.abort();
      } catch {
        // Ignore abort errors
      }
      this.currentAbort = null;
    }

    if (this.currentAudio) {
      try {
        this.currentAudio.onplaying = null;
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
        this.currentAudio.pause();
        this.currentAudio.removeAttribute('src');
        this.currentAudio.load();
      } catch {
        // Ignore audio cleanup errors
      }
      this.currentAudio = null;
    }

    if (this.currentObjectUrl) {
      try {
        URL.revokeObjectURL(this.currentObjectUrl);
      } catch {
        // Ignore revoke errors
      }
      this.currentObjectUrl = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore synthesis cancel errors
      }
    }

    if (this.snapshot.status !== 'idle' || this.snapshot.activeSoalId !== null) {
      this.emit({ status: 'idle', activeSoalId: null, source: null });
    }
  }

  private async readBrowserCache(cacheUrl: string): Promise<Blob | null> {
    if (typeof window === 'undefined' || !('caches' in window)) return null;
    try {
      const cache = await window.caches.open(TTS_BROWSER_CACHE_NAME);
      const cached = await cache.match(cacheUrl);
      if (!cached) return null;
      const contentType = (cached.headers.get('content-type') || '').toLowerCase();
      if (!contentType.includes('audio/')) return null;
      const blob = await cached.blob();
      return blob.size > 44 ? blob : null;
    } catch {
      return null;
    }
  }

  private async writeBrowserCache(cacheUrl: string, response: Response): Promise<void> {
    if (typeof window === 'undefined' || !('caches' in window)) return;
    try {
      const cache = await window.caches.open(TTS_BROWSER_CACHE_NAME);
      await cache.put(cacheUrl, response);
    } catch {
      // Aman di mode Incognito / WebView yang membatasi Cache Storage
    }
  }

  private playAudioBlob(
    blob: Blob,
    token: number,
    soalId: string,
    source: 'static' | 'cache' | 'network',
    fallbackText: string,
    cb?: TtsPlaybackCallbacks
  ): Promise<void> {
    if (token !== this.activeToken) return Promise.resolve();
    if (typeof Audio === 'undefined' || typeof URL?.createObjectURL !== 'function') {
      this.speakFallback(fallbackText, token, soalId, cb);
      return Promise.resolve();
    }

    const objectUrl = URL.createObjectURL(blob);
    this.currentObjectUrl = objectUrl;
    const audio = new Audio(objectUrl);
    audio.preload = 'auto';
    this.currentAudio = audio;

    audio.onplaying = () => {
      if (token !== this.activeToken) return;
      this.emit({ status: 'playing', activeSoalId: soalId, source }, cb);
    };
    audio.onended = () => {
      if (token !== this.activeToken) return;
      this.stop();
    };
    audio.onerror = () => {
      if (token !== this.activeToken) return;
      this.speakFallback(fallbackText, token, soalId, cb);
    };

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        return playPromise
          .then(() => {
            if (token === this.activeToken && this.snapshot.status !== 'playing') {
              this.emit({ status: 'playing', activeSoalId: soalId, source }, cb);
            }
          })
          .catch(() => {
            if (token !== this.activeToken) return;
            this.speakFallback(fallbackText, token, soalId, cb);
          });
      }
      this.emit({ status: 'playing', activeSoalId: soalId, source }, cb);
      return Promise.resolve();
    } catch {
      this.speakFallback(fallbackText, token, soalId, cb);
      return Promise.resolve();
    }
  }

  private speakFallback(
    text: string,
    token: number,
    soalId: string,
    cb?: TtsPlaybackCallbacks
  ): void {
    if (token !== this.activeToken) return;

    // Bersihkan Audio element bila gagal sebelum fallback
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.removeAttribute('src');
      } catch {
        // Ignore
      }
      this.currentAudio = null;
    }
    if (this.currentObjectUrl) {
      try {
        URL.revokeObjectURL(this.currentObjectUrl);
      } catch {
        // Ignore
      }
      this.currentObjectUrl = null;
    }

    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      this.stop();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.96;
      utterance.pitch = 1;

      const selectedVoice = pickIndonesianFemaleVoice(
        window.speechSynthesis.getVoices?.() || []
      );
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.onstart = () => {
        if (token !== this.activeToken) return;
        this.emit({ status: 'playing', activeSoalId: soalId, source: 'speech' }, cb);
      };
      utterance.onend = () => {
        if (token !== this.activeToken) return;
        this.stop();
      };
      utterance.onerror = () => {
        if (token !== this.activeToken) return;
        this.stop();
      };

      this.emit({ status: 'playing', activeSoalId: soalId, source: 'speech' }, cb);
      window.speechSynthesis.speak(utterance);
    } catch {
      this.stop();
    }
  }

  async playTrialAudio(
    soalId: string,
    rawText: string,
    callbacks?: TtsPlaybackCallbacks
  ): Promise<void> {
    const normalized = normalizeTextForTts(rawText);
    if (!normalized) return;

    this.stop();
    const token = this.activeToken;
    this.emit({ status: 'loading', activeSoalId: soalId, source: null }, callbacks);

    // Prioritas 1: Audio MP3 statis bawaan repo (nol API key, nol kuota Gemini saat runtime)
    const staticUrl = getTrialStaticAudioUrl(soalId);
    if (staticUrl) {
      const staticCacheKey = `${typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://cat.studihome.id'}${staticUrl}`;
      const cachedStaticBlob = await this.readBrowserCache(staticCacheKey);
      if (token !== this.activeToken) return;
      if (cachedStaticBlob) {
        await this.playAudioBlob(
          cachedStaticBlob,
          token,
          soalId,
          'cache',
          normalized,
          callbacks
        );
        return;
      }

      const staticAbort = new AbortController();
      this.currentAbort = staticAbort;
      if (typeof window !== 'undefined') {
        this.currentTimeoutId = window.setTimeout(() => {
          staticAbort.abort();
        }, REQUEST_TIMEOUT_MS);
      }

      try {
        const staticRes = await fetch(staticUrl, {
          method: 'GET',
          signal: staticAbort.signal
        });
        this.clearPendingTimer();
        this.currentAbort = null;
        if (token !== this.activeToken) return;

        const ct = (staticRes.headers.get('content-type') || '').toLowerCase();
        if (staticRes.ok && !ct.includes('text/html') && (ct.includes('audio/') || ct.includes('octet-stream'))) {
          const cloneForCache = staticRes.clone();
          const blob = await staticRes.blob();
          if (token !== this.activeToken) return;
          if (blob.size > 1024) {
            void this.writeBrowserCache(staticCacheKey, cloneForCache);
            await this.playAudioBlob(
              blob,
              token,
              soalId,
              'static',
              normalized,
              callbacks
            );
            return;
          }
        }
      } catch {
        this.clearPendingTimer();
        this.currentAbort = null;
        if (token !== this.activeToken) return;
        // Lanjut ke fallback /api/tts di bawah bila file statis gagal diambil
      }
    }

    // Mode permanen bebas API: bila file statis belum tersedia/gagal,
    // langsung beralih ke suara browser Indonesia tanpa memanggil Gemini API.
    this.speakFallback(normalized, token, soalId, callbacks);
  }
}

export const ttsService = new TrialTtsService();
