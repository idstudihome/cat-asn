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

      // Register Cloudflare-safe Network-First Service Worker on secure origins & localhost
      const isSecureOrigin =
        window.location.protocol === 'https:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';
      if (isSecureOrigin) {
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
