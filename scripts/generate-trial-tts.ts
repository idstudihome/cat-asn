/**
 * Generator audio statis khusus soal Uji Coba (max 60 soal)
 * menggunakan Gemini 3.8 Flash-Lite TTS (suara Leda) -> MP3 ringan 48kbps.
 *
 * Cara pakai (tanpa menyimpan API key di repo):
 *   GEMINI_API_KEY="kunci_anda" npx tsx scripts/generate-trial-tts.ts
 *   GEMINI_API_KEY="kunci_anda" npx tsx scripts/generate-trial-tts.ts --force
 */
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { TRIAL_QUESTIONS_BY_TRACK } from '../src/data/trialBank2027';
import { buildPublicQuestionIndex } from '../src/engine/publicQuestionIndex';
import type { Question } from '../src/types';
import {
  TTS_MODEL,
  TTS_PILOT_MAX_QUESTIONS,
  TTS_SAMPLE_RATE,
  TTS_VOICE_NAME
} from '../src/config/ttsPilot';
import {
  normalizeTextForTts,
  sanitizeTtsSoalId
} from '../src/utils/ttsNormalizer';
import { ensureWavBytes } from '../functions/api/tts';

const OUT_DIR = path.resolve(process.cwd(), 'public', 'audio', 'trial');
const MANIFEST_PATH = path.resolve(
  process.cwd(),
  'src',
  'config',
  'trialAudioManifest.ts'
);
const TTS_MODEL_CHAIN = [
  TTS_MODEL,
  'gemini-3.8-flash-tts',
  'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts',
  'gemini-2.5-pro-preview-tts'
];
const CONCURRENCY = 1;
const MAX_RETRIES = 2;
const PACE_MS = 1200;
const FORCE = process.argv.includes('--force');
const exhaustedModels = new Set<string>();

function buildSpokenExplanationText(q: {
  options?: Array<{ id: string; score?: number }>;
  explanation?: string;
  tip?: string;
}): string {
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
  return normalizeTextForTts(parts.join(' '));
}

function collectTrialQuestions(): Array<Pick<Question, 'code' | 'explanation' | 'tip'> & { options?: Array<{ id: string; score?: number }> }> {
  const seen = new Set<string>();
  const items: Array<Pick<Question, 'code' | 'explanation' | 'tip'> & { options?: Array<{ id: string; score?: number }> }> = [];
  for (const list of Object.values(TRIAL_QUESTIONS_BY_TRACK)) {
    for (const q of list || []) {
      if (!q?.code || seen.has(q.code)) continue;
      seen.add(q.code);
      items.push(q);
      if (items.length >= TTS_PILOT_MAX_QUESTIONS) return items;
    }
  }
  // Lengkapi dengan sampel gratis unik bidang UKOM Nakes & Sekolah Kedinasan
  const seoIndex = buildPublicQuestionIndex();
  for (const sq of seoIndex.freeSamples) {
    if (!sq?.code || seen.has(sq.code) || !sq.explanation?.trim()) continue;
    seen.add(sq.code);
    items.push({
      code: sq.code,
      explanation: sq.explanation,
      tip: sq.tip,
      options: sq.answerKey
        ? [{ id: sq.answerKey, score: 5 }]
        : []
    });
    if (items.length >= TTS_PILOT_MAX_QUESTIONS) return items;
  }
  return items;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function synthesizeWav(
  text: string,
  apiKey: string
): Promise<{ wavBytes: Uint8Array; modelUsed: string }> {
  const payload = {
    contents: [{ parts: [{ text }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: TTS_VOICE_NAME }
        }
      }
    }
  };

  let lastErr = 'Semua model TTS habis kuota';
  for (const model of TTS_MODEL_CHAIN) {
    if (exhaustedModels.has(model)) continue;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    for (let attempt = 0; attempt < MAX_RETRIES; attempt += 1) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(45_000)
        });

        if (!res.ok) {
          const errText = await res.text().catch(() => '');
          lastErr = `${model} HTTP ${res.status}`;
          const isDailyQuota =
            res.status === 429 &&
            /per day|free_tier_requests|limit:\s*0|quota exceeded/i.test(errText);
          if (isDailyQuota) {
            exhaustedModels.add(model);
            console.log(`  -> Kuota harian ${model} penuh, lanjut model cadangan...`);
            break;
          }
          if (res.status === 404 || res.status === 400) {
            exhaustedModels.add(model);
            console.log(`  -> Model ${model} tidak tersedia (${res.status}), lanjut cadangan...`);
            break;
          }
          if (res.status === 429 || res.status >= 500) {
            await sleep(4000 * (attempt + 1));
            continue;
          }
          throw new Error(`TTS gagal (${lastErr})`);
        }

        const data = (await res.json()) as {
          candidates?: Array<{
            content?: {
              parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }>;
            };
          }>;
        };
        const inline = data.candidates?.[0]?.content?.parts?.find(p =>
          Boolean(p.inlineData?.data)
        )?.inlineData;
        if (!inline?.data) {
          lastErr = `${model} tanpa audio inlineData`;
          continue;
        }
        const rawBytes = new Uint8Array(Buffer.from(inline.data, 'base64'));
        return {
          wavBytes: ensureWavBytes(rawBytes, TTS_SAMPLE_RATE, 1, 16),
          modelUsed: model
        };
      } catch (err) {
        lastErr = err instanceof Error ? err.message : String(err);
        if (attempt < MAX_RETRIES - 1) {
          await sleep(2500);
          continue;
        }
      }
    }
  }
  throw new Error(`Gagal generate: ${lastErr}`);
}

