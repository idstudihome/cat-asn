import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FilterX,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import type {
  BankQualitySummary,
  QualityDefectCategory
} from '../../engine/questionQualityAudit';

export type QualityDefectFilter =
  | 'ALL'
  | 'NEEDS_REVIEW'
  | 'LENGTH_BIAS'
  | 'STRICT_LONGEST_KEY'
  | 'ABSURD_DISTRACTOR'
  | 'OBSOLETE_REGULATION'
  | 'WEAK_EXPLANATION_TIP';

export interface AdminLiveQualityAuditPanelProps {
  summary: BankQualitySummary;
  activeFilter: QualityDefectFilter;
  onSelectFilter: (filter: QualityDefectFilter) => void;
  onExportProblematic: () => void;
  onSyncCleanSeed?: () => void;
  syncingCleanSeed?: boolean;
  syncCleanSeedProgress?: string;
  cleanSeedCandidateCount?: number;
}

export function matchesQualityDefectFilter(
  filter: QualityDefectFilter,
  issues: ReadonlyArray<{ category: QualityDefectCategory }>
): boolean {
  if (filter === 'ALL') return true;
  if (filter === 'NEEDS_REVIEW') return issues.length > 0;
  if (filter === 'WEAK_EXPLANATION_TIP') {
    return issues.some(
      i =>
        i.category === 'CLICHE_EXPLANATION' ||
        i.category === 'OPTION_LETTER_REF' ||
        i.category === 'WEAK_TIP'
    );
  }
  if (filter === 'OBSOLETE_REGULATION') {
    return issues.some(
      i =>
        i.category === 'OBSOLETE_REGULATION' ||
        i.category === 'OBSOLETE_TOPIC'
    );
  }
  return issues.some(i => i.category === filter);
}

