import React, { useMemo, useState } from 'react';
import {
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  UserCheck,
  UserX
} from 'lucide-react';
import { sanitizeDeviceLabel } from '../../api';
import type { ManagedUser2027, SalesPackage2027 } from '../../types';

export interface AdminMembersPanelProps {
  users: ManagedUser2027[];
  salesPackages: SalesPackage2027[];
  busy?: boolean;
  onToggleEnabled: (user: ManagedUser2027) => void;
  onResetDevice: (user: ManagedUser2027) => void;
}

export const AdminMembersPanel: React.FC<AdminMembersPanelProps> = ({
  users,
  salesPackages,
  busy = false,
  onToggleEnabled,
  onResetDevice
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [packageFilter, setPackageFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');
  const [pendingToggleUserId, setPendingToggleUserId] = useState<string | null>(null);

  const packageTitleById = useMemo(() => {
    const map = new Map<string, string>();
    for (const pkg of salesPackages) {
      map.set(pkg.id, pkg.title);
    }
    return map;
  }, [salesPackages]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter(u => {
      if (statusFilter === 'ACTIVE' && !u.enabled) return false;
      if (statusFilter === 'INACTIVE' && u.enabled) return false;
      if (packageFilter !== 'ALL') {
        const hasPrimary = u.packageId === packageFilter;
        const hasInList =
          Array.isArray(u.ownedPackageIds) &&
          u.ownedPackageIds.includes(packageFilter);
        if (!hasPrimary && !hasInList) return false;
      }
      if (!q) return true;
      return (
        (u.name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.whatsapp || '').toLowerCase().includes(q) ||
        (u.packageTitle || '').toLowerCase().includes(q)
      );
    });
  }, [users, searchQuery, packageFilter, statusFilter]);

  const activeCount = users.filter(u => u.enabled).length;

  return (
    <section
      className="question-card admin-section-card adm2-panel"
      data-testid="admin-members-panel"
    >
      <div className="adm2-panel-head">
        <div>
          <h2>Manajemen Member</h2>
          <p className="tabular-num">
            {activeCount} aktif dari {users.length} akun terdaftar · Akses paket
            terbuka melalui akun Google terverifikasi.
          </p>
        </div>
        <div className="adm2-filter-row">
          <label className="admin-compact-search">
            <Search size={15} />
            <input
              type="search"
              placeholder="Cari nama, email, atau WA…"
              aria-label="Cari akun member"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </label>
          <select
            aria-label="Filter paket aktif member"
            value={packageFilter}
            onChange={e => setPackageFilter(e.target.value)}
          >
            <option value="ALL">Semua Paket</option>
            {salesPackages.map(pkg => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.packageCode ? `${pkg.packageCode} — ` : ''}
                {pkg.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="adm2-segmented" role="tablist" aria-label="Filter status member">
        {(
          [
            ['ALL', `Semua (${users.length})`],
            ['ACTIVE', `Aktif (${activeCount})`],
            ['INACTIVE', `Nonaktif (${users.length - activeCount})`]
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={statusFilter === key}
            className={`adm2-seg-btn tabular-num${statusFilter === key ? ' is-active' : ''}`}
            onClick={() => setStatusFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {filteredUsers.length === 0 ? (
        <div className="adm2-empty-state">
          <p>
            {users.length === 0
              ? 'Belum ada akun member terdaftar.'
              : 'Tidak ada member yang cocok dengan filter pencarian.'}
          </p>
          {(searchQuery || packageFilter !== 'ALL' || statusFilter !== 'ALL') && (
            <button
              type="button"
              className="btn secondary small"
              onClick={() => {
                setSearchQuery('');
                setPackageFilter('ALL');
                setStatusFilter('ALL');
              }}
            >
              <RotateCcw size={14} /> Reset Filter
            </button>
          )}
        </div>
      ) : (
        <div className="table-wrap admin-members-table-wrap">
          <table className="adm2-compact-table admin-members-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Paket Aktif</th>
                <th>Perangkat</th>
                <th>Status</th>
                <th className="col-actions">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => {
                const isConfirmingDisable = pendingToggleUserId === user.id;
                const pkgList =
                  Array.isArray(user.ownedPackageIds) && user.ownedPackageIds.length > 0
                    ? user.ownedPackageIds
                    : user.packageId
                      ? [user.packageId]
                      : [];
                const pkgSummary =
                  pkgList.length > 0
                    ? pkgList
                        .map((id: string) => packageTitleById.get(id) || user.packageTitle || id)
                        .join(' · ')
                    : user.packageTitle || 'Belum ada paket';
                const remainingSwitches =
                  typeof user.deviceSwitchLimit === 'number' &&
                  typeof user.deviceSwitchCount === 'number'
                    ? Math.max(0, user.deviceSwitchLimit - user.deviceSwitchCount)
                    : null;

                return (
                  <tr key={user.id}>
                    <td data-label="Member">
                      <div className="adm2-member-cell">
                        <strong>{user.name || 'Peserta ASN'}</strong>
                        <small>
                          {user.email}
                          {user.whatsapp ? ` · ${user.whatsapp}` : ''}
                        </small>
                      </div>
                    </td>
                    <td data-label="Paket Aktif">
                      <span className="adm2-pkg-summary">{pkgSummary}</span>
                    </td>
                    <td data-label="Perangkat" className="tabular-num">
                      <span className="adm2-device-meta">
                        <Smartphone size={13} aria-hidden="true" />
                        <span>{sanitizeDeviceLabel(user.activeDeviceLabel) || 'Siap masuk'}</span>
                      </span>
                      {remainingSwitches !== null && (
                        <small className="adm2-muted-block tabular-num">
                          Sisa pindah: {remainingSwitches}x
                        </small>
                      )}
                    </td>
                    <td data-label="Status">
                      <span
                        className={`adm2-status-text ${
                          user.enabled ? 'is-ok' : 'is-err'
                        }`}
                      >
                        {user.enabled ? (
                          <>
                            <ShieldCheck size={14} /> Aktif
                          </>
                        ) : (
                          <>
                            <UserX size={14} /> Nonaktif
                          </>
                        )}
                      </span>
                    </td>
                    <td data-label="Aksi" className="col-actions">
                      <div className="adm2-row-actions">
                        <button
                          type="button"
                          className="btn ghost small"
                          disabled={busy}
                          title="Reset sesi perangkat & kuota pindah perangkat"
                          onClick={() => onResetDevice(user)}
                        >
                          <Smartphone size={14} /> Reset Sesi
                        </button>
                        {isConfirmingDisable ? (
                          <span className="adm2-inline-confirm">
                            <button
                              type="button"
                              className="btn danger small"
                              disabled={busy}
                              onClick={() => {
                                setPendingToggleUserId(null);
                                onToggleEnabled(user);
                              }}
                            >
                              Ya, Nonaktifkan
                            </button>
                            <button
                              type="button"
                              className="btn ghost small"
                              onClick={() => setPendingToggleUserId(null)}
                            >
                              Batal
                            </button>
                          </span>
                        ) : user.enabled ? (
                          <button
                            type="button"
                            className="btn secondary small"
                            disabled={busy}
                            onClick={() => setPendingToggleUserId(user.id)}
                          >
                            <UserX size={14} /> Nonaktifkan
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn small"
                            disabled={busy}
                            onClick={() => onToggleEnabled(user)}
                          >
                            <UserCheck size={14} /> Aktifkan
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default AdminMembersPanel;
