import {
  HTML_NO_STORE_CACHE_HEADER,
  isBotProbePath,
  isCriticalMimeAssetPath,
  isPrivateSeoPath,
  isStrictStaticAssetPath
} from '../src/engine/seoCatalog';
import { handleSeoEdgeRequest, type SeoEdgeEnv } from './_lib/seoEdge';

interface PagesMiddlewareContext {
  request: Request;
  env: SeoEdgeEnv & {
    ASSETS?: { fetch: (input: Request | string) => Promise<Response> };
  };
  next: () => Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
}

function buildMissingAssetResponse(): Response {
  return new Response('Asset not found', {
    status: 404,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow'
    }
  });
}

export async function onRequest(context: PagesMiddlewareContext): Promise<Response> {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;
  const indexNowKey = (env.INDEXNOW_KEY || '').trim();

  // Never intercept API endpoints here (they have their own Pages Functions)
  if (pathname.startsWith('/api/')) {
    return next();
  }

  // LAPIS 1: Strict static asset bypass + anti-MIME text/html fallback guard
  if (isStrictStaticAssetPath(pathname, indexNowKey)) {
    const res = await next();
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const isHtmlFallback = contentType.includes('text/html');
    const isCritical = isCriticalMimeAssetPath(pathname, indexNowKey);

    // NEVER allow Cloudflare Pages SPA fallback to return text/html for missing/stale assets
    if (isCritical && (res.status === 404 || isHtmlFallback)) {
      return buildMissingAssetResponse();
    }

    const headers = new Headers(res.headers);
    if (pathname.startsWith('/assets/')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (
      pathname === '/sw.js' ||
      pathname === '/asset-recovery.js' ||
      pathname === '/manifest.webmanifest'
    ) {
      headers.set('Cache-Control', HTML_NO_STORE_CACHE_HEADER);
    }
    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers
    });
  }

  // Fast-reject common bot scanner probes immediately (zero DB hit, zero SPA fallback)
  if (isBotProbePath(pathname)) {
    return new Response('404 Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  }

  // Enforce X-Robots-Tag: noindex, nofollow & anti-stale HTML on private routes
  if (isPrivateSeoPath(pathname)) {
    const res = await next();
    const headers = new Headers(res.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    if ((headers.get('content-type') || '').toLowerCase().includes('text/html')) {
      headers.set('Cache-Control', HTML_NO_STORE_CACHE_HEADER);
    }
    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers
    });
  }

  const seoRes = await handleSeoEdgeRequest(request, env, async () => {
    try {
      const indexUrl = new URL('/index.html', request.url);
      const assetRes = env.ASSETS
        ? await env.ASSETS.fetch(new Request(indexUrl.toString()))
        : await fetch(indexUrl.toString());
      if (assetRes.ok) {
        return await assetRes.text();
      }
    } catch {
      // Fallback handled by injectEdgeSeoIntoHtml
    }
    return '';
  });

  if (seoRes) {
    return seoRes;
  }

  const fallbackRes = await next();
  const fbContentType = (fallbackRes.headers.get('content-type') || '').toLowerCase();
  if (fbContentType.includes('text/html')) {
    const headers = new Headers(fallbackRes.headers);
    headers.set('Cache-Control', HTML_NO_STORE_CACHE_HEADER);
    return new Response(fallbackRes.body, {
      status: fallbackRes.status,
      statusText: fallbackRes.statusText,
      headers
    });
  }
  return fallbackRes;
}
