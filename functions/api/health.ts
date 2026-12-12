interface Env {
  GEMINI_API_KEY?: string;
  API_KEY?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const configured = Boolean(
    (context.env.GEMINI_API_KEY || context.env.API_KEY || '').trim()
  );
  return new Response(
    JSON.stringify({
      ok: true,
      ttsConfigured: configured,
      runtime: 'cloudflare-pages'
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      }
    }
  );
}
