import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import './style.css';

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

      // Purge legacy cat-shell-* caches that previously caused offline screen traps
      if ('caches' in window) {
        caches
          .keys()
          .then(keys => {
            keys
              .filter(k => k.startsWith('cat-shell-'))
              .forEach(k => {
                void caches.delete(k).catch(() => {});
              });
          })
          .catch(() => {});
      }

      // Register Cloudflare-safe Network-First Service Worker on production HTTPS origins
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
