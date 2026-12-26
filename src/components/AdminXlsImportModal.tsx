import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  Upload,
  X
} from 'lucide-react';
import { PACKAGE_CODES, PACKAGE_CODE_META } from '../engine/packageCatalog';
import {
  buildXlsImportDryRunPreview,
  parseSpreadsheetBufferToRows,
  type XlsImportDryRunPreview
} from '../utils/xlsQuestions';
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
            accept=".xlsx,.xls,.csv,.tsv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv"
            hidden
            onChange={handleFileChange}
            data-testid="admin-smart-import-file-input"
          />
          <button
            type="button"
            className="btn secondary"
            onClick={() => inputRef.current?.click()}
          >
            <Upload size={16} aria-hidden="true" />
            <span>{fileName ? `Ganti File (${fileName})` : 'Pilih File .xlsx / .xls / .csv'}</span>
          </button>
          <small>
            Toleransi otomatis: opsi E boleh kosong khusus Manajerial, Sosial Kultural &amp; Wawancara.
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
                  </tr>
                </thead>
                <tbody>
                  {preview.items.slice(0, 20).map(item => (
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
