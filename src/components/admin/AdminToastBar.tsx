import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  ShieldAlert,
  X
} from 'lucide-react';
import type { PublicSyncVisualState } from './adminTypes';

export interface AdminToastBarProps {
  note: string;
  publicSyncState: PublicSyncVisualState;
  publicSyncError: string;
  ordersSyncWarning: string;
  onDismissNote: () => void;
  onRetryPublicSync: () => void;
  onRetryOrdersSync: () => void;
}

export const AdminToastBar: React.FC<AdminToastBarProps> = ({
  note,
  publicSyncState,
  publicSyncError,
  ordersSyncWarning,
  onDismissNote,
  onRetryPublicSync,
  onRetryOrdersSync
}) => {
  const showSyncError =
    (publicSyncState === 'error' || publicSyncState === 'partial') &&
    Boolean(publicSyncError);

  if (!note && !showSyncError && !ordersSyncWarning) return null;

  return (
    <div className="adm2-toast-stack" aria-live="polite">
      {showSyncError && (
        <div
          className={`notice ${publicSyncState === 'partial' ? 'warn' : 'error'} adm2-toast`}
          role="alert"
          data-testid="admin-public-sync-status"
        >
          {publicSyncState === 'partial' ? (
            <AlertTriangle size={17} aria-hidden="true" />
          ) : (
            <ShieldAlert size={17} aria-hidden="true" />
          )}
          <span className="adm2-toast-text">{publicSyncError}</span>
          <button
            type="button"
            className="btn secondary small"
            data-testid="admin-retry-public-sync"
            onClick={onRetryPublicSync}
          >
            <RefreshCw size={14} /> Coba Sinkronkan Ulang
          </button>
        </div>
      )}

      {note && (
        <div
          className="notice success adm2-toast"
          role="status"
          data-testid="admin-toast-note"
        >
          <CheckCircle2 size={17} aria-hidden="true" />
          <span className="adm2-toast-text">{note}</span>
          <button
            type="button"
            className="btn ghost small"
            aria-label="Tutup pemberitahuan"
            onClick={onDismissNote}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {ordersSyncWarning && (
        <div
          className="notice warn adm2-toast"
          role="status"
          data-testid="admin-orders-sync-warning"
        >
          <AlertTriangle size={17} aria-hidden="true" />
          <span className="adm2-toast-text">{ordersSyncWarning}</span>
          <button
            type="button"
            className="btn secondary small"
            onClick={onRetryOrdersSync}
          >
            <RefreshCw size={14} /> Coba Sinkron Ulang
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminToastBar;
