// CAT Siap ASN — Cloudflare Pages Safe Service Worker (v5)
// Design goals:
// 1. NEVER hijack HTML navigations or trap users on a dead-end offline screen.
// 2. Spec-compliant Network-First navigation using fetch(request.url, { cache: 'no-cache' })
//    so Chromium/Safari never throw TypeError on Request(navigateRequest, init).
// 3. NEVER cache or intercept Supabase/API/auth/cross-origin requests.
// 4. Preserve /favicon.ico, manifest, and hashed /assets/* with clean legacy cache purge.

const CACHE_VERSION = 'v8';
const SHELL_CACHE = `cat-app-shell-${CACHE_VERSION}`;
const ASSETS_CACHE = `cat-app-assets-${CACHE_VERSION}`;
const STATIC_CACHE = `cat-app-static-${CACHE_VERSION}`;

const ALLOWED_CACHES = new Set([SHELL_CACHE, ASSETS_CACHE, STATIC_CACHE]);
const STATIC_PRECACHE = [
  '/manifest.webmanifest',
  '/favicon.ico',
  '/icon.svg',
  '/icon-192.png',
  '/icon-512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png'
];

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then(cache =>
        Promise.allSettled(
          STATIC_PRECACHE.map(url =>
            cache.add(new Request(url, { cache: 'no-cache' }))
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key => !ALLOWED_CACHES.has(key))
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isBypassedUrl(url) {
  if (url.origin !== self.location.origin) return true;
  if (url.searchParams.has('__aistudio_auth_token')) return true;
  if (/(^|\.)(ais-dev-|ais-pre-).*\.run\.app$/i.test(url.hostname)) return true;
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/functions/') ||
    url.pathname.startsWith('/rest/') ||
    url.pathname.startsWith('/auth/') ||
    url.pathname === '/sw.js'
  ) {
    return true;
  }
  return false;
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (isBypassedUrl(url)) return;

  // 1. HTML Navigations: STRICT Network-First (spec-compliant URL fetch avoids navigate-mode TypeError)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request.url, {
        cache: 'no-cache',
        credentials: 'same-origin',
        redirect: 'follow'
      })
        .then(response => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            event.waitUntil(
              caches.open(SHELL_CACHE).then(cache => cache.put('/', copy))
            );
          }
          return response;
        })
        .catch(async () => {
          const shellMatch =
            (await caches.match('/', { cacheName: SHELL_CACHE })) ||
            (await caches.match('/', { cacheName: STATIC_CACHE }));
          if (shellMatch) return shellMatch;
          return new Response(
            '<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CAT Siap ASN</title><body style="font-family:system-ui,sans-serif;padding:24px;color:#0b1330;background:#eef2fa"><h1>Koneksi internet sedang terputus</h1><p>Hubungkan kembali internet lalu muat ulang halaman ini. Jawaban simulasi yang sudah disimpan tetap aman di perangkat Anda.</p><button onclick="location.reload()" style="padding:12px 18px;border:0;border-radius:10px;background:#0a193d;color:#fff;font-weight:600">Muat Ulang</button></body></html>',
            {
              status: 200,
              headers: { 'Content-Type': 'text/html; charset=utf-8' }
            }
          );
        })
    );
    return;
  }

  // 2. Vite Hashed Immutable Assets (/assets/*): Cache-First with network fill
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.open(ASSETS_CACHE).then(async cache => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response && response.ok && response.type === 'basic') {
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      })
    );
    return;
  }

  // 3. Icons & Manifest: Stale-While-Revalidate
  if (
    url.pathname === '/manifest.webmanifest' ||
    url.pathname === '/favicon.ico' ||
    url.pathname === '/icon.svg' ||
    url.pathname === '/apple-touch-icon.png' ||
    url.pathname.startsWith('/icon-') ||
    url.pathname.startsWith('/pwa-')
  ) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async cache => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then(response => {
            if (response && response.ok && response.type === 'basic') {
              cache.put(request, response.clone()).catch(() => {});
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkPromise;
      })
    );
  }
});
