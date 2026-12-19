import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Clock3,
  FileText,
  HelpCircle,
  Info,
  Laptop,
  Maximize2,
  PauseCircle,
  ShieldCheck,
  Trophy,
  X
} from 'lucide-react';
import {
  getOrderedSimulationPackages,
  getPackagePracticeMeta
} from '../data/memberPracticeBanks';
import { getExamCardDetailMeta } from '../utils/examDetailMeta';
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
      className="member-section-shell simulasi-portal-shell"
      data-testid="member-simulasi-view"
      aria-label={`Daftar Simulasi ${meta.packageTitle}`}
    >
      <header className="simulasi-portal-header">
        <div className="simulasi-portal-title-group">
          <div className="simulasi-portal-heading-row">
            <Laptop size={26} strokeWidth={2} className="simulasi-portal-icon" aria-hidden="true" />
            <h2 className="simulasi-portal-title">Daftar Simulasi</h2>
          </div>
          <p className="simulasi-portal-subtitle">
            Silakan pilih menu Simulasi Ujian yang tersedia untuk {meta.packageTitle}.
          </p>
        </div>

        <div className="member-section-header-actions">
          {isAdmin && allSalesPackages.length > 1 && (
            <label className="member-admin-select-wrap">
              <span className="sr-only">Pratinjau Paket Tryout</span>
              <select
                className="member-admin-select"
                value={effectivePackage?.id || ''}
                onChange={e => setAdminPreviewPkgId(e.target.value)}
                aria-label="Pratinjau paket tryout"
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
            aria-label="Info Tryout & Passing Grade"
            title="Info Tryout & Passing Grade"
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

      <div className="simulasi-clean-grid">
        {orderedSimulations.length === 0 && (
          <div className="simulasi-empty-box" data-testid="simulasi-empty-state">
            <p>Belum ada modul simulasi yang terhubung ke paket bidang ini.</p>
          </div>
        )}
        {orderedSimulations.map(pkg => {
          const detail = getExamCardDetailMeta(pkg);
          return (
            <article
              key={pkg.id}
              className="simulasi-clean-card"
              data-testid={`simulasi-card-${pkg.id}`}
            >
              <div className="simulasi-card-doc-badge" aria-hidden="true">
                <FileText size={22} strokeWidth={2} />
              </div>

              <h3 className="simulasi-clean-card-title">{pkg.title}</h3>
              <p className="simulasi-clean-card-label">Detail Simulasi :</p>

              <ul className="simulasi-clean-meta-list">
                <li>
                  <Clock3 size={16} className="sim-ic-amber" aria-hidden="true" />
                  <span className="tabular-num">Durasi: {detail.durationLabel}</span>
                </li>
                <li>
                  <CalendarDays size={16} className="sim-ic-cyan" aria-hidden="true" />
                  <span className="tabular-num">
                    Tanggal Tersedia: {detail.availableDatesLabel}
                  </span>
                </li>
                <li>
                  <HelpCircle size={16} className="sim-ic-emerald" aria-hidden="true" />
                  <span className="tabular-num">
                    Total Soal: {detail.totalQuestionsShort}
                  </span>
                </li>
                <li>
                  <Trophy size={16} className="sim-ic-gold" aria-hidden="true" />
                  <span className="tabular-num">
                    Passing Grade: {detail.passingGradeLabel}
                  </span>
                </li>
              </ul>

              <div className="simulasi-clean-card-footer">
                <button
                  type="button"
                  className="simulasi-detail-cta-btn"
                  disabled={busy}
                  onClick={() => onStartPackage(pkg)}
                  data-testid={`start-simulasi-${pkg.id}`}
                >
                  <Info size={16} aria-hidden="true" />
                  <span>Lihat Detail &amp; Mulai Ujian</span>
                </button>
              </div>
            </article>
          );
        })}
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
              <h3 id="simulasi-info-title">Info Tryout &amp; Passing Grade</h3>
              <button
                type="button"
                className="icon"
                aria-label="Tutup info tryout"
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
                    begitu tryout dimulai.
                  </span>
                </div>
              </div>

              <div className="member-readiness-item">
                <PauseCircle size={17} aria-hidden="true" />
                <div>
                  <strong>Jeda &amp; Lanjut Otomatis</strong>
                  <span>
                    Waktu ujian tersinkron timestamp server dan tahan refresh
                    tab. Jawaban tersimpan otomatis hingga sesi selesai.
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
