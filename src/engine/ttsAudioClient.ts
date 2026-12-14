import { supabase } from '../api';

/**
 * Client audio controller for Gemini 3.8 TTS (/api/tts) with seamless
 * native Indonesian Web Speech fallback when offline or server key is not yet attached.
 */

const audioBlobUrlCache = new Map<string, string>();
const MAX_CLIENT_AUDIO_CACHE = 40;

export type TtsFetchResult =
  | { ok: true; audioUrl: string; mimeType: string; cached: boolean }
  | { ok: false; error: string; code?: string };

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

export async function fetchGeminiTtsAudio(
  cacheKey: string,
  spokenText: string,
  signal?: AbortSignal
): Promise<TtsFetchResult> {
  const existing = audioBlobUrlCache.get(cacheKey);
  if (existing) {
    return { ok: true, audioUrl: existing, mimeType: 'audio/wav', cached: true };
  }

  try {
    const reqHeaders: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    if (supabase) {
      try {
        const { data } = await supabase.auth.getSession();
        if (data.session?.access_token) {
          reqHeaders.Authorization = `Bearer ${data.session.access_token}`;
        }
      } catch {
        // Fallback smoothly if session lookup fails
      }
    }

    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: reqHeaders,
      body: JSON.stringify({ text: spokenText, questionCode: cacheKey }),
      signal
    });

    const data = (await res.json().catch(() => ({}))) as {
      audioBase64?: string;
      mimeType?: string;
      error?: string;
      code?: string;
    };

    if (!res.ok || !data.audioBase64) {
      return {
        ok: false,
        code: data.code || (res.status === 503 ? 'MISSING_API_KEY' : 'UPSTREAM_ERROR'),
        error: data.error || 'Gagal memuat audio Gemini 3.8 TTS.'
      };
    }

    const url = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
    if (audioBlobUrlCache.size >= MAX_CLIENT_AUDIO_CACHE) {
      const oldestKey = audioBlobUrlCache.keys().next().value;
      if (oldestKey) {
        const oldUrl = audioBlobUrlCache.get(oldestKey);
        if (oldUrl) URL.revokeObjectURL(oldUrl);
        audioBlobUrlCache.delete(oldestKey);
      }
    }
    audioBlobUrlCache.set(cacheKey, url);

    return {
      ok: true,
      audioUrl: url,
      mimeType: data.mimeType || 'audio/wav',
      cached: false
    };
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { ok: false, code: 'ABORTED', error: 'Pemutaran dibatalkan.' };
    }
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      error: 'Koneksi ke layanan suara terputus.'
    };
  }
}

let cachedServerTtsStatus: { configured: boolean; checkedAt: number } | null = null;

export async function checkServerTtsConfigured(): Promise<boolean> {
  const now = Date.now();
  if (cachedServerTtsStatus && now - cachedServerTtsStatus.checkedAt < 60_000) {
    return cachedServerTtsStatus.configured;
  }
  try {
    const res = await fetch('/api/health', { method: 'GET' });
    if (!res.ok) return false;
    const data = (await res.json().catch(() => ({}))) as {
      ttsConfigured?: boolean;
    };
    const configured = Boolean(data.ttsConfigured);
    cachedServerTtsStatus = { configured, checkedAt: now };
    return configured;
  } catch {
    return false;
  }
}

/* ============================================================================
   Native Indonesian Female Web Speech Fallback (used ONLY if /api/tts is unavailable)
   ============================================================================ */

export function isBrowserSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function'
  );
}

export function warmBrowserVoices(): void {
  if (!isBrowserSpeechSupported()) return;
  try {
    window.speechSynthesis.getVoices();
  } catch {
    // Ignore voice warmup errors
  }
}

function pickIndonesianFemaleVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const idVoices = voices.filter(
    v =>
      v.lang.toLowerCase().startsWith('id') ||
      v.name.toLowerCase().includes('indonesia')
  );
  if (!idVoices.length) return null;

  // Prioritize natural female Indonesian voices across Chrome, Edge, Safari, Android
  const preferredFemale = idVoices.find(v =>
    /google bahasa indonesia|gadis|damayanti|female|wanita|natural/i.test(v.name)
  );
  return preferredFemale || idVoices[0];
}

function splitSpeechChunks(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const rawParts = cleaned.match(/[^.!?]+[.!?]*/g) || [cleaned];
  const chunks: string[] = [];
  let buffer = '';

  for (const part of rawParts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if ((buffer + ' ' + trimmed).trim().length <= 180) {
      buffer = (buffer + ' ' + trimmed).trim();
    } else {
      if (buffer) chunks.push(buffer);
      buffer = trimmed;
    }
  }
  if (buffer) chunks.push(buffer);
  return chunks;
}

export interface BrowserSpeechCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

let activeSpeechToken = 0;

export function stopBrowserSpeech(): void {
  activeSpeechToken += 1;
  if (isBrowserSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}

export function pauseBrowserSpeech(): void {
  if (isBrowserSpeechSupported()) {
    try {
      window.speechSynthesis.pause();
    } catch {
      // Ignore
    }
  }
}

export function resumeBrowserSpeech(): void {
  if (isBrowserSpeechSupported()) {
    try {
      window.speechSynthesis.resume();
    } catch {
      // Ignore
    }
  }
}

export function speakIndonesianBrowser(
  text: string,
  callbacks: BrowserSpeechCallbacks = {}
): boolean {
  if (!isBrowserSpeechSupported()) return false;

  const chunks = splitSpeechChunks(text);
  if (!chunks.length) return false;

  stopBrowserSpeech();
  const token = activeSpeechToken;
  const synth = window.speechSynthesis;
  const voices = synth.getVoices();
  const chosenVoice = pickIndonesianFemaleVoice(voices);

  let idx = 0;
  let started = false;

  const speakNext = () => {
    if (token !== activeSpeechToken) return;
    if (idx >= chunks.length) {
      callbacks.onEnd?.();
      return;
    }

    const utter = new SpeechSynthesisUtterance(chunks[idx]);
    utter.lang = 'id-ID';
    if (chosenVoice) utter.voice = chosenVoice;
    utter.rate = 1.02;
    utter.pitch = 1.04;
    utter.volume = 1;

    utter.onstart = () => {
      if (token !== activeSpeechToken) return;
      if (!started) {
        started = true;
        callbacks.onStart?.();
      }
    };

    utter.onend = () => {
      if (token !== activeSpeechToken) return;
      idx += 1;
      speakNext();
    };

    utter.onerror = ev => {
      if (token !== activeSpeechToken) return;
      if (ev.error === 'canceled' || ev.error === 'interrupted') return;
      callbacks.onError?.(
        'Suara sistem tidak tersedia di browser ini. Aktifkan GEMINI_API_KEY untuk audio Gemini 3.8 TTS.'
      );
    };

    // Call synchronously inside user click gesture so iOS Safari / mobile Chrome allow playback
    try {
      synth.speak(utter);
    } catch {
      callbacks.onError?.(
        'Suara sistem tidak tersedia di browser ini. Aktifkan GEMINI_API_KEY untuk audio Gemini 3.8 TTS.'
      );
    }
  };

  speakNext();
  return true;
}
