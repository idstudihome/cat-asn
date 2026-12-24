import React, { useState } from 'react';
import {
  AlertTriangle,
  Eye,
  QrCode,
  RotateCcw,
  Save,
  Upload
} from 'lucide-react';
import {
  isGoogleDriveOrShareUrl,
  isSafeCatalogImageUrl,
  normalizeCatalogImageUrl
} from '../../engine/publicCatalogSync';
import { formatRupiah } from '../../engine/localCatStorage';
import type { PromoConfig2027, SalesPackage2027 } from '../../types';

export interface AdminQrisSettingsPanelProps {
  promoForm: PromoConfig2027;
  salesPackages: SalesPackage2027[];
  dirty: boolean;
  saving?: boolean;
  onChangePromo: (patch: Partial<PromoConfig2027>) => void;
  onUploadGlobalQris: (file: File) => void;
  onResetGlobalQris: () => void;
  onSaveQris: () => void;
  onPreviewQris?: () => void;
  onSelectPackageForQris?: (pkgId: string) => void;
}

export const AdminQrisSettingsPanel: React.FC<AdminQrisSettingsPanelProps> = ({
  promoForm,
  salesPackages,
  dirty,
  saving = false,
  onChangePromo,
  onUploadGlobalQris,
  onResetGlobalQris,
  onSaveQris,
  onPreviewQris,
  onSelectPackageForQris
}) => {
  const [urlError, setUrlError] = useState('');
  const normalizedUrl = normalizeCatalogImageUrl(promoForm.qrisImageUrl || '');
  const hasShareLink = isGoogleDriveOrShareUrl(promoForm.qrisImageUrl || '');
  const isUrlInvalid =
    Boolean((promoForm.qrisImageUrl || '').trim()) &&
    !isSafeCatalogImageUrl(normalizedUrl);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isUrlInvalid) {
      setUrlError(
        'Tautan QRIS belum valid. Gunakan https:// atau unggah file PNG/JPG/WebP.'
      );
      return;
    }
    setUrlError('');
    onSaveQris();
  };

  return (
    <section
      className="question-card admin-section-card adm2-panel"
      data-testid="admin-qris-settings-section"
    >
      <div className="adm2-panel-head">
        <div>
          <h2>Pembayaran QRIS</h2>
          <p>
            Atur gambar QRIS utama, Nama Merchant, NMID, dan nomor WhatsApp Admin
            yang tampil langsung di pop-up pembayaran peserta.
          </p>
        </div>
        <div className="adm2-panel-head-actions">
          {onPreviewQris && (
            <button
              type="button"
              className="btn secondary small"
              onClick={onPreviewQris}
            >
              <Eye size={14} /> Pratinjau Pop-up QRIS
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="adm2-qris-layout">
        <div className="adm2-qris-form">
          <div className="admin-grid-2">
            <label>
              <span>Nama Merchant QRIS</span>
              <input
                type="text"
                required
                placeholder="Contoh: CAT SIAP ASN OFFICIAL"
                value={promoForm.merchantName}
                onChange={e => onChangePromo({ merchantName: e.target.value })}
              />
            </label>
            <label>
              <span>NMID</span>
              <input
                type="text"
                className="tabular-num"
                placeholder="Contoh: ID2027089945110"
                value={promoForm.nmid}
                onChange={e => onChangePromo({ nmid: e.target.value })}
              />
            </label>
          </div>

          <div className="admin-grid-2">
            <label>
              <span>Nomor WhatsApp Konfirmasi</span>
              <input
                type="tel"
                className="tabular-num"
                placeholder="6285111581115"
                value={promoForm.whatsappNumber}
                onChange={e =>
                  onChangePromo({
                    whatsappNumber: e.target.value.replace(/[^0-9]/g, '')
                  })
                }
              />
              <small className="adm2-field-hint">
                Awali dengan kode negara 62 tanpa tanda + atau spasi.
              </small>
            </label>
            <label>
              <span>Kuota Promo Tersisa</span>
              <input
                type="number"
                className="tabular-num"
                min={1}
                max={999}
                value={promoForm.quotaRemaining}
                onChange={e =>
                  onChangePromo({
                    quotaRemaining: Math.max(
                      1,
                      Math.min(999, Number(e.target.value) || 1)
                    )
                  })
                }
              />
            </label>
          </div>

          <label>
            <span>Tautan Gambar QRIS Utama (Opsional)</span>
            <input
              type="url"
              placeholder="https://... atau tautan berbagi Google Drive / Dropbox"
              value={promoForm.qrisImageUrl || ''}
              onChange={e => {
                setUrlError('');
                onChangePromo({ qrisImageUrl: e.target.value });
              }}
            />
            {hasShareLink && !isUrlInvalid && (
              <small className="adm2-field-hint">
                Tautan Google Drive/Dropbox otomatis dikonversi menjadi URL gambar
                langsung saat disimpan.
              </small>
            )}
            {(isUrlInvalid || urlError) && (
              <small className="adm2-field-error" role="alert">
                <AlertTriangle size={13} />{' '}
                {urlError ||
                  'Format tautan tidak aman atau bukan gambar raster. Hindari SVG dan javascript:.'}
              </small>
            )}
          </label>

          <div className="adm2-qris-upload-row">
            <label className="btn secondary small">
              <Upload size={14} /> Unggah PNG / JPG / WebP
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                hidden
                onChange={e => {
                  const file = e.target.files?.[0];
                  if (file) onUploadGlobalQris(file);
                  e.target.value = '';
                }}
              />
            </label>
            {promoForm.qrisImageUrl && (
              <button
                type="button"
                className="btn secondary small"
                onClick={onResetGlobalQris}
              >
                <RotateCcw size={14} /> Reset QRIS Bersih
              </button>
            )}
            <button
              type="submit"
              className="btn small adm2-save-primary-btn"
              data-testid="admin-save-qris-panel-btn"
              disabled={saving || isUrlInvalid}
            >
              <Save size={14} />{' '}
              {saving ? 'Menyimpan…' : dirty ? 'Simpan QRIS*' : 'Simpan Pengaturan QRIS'}
            </button>
          </div>
        </div>

        <aside className="adm2-qris-preview" aria-label="Pratinjau langsung QRIS">
          <div className="adm2-qris-preview-head">
            <QrCode size={16} />
            <span>Pratinjau Kartu QRIS</span>
          </div>
          <div className="adm2-qris-frame">
            {normalizedUrl && !isUrlInvalid ? (
              <img
                src={normalizedUrl}
                alt={`QRIS ${promoForm.merchantName}`}
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="adm2-qris-placeholder">
                <QrCode size={42} strokeWidth={1.5} />
                <span>QRIS Vektor Standar Aktif</span>
                <small>Unggah gambar QRIS merchant asli untuk mengganti</small>
              </div>
            )}
          </div>
          <div className="adm2-qris-meta">
            <strong>{promoForm.merchantName || 'Nama Merchant Belum Diisi'}</strong>
            <span className="tabular-num">NMID: {promoForm.nmid || '—'}</span>
            <span className="tabular-num">
              WA: {promoForm.whatsappNumber || '—'}
            </span>
          </div>
        </aside>
      </form>

      {salesPackages.length > 0 && (
        <div className="adm2-qris-pkg-list">
          <h3>Status QRIS Per Paket Formasi</h3>
          <div className="table-wrap">
            <table className="adm2-compact-table">
              <thead>
                <tr>
                  <th>Kode</th>
                  <th>Nama Paket</th>
                  <th className="is-num">Harga Promo</th>
                  <th>Sumber QRIS</th>
                  <th className="col-actions">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {salesPackages.map(pkg => (
                  <tr key={pkg.id}>
                    <td className="tabular-num">{pkg.packageCode || pkg.id}</td>
                    <td>
                      <strong>{pkg.title}</strong>
                    </td>
                    <td className="is-num tabular-num">
                      {formatRupiah(pkg.discountPrice)}
                    </td>
                    <td>
                      {pkg.qrisImageUrl
                        ? 'Gambar khusus paket'
                        : 'Mengikuti QRIS utama'}
                    </td>
                    <td className="col-actions">
                      {onSelectPackageForQris && (
                        <button
                          type="button"
                          className="btn ghost small"
                          onClick={() => onSelectPackageForQris(pkg.id)}
                        >
                          Atur
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminQrisSettingsPanel;