function encodeMp3WithFfmpeg(wavBytes: Uint8Array, outPath: string, tag: string): void {
  const tempWav = path.join(tmpdir(), `cat-tts-${tag}-${Date.now()}.wav`);
  try {
    writeFileSync(tempWav, wavBytes);
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-hide_banner',
        '-loglevel',
        'error',
        '-i',
        tempWav,
        '-ac',
        '1',
        '-ar',
        String(TTS_SAMPLE_RATE),
        '-codec:a',
        'libmp3lame',
        '-b:a',
        '48k',
        '-write_xing',
        '1',
        outPath
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] }
    );
  } finally {
    rmSync(tempWav, { force: true });
  }
}

function writeManifest(entries: Array<{ code: string; url: string }>): void {
  const sorted = [...entries].sort((a, b) => a.code.localeCompare(b.code));
  const lines = [
    '/**',
    ` * Manifest otomatis audio statis Uji Coba (${sorted.length} file MP3, suara ${TTS_VOICE_NAME}).`,
    ` * Dihasilkan oleh scripts/generate-trial-tts.ts menggunakan ${TTS_MODEL}.`,
    ' * Tidak memuat API key dan dapat langsung di-push ke Git / Cloudflare Pages.',
    ' */',
    'export const TRIAL_STATIC_AUDIO_MAP: Readonly<Record<string, string>> = {',
    ...sorted.map(e => `  '${e.code}': '${e.url}',`),
    '};',
    '',
    'export function getTrialStaticAudioUrl(soalId: string): string | null {',
    '  if (!soalId) return null;',
    '  return TRIAL_STATIC_AUDIO_MAP[soalId] ?? null;',
    '}',
    ''
  ];
  writeFileSync(MANIFEST_PATH, lines.join('\n'), 'utf8');
}

async function main(): Promise<void> {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    console.error(
      'ERROR: Variabel lingkungan GEMINI_API_KEY belum disetel.\n' +
        'Jalankan: GEMINI_API_KEY="kunci_anda" npx tsx scripts/generate-trial-tts.ts'
    );
    process.exit(1);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  const questions = collectTrialQuestions();
  console.log(
    `Menyiapkan audio ${questions.length} soal Uji Coba (${TTS_MODEL}, suara ${TTS_VOICE_NAME})...`
  );

  const manifestEntries: Array<{ code: string; url: string }> = [];
  let generated = 0;
  let skipped = 0;
  let failed = 0;
  let totalBytes = 0;

  let cursor = 0;
  async function worker(): Promise<void> {
    while (cursor < questions.length) {
      const idx = cursor;
      cursor += 1;
      const q = questions[idx];
      const safeId = sanitizeTtsSoalId(q.code).toLowerCase();
      const fileName = `${safeId}.mp3`;
      const outPath = path.join(OUT_DIR, fileName);
      const publicUrl = `/audio/trial/${fileName}`;

      if (!FORCE && existsSync(outPath) && statSync(outPath).size > 2048) {
        skipped += 1;
        totalBytes += statSync(outPath).size;
        manifestEntries.push({ code: q.code, url: publicUrl });
        console.log(`[${idx + 1}/${questions.length}] SKIP ${q.code} (${Math.round(statSync(outPath).size / 1024)} KB)`);
        continue;
      }

      const text = buildSpokenExplanationText(q);
      if (!text) {
        console.warn(`[${idx + 1}/${questions.length}] EMPTY ${q.code}`);
        continue;
      }

      try {
        const { wavBytes, modelUsed } = await synthesizeWav(text, apiKey);
        encodeMp3WithFfmpeg(wavBytes, outPath, safeId);
        const size = statSync(outPath).size;
        totalBytes += size;
        generated += 1;
        manifestEntries.push({ code: q.code, url: publicUrl });
        writeManifest(manifestEntries);
        console.log(
          `[${idx + 1}/${questions.length}] OK ${q.code} (${modelUsed}) -> ${fileName} (${Math.round(size / 1024)} KB)`
        );
        await sleep(PACE_MS);
      } catch (err) {
        failed += 1;
        const msg = err instanceof Error ? err.message : String(err);
        console.error(`[${idx + 1}/${questions.length}] FAIL ${q.code}: ${msg}`);
        if (exhaustedModels.size >= TTS_MODEL_CHAIN.length) {
          console.error('Semua model TTS mencapai batas kuota harian. Menghentikan sisa antrean.');
          break;
        }
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  writeManifest(manifestEntries);

  // Sanity check tidak ada string kosong / rusak di manifest
  const manifestContent = readFileSync(MANIFEST_PATH, 'utf8');
  if (!manifestContent.includes('TRIAL_STATIC_AUDIO_MAP')) {
    throw new Error('Manifest gagal ditulis dengan benar');
  }

  console.log(
    `\nSELESAI: generated=${generated}, skipped=${skipped}, failed=${failed}, total=${(
      totalBytes /
      (1024 * 1024)
    ).toFixed(2)} MB`
  );
  if (failed > 0) {
    process.exit(1);
  }
}

void main();
