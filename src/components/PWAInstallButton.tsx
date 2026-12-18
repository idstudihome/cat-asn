import React, { useEffect, useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export interface PWAInstallButtonProps {
  compact?: boolean;
  iconOnly?: boolean;
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
  iconOnly,
  className = ''
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const renderIconOnly = iconOnly ?? compact;

  useEffect(() => {
    if (!showIOSGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIOSGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`pwa-install-btn ${compact ? 'is-compact' : ''} ${renderIconOnly ? 'is-icon-only' : ''} ${className}`.trim()}
        aria-label="Pasang aplikasi CAT Siap ASN di perangkat"
        title="Pasang Aplikasi"
        data-testid="pwa-install-btn"
      >
        <Download size={renderIconOnly ? 17 : 15} aria-hidden="true" />
        {!renderIconOnly && (
          <span>{compact ? 'Pasang App' : 'Pasang Aplikasi'}</span>
        )}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`pwa-install-btn is-ios ${compact ? 'is-compact' : ''} ${renderIconOnly ? 'is-icon-only' : ''} ${className}`.trim()}
          aria-label="Panduan pasang aplikasi di iPhone atau iPad"
          title="Pasang di iPhone/iPad"
          data-testid="pwa-ios-install-btn"
        >
          <Smartphone size={renderIconOnly ? 17 : 15} aria-hidden="true" />
          {!renderIconOnly && (
            <span>{compact ? 'Pasang iOS' : 'Pasang di iPhone/iPad'}</span>
          )}
        </button>

        {showIOSGuide && (
          <div
            className="pwa-ios-modal-backdrop"
            role="presentation"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="pwa-ios-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="pwa-ios-guide-title"
              data-testid="pwa-ios-guide-dialog"
              onClick={e => e.stopPropagation()}
            >
              <div className="pwa-ios-modal-head">
                <h3 id="pwa-ios-guide-title">Pasang CAT Siap ASN di iOS</h3>
                <button
                  type="button"
                  className="icon"
                  aria-label="Tutup panduan pasang iOS"
                  onClick={() => setShowIOSGuide(false)}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <ol className="pwa-ios-steps">
                <li>
                  Ketuk tombol <Share size={14} aria-hidden="true" />{' '}
                  <strong>Bagikan (Share)</strong> pada bilah Safari.
                </li>
                <li>
                  Gulir ke bawah lalu pilih{' '}
                  <strong>Tambahkan ke Layar Utama (Add to Home Screen)</strong>.
                </li>
                <li>
                  Ketuk <strong>Tambah</strong> agar CAT Siap ASN terbuka layar
                  penuh seperti aplikasi native.
                </li>
              </ol>
              <button
                type="button"
                className="btn wide"
                onClick={() => setShowIOSGuide(false)}
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export default PWAInstallButton;
