import {
  TTS_MAX_TEXT_LENGTH,
  TTS_MODEL,
  TTS_VOICE_NAME
} from '../config/ttsPilot';

/**
 * Sanitasi ID soal agar aman dipakai sebagai komponen kunci cache.
 */
export function sanitizeTtsSoalId(soalId: string): string {
  const cleaned = (soalId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return cleaned || 'trial';
}

function formatRupiahAmount(rawAmount: string): string {
  const trimmed = rawAmount.trim().replace(/,00$/, '').replace(/\s+/g, '');
  const digitsOnly = trimmed.replace(/\./g, '').replace(/,/g, '');
  if (!digitsOnly || !/^\d+$/.test(digitsOnly)) {
    return `${trimmed} rupiah`;
  }
  const num = Number(digitsOnly);
  if (!Number.isFinite(num)) {
    return `${digitsOnly} rupiah`;
  }
  if (num >= 1_000_000 && num % 1_000_000 === 0) {
    return `${num / 1_000_000} juta rupiah`;
  }
  if (num >= 1_000_000 && num % 100_000 === 0) {
    const jutaan = (num / 1_000_000).toFixed(1).replace('.', ',');
    return `${jutaan} juta rupiah`;
  }
  if (num >= 1_000 && num % 1_000 === 0) {
    return `${num / 1_000} ribu rupiah`;
  }
  return `${digitsOnly} rupiah`;
}

function truncateAtSentenceBoundary(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen);
  const lastSentenceEnd = Math.max(
    slice.lastIndexOf('. '),
    slice.lastIndexOf('! '),
    slice.lastIndexOf('? '),
    slice.lastIndexOf('.'),
    slice.lastIndexOf('!'),
    slice.lastIndexOf('?')
  );
  if (lastSentenceEnd >= Math.floor(maxLen * 0.5)) {
    return slice.slice(0, lastSentenceEnd + 1).trim();
  }
  const lastSpace = slice.lastIndexOf(' ');
  if (lastSpace >= Math.floor(maxLen * 0.6)) {
    return `${slice.slice(0, lastSpace).trim()}.`;
  }
  return `${slice.trim()}.`;
}

/**
 * Normalisasi teks pembahasan CAT menjadi naskah audio bahasa Indonesia yang natural.
 * Fungsi murni tanpa dependensi eksternal — dipakai bersama browser dan Edge Worker.
 */
export function normalizeTextForTts(
  raw: string,
  maxLen: number = TTS_MAX_TEXT_LENGTH
): string {
  if (typeof raw !== 'string') return '';
  let text = raw.replace(/\r\n?/g, '\n');

  // 1. Bersihkan tag HTML dengan menjaga jeda alami
  text = text
    .replace(/<br\s*\/?>/gi, '. ')
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '. ')
    .replace(/<[^>]+>/g, ' ');

  // 2. Bersihkan entitas HTML umum
  text = text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, ' dan ')
    .replace(/&lt;/gi, ' kurang dari ')
    .replace(/&gt;/gi, ' lebih dari ')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'");

  // 3. Bersihkan Markdown (tautan, penebalan, miring, kode, heading, kutipan)
  text = text
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|\/)[^)]*\)/gi, '$1')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '');

  // 4. Konversi penanda opsi A. s/d E. menjadi "Opsi A, "
  text = text.replace(
    /(?:^|\n|(?<=[.!?;:]\s))\s*([A-E])\.\s+/g,
    (match, letter: string) => {
      const prefix = match.startsWith('\n') ? '. ' : '';
      return `${prefix}Opsi ${letter}, `;
    }
  );

  // 5. Ganti baris baru menjadi jeda singkat
  text = text.replace(/\n+/g, '. ');

  // 6. Konversi nominal Rupiah sebelum menghapus tanda baca
  text = text.replace(
    /\bRp\.?\s*(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:,\d{1,2})?)/gi,
    (_m, amount: string) => formatRupiahAmount(amount)
  );

  // 7. Ekspansi singkatan resmi CAT & kebangsaan
  text = text
    .replace(/\bUUD\s*1945\b/gi, 'Undang-Undang Dasar seribu sembilan ratus empat puluh lima')
    .replace(/\bTWK\b/g, 'T W K')
    .replace(/\bTIU\b/g, 'T I U')
    .replace(/\bTKP\b/g, 'T K P')
    .replace(/\bASN\b/g, 'A S N')
    .replace(/\bBKN\b/g, 'B K N')
    .replace(/\bCPNS\b/g, 'C P N S')
    .replace(/\bPPPK\b/g, 'P tiga K')
    .replace(/\bNKRI\b/g, 'N K R I');

  // 8. Ekspansi simbol matematika & panah alur
  text = text
    .replace(/->|=>|→|⇒/g, ' menghasilkan ')
    .replace(/=/g, ' sama dengan ')
    .replace(/×/g, ' dikali ')
    .replace(/÷/g, ' dibagi ')
    .replace(/%/g, ' persen');

  // 9. Bersihkan karakter kontrol & rapikan tanda baca berulang
  text = text
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[*_#`~]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\.{2,}/g, '.')
    .replace(/,{2,}/g, ',')
    .replace(/[.,]\s*\./g, '.')
    .replace(/([!?])\./g, '$1')
    .trim();

  const limit = Number.isFinite(maxLen) && maxLen > 0 ? Math.floor(maxLen) : TTS_MAX_TEXT_LENGTH;
  return truncateAtSentenceBoundary(text, limit);
}

/**
 * Fallback hash deterministik 8 hex char saat Web Crypto tidak tersedia (HTTP non-localhost).
 */
function fallbackHash8(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 8);
}

/**
 * Hash SHA-256 (8 karakter hex pertama) untuk kunci cache identik di browser & Cloudflare Edge.
 */
export async function computeTtsHash8(
  normalizedText: string,
  model: string = TTS_MODEL,
  voiceName: string = TTS_VOICE_NAME
): Promise<string> {
  const input = `${model}|${voiceName}|${normalizedText}`;
  try {
    if (typeof globalThis.crypto?.subtle?.digest === 'function') {
      const encoded = new TextEncoder().encode(input);
      const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);
      const bytes = new Uint8Array(digest);
      let hex = '';
      for (let i = 0; i < 4; i += 1) {
        hex += bytes[i].toString(16).padStart(2, '0');
      }
      return hex;
    }
  } catch {
    // Fallback deterministik di bawah
  }
  return fallbackHash8(input);
}
