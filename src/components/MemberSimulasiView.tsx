import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Clock3,
  FileCheck2,
  Info,
  Maximize2,
  PauseCircle,
  Play,
  ShieldCheck,
  Target,
  X
} from 'lucide-react';
import {
  getOrderedSimulationPackages,
  getPackagePracticeMeta
} from '../data/memberPracticeBanks';
import type { Package, SalesPackage2027 } from '../types';

export interface MemberSimulasiViewProps {
  orderedPackage: SalesPackage2027 | undefined;
  allSalesPackages?: SalesPackage2027[];
  isAdmin?: boolean;
  packages: Package[];
  busy: boolean;
  onStartPackage: (pkg: Package) => void;
  onGoLatihan: () => void;
}

const formatDurationLabel = (seconds: number): string => {
  const mins = Math.max(1, Math.round(seconds / 60));
  return `${mins} menit`;
};

const MemberSimulasiView: React.FC<MemberSimulasiViewProps> = ({
  orderedPackage,
  allSalesPackages = [],
  isAdmin = false,
  packages,
  busy,
  onStartPackage,
  onGoLatihan
}) => {
  const [adminPreviewPkgId, setAdminPreviewPkgId] = useState<string>('');
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    if (!infoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInfoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [infoOpen]);

  const effectivePackage = useMemo(() => {
    if (isAdmin && adminPreviewPkgId) {
      return (
        allSalesPackages.find(p => p.id === adminPreviewPkgId) || orderedPackage
      );
    }
    return orderedPackage;
  }, [isAdmin, adminPreviewPkgId, allSalesPackages, orderedPackage]);

  const meta = useMemo(
    () => getPackagePracticeMeta(effectivePackage),
    [effectivePackage]
  );

  const orderedSimulations = useMemo(
    () => getOrderedSimulationPackages(effectivePackage, packages),
    [effectivePackage, packages]
  );

  return (
    <section
      className="member-section-shell"
      data-testid="member-simulasi-view"
      aria-label="Menu Simulasi CAT BKN 2027"
    >
      <header className="member-section-header member-section-header-compact">
        <div className="member-section-header-copy">
          <h2 className="member-page-title">{meta.packageTitle}</h2>
        </div>

        <div className="member-section-header-actions">
          {isAdmin && allSalesPackages.length > 1 && (
            <label className="member-admin-select-wrap">
              <span className="sr-only">Pratinjau Paket Simulasi</span>
              <select
                className="member-admin-select"
                value={effectivePackage?.id || ''}
                onChange={e => setAdminPreviewPkgId(e.target.value)}
                aria-label="Pratinjau paket simulasi"
              >
                {allSalesPackages.map(sp => (
                  <option key={sp.id} value={sp.id}>
                    {sp.title}
                  </option>
                ))}
              </select>
            </label>
          )}

          <button
            type="button"
            className="member-icon-only-btn"
            onClick={() => setInfoOpen(true)}
            aria-label="Info Simulasi & Passing Grade"
            title="Info Simulasi & Passing Grade"
            data-testid="simulasi-info-popup-btn"
          >
            <Info size={18} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="member-ghost-btn"
            onClick={onGoLatihan}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>Latihan</span>
          </button>
        </div>
      </header>

      <div className="member-simulasi-grid">
        {orderedSimulations.map((pkg, idx) => (
          <article
            key={pkg.id}
            className="member-simulasi-card"
            data-testid={`simulasi-card-${pkg.id}`}
          >
            <div className="member-simulasi-card-top">
              <span className="member-simulasi-index">
                Simulasi {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="member-simulasi-meta-inline">
                <Clock3 size={14} aria-hidden="true" />
                {formatDurationLabel(pkg.duration)} · {pkg.count} soal
              </span>
            </div>

            <h3 className="member-simulasi-card-title">{pkg.title}</h3>

            <dl className="member-simulasi-specs">
              <div>
                <dt>
                  <Target size={13} aria-hidden="true" /> Ambang Batas
                </dt>
                <dd>{pkg.passing_grade_note || 'Standar Resmi BKN 2027'}</dd>
              </div>
              {pkg.premium_highlight && (
                <div>
                  <dt>
                    <FileCheck2 size={13} aria-hidden="true" /> Materi
                  </dt>
                  <dd>{pkg.premium_highlight}</dd>
                </div>
              )}
            </dl>

            <div className="member-simulasi-card-footer">
              <button
                type="button"
                className="member-primary-btn"
                disabled={busy}
                onClick={() => onStartPackage(pkg)}
                data-testid={`start-simulasi-${pkg.id}`}
              >
                <Play size={15} aria-hidden="true" />
                <span>Mulai Simulasi CAT 2027</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {infoOpen && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={() => setInfoOpen(false)}
        >
          <section
            className="modal member-simulasi-info-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="simulasi-info-title"
            data-testid="simulasi-info-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="member-info-modal-head">
              <h3 id="simulasi-info-title">Info Simulasi &amp; Passing Grade</h3>
              <button
                type="button"
                className="icon"
                aria-label="Tutup info simulasi"
                onClick={() => setInfoOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="member-info-modal-list">
              <div className="member-readiness-item">
                <Maximize2 size={17} aria-hidden="true" />
                <div>
                  <strong>Layar Penuh Otomatis</strong>
                  <span>
                    Tampilan otomatis masuk mode fokus penuh tanpa gangguan
                    begitu simulasi dimulai.
                  </span>
                </div>
              </div>

              <div className="member-readiness-item">
                <PauseCircle size={17} aria-hidden="true" />
                <div>
                  <strong>Jeda &amp; Lanjut Otomatis</strong>
                  <span>
                    Jika keluar aplikasi atau berpindah tab, waktu langsung jeda
                    dan kembali ke soal terakhir saat dibuka lagi.
                  </span>
                </div>
              </div>

              <div className="member-readiness-item">
                <ShieldCheck size={17} aria-hidden="true" />
                <div>
                  <strong>Passing Grade 2027</strong>
                  <span>
                    {effectivePackage?.passingGradeSummary ||
                      'Evaluasi otomatis sesuai ambang batas resmi.'}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
};

export default MemberSimulasiView;
