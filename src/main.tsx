import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './style.css';

const ASSET_RELOAD_COOLDOWN_MS = 60_000;
const ASSET_RELOAD_STORAGE_KEY = 'cat_asset_reload_ts';

function tryOneShotAssetReload() {
  try {
    const now = Date.now();
    const prev = Number(window.sessionStorage.getItem(ASSET_RELOAD_STORAGE_KEY) || '0');
    if (prev && now - prev < ASSET_RELOAD_COOLDOWN_MS) return;
    window.sessionStorage.setItem(ASSET_RELOAD_STORAGE_KEY, String(now));
    window.location.reload();
  } catch {
    // Ignore storage access errors in restricted iframes
  }
}

window.addEventListener('vite:preloadError', event => {
  event.preventDefault();
  tryOneShotAssetReload();
});

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    try {
      const host = window.location.hostname || '';
      const isPreviewHost =
        import.meta.env.DEV ||
        /(^|\.)(ais-dev-|ais-pre-).*\.run\.app$/i.test(host) ||
        window.location.search.includes('__aistudio_auth_token');

      if (isPreviewHost) {
        // Avoid double-fetching assets or intercepting authenticated preview URLs
        navigator.serviceWorker
          .getRegistrations()
          .then(regs => {
            regs.forEach(reg => {
              void reg.unregister().catch(() => {});
            });
          })
          .catch(() => {});
        if ('caches' in window) {
          caches
            .keys()
            .then(keys => {
              keys
                .filter(k => k.startsWith('cat-'))
                .forEach(k => {
                  void caches.delete(k).catch(() => {});
                });
            })
            .catch(() => {});
        }
        return;
      }

      // Purge legacy shell/assets caches that could reference deleted bundle hashes
      if ('caches' in window) {
        caches
          .keys()
          .then(keys => {
            keys
              .filter(
                k =>
                  k.startsWith('cat-shell-') ||
                  k.startsWith('cat-app-shell-') ||
                  k.startsWith('cat-app-assets-')
              )
              .forEach(k => {
                void caches.delete(k).catch(() => {});
              });
          })
          .catch(() => {});
      }

      // Register hardened v10 Service Worker on production HTTPS origins (zero reload loops)
      if (window.location.protocol === 'https:') {
        navigator.serviceWorker
          .register('/sw.js', { scope: '/', updateViaCache: 'none' })
          .then(reg => {
            void reg.update().catch(() => {});
          })
          .catch(() => {
            // Gracefully ignore restricted iframe / browser policy rejections
          });
      }
    } catch {
      // Ignore restricted storage access errors
    }
  });
}
