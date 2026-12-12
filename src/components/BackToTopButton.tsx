import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export interface BackToTopButtonProps {
  hidden?: boolean;
  threshold?: number;
}

const BackToTopButton: React.FC<BackToTopButtonProps> = ({
  hidden = false,
  threshold = 260
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hidden) {
      setVisible(false);
      return;
    }

    const handleScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setVisible(y > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hidden, threshold]);

  if (hidden || !visible) return null;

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
      className="back-to-top-glass"
      onClick={scrollToTop}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      data-testid="back-to-top-btn"
    >
      <ArrowUp size={18} strokeWidth={2.2} aria-hidden="true" />
    </button>
  );
};

export default BackToTopButton;
