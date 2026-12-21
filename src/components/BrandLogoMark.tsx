import React from 'react';

export interface BrandLogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * Logo resmi "CAT — Cetak ASN Terbaik" (vektor murni tajam di semua resolusi).
 */
export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  size = 32,
  className = ''
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    width={size}
    height={size}
    fill="none"
    role="img"
    aria-label="Logo CAT Cetak ASN Terbaik"
    className={className}
  >
    <rect
      x="6"
      y="6"
      width="244"
      height="244"
      rx="50"
      fill="#0F294A"
      stroke="#FFFFFF"
      strokeWidth="12"
    />
    <path
      d="M172.53 82.50A68 68 0 1 0 172.53 173.50L145.78 149.41A32 32 0 1 1 145.78 106.59Z"
      fill="#FFFFFF"
    />
    <circle cx="176" cy="128" r="19" fill="#F59E0B" />
  </svg>
);

export default BrandLogoMark;
