import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  FileSpreadsheet,
  Upload,
  X
} from 'lucide-react';
import { PACKAGE_CODES, PACKAGE_CODE_META } from '../engine/packageCatalog';
import {
  buildXlsImportDryRunPreview,
  downloadRichQuestionsJsonTemplate,
  downloadRichQuestionsXlsxTemplate,
  parseSpreadsheetBufferToRows,
  type XlsImportDryRunPreview
} from '../utils/xlsQuestions';
import {
  RichOptionVisualPreview,
  RichStemAndStimulus,
  RichTextBlock,
  hasRichOptionVisuals,
  resolveOptionVisual
} from './RichQuestionRenderer';
import type { PackageCode, Question } from '../types';

export interface AdminXlsImportModalProps {
  existingQuestions: Question[];
  onClose: () => void;
  onConfirmImport: (questionsToCommit: Question[]) => Promise<void>;
}

export const AdminXlsImportModal: React.FC<AdminXlsImportModalProps> = ({
  existingQuestions,
  onClose,
  onConfirmImport
}) => {
  const [targetMode, setTargetMode] = useState<'AUTO' | PackageCode>('AUTO');
  const [updateIfSameCode, setUpdateIfSameCode] = useState(true);
  const [rawRows, setRawRows] = useState<Record<string, string>[] | null>(null);
  const [fileName, setFileName] = useState('');
  const [parseError, setParseError] = useState('');
  const [committing, setCommitting] = useState(false);
  const [previewRowIdx, setPreviewRowIdx] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !committing) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, committing]);

  const preview: XlsImportDryRunPreview | null = useMemo(() => {
    if (!rawRows || rawRows.length === 0) return null;
    return buildXlsImportDryRunPreview(rawRows, {
      targetMode,
      existingQuestions,
      updateIfSameCode
    });
  }, [rawRows, targetMode, existingQuestions, updateIfSameCode]);

  const questionsToCommit = useMemo(() => {
    if (!preview) return [];
    return preview.items
      .filter(
        item =>
          (item.status === 'new' || item.status === 'update_code') &&
          item.question !== null
      )
      .map(item => item.question as Question);
  }, [preview]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setParseError('');
    try {
      const buf = await file.arrayBuffer();
      const rows = parseSpreadsheetBufferToRows(buf);
      setFileName(file.name);
      setRawRows(rows);
    } catch (err) {
      setRawRows(null);
      setFileName('');
      setParseError(
        err instanceof Error
          ? err.message
          : 'Gagal membaca file Excel/CSV. Pastikan format sesuai 18 kolom standar.'
      );
    }
  };

  const handleCommit = async () => {
    if (questionsToCommit.length === 0 || committing) return;
    setCommitting(true);
    setParseError('');
    try {
      await onConfirmImport(questionsToCommit);
      onClose();
    } catch (err) {
      setParseError(
        err instanceof Error ? err.message : 'Gagal menyimpan hasil impor.'
      );
    } finally {
      setCommitting(false);
    }
  };

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={() => !committing && onClose()}
    >
      <section
        className="modal admin-xls-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-xls-modal-title"
        data-testid="admin-smart-import-modal"
        onClick={e => e.stopPropagation()}
      >
        <button
          type="button"
          className="icon close"
          aria-label="Tutup modal import Excel"
          disabled={committing}
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="admin-xls-head">
          <div className="admin-xls-title-row">
            <FileSpreadsheet size={20} strokeWidth={1.9} aria-hidden="true" />
            <h3 id="admin-xls-modal-title">Smart Import Bank Soal (.XLS / .XLSX / .CSV)</h3>
          </div>
          <p>
            Otomatis membaca sheet pertama, menormalisasi 18 kolom standar, memvalidasi rubrik skor, dan menyaring duplikat berdasarkan <code>stem_hash</code> sebelum disimpan.
          </p>
        </div>

        <div className="admin-xls-controls">
          <label className="admin-xls-field">
            <span>Pilih Target Paket</span>
            <select
              value={targetMode}
              onChange={e => setTargetMode(e.target.value as 'AUTO' | PackageCode)}
              data-testid="admin-import-target-select"
            >
              <option value="AUTO">Auto-Detect Cerdas (Rekomendasi)</option>
              {PACKAGE_CODES.map(code => (
                <option key={code} value={code}>
                  Kunci ke {code} — {PACKAGE_CODE_META[code].title}
                </option>
              ))}
            </select>
          </label>

          <label className="admin-xls-checkbox">
            <input
              type="checkbox"
              checked={updateIfSameCode}
              onChange={e => setUpdateIfSameCode(e.target.checked)}
            />
            <span>Perbarui in-place jika kode sama (Upsert by code · URL SEO aman)</span>
          </label>
        </div>

        <div className="admin-xls-dropzone">
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls,.csv,.tsv,.json,application/json,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv"
            hidden
            onChange={handleFileChange}
            data-testid="admin-smart-import-file-input"
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            <button
              type="button"
              className="btn secondary"
              onClick={() => inputRef.current?.click()}
            >
              <Upload size={16} aria-hidden="true" />
              <span>{fileName ? `Ganti File (${fileName})` : 'Pilih File .xlsx / .xls / .csv / .json'}</span>
            </button>
            <button
              type="button"
              className="btn secondary small"
              data-testid="admin-download-rich-xlsx-btn"
              onClick={() => downloadRichQuestionsXlsxTemplate()}
            >
              <Download size={14} aria-hidden="true" />
              <span>Template Rich .xlsx (6 Contoh)</span>
            </button>
            <button
              type="button"
              className="btn secondary small"
              data-testid="admin-download-rich-json-btn"
              onClick={() => downloadRichQuestionsJsonTemplate()}
            >
              <Download size={14} aria-hidden="true" />
              <span>Template Rich .json</span>
            </button>
          </div>
          <small>
            Mendukung 18 kolom standar + kolom opsional Rich/Figural (<code>stimulus_text</code>, <code>structured_block</code>, <code>visual_type</code>, <code>visual_payload</code>, <code>visual_alt</code>, <code>opt_a_visual..e</code>). Toleransi opsi E kosong untuk ManSosWaw.
          </small>
        </div>

        {parseError && (
          <div className="admin-xls-error-banner" role="alert">
            <AlertTriangle size={16} aria-hidden="true" />
            <span>{parseError}</span>
          </div>
        )}

        {preview && (
          <div className="admin-xls-preview" data-testid="admin-import-preview">
            <div className="admin-xls-stats-row">
              <div className="admin-xls-stat">
                <span>Total Baris</span>
                <strong className="tabular-num">{preview.totalRows}</strong>
              </div>
              <div className="admin-xls-stat is-ready">
                <span>Siap Masuk</span>
                <strong className="tabular-num">
                  {preview.readyNewCount + preview.readyUpdateCount}
                </strong>
              </div>
              <div className="admin-xls-stat is-dup">
                <span>Duplikat Dilewati</span>
                <strong className="tabular-num">{preview.duplicateSkippedCount}</strong>
              </div>
              <div className="admin-xls-stat is-err">
                <span>Error</span>
                <strong className="tabular-num">{preview.errorCount}</strong>
              </div>
            </div>

            <div className="admin-xls-detect-row" data-testid="admin-import-detection-summary">
              {preview.detectionCounts.textOnly > 0 && (
                <span className="admin-xls-detect-chip">Teks: {preview.detectionCounts.textOnly}</span>
              )}
              {preview.detectionCounts.matrix3x3 > 0 && (
                <span className="admin-xls-detect-chip">Matriks 3×3: {preview.detectionCounts.matrix3x3}</span>
              )}
              {preview.detectionCounts.figuralOther > 0 && (
                <span className="admin-xls-detect-chip">Figural: {preview.detectionCounts.figuralOther}</span>
              )}
              {preview.detectionCounts.chart > 0 && (
                <span className="admin-xls-detect-chip">Grafik/Diagram: {preview.detectionCounts.chart}</span>
              )}
              {preview.detectionCounts.table > 0 && (
                <span className="admin-xls-detect-chip">Tabel: {preview.detectionCounts.table}</span>
              )}
              {preview.detectionCounts.comparePq > 0 && (
                <span className="admin-xls-detect-chip">P vs Q: {preview.detectionCounts.comparePq}</span>
              )}
              {preview.detectionCounts.vitals > 0 && (
                <span className="admin-xls-detect-chip">Tanda Vital: {preview.detectionCounts.vitals}</span>
              )}
              {preview.detectionCounts.visualOptions > 0 && (
                <span className="admin-xls-detect-chip">Opsi Visual A–E: {preview.detectionCounts.visualOptions}</span>
              )}
            </div>

            {preview.errors.length > 0 && (
              <div className="admin-xls-error-list">
                <strong>Rincian Baris Bermasalah:</strong>
                <ul>
                  {preview.errors.slice(0, 8).map(err => (
                    <li key={`${err.excelRow}-${err.code}`} className="tabular-num">
                      Baris Excel {err.excelRow} ({err.code}): {err.reason}
                    </li>
                  ))}
                  {preview.errors.length > 8 && (
                    <li>… dan {preview.errors.length - 8} error lainnya.</li>
                  )}
                </ul>
              </div>
            )}

            <div className="admin-xls-table-wrap">
              <table className="admin-xls-table">
                <thead>
                  <tr>
                    <th>Baris</th>
                    <th>Status</th>
                    <th>Paket</th>
                    <th>Kode Rapi</th>
                    <th>Pertanyaan</th>
                    <th>Pratinjau</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.items.slice(0, 20).map((item, idx) => (
                    <tr key={`${item.excelRow}-${item.canonicalCode}`}>
                      <td className="tabular-num">{item.excelRow}</td>
                      <td>
                        <span className={`admin-xls-status is-${item.status}`}>
                          {item.status === 'new'
                            ? 'Baru'
                            : item.status === 'update_code'
                              ? 'Perbarui'
                              : item.status === 'duplicate_stem'
                                ? 'Duplikat'
                                : 'Error'}
                        </span>
                      </td>
                      <td className="tabular-num">{item.targetPackage}</td>
                      <td className="tabular-num">{item.canonicalCode || '—'}</td>
                      <td>
                        {item.status === 'error'
                          ? item.reason
                          : (item.question?.stem || '').slice(0, 90)}
                      </td>
                      <td>
                        {item.question ? (
                          <button
                            type="button"
                            className="btn secondary small"
                            onClick={() => setPreviewRowIdx(idx)}
                          >
                            <Eye size={13} aria-hidden="true" />
                            <span>Lihat</span>
                          </button>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {(() => {
              const targetItem =
                preview.items[previewRowIdx]?.question
                  ? preview.items[previewRowIdx]
                  : preview.items.find(it => it.question !== null);
              const pq = targetItem?.question;
              if (!pq) return null;
              const useVisualOpts = hasRichOptionVisuals(pq.options, pq.richContent);
              return (
                <div className="admin-xls-preview-card" data-testid="admin-import-visual-preview">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8, flexWrap: 'wrap' }}>
                    <strong>Pratinjau Visual Dry-Run: {pq.code}</strong>
                    <span className="admin-xls-detect-chip">{pq.topic}</span>
                  </div>
                  <RichStemAndStimulus
                    stem={pq.stem}
                    richContent={pq.richContent}
                    code={pq.code}
                    stemClassName="clean-stem"
                  />
                  <div
                    className={`options ${useVisualOpts ? 'rich-opt-grid' : ''}`.trim()}
                    style={{ marginTop: 10 }}
                  >
                    {pq.options.map(opt => {
                      const vis = resolveOptionVisual(opt, pq.richContent);
                      return (
                        <div
                          key={opt.id}
                          className={`option locked ${useVisualOpts ? 'rich-opt-card' : ''} ${(opt.score ?? 0) >= 5 ? 'selected' : ''}`.trim()}
                        >
                          <span className={useVisualOpts ? 'rich-opt-letter-badge' : 'option-letter'}>{opt.id}</span>
                          {vis && (
                            <RichOptionVisualPreview
                              visual={vis}
                              alt={`Opsi ${opt.id}`}
                            />
                          )}
                          <span className="option-text-body">
                            <RichTextBlock text={opt.text} inline />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        <div className="admin-xls-footer">
          <button
            type="button"
            className="btn secondary"
            disabled={committing}
            onClick={onClose}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn"
            disabled={committing || questionsToCommit.length === 0}
            data-testid="admin-confirm-smart-import-btn"
            onClick={handleCommit}
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>
              {committing
                ? 'Menyimpan...'
                : `Konfirmasi Import (${questionsToCommit.length})`}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default AdminXlsImportModal;
