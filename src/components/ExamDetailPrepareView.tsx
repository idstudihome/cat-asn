import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  Clock3,
  Info,
  ListOrdered,
  Play,
  Trophy,
  X
} from 'lucide-react';
import {
  CPNS_FORMATION_LIST,
  CPNS_FORMATION_RULES,
  isPppkTrack,
  isSkbRankingPackage
} from '../engine/bknCompliance2027';
import { getExamCardDetailMeta } from '../utils/examDetailMeta';
import type {
  CpnsFormationCategory,
  Package,
  ParticipantProfile2027,
  PppkTeknisScoringMode
} from '../types';

export interface ExamDetailPrepareViewProps {
  pkg: Package;
  participant: ParticipantProfile2027;
  selectedCpnsFormation: CpnsFormationCategory;
  onChangeCpnsFormation: (next: CpnsFormationCategory) => void;
  selectedPppkTeknisMode: PppkTeknisScoringMode;
  onChangePppkTeknisMode: (next: PppkTeknisScoringMode) => void;
  busy: boolean;
  offlineLocked?: boolean;
  error?: string;
  onStart: () => void;
  onBack: () => void;
}

export const ExamDetailPrepareView: React.FC<ExamDetailPrepareViewProps> = ({
  pkg,
  participant,
  selectedCpnsFormation,
  onChangeCpnsFormation,
  selectedPppkTeknisMode,
  onChangePppkTeknisMode,
  busy,
  offlineLocked = false,
  error,
  onStart,
  onBack
}) => {
  const isPendingPppk = isPppkTrack(pkg.exam_track, pkg.id);
  const cpnsRule = CPNS_FORMATION_RULES[selectedCpnsFormation];
  const detailMeta = getExamCardDetailMeta(pkg, selectedCpnsFormation);

  return (
    <div className="modal-overlay exam-detail-overlay">
      <section
        className="exam-detail-shell"
        role="dialog"
        aria-modal="true"
        aria-labelledby="start-title"
        data-testid="exam-detail-prepare-view"
      >
        <div className="exam-detail-grid">
          {/* Left Panel: Exam Header + Info + Material Breakdown + Track Options */}
          <article className="exam-detail-main-card">
            <header className="exam-detail-blue-header">
              <span className="exam-detail-header-icon" aria-hidden="true">
                <Info size={19} />
              </span>
              <h2 id="start-title">{pkg.title}</h2>
            </header>

            <div className="exam-detail-main-body">
              <p className="exam-detail-desc">
                <strong>Deskripsi Ujian:</strong> {detailMeta.description}
              </p>

              <div className="exam-detail-subgrid">
                <div className="exam-detail-subcol">
                  <h3 className="exam-detail-subhead">Informasi Ujian</h3>
                  <ul className="exam-detail-info-list">
                    <li>
                      <span className="info-label">
                        <Clock3
                          size={16}
                          className="detail-ic-amber"
                          aria-hidden="true"
                        />
                        <span>Durasi</span>
                      </span>
                      <strong className="tabular-num">
                        {detailMeta.durationLabel}
                      </strong>
                    </li>
                    <li>
                      <span className="info-label">
                        <ListOrdered
                          size={16}
                          className="detail-ic-emerald"
                          aria-hidden="true"
                        />
                        <span>Total Soal</span>
                      </span>
                      <strong className="tabular-num">
                        {detailMeta.totalQuestionsLabel}
                      </strong>
                    </li>
                    <li>
                      <span className="info-label">
                        <Trophy
                          size={16}
                          className="detail-ic-cyan"
                          aria-hidden="true"
                        />
                        <span>Passing Grade</span>
                      </span>
                      <strong className="tabular-num">
                        {detailMeta.passingGradeLabel}
                      </strong>
                    </li>
                  </ul>
                </div>

                <div className="exam-detail-subcol">
                  <h3 className="exam-detail-subhead">Materi Ujian</h3>
                  <ul className="exam-detail-material-list">
                    {detailMeta.materials.map(mat => (
                      <li key={mat.label}>
                        <span className="material-label">
                          <BookOpen
                            size={15}
                            className="detail-ic-blue"
                            aria-hidden="true"
                          />
                          <span>{mat.label}</span>
                        </span>
                        <span className="material-count-pill tabular-num">
                          {mat.countLabel}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {!isPendingPppk && pkg.official_format && !isSkbRankingPackage(pkg.id) && (
                <div className="exam-detail-option-box">
                  <label htmlFor="cpns-formation-select">
                    Kategori Formasi SKD CPNS (KepmenPANRB 321/2024)
                  </label>
                  <select
                    id="cpns-formation-select"
                    data-testid="cpns-formation-select"
                    value={selectedCpnsFormation}
                    onChange={e =>
                      onChangeCpnsFormation(
                        e.target.value as CpnsFormationCategory
                      )
                    }
                  >
                    {CPNS_FORMATION_LIST.map(item => (
                      <option key={item.id} value={item.id}>
                        {item.shortLabel} — {item.label}
                      </option>
                    ))}
                  </select>
                  <p className="small-note">
                    <b>Ketentuan Resmi:</b> {cpnsRule.ruleSummary}
                  </p>
                </div>
              )}

              {isPendingPppk && pkg.id !== 'pppk-nakes-mansoswaw-2027' && (
                <div className="exam-detail-option-box">
                  <label htmlFor="pppk-teknis-mode-select">
                    Skema Pembobotan Kompetensi Teknis PPPK
                  </label>
                  <select
                    id="pppk-teknis-mode-select"
                    data-testid="pppk-teknis-mode-select"
                    value={selectedPppkTeknisMode}
                    onChange={e =>
                      onChangePppkTeknisMode(
                        e.target.value as PppkTeknisScoringMode
                      )
                    }
                  >
                    <option value="BINARY_5_0">
                      Umum / Nakes / Non-Guru / Teknis (Benar +5 · Salah/Kosong 0)
                    </option>
                    <option value="GURU_SJT_1_5">
                      Formasi Guru Instansi Daerah (SJT Berjenjang 1–5 · Kosong 0)
                    </option>
                  </select>
                  <p className="small-note">
                    <b>Standar PPPK BKN:</b> Manajerial, Sosiokultural, dan
                    Wawancara memakai 4 opsi skala 1–4. Kelulusan berbasis{' '}
                    <b>Pemeringkatan (Ranking Terbaik)</b>.
                  </p>
                </div>
              )}

              <p className="exam-detail-participant-note tabular-num">
                Peserta: <strong>{participant.fullName}</strong> · No. Peserta{' '}
                <strong>{participant.participantNumber}</strong> · PIN Sesi{' '}
                <strong>{participant.pinSession}</strong>
              </p>
            </div>
          </article>

          {/* Right Panel: Perhatian Penting + Action Card */}
          <div className="exam-detail-side-col">
            <article className="exam-detail-warning-card">
              <header className="exam-detail-amber-header">
                <AlertTriangle size={18} aria-hidden="true" />
                <h3>Perhatian Penting</h3>
              </header>
              <ul className="exam-detail-rules-list">
                <li>
                  <Check
                    size={16}
                    strokeWidth={2.6}
                    className="rule-ic-green"
                    aria-hidden="true"
                  />
                  <span>Pastikan koneksi internet stabil</span>
                </li>
                <li>
                  <Check
                    size={16}
                    strokeWidth={2.6}
                    className="rule-ic-green"
                    aria-hidden="true"
                  />
                  <span>Siapkan alat tulis untuk coret-coretan</span>
                </li>
                <li>
                  <Check
                    size={16}
                    strokeWidth={2.6}
                    className="rule-ic-green"
                    aria-hidden="true"
                  />
                  <span>Jawaban akan tersimpan otomatis</span>
                </li>
                <li>
                  <X
                    size={16}
                    strokeWidth={2.6}
                    className="rule-ic-red"
                    aria-hidden="true"
                  />
                  <span>Jangan refresh atau tutup browser</span>
                </li>
                <li>
                  <X
                    size={16}
                    strokeWidth={2.6}
                    className="rule-ic-red"
                    aria-hidden="true"
                  />
                  <span>Ujian hanya dapat dikerjakan 1 kali</span>
                </li>
                <li>
                  <Clock3
                    size={16}
                    className="rule-ic-amber"
                    aria-hidden="true"
                  />
                  <span>Waktu akan berjalan otomatis setelah mulai</span>
                </li>
              </ul>
            </article>

            <article className="exam-detail-action-card">
              <button
                type="button"
                className="exam-detail-start-btn"
                disabled={busy || offlineLocked}
                onClick={onStart}
                data-testid="exam-detail-start-btn"
              >
                <Play size={16} fill="currentColor" aria-hidden="true" />
                <span>{busy ? 'Menyiapkan…' : 'Mulai Ujian Sekarang'}</span>
              </button>

              <button
                type="button"
                className="exam-detail-back-btn"
                onClick={onBack}
                data-testid="exam-detail-back-btn"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Kembali</span>
              </button>

              {error && <p className="form-error">{error}</p>}
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExamDetailPrepareView;
