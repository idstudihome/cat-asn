import { isPrivateSeoPath } from '../src/engine/seoCatalog';
import { handleSeoEdgeRequest, type SeoEdgeEnv } from './_lib/seoEdge';

interface PagesMiddlewareContext {
  request: Request;
  env: SeoEdgeEnv & {
    ASSETS?: { fetch: (input: Request | string) => Promise<Response> };
  };
  next: () => Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
}

export async function onRequest(context: PagesMiddlewareContext): Promise<Response> {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Never intercept API endpoints here (they have their own Pages Functions)
  if (pathname.startsWith('/api/')) {
    return next();
  }

  // Enforce X-Robots-Tag: noindex, nofollow on private routes
  if (isPrivateSeoPath(pathname)) {
    const res = await next();
    const headers = new Headers(res.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers
    });
  }

  // Skip static asset bundles quickly
  if (
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/images/') ||
    pathname === '/sw.js' ||
    pathname === '/manifest.webmanifest' ||
    pathname === '/favicon.ico' ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.webp') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('.woff2')
  ) {
    return next();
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

  return next();
}
