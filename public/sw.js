const CACHE = 'cat-shell-v2';
const PRECACHE_ASSETS = ['/offline.html', '/icon.svg', '/favicon.ico'];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(cache =>
      Promise.allSettled(
        PRECACHE_ASSETS.map(url =>
          fetch(new Request(url, { cache: 'reload' }))
            .then(res => (res.ok ? cache.put(url, res) : undefined))
            .catch(() => undefined)
        )
      )
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(k => k.startsWith('cat-shell-') && k !== CACHE)
            .map(k => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function fetchWithRetry(request) {
  try {
    return await fetch(request);
  } catch (firstErr) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return fetch(request).catch(() => {
      throw firstErr;
    });
  }
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (url.pathname === '/favicon.ico' || url.pathname === '/icon.svg') {
    event.respondWith(
      caches.match(url.pathname).then(
        cached =>
          cached ||
          fetch(event.request)
            .then(res => {
              if (res.ok) {
                const clone = res.clone();
                caches.open(CACHE).then(c => c.put(url.pathname, clone)).catch(() => {});
              }
              return res;
            })
            .catch(() => new Response(null, { status: 204 }))
      )
    );
    return;
  }

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetchWithRetry(event.request)
        .then(res => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE).then(c => c.put('/', clone)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cachedShell = await caches.match('/');
          if (cachedShell) return cachedShell;
          const offlinePage = await caches.match('/offline.html');
          return (
            offlinePage ||
            new Response('Koneksi sedang tidak stabil. Muat ulang halaman.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            })
          );
        })
    );
  }
});
