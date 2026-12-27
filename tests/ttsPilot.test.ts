// @vitest-environment jsdom
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  TTS_MODEL,
  TTS_PILOT_MAX_QUESTIONS,
  TTS_PILOT_MODE,
  TTS_VOICE_NAME,
  isEligibleForNeuralTTS
} from '../src/config/ttsPilot';
import {
  TRIAL_STATIC_AUDIO_MAP,
  getTrialStaticAudioUrl
} from '../src/config/trialAudioManifest';
import {
  TRIAL_QUESTIONS_BY_TRACK,
  shuffleTrialQuestions
} from '../src/data/trialBank2027';
import {
  computeTtsHash8,
  normalizeTextForTts,
  sanitizeTtsSoalId
} from '../src/utils/ttsNormalizer';
import {
  ensureWavBytes,
  isAllowedPilotOrigin,
  onRequestOptions,
  onRequestPost
} from '../functions/api/tts';
import { ttsService } from '../src/services/ttsService';

afterEach(() => {
  ttsService.stop();
  vi.restoreAllMocks();
});

describe('Trial-60 Gemini 3.8 Flash-Lite TTS Pilot', () => {
  it('enforces strict 60-question trial eligibility guard', () => {
    expect(TTS_PILOT_MODE).toBe(true);
    expect(TTS_PILOT_MAX_QUESTIONS).toBe(60);
    expect(TTS_MODEL).toBe('gemini-3.8-flash-lite-tts');
    expect(TTS_VOICE_NAME).toBe('Leda');

    expect(isEligibleForNeuralTTS('TRIAL-01', true, 0)).toBe(true);
    expect(isEligibleForNeuralTTS('TRIAL-60', true, 59)).toBe(true);
    expect(isEligibleForNeuralTTS('TRIAL-61', true, 60)).toBe(false);
    expect(isEligibleForNeuralTTS('TRIAL-NEG', true, -1)).toBe(false);
    expect(isEligibleForNeuralTTS('TRIAL-FLOAT', true, 1.5)).toBe(false);
    expect(isEligibleForNeuralTTS('MAIN-01', false, 0)).toBe(false);
    expect(isEligibleForNeuralTTS('   ', true, 0)).toBe(false);
  });

  it('normalizes HTML, Markdown, CAT abbreviations, math symbols, Rupiah, and option markers cleanly', () => {
    const raw =
      '<p><strong>TWK</strong> &amp; <em>TIU</em> serta TKP untuk ASN, BKN, CPNS, PPPK, UUD 1945, dan NKRI.</p>' +
      '\nA. 2 × 3 ÷ 2 = 3 -> 50% biaya Rp 49.000.' +
      '\nB. Nilai Rp 1.500.000,00 di [panduan](https://cat.studihome.id).';
    const out = normalizeTextForTts(raw);

    expect(out).not.toContain('<');
    expect(out).not.toContain('**');
    expect(out).not.toContain('https://');
    expect(out).toContain('T W K');
    expect(out).toContain('T I U');
    expect(out).toContain('T K P');
    expect(out).toContain('A S N');
    expect(out).toContain('B K N');
    expect(out).toContain('C P N S');
    expect(out).toContain('P tiga K');
    expect(out).toContain('Undang-Undang Dasar seribu sembilan ratus empat puluh lima');
    expect(out).toContain('N K R I');
    expect(out).toContain('Opsi A, ');
    expect(out).toContain('Opsi B, ');
    expect(out).toContain('dikali');
    expect(out).toContain('dibagi');
    expect(out).toContain('sama dengan');
    expect(out).toContain('menghasilkan');
    expect(out).toContain('persen');
    expect(out).toContain('49 ribu rupiah');
    expect(out).toContain('1,5 juta rupiah');
  });

  it('truncates long text safely at sentence boundary <= 2400 chars', () => {
    const sentence = 'Pembahasan ini menjelaskan logika penalaran induktif secara runtut. ';
    const longText = sentence.repeat(55);
    const out = normalizeTextForTts(longText);
    expect(out.length).toBeLessThanOrEqual(2400);
    expect(out.endsWith('.')).toBe(true);
  });

  it('sanitizes soalId and computes stable 8-char SHA-256 cache hash', async () => {
    expect(sanitizeTtsSoalId('CPNS/../../01?x=1')).toBe('CPNS01x1');
    const h1 = await computeTtsHash8('halo dunia');
    const h2 = await computeTtsHash8('halo dunia');
    const h3 = await computeTtsHash8('berbeda');
    expect(h1).toMatch(/^[a-f0-9]{8}$/);
    expect(h1).toBe(h2);
    expect(h1).not.toBe(h3);
  });

  it('wraps raw PCM bytes with a valid 44-byte RIFF/WAVE header and preserves existing WAV', () => {
    const rawPcm = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
    const wrapped = ensureWavBytes(rawPcm, 24000, 1, 16);
    expect(wrapped.byteLength).toBe(44 + rawPcm.byteLength);

    const view = new DataView(wrapped.buffer);
    const riff = String.fromCharCode(wrapped[0], wrapped[1], wrapped[2], wrapped[3]);
    const wave = String.fromCharCode(wrapped[8], wrapped[9], wrapped[10], wrapped[11]);
    const data = String.fromCharCode(wrapped[36], wrapped[37], wrapped[38], wrapped[39]);
    expect(riff).toBe('RIFF');
    expect(wave).toBe('WAVE');
    expect(data).toBe('data');
    expect(view.getUint32(4, true)).toBe(36 + rawPcm.byteLength);
    expect(view.getUint16(22, true)).toBe(1);
    expect(view.getUint32(24, true)).toBe(24000);
    expect(view.getUint32(28, true)).toBe(48000);
    expect(view.getUint16(34, true)).toBe(16);
    expect(view.getUint32(40, true)).toBe(rawPcm.byteLength);

    // Calling again on already-WAV bytes returns exact same reference untouched
    expect(ensureWavBytes(wrapped)).toBe(wrapped);
  });

  it('validates pilot origin allowlist and enforces trial-60 scope on /api/tts', async () => {
    expect(
      isAllowedPilotOrigin(
        new Request('https://cat.studihome.id/api/tts', {
          method: 'POST',
          headers: { Origin: 'https://cat.studihome.id' }
        }),
        {}
      )
    ).toBe(true);
    expect(
      isAllowedPilotOrigin(
        new Request('https://cat.studihome.id/api/tts', {
          method: 'POST',
          headers: { Origin: 'https://preview-abc.pages.dev' }
        }),
        {}
      )
    ).toBe(true);
    expect(
      isAllowedPilotOrigin(
        new Request('https://cat.studihome.id/api/tts', {
          method: 'POST',
          headers: { Origin: 'http://localhost:3000' }
        }),
        {}
      )
    ).toBe(true);
    expect(
      isAllowedPilotOrigin(
        new Request('https://cat.studihome.id/api/tts', {
          method: 'POST',
          headers: { Origin: 'https://evil.example.org' }
        }),
        {}
      )
    ).toBe(false);

    // Preflight for preview *.pages.dev succeeds
    const optRes = await onRequestOptions({
      request: new Request('https://cat.studihome.id/api/tts', {
        method: 'OPTIONS',
        headers: { Origin: 'https://cat-preview.pages.dev' }
      }),
      env: {}
    });
    expect(optRes.status).toBe(204);
    expect(optRes.headers.get('Access-Control-Allow-Origin')).toBe('https://cat-preview.pages.dev');

    // Disallowed origin rejected with 403
    const badOriginRes = await onRequestPost({
      request: new Request('https://cat.studihome.id/api/tts', {
        method: 'POST',
        headers: {
          Origin: 'https://evil.example.org',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          soalId: 'TRIAL-01',
          text: 'Pembahasan soal.',
          scope: 'trial-60'
        })
      }),
      env: { GEMINI_API_KEY: 'test-key' }
    });
    expect(badOriginRes.status).toBe(403);

    // Non-trial scope rejected with 403 when TTS_ALLOW_ALL !== 'true'
    const badScopeRes = await onRequestPost({
      request: new Request('https://cat.studihome.id/api/tts', {
        method: 'POST',
        headers: {
          Origin: 'https://cat.studihome.id',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          soalId: 'MAIN-01',
          text: 'Pembahasan soal utama.',
          scope: 'main-package'
        })
      }),
      env: { GEMINI_API_KEY: 'test-key' }
    });
    expect(badScopeRes.status).toBe(403);
    const badScopeJson = (await badScopeRes.json()) as { code?: string };
    expect(badScopeJson.code).toBe('PILOT_SCOPE_ONLY');
  });

  it('disables live Gemini API calls on public trial-60 branch and returns STATIC_AUDIO_ONLY', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const res = await onRequestPost({
      request: new Request('https://cat.studihome.id/api/tts', {
        method: 'POST',
        headers: {
          Origin: 'https://cat.studihome.id',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          soalId: 'TRIAL-STATIC-CHECK',
          text: 'Pembahasan TWK sederhana.',
          scope: 'trial-60'
        })
      }),
      env: { GEMINI_API_KEY: 'should-not-be-called' }
    });
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({
      fallback: true,
      reason: 'STATIC_AUDIO_ONLY'
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('falls back gracefully to Indonesian Web Speech without calling /api/tts when no static MP3 exists', async () => {
    const speakMock = vi.fn();
    const cancelMock = vi.fn();
    const getVoicesMock = vi.fn(() => [
      { lang: 'id-ID', name: 'Microsoft Gadis Online (Natural) - Indonesian (Indonesia)' }
    ]);

    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        speak: speakMock,
        cancel: cancelMock,
        getVoices: getVoicesMock
      }
    });

    class MockUtterance {
      text: string;
      lang = '';
      rate = 1;
      pitch = 1;
      voice: unknown = null;
      onstart: (() => void) | null = null;
      onend: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(text: string) {
        this.text = text;
      }
    }
    vi.stubGlobal('SpeechSynthesisUtterance', MockUtterance);

    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    await ttsService.playTrialAudio('NO-STATIC-FILE-YET', 'Pembahasan TWK Pancasila.');
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(speakMock).toHaveBeenCalledTimes(1);
    const spokenUtterance = speakMock.mock.calls[0][0] as MockUtterance;
    expect(spokenUtterance.lang).toBe('id-ID');
    expect(spokenUtterance.rate).toBe(0.96);
    expect(spokenUtterance.text).toContain('T W K');
    expect(ttsService.getState().source).toBe('speech');

    ttsService.stop();
    expect(cancelMock).toHaveBeenCalled();
    expect(ttsService.getState().status).toBe('idle');
  });

  it('ships complete pre-generated MP3 audio for all 40 trial questions plus saved UKOM Nakes extras', () => {
    const trialCodes = new Set<string>();
    for (const list of Object.values(TRIAL_QUESTIONS_BY_TRACK)) {
      for (const q of list) {
        if (q?.code) trialCodes.add(q.code);
      }
    }
    expect(trialCodes.size).toBe(40);
    expect(Object.keys(TRIAL_STATIC_AUDIO_MAP).length).toBeGreaterThanOrEqual(43);

    for (const code of trialCodes) {
      const url = getTrialStaticAudioUrl(code);
      expect(url).toMatch(/^\/audio\/trial\/[a-z0-9_-]+\.mp3$/);
      const diskPath = path.resolve(process.cwd(), 'public', url!.slice(1));
      expect(existsSync(diskPath)).toBe(true);
      expect(statSync(diskPath).size).toBeGreaterThan(50_000);
    }

    for (const [code, url] of Object.entries(TRIAL_STATIC_AUDIO_MAP)) {
      expect(code).toBeTruthy();
      expect(url).toMatch(/^\/audio\/trial\/[a-z0-9_-]+\.mp3$/);
      const diskPath = path.resolve(process.cwd(), 'public', url.slice(1));
      expect(existsSync(diskPath)).toBe(true);
      expect(statSync(diskPath).size).toBeGreaterThan(50_000);
    }
  });

  it('prioritizes static /audio/trial/*.mp3 over /api/tts for pre-generated trial questions', async () => {
    const fakeMp3 = new Uint8Array(2048).fill(7);
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(fakeMp3, {
        status: 200,
        headers: { 'Content-Type': 'audio/mpeg' }
      })
    );

    const playMock = vi.fn().mockResolvedValue(undefined);
    class MockAudio {
      preload = '';
      onplaying: (() => void) | null = null;
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      play = playMock;
      pause = vi.fn();
      removeAttribute = vi.fn();
      load = vi.fn();
    }
    vi.stubGlobal('Audio', MockAudio);
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-static-mp3');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});

    await ttsService.playTrialAudio('UC-CPNS-25-01', 'Pembahasan statis.');
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.mock.calls[0][0]).toBe('/audio/trial/uc-cpns-25-01.mp3');
    expect(playMock).toHaveBeenCalledTimes(1);
    expect(ttsService.getState().source).toBe('static');
  });

  it('keeps displayed option letters A–E synced with pre-generated MP3 audio across all 4 tracks while still shuffling question order', () => {
    for (const source of Object.values(TRIAL_QUESTIONS_BY_TRACK)) {
      let seed = 1337;
      const seededRng = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };
      const shuffled = shuffleTrialQuestions(source, seededRng, {
        preserveOptionLetters: true
      });
      expect(shuffled.map(q => q.code)).not.toEqual(source.map(q => q.code));

      for (const sq of shuffled) {
        const orig = source.find(o => o.code === sq.code)!;
        const origBest = [...orig.options].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0];
        const shuffledBest = [...sq.options].sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0];
        expect(shuffledBest.id).toBe(origBest.id);
        expect(shuffledBest.text).toBe(origBest.text);
        expect(sq.options.map(o => `${o.id}:${o.text}`)).toEqual(
          orig.options.map(o => `${o.id}:${o.text}`)
        );
      }
    }
  });
});
