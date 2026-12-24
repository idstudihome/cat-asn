import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileCheck2,
  FileSpreadsheet,
  Upload,
  XCircle
} from 'lucide-react';
import {
  PACKAGE_CODES,
  PACKAGE_CODE_META
} from '../../engine/packageCatalog';
import {
  auditVerifiedFrBatch,
  buildVerifiedFrCsvTemplate,
  buildVerifiedFrJsonTemplate,
  type VerifiedFrImportConfig
} from '../../engine/verifiedFrAudit';
import type {
  PackageCode,
  Question,
  QuestionExamYear,
  QuestionSourceType
} from '../../types';

export interface AdminVerifiedFrImporterProps {
  existingQuestions: Question[];
  onImportCleanQuestions: (
    questions: Question[],
    meta: VerifiedFrImportConfig
  ) => void | Promise<void>;
}

const EXAM_YEAR_OPTIONS: QuestionExamYear[] = [
  '2024',
  '2025',
  '2026',
  '2026/2027'
];

const SOURCE_TYPE_OPTIONS: Array<{ value: QuestionSourceType; label: string }> = [
  { value: 'VERIFIED_FR_IMPORT', label: 'FR Terverifikasi (Wajib Catatan Sumber)' },
  { value: 'FR_PATTERN_RECONSTRUCTION', label: 'Rekonstruksi Pola FR Historis' },
  { value: 'OFFICIAL_BLUEPRINT_2026_2027', label: 'Pemetaan Kisi-Kisi Resmi 2026/2027' }
];

function triggerTextDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export const AdminVerifiedFrImporter: React.FC<AdminVerifiedFrImporterProps> = ({
  existingQuestions,
  onImportCleanQuestions
}) => {
  const [expanded, setExpanded] = useState(false);
  const [packageCode, setPackageCode] = useState<PackageCode>('PKG-01');
  const [examYear, setExamYear] = useState<QuestionExamYear>('2026/2027');
  const [destinationMode, setDestinationMode] = useState<'practice' | 'tryout'>('tryout');
  const [sourceType, setSourceType] = useState<QuestionSourceType>('VERIFIED_FR_IMPORT');
  const [verifiedSourceNote, setVerifiedSourceNote] = useState('');
  const [rawInput, setRawInput] = useState('');
  const [fileError, setFileError] = useState('');
  const [importFeedback, setImportFeedback] = useState('');
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const config: VerifiedFrImportConfig = useMemo(
    () => ({
      packageCode,
      examYear,
      destinationMode,
      sourceType,
      verifiedSourceNote
    }),
    [packageCode, examYear, destinationMode, sourceType, verifiedSourceNote]
  );

  const auditResult = useMemo(() => {
    if (!rawInput.trim()) return null;
    return auditVerifiedFrBatch(rawInput, config, existingQuestions);
  }, [rawInput, config, existingQuestions]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    setImportFeedback('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setFileError('Ukuran file maksimal 2 MB agar audit tetap cepat di browser.');
      return;
    }
    try {
      const text = await file.text();
      setRawInput(text);
    } catch {
      setFileError('File tidak dapat dibaca. Pastikan berformat JSON atau CSV UTF-8.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleImportClean = async () => {
    if (!auditResult || auditResult.cleanQuestions.length === 0) return;
    setBusy(true);
    setImportFeedback('');
    try {
      await onImportCleanQuestions(auditResult.cleanQuestions, config);
      setImportFeedback(
        `Berhasil mengimpor ${auditResult.cleanQuestions.length} soal bersih ke ${PACKAGE_CODE_META[packageCode].shortName} (${examYear}).`
      );
      if (auditResult.rejectedCount === 0) {
        setRawInput('');
      }
    } catch (err) {
      setFileError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan soal hasil impor. Coba ulangi beberapa saat lagi.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="admin-fr-card"
      data-testid="admin-verified-fr-importer"
    >
      <button
        type="button"
        onClick={() => setExpanded(prev => !prev)}
        aria-expanded={expanded}
        data-testid="toggle-verified-fr-importer"
        className="admin-fr-toggle"
      >
        <div className="admin-fr-toggle-left">
          <span className="admin-fr-icon" aria-hidden="true">
            <FileCheck2 size={18} />
          </span>
          <div className="admin-fr-copy">
            <strong>Impor &amp; Audit Soal FR Terverifikasi</strong>
            <span>
              Upload atau tempel JSON/CSV dengan pemeriksaan duplikat, Length Bias, materi usang 674/2026, dan validasi sumber.
            </span>
          </div>
        </div>
        <span className="admin-fr-pill">
          {expanded ? 'Tutup Panel' : 'Buka Impor FR'}
        </span>
      </button>

      {expanded && (
        <div className="admin-fr-body">
          <div className="admin-fr-grid">
            <label className="admin-fr-field">
              <span>Paket / Bidang Tujuan</span>
              <select
                value={packageCode}
                onChange={e => setPackageCode(e.target.value as PackageCode)}
                data-testid="fr-import-package-select"
              >
                {PACKAGE_CODES.map(code => (
                  <option key={code} value={code}>
                    {code} · {PACKAGE_CODE_META[code].shortName}
                  </option>
                ))}
              </select>
            </label>

            <label className="admin-fr-field">
              <span>Tahun Seleksi</span>
              <select
                value={examYear}
                onChange={e => setExamYear(e.target.value as QuestionExamYear)}
                data-testid="fr-import-year-select"
              >
                {EXAM_YEAR_OPTIONS.map(yr => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </label>

            <label className="admin-fr-field">
              <span>Mode Tujuan</span>
              <select
                value={destinationMode}
                onChange={e =>
                  setDestinationMode(e.target.value as 'practice' | 'tryout')
                }
                data-testid="fr-import-mode-select"
              >
                <option value="tryout">Paket Tryout Spesifik</option>
                <option value="practice">Latihan Bidang</option>
              </select>
            </label>

            <label className="admin-fr-field">
              <span>Klasifikasi Sumber</span>
              <select
                value={sourceType}
                onChange={e =>
                  setSourceType(e.target.value as QuestionSourceType)
                }
                data-testid="fr-import-source-type"
              >
                {SOURCE_TYPE_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="admin-fr-field">
            <span>Catatan Sumber FR (mis. Referensi sesi peserta / tautan catatan internal)</span>
            <input
              type="text"
              value={verifiedSourceNote}
              onChange={e => setVerifiedSourceNote(e.target.value)}
              placeholder="Contoh: Kompilasi catatan peserta gelombang 1, diverifikasi tim pengajar."
              data-testid="fr-import-source-note"
            />
          </label>

          <div className="admin-fr-actions">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,.csv,application/json,text/csv"
              onChange={e => void handleFileChange(e)}
              style={{ display: 'none' }}
              id="verified-fr-file-input"
            />
            <label
              htmlFor="verified-fr-file-input"
              className="btn primary small admin-fr-upload-btn"
            >
              <Upload size={14} aria-hidden="true" />
              <span>Unggah JSON / CSV</span>
            </label>
            <button
              type="button"
              onClick={() =>
                triggerTextDownload(
                  'template-fr-terverifikasi.json',
                  buildVerifiedFrJsonTemplate(),
                  'application/json;charset=utf-8'
                )
              }
              data-testid="download-fr-json-template"
              className="btn secondary small"
            >
              <Download size={14} aria-hidden="true" />
              <span>Template JSON</span>
            </button>
            <button
              type="button"
              onClick={() =>
                triggerTextDownload(
                  'template-fr-terverifikasi.csv',
                  buildVerifiedFrCsvTemplate(),
                  'text/csv;charset=utf-8'
                )
              }
              data-testid="download-fr-csv-template"
              className="btn secondary small"
            >
              <FileSpreadsheet size={14} aria-hidden="true" />
              <span>Template CSV</span>
            </button>
          </div>

          <label className="admin-fr-field">
            <span>Tempel JSON atau CSV di sini (audit berjalan otomatis)</span>
            <textarea
              rows={6}
              value={rawInput}
              onChange={e => {
                setImportFeedback('');
                setRawInput(e.target.value);
              }}
              placeholder='[{"code":"FR-001","category":"TIU","topic":"TIU · Penalaran Induktif","stem":"...","options":[...]}]'
              data-testid="fr-import-textarea"
              className="admin-fr-textarea"
            />
          </label>

          {fileError && (
            <div className="admin-fr-alert is-error" role="alert">
              <XCircle size={15} aria-hidden="true" />
              <span>{fileError}</span>
            </div>
          )}

          {importFeedback && (
            <div
              className="admin-fr-alert is-success"
              data-testid="fr-import-success"
              role="status"
            >
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{importFeedback}</span>
            </div>
          )}

          {auditResult && (
            <div className="admin-fr-audit-box">
              {auditResult.parseError ? (
                <div className="admin-fr-alert is-error" role="alert">
                  <AlertTriangle size={15} aria-hidden="true" />
                  <span>{auditResult.parseError}</span>
                </div>
              ) : (
                <>
                  <div className="admin-fr-audit-head">
                    <div className="admin-fr-badges">
                      <span className="admin-fr-badge is-neutral">
                        Total: {auditResult.totalParsed}
                      </span>
                      <span
                        className="admin-fr-badge is-good"
                        data-testid="fr-audit-passed-count"
                      >
                        Lulus: {auditResult.passedCount}
                      </span>
                      <span
                        className="admin-fr-badge is-warn"
                        data-testid="fr-audit-rejected-count"
                      >
                        Perlu Revisi: {auditResult.rejectedCount}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={busy || auditResult.cleanQuestions.length === 0}
                      onClick={() => void handleImportClean()}
                      data-testid="fr-import-submit-btn"
                      className="btn primary small"
                    >
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>
                        {busy
                          ? 'Menyimpan...'
                          : `Impor ${auditResult.cleanQuestions.length} Soal Bersih`}
                      </span>
                    </button>
                  </div>

                  <div className="admin-fr-table-wrap">
                    <table className="admin-fr-table">
                      <thead>
                        <tr>
                          <th>Kode</th>
                          <th>Status</th>
                          <th>Ringkasan Soal</th>
                          <th>Catatan Audit</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditResult.results.map(item => (
                          <tr key={`${item.code}-${item.index}`}>
                            <td className="admin-fr-code">{item.code}</td>
                            <td>
                              {item.passed ? (
                                <span className="admin-fr-status is-good">
                                  <CheckCircle2 size={12} aria-hidden="true" /> Lulus
                                </span>
                              ) : (
                                <span className="admin-fr-status is-error">
                                  <XCircle size={12} aria-hidden="true" /> Perlu Revisi
                                </span>
                              )}
                            </td>
                            <td>{item.stemPreview || '-'}</td>
                            <td>
                              {item.issues.length === 0 ? (
                                <span className="admin-fr-ok-text">Siap diimpor</span>
                              ) : (
                                <ul className="admin-fr-issues">
                                  {item.issues.map((iss, idx) => (
                                    <li key={`${iss.code}-${idx}`}>{iss.message}</li>
                                  ))}
                                </ul>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminVerifiedFrImporter;
