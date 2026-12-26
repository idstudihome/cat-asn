// CAT Siap ASN — Hardened Cloudflare Pages Service Worker (v10)
// Design goals:
// 1. NEVER cache HTML documents (/, /index.html, or navigation responses) so stale
//    references to deleted /assets/index-OLDHASH.js bundles can NEVER be served after deploy.
// 2. Bypass /assets/*, scripts, styles, workers, fonts, documents, SEO/redirect/metadata routes,
//    and non-root trailing-slash URLs natively without event.respondWith().
// 3. Delete all legacy caches (v1..v9, shell, assets) on activate with skipWaiting + clients.claim.
// 4. NEVER fall back to /index.html (text/html) for any non-document request.
// 5. Cache only safe icon/manifest static files using Stale-While-Revalidate with MIME guards.

const CACHE_VERSION = 'v10';
const STATIC_CACHE = `cat-app-static-${CACHE_VERSION}`;

const ALLOWED_CACHES = new Set([STATIC_CACHE]);
const STATIC_PRECACHE = [
  '/manifest.webmanifest',
  '/favicon.ico',
  '/icon.svg',
  '/icon-192.png',
  '/icon-512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png'
];

const BYPASSED_DESTINATIONS = new Set([
  'document',
  'script',
  'style',
  'worker',
  'font'
]);

const BYPASSED_EXT_RE = /\.(js|mjs|cjs|css|wasm|map|woff|woff2|ttf|eot)$/i;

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

  const lowerPath = url.pathname.toLowerCase();

  // Bypass non-root trailing-slash URLs so browser handles HTTP 301 natively
  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    return true;
  }

  // Bypass ALL hashed bundles, scripts, styles, fonts, workers, APIs, auth, SW, and SEO routes
  if (
    lowerPath.startsWith('/assets/') ||
    lowerPath.startsWith('/api/') ||
    lowerPath.startsWith('/functions/') ||
    lowerPath.startsWith('/rest/') ||
    lowerPath.startsWith('/auth/') ||
    lowerPath === '/sw.js' ||
    lowerPath === '/asset-recovery.js' ||
    lowerPath === '/' ||
    lowerPath === '/index.html' ||
    BYPASSED_EXT_RE.test(lowerPath) ||
    lowerPath === '/kisi-kisi' ||
    lowerPath.startsWith('/kisi-kisi/') ||
    lowerPath === '/paket' ||
    lowerPath.startsWith('/paket/') ||
    lowerPath === '/soal' ||
    lowerPath.startsWith('/soal/') ||
    lowerPath.startsWith('/sitemap') ||
    lowerPath.startsWith('/feed-soal') ||
    lowerPath.startsWith('/llms') ||
    lowerPath === '/robots.txt' ||
    lowerPath === '/indexnow-key.txt'
  ) {
    return true;
  }
  return false;
}

function isSafeIconOrManifestPath(pathname) {
  const lower = pathname.toLowerCase();
  return (
    lower === '/manifest.webmanifest' ||
    lower === '/favicon.ico' ||
    lower === '/favicon.svg' ||
    lower === '/icon.svg' ||
    lower === '/apple-touch-icon.png' ||
    lower.startsWith('/favicon-') ||
    lower.startsWith('/icon-') ||
    lower.startsWith('/pwa-')
  );
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  // NEVER intercept HTML navigations, scripts, styles, workers, or fonts
  if (request.mode === 'navigate') return;
  if (request.destination && BYPASSED_DESTINATIONS.has(request.destination)) return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (isBypassedUrl(url)) return;

  // Cache ONLY safe static icons & manifest (Stale-While-Revalidate, zero HTML fallback)
  if (isSafeIconOrManifestPath(url.pathname)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async cache => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request, { redirect: 'manual' })
          .then(response => {
            if (!response) return cached || Response.error();
            if (
              response.type === 'opaqueredirect' ||
              (response.status >= 300 && response.status < 400) ||
              response.redirected
            ) {
              return response;
            }
            const ct = (
              (response.headers && response.headers.get && response.headers.get('content-type')) ||
              ''
            ).toLowerCase();
            if (response.ok && response.type === 'basic' && !ct.includes('text/html')) {
              cache.put(request, response.clone()).catch(() => {});
            }
            return response;
          })
          .catch(() => cached || Response.error());
        return cached || networkPromise;
      })
    );
  }
});
