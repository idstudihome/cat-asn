import React from 'react';
import { ArrowRight, CheckCircle2, Clock3, Lock } from 'lucide-react';
import { formatRupiah } from '../engine/localCatStorage';
import type { SalesPackage2027 } from '../types';

export interface MemberPackageCatalogProps {
  packages: SalesPackage2027[];
  verifiedPackageIds: string[];
  pendingPackageIds?: string[];
  onOrderPackage: (pkgId: string) => void;
  onOpenActivePackage?: (pkgId: string) => void;
  heading?: string;
  subheading?: string;
}

function getTrackShortLabel(trackType?: SalesPackage2027['trackType']): string {
  switch (trackType) {
    case 'cpns_teknis':
      return 'CPNS';
    case 'pppk_guru_bidang':
      return 'Guru';
    case 'pppk_nakes':
      return 'Nakes';
    case 'non_guru':
      return 'Teknis';
    case 'ukom_nakes':
      return 'UKOM';
    case 'kedinasan':
      return 'Kedinasan';
    default:
      return 'CAT ASN';
  }
}

function computeDiscountPct(original: number, discount: number): number {
  if (!Number.isFinite(original) || original <= 0 || discount >= original) return 0;
  return Math.round(((original - discount) / original) * 100);
}

const MemberPackageCatalog: React.FC<MemberPackageCatalogProps> = ({
  packages,
  verifiedPackageIds,
  pendingPackageIds = [],
  onOrderPackage,
  onOpenActivePackage,
  heading = 'Paket Belajar Lainnya',
  subheading = 'Mau tambah persiapan formasi lain? Pesan langsung di sini — paket baru otomatis terbuka setelah dikonfirmasi Admin.'
}) => {
  if (!packages.length) return null;

  const verifiedSet = new Set(verifiedPackageIds);
  const pendingSet = new Set(pendingPackageIds);

  return (
    <section
      className="member-catalog-section"
      data-testid="member-package-catalog"
      aria-label={heading}
    >
      <div className="member-catalog-head">
        <div>
          <h2>{heading}</h2>
          <p>{subheading}</p>
        </div>
        <span className="member-catalog-count tabular-nums">
          {packages.length} paket
        </span>
      </div>

      <div className="member-catalog-grid">
        {packages.map(pkg => {
          const isOwned = verifiedSet.has(pkg.id);
          const isPending = !isOwned && pendingSet.has(pkg.id);
          const savePct = computeDiscountPct(pkg.originalPrice, pkg.discountPrice);
          const shortTrack = getTrackShortLabel(pkg.trackType);

          return (
            <article
              key={pkg.id}
              className={`member-catalog-card${isOwned ? ' is-owned' : isPending ? ' is-pending' : ''}`}
              data-testid={`member-catalog-card-${pkg.id}`}
            >
              <div className="member-catalog-card-top">
                <span className="member-catalog-track">{shortTrack}</span>
                {isOwned ? (
                  <span className="member-catalog-status is-owned">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    Aktif
                  </span>
                ) : isPending ? (
                  <span className="member-catalog-status is-pending">
                    <Clock3 size={13} aria-hidden="true" />
                    Menunggu Admin
                  </span>
                ) : savePct > 0 ? (
                  <span className="member-catalog-save tabular-nums">
                    Hemat {savePct}%
                  </span>
                ) : null}
              </div>

              <div className="member-catalog-copy">
                <h3>{pkg.title}</h3>
                <p>{pkg.cardSummary || pkg.subtitle}</p>
              </div>

              <div className="member-catalog-footer">
                <div className="member-catalog-price tabular-nums">
                  <strong>{formatRupiah(pkg.discountPrice)}</strong>
                  {pkg.originalPrice > pkg.discountPrice && (
                    <del>{formatRupiah(pkg.originalPrice)}</del>
                  )}
                </div>

                {isOwned ? (
                  <button
                    type="button"
                    className="member-catalog-btn is-owned"
                    onClick={() => onOpenActivePackage?.(pkg.id)}
                    data-testid={`member-catalog-action-${pkg.id}`}
                  >
                    <span>Buka</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                ) : isPending ? (
                  <button
                    type="button"
                    className="member-catalog-btn is-pending"
                    onClick={() => onOrderPackage(pkg.id)}
                    data-testid={`member-catalog-action-${pkg.id}`}
                  >
                    <Lock size={13} aria-hidden="true" />
                    <span>Terkunci</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="member-catalog-btn is-buy"
                    onClick={() => onOrderPackage(pkg.id)}
                    data-testid={`member-catalog-action-${pkg.id}`}
                  >
                    <span>Pesan Paket</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default MemberPackageCatalog;
