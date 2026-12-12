interface Env {
  GEMINI_API_KEY?: string;
  API_KEY?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store'
};

function jsonReply(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function sanitizeSpokenText(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1400);
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const contentLength = Number(context.request.headers.get('content-length') || 0);
  if (contentLength > 64_000) {
    return jsonReply({ code: 'BODY_TOO_LARGE', error: 'Permintaan terlalu besar.' }, 413);
  }

  let parsed: { text?: unknown } = {};
  try {
    const rawBody = await context.request.text();
    if (rawBody.length > 64_000) {
      return jsonReply({ code: 'BODY_TOO_LARGE', error: 'Permintaan terlalu besar.' }, 413);
    }
    parsed = rawBody ? (JSON.parse(rawBody) as { text?: unknown }) : {};
  } catch {
    return jsonReply({ code: 'INVALID_REQUEST', error: 'Format permintaan tidak valid.' }, 400);
  }

  const rawText = typeof parsed.text === 'string' ? parsed.text : '';
  const text = sanitizeSpokenText(rawText);
  if (text.length < 4) {
    return jsonReply({ code: 'INVALID_TEXT', error: 'Teks pembahasan terlalu pendek.' }, 400);
  }

  const apiKey = (context.env.GEMINI_API_KEY || context.env.API_KEY || '').trim();
  if (!apiKey) {
    return jsonReply({
      ok: false,
      fallback: 'browser_speech',
      code: 'MISSING_API_KEY',
      error: 'Menggunakan suara browser Indonesia.'
    });
  }

  const endpoint =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-lite-tts:generateContent';
  const payload = {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text,
            speechMetadata: {
              style:
                'Tutor wanita Indonesia ultra natural, artikulasi sangat jernih, tempo pas dan lugas, langsung ke inti cara cepat menyelesaikan soal tanpa basa-basi'
            }
          }
        ]
      }
    ],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' }
        }
      }
    }
  };

  let lastStatus = 500;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000)
      });

      lastStatus = upstream.status;
      if (upstream.ok) {
        const data = (await upstream.json()) as {
          candidates?: Array<{
            content?: {
              parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }>;
            };
          }>;
        };
        const parts = data.candidates?.[0]?.content?.parts || [];
        const inlinePart = parts.find(p => Boolean(p.inlineData?.data))?.inlineData;
        if (inlinePart?.data) {
          return jsonReply({
            ok: true,
            audioBase64: inlinePart.data,
            mimeType: inlinePart.mimeType || 'audio/wav',
            cached: false,
            model: 'gemini-3.8-flash-lite-tts'
          });
        }
      }

      if (upstream.status === 400 || upstream.status === 403 || upstream.status === 429) {
        break;
      }
    } catch {
      lastStatus = 502;
    }
  }

  const code =
    lastStatus === 429
      ? 'QUOTA_EXCEEDED'
      : lastStatus === 403
        ? 'INVALID_API_KEY'
        : 'UPSTREAM_ERROR';

  return jsonReply({
    ok: false,
    fallback: 'browser_speech',
    code,
    error:
      code === 'QUOTA_EXCEEDED'
        ? 'Kuota audio Gemini sementara penuh. Beralih ke suara perangkat.'
        : 'Gagal memuat audio Gemini TTS. Beralih ke suara perangkat.'
  });
}
