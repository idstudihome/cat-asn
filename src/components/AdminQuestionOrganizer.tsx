import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FolderKanban,
  Layers,
  Play,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import { PACKAGE_CODES, PACKAGE_CODE_META } from '../engine/packageCatalog';
import {
  buildOrganizerDryRunReport,
  getPackageCodeLabel,
  type OrganizerDryRunSummary
} from '../utils/questionClassifier';
import type { PackageCodeOrUnmapped, Question } from '../types';

export type PackageFilterValue = 'ALL' | PackageCodeOrUnmapped;

export interface AdminQuestionOrganizerProps {
  questions: Question[];
  activePackageFilter: PackageFilterValue;
  onChangePackageFilter: (val: PackageFilterValue) => void;
  onApplyOrganization: (organized: Question[], report: OrganizerDryRunSummary) => Promise<void>;
  onOpenSmartImport: () => void;
}

const BATCH_SIZE = 200;

export const AdminQuestionOrganizer: React.FC<AdminQuestionOrganizerProps> = ({
  questions,
  activePackageFilter,
  onChangePackageFilter,
  onApplyOrganization,
  onOpenSmartImport
}) => {
  const [dryRunReport, setDryRunReport] = useState<OrganizerDryRunSummary | null>(
    null
  );
  const [applying, setApplying] = useState(false);
  const [applyLog, setApplyLog] = useState<string>('');

  const liveCounts = useMemo(() => {
    const report = buildOrganizerDryRunReport(questions);
    const sharedByPackage: Record<string, number> = {};
    PACKAGE_CODES.forEach(code => {
      sharedByPackage[code] = 0;
    });
    report.items.forEach(item => {
      PACKAGE_CODES.forEach(code => {
        if (item.packageCode === code || item.packageCodes.includes(code)) {
          sharedByPackage[code] += 1;
        }
      });
    });
    return {
      total: report.total,
      byPackage: sharedByPackage as typeof report.byPackage,
      unmapped: report.unmappedCount
    };
  }, [questions]);

  const handleDryRun = () => {
    setApplyLog('');
    const report = buildOrganizerDryRunReport(questions);
    setDryRunReport(report);
  };

  const handleApply = async () => {
    if (!dryRunReport || applying) return;
    setApplying(true);
    setApplyLog('');
    try {
      const byCode = new Map(dryRunReport.items.map(i => [i.originalCode, i]));
      const organized: Question[] = [];
      let processed = 0;

      for (let i = 0; i < questions.length; i += BATCH_SIZE) {
        const chunk = questions.slice(i, i + BATCH_SIZE).map(q => {
          const info = byCode.get(q.code);
          if (!info) return q;
          return {
            ...q,
            packageCode: info.packageCode,
            packageCodes: info.packageCodes,
            canonicalCode: info.canonicalCode,
            stemHash: info.stemHash
          };
        });
        organized.push(...chunk);
        processed += chunk.length;
        // Yield briefly so UI remains responsive for 1,300+ rows
        await new Promise(resolve => setTimeout(resolve, 10));
      }

      await onApplyOrganization(organized, dryRunReport);
      setApplyLog(
        `Selesai: ${processed} soal dirapikan ke PKG-01..PKG-06 dalam ${Math.ceil(processed / BATCH_SIZE)} batch. Kode asli (PK) tetap utuh.`
      );
    } finally {
      setApplying(false);
    }
  };

  return (
    <div
      className="admin-org-wrapper"
      data-testid="admin-question-organizer"
    >
      {/* 1. Filter Bar 6 Paket Bersih */}
      <div
        className="admin-org-filter-bar"
        role="tablist"
        aria-label="Filter bank soal berdasarkan 6 paket utama"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePackageFilter === 'ALL'}
          className={`admin-org-tab tabular-num${activePackageFilter === 'ALL' ? ' is-active' : ''}`}
          onClick={() => onChangePackageFilter('ALL')}
        >
          <span>Semua</span>
          <small>{liveCounts.total}</small>
        </button>

        {PACKAGE_CODES.map(code => {
          const meta = PACKAGE_CODE_META[code];
          const isSelected = activePackageFilter === code;
          return (
            <button
              key={code}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-testid={`admin-pkg-filter-${code}`}
              className={`admin-org-tab tabular-num${isSelected ? ' is-active' : ''}`}
              onClick={() => onChangePackageFilter(code)}
            >
              <span>{code}</span>
              <small>
                {meta.shortName} · {liveCounts.byPackage[code]}
              </small>
            </button>
          );
        })}

        <button
          type="button"
          role="tab"
          aria-selected={activePackageFilter === 'UNMAPPED'}
          data-testid="admin-pkg-filter-UNMAPPED"
          className={`admin-org-tab is-review tabular-num${activePackageFilter === 'UNMAPPED' ? ' is-active' : ''}`}
          onClick={() => onChangePackageFilter('UNMAPPED')}
        >
          <span>Perlu Review</span>
          <small>{liveCounts.unmapped}</small>
        </button>
      </div>

      {/* 2. Panel Aksi Rapikan 1.300+ Soal (Dry-Run & Apply) + Smart Importer */}
      <div className="admin-org-panel">
        <div className="admin-org-panel-copy">
          <div className="admin-org-panel-title">
            <FolderKanban size={18} strokeWidth={1.9} aria-hidden="true" />
            <strong>Rapikan Bank Soal &amp; Import Excel Pintar</strong>
          </div>
          <p>
            Klasifikasi non-destruktif menambahkan <code>package_code</code>, <code>canonical_code</code>, dan <code>stem_hash</code> tanpa menghapus atau menimpa kode soal asli.
          </p>
        </div>
        <div className="admin-org-panel-actions">
          <button
            type="button"
            className="btn secondary small"
            data-testid="admin-dry-run-btn"
            onClick={handleDryRun}
          >
            <Layers size={14} aria-hidden="true" />
            <span>Simulasi Rapikan {questions.length}+ Soal (Dry-Run)</span>
          </button>

          <button
            type="button"
            className="btn small"
            data-testid="admin-open-smart-import-btn"
            onClick={onOpenSmartImport}
          >
            <Play size={14} aria-hidden="true" />
            <span>Smart Import .XLS / .XLSX</span>
          </button>
        </div>
      </div>

      {/* 3. Hasil Simulasi Dry-Run */}
      {dryRunReport && (
        <div className="admin-org-dryrun-card" data-testid="admin-dry-run-result">
          <div className="admin-org-dryrun-head">
            <div>
              <ShieldCheck size={16} aria-hidden="true" />
              <strong>Laporan Simulasi (Dry-Run) — Belum Mengubah Database</strong>
            </div>
            <button
              type="button"
              className="btn small"
              disabled={applying}
              data-testid="admin-apply-organize-btn"
              onClick={handleApply}
            >
              {applying ? (
                <RefreshCw size={14} className="spin" aria-hidden="true" />
              ) : (
                <CheckCircle2 size={14} aria-hidden="true" />
              )}
              <span>
                {applying
                  ? 'Menerapkan...'
                  : 'Terapkan Pengelompokan Sekarang'}
              </span>
            </button>
          </div>

          <div className="admin-org-kpi-grid">
            {PACKAGE_CODES.map(code => (
              <div key={code} className="admin-org-kpi">
                <span>{code} · {getPackageCodeLabel(code)}</span>
                <strong className="tabular-num">{dryRunReport.byPackage[code]} soal</strong>
              </div>
            ))}
            <div className="admin-org-kpi is-warn">
              <span>Perlu Review (UNMAPPED)</span>
              <strong className="tabular-num">{dryRunReport.unmappedCount} soal</strong>
            </div>
            <div className="admin-org-kpi is-dup">
              <span>Duplikat stem_hash</span>
              <strong className="tabular-num">{dryRunReport.duplicateRowsCount} baris</strong>
            </div>
          </div>

          {applyLog && (
            <div className="admin-org-apply-log" role="status">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{applyLog}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminQuestionOrganizer;
