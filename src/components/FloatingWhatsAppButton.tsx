import React from 'react';
import { LEGAL_IDENTITY } from './LegalIdentityStrip';

export interface FloatingWhatsAppButtonProps {
  hidden?: boolean;
}

/**
 * Tombol ikon WhatsApp melayang di pojok kanan bawah dengan palet resmi
 * Deep Navy -> Royal Navy (#0F172A -> #1E3A8A), ikon putih bersih (#FFFFFF),
 * dan aksen halus Gold Amber (#F59E0B). SVG vektor inline ringan (0 dependensi).
 */
export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  hidden = false
}) => {
  if (hidden) return null;

  return (
    <a
      href={LEGAL_IDENTITY.waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa-btn floating-wa-btn--brand-navy"
      aria-label={`Chat WhatsApp ${LEGAL_IDENTITY.name} di ${LEGAL_IDENTITY.waDisplay}`}
      title={`WhatsApp ${LEGAL_IDENTITY.name} (${LEGAL_IDENTITY.waDisplay})`}
      data-testid="floating-wa-btn"
      data-theme="navy-gold"
    >
      <span className="floating-wa-accent-dot" aria-hidden="true" />
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M12.04 2.4c-5.26 0-9.52 4.26-9.52 9.51 0 1.68.44 3.31 1.27 4.75L2.45 21.55l5.03-1.32a9.48 9.48 0 0 0 4.56 1.16h.01c5.25 0 9.51-4.26 9.51-9.51 0-2.54-.99-4.93-2.79-6.72a9.46 9.46 0 0 0-6.73-2.76Z"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M17.28 14.32c-.29-.14-1.7-.84-1.96-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.91 1.12-.17.19-.34.21-.62.07-.29-.14-1.22-.45-2.32-1.43-.86-.76-1.44-1.71-1.6-1.99-.17-.29-.02-.44.12-.58.13-.13.29-.34.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.56-.88-2.13-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.4s1.03 2.79 1.17 2.98c.14.19 2.02 3.09 4.9 4.33.68.29 1.22.47 1.63.6.69.22 1.31.19 1.8.11.55-.08 1.7-.7 1.94-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.33Z"
          fill="#FFFFFF"
        />
      </svg>
    </a>
  );
};

export default FloatingWhatsAppButton;