export const AdminLiveQualityAuditPanel: React.FC<AdminLiveQualityAuditPanelProps> = ({
  summary,
  activeFilter,
  onSelectFilter,
  onExportProblematic,
  onSyncCleanSeed,
  syncingCleanSeed = false,
  syncCleanSeedProgress = '',
  cleanSeedCandidateCount = 0
}) => {
  const chips: Array<{
    key: QualityDefectFilter;
    label: string;
    count: number;
    tone: 'neutral' | 'warn' | 'danger' | 'good';
    hint: string;
  }> = [
    {
      key: 'LENGTH_BIAS',
      label: 'Length Bias',
      count: summary.lengthBiasCount,
      tone: summary.lengthBiasCount > 0 ? 'danger' : 'good',
      hint: 'Rasio panjang kunci di luar 0.85x–1.15x'
    },
    {
      key: 'STRICT_LONGEST_KEY',
      label: 'Kunci Terpanjang',
      count: summary.strictLongestKeyCount,
      tone: summary.strictLongestKeyCount > 0 ? 'warn' : 'good',
      hint: `Selisih +2 kata (${summary.strictLongestKeyPct}% dari ${summary.proseQuestions} soal kalimat)`
    },
    {
      key: 'ABSURD_DISTRACTOR',
      label: 'Pengecoh Konyol',
      count: summary.absurdDistractorCount,
      tone: summary.absurdDistractorCount > 0 ? 'danger' : 'good',
      hint: 'Frasa ekstrem/strawman pada pengecoh'
    },
    {
      key: 'OBSOLETE_REGULATION',
      label: 'Regulasi Usang',
      count: summary.obsoleteRegulationCount + summary.obsoleteTopicCount,
      tone:
        summary.obsoleteRegulationCount + summary.obsoleteTopicCount > 0
          ? 'danger'
          : 'good',
      hint: '321/2024, 344/2024, atau topik TIU usang (Sinonim/Antonim/Analogi Kata/Ketidaksamaan)'
    },
    {
      key: 'WEAK_EXPLANATION_TIP',
      label: 'Pembahasan/Trik Lemah',
      count: summary.weakExplanationOrTipCount,
      tone: summary.weakExplanationOrTipCount > 0 ? 'warn' : 'good',
      hint: 'Klise, rujukan huruf opsi, atau tip < 25 karakter'
    },
    {
      key: 'NEEDS_REVIEW',
      label: 'Perlu Review',
      count: summary.needsReviewCount,
      tone: summary.needsReviewCount > 0 ? 'danger' : 'good',
      hint: 'Semua soal yang gagal minimal 1 parameter mutu'
    }
  ];

  const allClean = summary.needsReviewCount === 0 && summary.integrityErrorCount === 0;

  return (
    <section
      className="admin-live-audit-card"
      aria-label="Audit Mutu Psikometri Live"
      data-testid="admin-live-quality-audit-panel"
    >
      <div className="admin-live-audit-head">
        <div className="admin-live-audit-title">
          {allClean ? (
            <ShieldCheck size={18} aria-hidden="true" className="is-good" />
          ) : (
            <AlertTriangle size={18} aria-hidden="true" className="is-warn" />
          )}
          <div>
            <strong>Audit Mutu Live 6 Parameter ({summary.totalQuestions} Soal)</strong>
            <span>
              {allClean
                ? 'Seluruh soal aktif lulus audit bias panjang, pengecoh, regulasi 2026/2027, dan pembahasan bebas huruf opsi.'
                : 'Klik kartu parameter untuk memfilter soal bermasalah, sinkronkan seed bersih in-place, atau ekspor .xls untuk perbaikan by code.'}
            </span>
          </div>
        </div>

        <div className="admin-live-audit-actions">
          {activeFilter !== 'ALL' && (
            <button
              type="button"
              className="btn secondary small"
              data-testid="admin-audit-reset-filter-btn"
              onClick={() => onSelectFilter('ALL')}
            >
              <FilterX size={14} aria-hidden="true" />
              <span>Tampilkan Semua</span>
            </button>
          )}
          {onSyncCleanSeed && (
            <button
              type="button"
              className="btn small admin-audit-sync-btn"
              data-testid="admin-sync-clean-seed-btn"
              disabled={syncingCleanSeed || cleanSeedCandidateCount === 0}
              title="Hanya memperbarui soal yang kodenya ada di seed lokal bersih; seluruh unggahan .xls (TO3-*, UKOM27-*, KED27-*) tidak disentuh."
              onClick={onSyncCleanSeed}
            >
              <RefreshCw
                size={14}
                aria-hidden="true"
                className={syncingCleanSeed ? 'is-spinning' : undefined}
              />
              <span>
                {syncingCleanSeed
                  ? (syncCleanSeedProgress || 'Menyinkronkan seed bersih...')
                  : `Sinkronkan Seed Bersih ke Live (In-Place by Code)${cleanSeedCandidateCount > 0 ? ` (${cleanSeedCandidateCount})` : ''}`}
              </span>
            </button>
          )}
          <button
            type="button"
            className="btn small admin-audit-export-btn"
            data-testid="admin-export-problematic-xls-btn"
            disabled={summary.needsReviewCount === 0}
            onClick={onExportProblematic}
          >
            <Download size={14} aria-hidden="true" />
            <span>
              Ekspor Soal Bermasalah Live (.xls){' '}
              {summary.needsReviewCount > 0 ? `(${summary.needsReviewCount})` : ''}
            </span>
          </button>
        </div>
      </div>

      <div className="admin-live-audit-grid">
        {chips.map(chip => {
          const isActive = activeFilter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              aria-pressed={isActive}
              title={chip.hint}
              data-testid={`admin-audit-filter-${chip.key.toLowerCase()}`}
              className={`admin-live-audit-chip is-${chip.tone}${isActive ? ' is-active' : ''}`}
              onClick={() => onSelectFilter(isActive ? 'ALL' : chip.key)}
            >
              <span className="admin-live-audit-chip-label">{chip.label}</span>
              <strong className="tabular-num">{chip.count}</strong>
            </button>
          );
        })}
      </div>

      <div className="admin-live-audit-foot">
        <span>
          <CheckCircle2 size={13} aria-hidden="true" /> Lulus: <strong className="tabular-num">{summary.passedCount}</strong>
        </span>
        <span>
          Distribusi kunci: <strong className="tabular-num">A:{summary.keyDist.A} · B:{summary.keyDist.B} · C:{summary.keyDist.C} · D:{summary.keyDist.D} · E:{summary.keyDist.E}</strong>
        </span>
        {summary.keySkew.length > 0 && (
          <span className="is-skew-warn">
            Distribusi timpang: {summary.keySkew.join(', ')}
          </span>
        )}
        {summary.integrityErrorCount > 0 && (
          <span className="is-skew-warn">
            Integritas skor/struktur: {summary.integrityErrorCount}
          </span>
        )}
      </div>
    </section>
  );
};

export default AdminLiveQualityAuditPanel;
