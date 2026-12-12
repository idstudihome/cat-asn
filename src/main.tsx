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
      const isTopLevel = window.self === window.top;
      if (import.meta.env.PROD && window.isSecureContext && isTopLevel) {
        navigator.serviceWorker
          .register('/sw.js', { updateViaCache: 'none' })
          .then(reg => {
            void reg.update().catch(() => {});
          })
          .catch(() => {});
      } else if (!import.meta.env.PROD) {
        navigator.serviceWorker
          .getRegistrations()
          .then(regs => {
            regs.forEach(reg => {
              void reg.unregister().catch(() => {});
            });
          })
          .catch(() => {});
      }
    } catch {
      // Ignore cross-origin iframe / restricted storage access errors
    }
  });
}
