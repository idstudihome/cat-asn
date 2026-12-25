import { resolvePublicSeoPageResponse, type SeoEdgeEnv } from '../_lib/seoEdge';

interface PagesContext {
  request: Request;
  env: SeoEdgeEnv;
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url);
  const rawPath = url.searchParams.get('path') || '/';
  const result = await resolvePublicSeoPageResponse(rawPath, context.env);

  if (result.status === 404) {
    return new Response(JSON.stringify(result.payload), {
      status: 404,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=60'
      }
    });
  }

  return new Response(JSON.stringify(result.payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=3600'
    }
  });
}
