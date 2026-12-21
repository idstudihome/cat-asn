import React, { useState } from 'react';
import type { SalesPackage2027 } from '../types';

type SalesTrackType = SalesPackage2027['trackType'];

export interface PackageCardBannerProps {
  trackType: SalesTrackType;
  title: string;
  savePct?: number;
  pkgId?: string;
}

interface TrackBannerSpec {
  accentLine1: string;
  accentLine2: string;
  whiteSubtitle: string;
  subCaption: string;
  bannerSrc: string;
  bannerAlt: string;
  initials: string;
}

const TRACK_BANNER_SPECS: Record<SalesTrackType, TrackBannerSpec> = {
  pppk_guru_bidang: {
    accentLine1: 'Paket PPPK Guru',
    accentLine2: '& Kasus Kelas SJT',
    whiteSubtitle: '145 Soal CAT BKN.',
    subCaption: 'Timer 2 Tahap · Bobot 1–5',
    bannerSrc: '/images/paket-guru.webp',
    bannerAlt: 'Pendidik mengenakan seragam KORPRI dengan laptop tryout CAT PPPK Guru',
    initials: 'GR'
  },
  pppk_nakes: {
    accentLine1: 'Paket PPPK & PNS',
    accentLine2: 'Tenaga Kesehatan',
    whiteSubtitle: 'Kasus Klinis & Triase.',
    subCaption: '145 Soal Faskes · 130 Menit',
    bannerSrc: '/images/paket-nakes.webp',
    bannerAlt: 'Tenaga kesehatan mengenakan jas putih medis dan stetoskop dengan laptop latihan CAT',
    initials: 'NK'
  },
  non_guru: {
    accentLine1: 'Paket Non-Guru',
    accentLine2: 'PPPK & Teknis Umum',
    whiteSubtitle: 'SMA, D3 & S1 Semua Jurusan.',
    subCaption: '145 Soal Layanan · 130 Menit',
    bannerSrc: '/images/paket-nonguru.webp',
    bannerAlt: 'Aparatur formasi operasional mengenakan seragam PDH khaki di depan laptop CAT',
    initials: 'NG'
  },
  cpns_teknis: {
    accentLine1: 'Paket CPNS SKD',
    accentLine2: '& Bidang Teknis',
    whiteSubtitle: 'TWK, TIU, TKP & SKB.',
    subCaption: '110 Soal SKD · 100 Menit',
    bannerSrc: '/images/paket-cpns.webp',
    bannerAlt: 'Pelamar CPNS mengenakan kemeja putih dan dasi dengan laptop tryout SKD',
    initials: 'CP'
  },
  ukom_nakes: {
    accentLine1: 'UKOM Nakes CBT',
    accentLine2: 'Exit Exam STR',
    whiteSubtitle: '180 Vignette · Pace 1m/Soal.',
    subCaption: 'Ners · Perawat · Bidan · Apoteker',
    bannerSrc: '/images/paket-nakes.webp',
    bannerAlt: 'Simulasi CBT UKOM Tenaga Kesehatan untuk persiapan exit exam wajib STR',
    initials: 'UK'
  },
  kedinasan: {
    accentLine1: 'Sekolah Kedinasan',
    accentLine2: 'SKD TKP 156',
    whiteSubtitle: 'STAN, IPDN, STIS & Kemenhub.',
    subCaption: '110 Soal SKD · PG 65 / 80 / 156',
    bannerSrc: '/images/paket-cpns.webp',
    bannerAlt: 'Persiapan SKD Sekolah Kedinasan 2027 dengan ambang batas TKP 156',
    initials: 'KD'
  }
};

export const PackageCardBanner: React.FC<PackageCardBannerProps> = ({
  trackType,
  title,
  savePct,
  pkgId
}) => {
  const spec = TRACK_BANNER_SPECS[trackType] || TRACK_BANNER_SPECS.non_guru;
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`wc-pkg-banner wc-pkg-banner-${trackType}`}
      data-testid={`pkg-banner-${trackType}`}
    >
      {/* Full-bleed edge-to-edge top & side professional product image (distinct character per package) */}
      {!imgError ? (
        <img
          src={spec.bannerSrc}
          alt={spec.bannerAlt || title}
          className="wc-pkg-banner-full-img"
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="wc-pkg-banner-fallback-bg" aria-hidden="true">
          <span>{spec.initials}</span>
        </div>
      )}

      {/* Subtle directional navy readability scrim only on left text zone */}
      <div className="wc-pkg-banner-scrim" aria-hidden="true" />

      {/* Crisp Corner Discount Overlay Above Banner Photo */}
      {typeof savePct === 'number' && savePct > 0 && (
        <div className="wc-pkg-banner-save-corner">
          <span
            className="wc-pkg-save-badge wc-save-motion tabular-num"
            data-testid={pkgId ? `pkg-save-${pkgId}` : undefined}
          >
            Hemat {savePct}%
          </span>
        </div>
      )}

      {/* Crisp Left Two-Tone Typography (Amber Gold + White, Zero 'Resmi') */}
      <div className="wc-pkg-banner-copy">
        <div className="wc-pkg-banner-headline" aria-hidden="true">
          <span>{spec.accentLine1}</span>
          <span>{spec.accentLine2}</span>
        </div>
        <p className="wc-pkg-banner-sub">{spec.whiteSubtitle}</p>
        <span className="wc-pkg-banner-caption tabular-num">{spec.subCaption}</span>
      </div>
    </div>
  );
};

export default PackageCardBanner;
