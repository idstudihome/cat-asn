import React from 'react';
import BrandLogoMark from './BrandLogoMark';

export interface AnimatedBrandWordmarkProps {
  variant?: 'hero' | 'header' | 'footer' | 'modal';
  tone?: 'dark' | 'light';
  iconSize?: number;
  className?: string;
}

/**
 * Wordmark animasi ringan & transparan "CAT — Cetak ASN Terbaik"
 * dengan ikon vektor resmi, kata masuk bertahap, kilau lembut,
 * serta gerak melebar-menyusut halus (GPU-composited).
 */
export const AnimatedBrandWordmark: React.FC<AnimatedBrandWordmarkProps> = ({
  variant = 'hero',
  tone = 'dark',
  iconSize = 34,
  className = ''
}) => {
  return (
    <div
      className={`abw-root abw-variant-${variant} abw-tone-${tone}${className ? ` ${className}` : ''}`}
      aria-label="CAT Cetak ASN Terbaik"
    >
      <div className="abw-stage" aria-hidden="true">
        <span className="abw-icon-stage">
          <BrandLogoMark size={iconSize} className="abw-logo-svg" />
        </span>
        <span className="abw-wordmark">
          <span className="abw-word abw-w1">Cetak</span>
          <span className="abw-word abw-w2">ASN</span>
          <span className="abw-word abw-w3">
            Terba
            <span className="abw-i-anchor">
              &#x0131;
              <span className="abw-i-dot" />
            </span>
            k
          </span>
        </span>
      </div>
    </div>
  );
};

export default AnimatedBrandWordmark;
