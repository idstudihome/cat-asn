import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export interface BackToTopButtonProps {
  hidden?: boolean;
  /** Jarak maksimal dari dasar halaman (px) agar tombol muncul halus */
  bottomOffset?: number;
  /** Jarak scroll minimal dari atas (px) agar tombol tidak muncul di halaman pendek */
  minScrollTop?: number;
}

const BackToTopButton: React.FC<BackToTopButtonProps> = ({
  hidden = false,
  bottomOffset = 480,
  minScrollTop = 260
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hidden) {
      setVisible(false);
      return;
    }

    const updateVisibility = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const viewportH =
        window.innerHeight || document.documentElement.clientHeight || 0;
      const docH = Math.max(
        document.documentElement.scrollHeight || 0,
        document.body?.scrollHeight || 0
      );
      const canScrollEnough = docH > viewportH + 180;
      const distanceFromBottom = Math.max(0, docH - (scrollY + viewportH));
      setVisible(
        canScrollEnough &&
          scrollY >= minScrollTop &&
          distanceFromBottom <= bottomOffset
      );
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [hidden, bottomOffset, minScrollTop]);

  if (hidden) return null;

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  };

  return (
    <button
      type="button"
      className={`back-to-top-glass${visible ? ' is-visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Kembali ke atas"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      title="Kembali ke atas"
      data-testid="back-to-top-btn"
    >
      <ArrowUp size={18} strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
};

export default BackToTopButton;
