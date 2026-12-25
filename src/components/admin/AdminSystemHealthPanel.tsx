import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Database,
  RefreshCw,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import type {
  EntitlementsSyncVisualState,
  PublicSyncVisualState
} from './adminTypes';
import { AdminSeoAutoIndexPanel } from './AdminSeoAutoIndexPanel';

export interface AdminSystemHealthPanelProps {
  useRemoteAdminApi: boolean;
  supabaseConfigured: boolean;
  publicSyncState: PublicSyncVisualState;
  publicSyncError: string;
  lastPublicSyncAt: string | null;
  entitlementsSyncStatus: EntitlementsSyncVisualState;
  entitlementsSyncMessage: string;
  ordersSyncWarning: string;
  packageCount: number;
  questionCount: number;
  memberCount: number;
  pendingOrdersCount: number;
  busy?: boolean;
  onRetryPublicSync: () => void;
  onRefreshOrders: () => void;
  onReloadEntitlements: () => void;
}

function formatSyncTimestamp(iso: string | null): string {
  if (!iso) return 'Belum disinkronkan di sesi ini';
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return 'Belum disinkronkan di sesi ini';
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(dt);
  } catch {
    return iso;
  }
}

export const AdminSystemHealthPanel: React.FC<AdminSystemHealthPanelProps> = ({
  useRemoteAdminApi,
  supabaseConfigured,
  publicSyncState,
  publicSyncError,
  lastPublicSyncAt,
  entitlementsSyncStatus,
  entitlementsSyncMessage,
  ordersSyncWarning,
  packageCount,
  questionCount,
  memberCount,
  pendingOrdersCount,
  busy = false,
  onRetryPublicSync,
  onRefreshOrders,
  onReloadEntitlements
}) => {
  const catalogStatusLabel =
    publicSyncState === 'syncing'
      ? 'Menyinkronkan'
      : publicSyncState === 'synced'
        ? 'Tersinkron'
        : publicSyncState === 'partial'
          ? 'Tersimpan lokal (server gagal)'
          : publicSyncState === 'error'
            ? 'Gagal sinkron'
            : 'Siap';

  const catalogTone =
    publicSyncState === 'synced'
      ? 'is-ok'
      : publicSyncState === 'partial'
        ? 'is-warn'
        : publicSyncState === 'error'
          ? 'is-err'
          : 'is-neutral';

  return (
    <>
    <section
      className="question-card admin-section-card adm2-panel"
      data-testid="admin-system-health-section"
    >
      <div className="adm2-panel-head">
        <div>
          <h2>Sistem &amp; Kesehatan Sinkronisasi</h2>
          <p>
            Pantau status koneksi backend Supabase, sinkronisasi katalog publik
            terakhir, serta tindakan pemulihan cepat.
          </p>
        </div>
        <div className="adm2-panel-head-actions">
          <button
            type="button"
            className="btn small adm2-save-primary-btn"
            data-testid="admin-health-retry-catalog-btn"
            disabled={publicSyncState === 'syncing'}
            onClick={onRetryPublicSync}
          >
            <RefreshCw size={14} /> Coba Sinkronkan Ulang
          </button>
        </div>
      </div>

      <div className="adm2-health-grid">
        <div className="adm2-health-card">
          <div className="adm2-health-card-top">
            <span className="adm2-health-kicker">Koneksi Backend</span>
            <span
              className={`adm2-status-text ${
                useRemoteAdminApi ? 'is-ok' : 'is-neutral'
              }`}
            >
              {useRemoteAdminApi ? (
                <>
                  <ShieldCheck size={14} /> Mode Server Aktif
                </>
              ) : supabaseConfigured ? (
                <>
                  <Clock3 size={14} /> Sesi Lokal
                </>
              ) : (
                <>
                  <Database size={14} /> Penyimpanan Browser
                </>
              )}
            </span>
          </div>
          <strong>
            {useRemoteAdminApi
              ? 'Terhubung ke Supabase cat-api'
              : 'Berjalan di mode lokal browser'}
          </strong>
          <small>
            {useRemoteAdminApi
              ? 'Perubahan katalog, order, chat, dan bank soal diverifikasi lewat role owner/admin di sisi server.'
              : 'Login dengan akun Admin terhubung Supabase untuk menyinkronkan perubahan lintas perangkat.'}
          </small>
        </div>

        <div className="adm2-health-card">
          <div className="adm2-health-card-top">
            <span className="adm2-health-kicker">Katalog Publik &amp; QRIS</span>
            <span className={`adm2-status-text ${catalogTone}`}>
              {publicSyncState === 'synced' ? (
                <CheckCircle2 size={14} />
              ) : publicSyncState === 'error' ? (
                <ShieldAlert size={14} />
              ) : publicSyncState === 'partial' ? (
                <AlertTriangle size={14} />
              ) : (
                <Clock3 size={14} />
              )}
              {catalogStatusLabel}
            </span>
          </div>
          <strong className="tabular-num">{packageCount} paket formasi</strong>
          <small className="tabular-num">
            Sinkron terakhir: {formatSyncTimestamp(lastPublicSyncAt)}
          </small>
        </div>

        <div className="adm2-health-card">
          <div className="adm2-health-card-top">
            <span className="adm2-health-kicker">Hak Akses Paket Dinamis</span>
            <span
              className={`adm2-status-text ${
                entitlementsSyncStatus === 'synced'
                  ? 'is-ok'
                  : entitlementsSyncStatus === 'migration_needed'
                    ? 'is-warn'
                    : 'is-neutral'
              }`}
            >
              {entitlementsSyncStatus === 'synced'
                ? 'Terhubung'
                : entitlementsSyncStatus === 'migration_needed'
                  ? 'Perlu Migrasi'
                  : 'Lokal'}
            </span>
          </div>
          <strong className="tabular-num">
            {questionCount} soal · {memberCount} member
          </strong>
          <small className="tabular-num">
            {pendingOrdersCount} order menunggu verifikasi Admin
          </small>
        </div>
      </div>

      {(publicSyncState === 'error' || publicSyncState === 'partial') && publicSyncError && (
        <div
          className={`notice ${publicSyncState === 'partial' ? 'warn' : 'error'} adm2-diag-box`}
          role="alert"
        >
          <ShieldAlert size={18} />
          <div className="adm2-diag-copy">
            <strong>Diagnosis Sinkronisasi Katalog Publik</strong>
            <p>{publicSyncError}</p>
          </div>
          <button
            type="button"
            className="btn secondary small"
            onClick={onRetryPublicSync}
          >
            <RefreshCw size={14} /> Coba Sinkronkan Ulang
          </button>
        </div>
      )}

      {(entitlementsSyncMessage || ordersSyncWarning) && (
        <div className="notice warn adm2-diag-box" role="status">
          <AlertTriangle size={18} />
          <div className="adm2-diag-copy">
            <strong>Catatan Database Server</strong>
            {entitlementsSyncMessage && <p>{entitlementsSyncMessage}</p>}
            {ordersSyncWarning && <p>{ordersSyncWarning}</p>}
          </div>
        </div>
      )}

      <div className="adm2-checklist-card">
        <h3>Panduan Cepat Pemulihan Sinkronisasi</h3>
        <ol className="adm2-checklist">
          <li>
            Buka <strong>Supabase Dashboard → SQL Editor</strong>, lalu pastikan
            migrasi <code>install/sql/18-public-catalog.sql</code> dan{' '}
            <code>install/sql/12-dynamic-package-entitlements.sql</code> sudah
            dijalankan.
          </li>
          <li>
            Deploy ulang Edge Function <code>cat-api</code> dari file terbaru{' '}
            <code>install/functions/index.ts</code> agar seluruh aksi admin dan
            pemetaan galat aktif.
          </li>
          <li>
            Pastikan domain website terdaftar di <code>ALLOWED_ORIGINS</code> dan
            akun Admin Anda memiliki role <code>owner</code> atau{' '}
            <code>admin</code> dalam keadaan aktif.
          </li>
        </ol>
        <div className="adm2-health-actions">
          <button
            type="button"
            className="btn secondary small"
            disabled={busy || !useRemoteAdminApi}
            onClick={onRefreshOrders}
          >
            <RefreshCw size={14} /> Muat Ulang Order &amp; Member
          </button>
          <button
            type="button"
            className="btn secondary small"
            disabled={!useRemoteAdminApi}
            onClick={onReloadEntitlements}
          >
            <Database size={14} /> Periksa Hak Akses Server
          </button>
        </div>
      </div>
    </section>

    <AdminSeoAutoIndexPanel />
    </>
  );
};

export default AdminSystemHealthPanel;
