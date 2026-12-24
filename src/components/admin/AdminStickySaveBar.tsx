import React from 'react';
import { RotateCcw, Save } from 'lucide-react';

export interface AdminStickySaveBarProps {
  dirtyCount: number;
  label?: string;
  saving?: boolean;
  onSave: () => void;
  onDiscard: () => void;
}

export const AdminStickySaveBar: React.FC<AdminStickySaveBarProps> = ({
  dirtyCount,
  label,
  saving = false,
  onSave,
  onDiscard
}) => {
  if (dirtyCount <= 0) return null;

  return (
    <div
      className="adm2-sticky-save-bar"
      role="region"
      aria-label="Perubahan belum disimpan"
      data-testid="admin-sticky-save-bar"
    >
      <div className="adm2-sticky-save-copy">
        <span className="adm2-dirty-dot" aria-hidden="true" />
        <strong className="tabular-num">
          {dirtyCount} perubahan belum disimpan
        </strong>
        {label && <span className="adm2-sticky-save-sub">{label}</span>}
      </div>
      <div className="adm2-sticky-save-actions">
        <button
          type="button"
          className="btn secondary small"
          data-testid="admin-sticky-discard-btn"
          disabled={saving}
          onClick={onDiscard}
        >
          <RotateCcw size={14} /> Batalkan
        </button>
        <button
          type="button"
          className="btn small adm2-save-primary-btn"
          data-testid="admin-sticky-save-btn"
          disabled={saving}
          onClick={onSave}
        >
          <Save size={14} /> {saving ? 'Menyimpan…' : 'Simpan Perubahan'}
        </button>
      </div>
    </div>
  );
};

export default AdminStickySaveBar;
