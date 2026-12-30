import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  Eye,
  Loader2,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Smartphone,
  Trash2,
  Wallet,
  X,
  XCircle
} from 'lucide-react';
import {
  buildCustomerGoogleApprovalWaUrl,
  formatRupiah
} from '../../engine/localCatStorage';
import type {
  ManagedUser2027,
  OrderRecord2027,
  SalesPackage2027
} from '../../types';

export interface AdminOrderWorkspaceProps {
  actorRole: 'owner' | 'admin';
  orders: OrderRecord2027[];
  managedUsers: ManagedUser2027[];
  salesPackages: SalesPackage2027[];
  busy: boolean;
  syncing?: boolean;
  processingOrderId: string | null;
  processingAction: 'approve' | 'reject' | 'delete' | null;
  orderStatusFilter: 'all' | 'pending' | 'approved' | 'rejected';
  orderSearchQuery: string;
  lastApprovedOrder: {
    buyerName: string;
    buyerEmail: string;
    buyerWhatsapp: string;
    packageTitle: string;
  } | null;
  showManualUserForm: boolean;
  manualBuyerName: string;
  manualBuyerEmail: string;
  manualBuyerWhatsapp: string;
  manualPackageId: string;
  onChangeStatusFilter: (
    next: 'all' | 'pending' | 'approved' | 'rejected'
  ) => void;
  onChangeSearchQuery: (q: string) => void;
  onRefreshOrders: () => void;
  onApproveOrder: (orderId: string) => void;
  onRejectOrder: (orderId: string) => void;
  onDeleteRejectedOrder?: (orderId: string) => void;
  onDismissApprovedBanner?: () => void;
  onToggleManualUserForm?: () => void;
  onChangeManualField?: (
    field: 'name' | 'email' | 'whatsapp' | 'packageId',
    value: string
  ) => void;
  onSubmitManualOrder?: (e: React.FormEvent) => void;
  onToggleMemberEnabled?: (user: ManagedUser2027) => void;
  onResetMemberDevice?: (user: ManagedUser2027) => void;
  onNotify?: (msg: string) => void;
}

function formatOrderDate(iso?: string | null): { date: string; time: string } {
  if (!iso) return { date: '—', time: '' };
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return { date: '—', time: '' };
  try {
    const date = parsed.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    const time = parsed.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    });
    return { date, time };
  } catch {
    return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
  }
}

function getStatusMeta(status: OrderRecord2027['status']): {
  label: string;
  shortLabel: string;
  className: string;
} {
  if (status === 'pending') {
    return {
      label: 'Menunggu Verifikasi',
      shortLabel: 'Menunggu',
      className: 'is-pending'
    };
  }
  if (status === 'approved') {
    return {
      label: 'Disetujui / Aktif',
      shortLabel: 'Aktif',
      className: 'is-approved'
    };
  }
  return {
    label: 'Ditolak / Batal',
    shortLabel: 'Ditolak',
    className: 'is-rejected'
  };
}

function buildOrderWaUrl(order: OrderRecord2027): string {
  return buildCustomerGoogleApprovalWaUrl({
    customerName: order.buyerName,
    customerEmail: order.buyerEmail,
    customerWhatsapp: order.buyerWhatsapp || '081234567890',
    packageTitle: order.packageTitle
  });
}

function buildContactBuyerWaUrl(order: OrderRecord2027): string {
  const digits = String(order.buyerWhatsapp || '').replace(/\D/g, '');
  const phone = digits.startsWith('0')
    ? `62${digits.slice(1)}`
    : digits.startsWith('8')
      ? `62${digits}`
      : digits;
  const text = encodeURIComponent(
    `Halo Kak ${order.buyerName}, kami dari Admin CAT StudiHome ingin menindaklanjuti pesanan ${order.id} (${order.packageTitle}).`
  );
  return phone ? `https://wa.me/${phone}?text=${text}` : buildOrderWaUrl(order);
}

export const AdminOrderWorkspace: React.FC<AdminOrderWorkspaceProps> = ({
  actorRole,
  orders,
  managedUsers,
  salesPackages,
  busy,
  syncing = false,
  processingOrderId,
  processingAction,
  orderStatusFilter,
  orderSearchQuery,
  lastApprovedOrder,
  showManualUserForm,
  manualBuyerName,
  manualBuyerEmail,
  manualBuyerWhatsapp,
  manualPackageId,
  onChangeStatusFilter,
  onChangeSearchQuery,
  onRefreshOrders,
  onApproveOrder,
  onRejectOrder,
  onDeleteRejectedOrder,
  onDismissApprovedBanner,
  onToggleManualUserForm,
  onChangeManualField,
  onSubmitManualOrder,
  onToggleMemberEnabled,
  onResetMemberDevice,
  onNotify
}) => {
  const isOwner = actorRole === 'owner';
  const [packageFilter, setPackageFilter] = useState<string>('ALL');
  const [detailOrder, setDetailOrder] = useState<OrderRecord2027 | null>(null);
  const [confirmRejectOrder, setConfirmRejectOrder] =
    useState<OrderRecord2027 | null>(null);
  const [confirmDeleteOrder, setConfirmDeleteOrder] =
    useState<OrderRecord2027 | null>(null);
  const [copiedId, setCopiedId] = useState<string>('');

  useEffect(() => {
    if (!detailOrder && !confirmRejectOrder && !confirmDeleteOrder) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (confirmDeleteOrder) setConfirmDeleteOrder(null);
        else if (confirmRejectOrder) setConfirmRejectOrder(null);
        else setDetailOrder(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailOrder, confirmRejectOrder, confirmDeleteOrder]);

  // Keep detail modal synced with latest order state after approve/reject/delete
  useEffect(() => {
    if (!detailOrder) return;
    const latest = orders.find(o => o.id === detailOrder.id);
    if (!latest) {
      setDetailOrder(null);
    } else if (latest.status !== detailOrder.status) {
      setDetailOrder(latest);
    }
  }, [orders, detailOrder]);

  const userByEmail = useMemo(() => {
    const map = new Map<string, ManagedUser2027>();
    if (!isOwner) return map;
    for (const u of managedUsers) {
      if (u.email) map.set(u.email.trim().toLowerCase(), u);
    }
    return map;
  }, [isOwner, managedUsers]);

  const metrics = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    let approvedAmount = 0;
    let totalAmount = 0;
    for (const ord of orders) {
      const amt = Number(ord.amount) || 0;
      totalAmount += amt;
      if (ord.status === 'pending') pending += 1;
      else if (ord.status === 'approved') {
        approved += 1;
        approvedAmount += amt;
      } else {
        rejected += 1;
      }
    }
    return {
      total: orders.length,
      pending,
      approved,
      rejected,
      approvedAmount,
      totalAmount
    };
  }, [orders]);

  const packageOptions = useMemo(() => {
    const set = new Set<string>();
    for (const ord of orders) {
      if (ord.packageTitle?.trim()) set.add(ord.packageTitle.trim());
    }
    for (const pkg of salesPackages) {
      if (pkg.title?.trim()) set.add(pkg.title.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'id-ID'));
  }, [orders, salesPackages]);

  const filteredOrders = useMemo(() => {
    const q = orderSearchQuery.trim().toLowerCase();
    return orders
      .filter(ord => {
        if (orderStatusFilter === 'pending' && ord.status !== 'pending') {
          return false;
        }
        if (orderStatusFilter === 'approved' && ord.status !== 'approved') {
          return false;
        }
        if (orderStatusFilter === 'rejected' && ord.status !== 'rejected') {
          return false;
        }
        if (
          packageFilter !== 'ALL' &&
          (ord.packageTitle || '').trim().toLowerCase() !==
            packageFilter.toLowerCase()
        ) {
          return false;
        }
        if (!q) return true;
        return (
          (ord.id || '').toLowerCase().includes(q) ||
          (ord.buyerName || '').toLowerCase().includes(q) ||
          (ord.buyerEmail || '').toLowerCase().includes(q) ||
          (ord.buyerWhatsapp || '').toLowerCase().includes(q) ||
          (ord.packageTitle || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        // Prioritize pending orders first, then newest timestamp
        if (a.status === 'pending' && b.status !== 'pending') return -1;
        if (b.status === 'pending' && a.status !== 'pending') return 1;
        return (
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
        );
      });
  }, [orders, orderStatusFilter, packageFilter, orderSearchQuery]);

  const handleCopyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(value);
      onNotify?.(`${label} disalin: ${value}`);
      window.setTimeout(() => {
        setCopiedId(prev => (prev === value ? '' : prev));
      }, 1800);
    } catch {
      onNotify?.(`Salin manual ${label}: ${value}`);
    }
  };

  const hasActiveFilter =
    orderStatusFilter !== 'all' ||
    packageFilter !== 'ALL' ||
    orderSearchQuery.trim().length > 0;

  return (
    <div className="admin-ow-root" data-testid="admin-order-workspace">
      {/* Banner sukses approval */}
      {lastApprovedOrder && (
        <div
          className="admin-ow-success-banner"
          role="status"
          data-testid="generated-login-code-banner"
        >
          <div className="admin-ow-success-copy">
            <span className="admin-ow-success-eyebrow">
              <CheckCircle2 size={14} aria-hidden="true" /> AKSES GOOGLE DISETUJUI
            </span>
            <h3>
              {lastApprovedOrder.buyerName}{' '}
              <span className="admin-ow-success-email">
                ({lastApprovedOrder.buyerEmail})
              </span>
            </h3>
            <p>
              Paket <strong>{lastApprovedOrder.packageTitle}</strong> aktif
              otomatis saat peserta masuk via Google.
              <span
                className="admin-ow-access-chip"
                data-testid="approved-access-badge"
              >
                Login via Google
              </span>
            </p>
          </div>
          <div className="admin-ow-success-actions">
            <a
              href={buildCustomerGoogleApprovalWaUrl({
                customerName: lastApprovedOrder.buyerName,
                customerEmail: lastApprovedOrder.buyerEmail,
                customerWhatsapp:
                  lastApprovedOrder.buyerWhatsapp || '081234567890',
                packageTitle: lastApprovedOrder.packageTitle
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-ow-btn is-wa"
              data-testid="send-wa-customer-btn"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Kirim WA</span>
            </a>
            {onDismissApprovedBanner && (
              <button
                type="button"
                className="admin-ow-icon-btn"
                aria-label="Tutup pemberitahuan persetujuan"
                onClick={onDismissApprovedBanner}
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* 4 Kartu KPI Interaktif (klik untuk filter langsung) */}
      <section
        className="admin-ow-kpi-grid"
        aria-label="Ringkasan statistik order"
        data-testid="admin-order-kpi-grid"
      >
        <button
          type="button"
          className={`admin-ow-kpi-card is-pending${
            metrics.pending > 0 ? ' has-alert' : ''
          }${orderStatusFilter === 'pending' ? ' is-selected' : ''}`}
          onClick={() =>
            onChangeStatusFilter(
              orderStatusFilter === 'pending' ? 'all' : 'pending'
            )
          }
          aria-pressed={orderStatusFilter === 'pending'}
        >
          <div className="admin-ow-kpi-top">
            <span className="admin-ow-kpi-label">Perlu Verifikasi</span>
            <span className="admin-ow-kpi-icon is-amber" aria-hidden="true">
              <Clock3 size={16} />
            </span>
          </div>
          <strong className="admin-ow-kpi-value tabular-num">
            {metrics.pending}
          </strong>
          <small className="admin-ow-kpi-sub">
            {metrics.pending > 0 ? 'Perlu tindakan segera' : 'Semua sudah diproses'}
          </small>
        </button>

        <button
          type="button"
          className={`admin-ow-kpi-card is-approved${
            orderStatusFilter === 'approved' ? ' is-selected' : ''
          }`}
          onClick={() =>
            onChangeStatusFilter(
              orderStatusFilter === 'approved' ? 'all' : 'approved'
            )
          }
          aria-pressed={orderStatusFilter === 'approved'}
        >
          <div className="admin-ow-kpi-top">
            <span className="admin-ow-kpi-label">Disetujui / Aktif</span>
            <span className="admin-ow-kpi-icon is-emerald" aria-hidden="true">
              <CheckCircle2 size={16} />
            </span>
          </div>
          <strong className="admin-ow-kpi-value tabular-num">
            {metrics.approved}
          </strong>
          <small className="admin-ow-kpi-sub tabular-num">
            Aktif {formatRupiah(metrics.approvedAmount)}
          </small>
        </button>

        <button
          type="button"
          className={`admin-ow-kpi-card is-rejected${
            orderStatusFilter === 'rejected' ? ' is-selected' : ''
          }`}
          onClick={() =>
            onChangeStatusFilter(
              orderStatusFilter === 'rejected' ? 'all' : 'rejected'
            )
          }
          aria-pressed={orderStatusFilter === 'rejected'}
        >
          <div className="admin-ow-kpi-top">
            <span className="admin-ow-kpi-label">Ditolak / Batal</span>
            <span className="admin-ow-kpi-icon is-rose" aria-hidden="true">
              <XCircle size={16} />
            </span>
          </div>
          <strong className="admin-ow-kpi-value tabular-num">
            {metrics.rejected}
          </strong>
          <small className="admin-ow-kpi-sub">
            Bisa disetujui ulang
          </small>
        </button>

        <button
          type="button"
          className={`admin-ow-kpi-card is-total${
            orderStatusFilter === 'all' ? ' is-selected' : ''
          }`}
          onClick={() => onChangeStatusFilter('all')}
          aria-pressed={orderStatusFilter === 'all'}
        >
          <div className="admin-ow-kpi-top">
            <span className="admin-ow-kpi-label">Total Order</span>
            <span className="admin-ow-kpi-icon is-navy" aria-hidden="true">
              <Wallet size={16} />
            </span>
          </div>
          <strong className="admin-ow-kpi-value tabular-num">
            {metrics.total}
          </strong>
          <small className="admin-ow-kpi-sub tabular-num">
            Total {formatRupiah(metrics.totalAmount)}
          </small>
        </button>
      </section>

      {/* Panel Utama Order */}
      <section
        className="admin-ow-panel"
        data-testid="admin-unified-orders-users-section"
      >
        <div className="admin-ow-panel-head">
          <div className="admin-ow-panel-title">
            <h2>
              Daftar Order{' '}
              <span className="admin-ow-count-badge tabular-num">
                {filteredOrders.length}
              </span>
            </h2>
            <p>
              {isOwner
                ? 'Verifikasi pesanan masuk, pantau nominal, dan kelola status aktivasi peserta.'
                : 'Fokus verifikasi pesanan masuk, cek detail pembeli, lalu setujui atau tolak order.'}
            </p>
          </div>
          <div className="admin-ow-head-actions">
            <button
              type="button"
              className="admin-ow-btn is-secondary"
              disabled={busy || syncing}
              onClick={onRefreshOrders}
            >
              <RefreshCw
                size={15}
                className={syncing ? 'admin-ow-spin' : ''}
                aria-hidden="true"
              />
              <span>{syncing ? 'Menyinkronkan…' : 'Muat Ulang'}</span>
            </button>
            {isOwner && onToggleManualUserForm && (
              <button
                type="button"
                className="admin-ow-btn is-primary"
                data-testid="admin-toggle-manual-user-btn"
                onClick={onToggleManualUserForm}
              >
                <Plus size={15} aria-hidden="true" />
                <span>{showManualUserForm ? 'Tutup Form' : 'Tambah Akun'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Form Tambah Akun Manual (KHUSUS OWNER) */}
        {isOwner && showManualUserForm && onSubmitManualOrder && (
          <form
            onSubmit={onSubmitManualOrder}
            className="admin-ow-manual-form"
          >
            <input
              required
              placeholder="Nama Lengkap Peserta"
              aria-label="Nama Lengkap Peserta Baru"
              value={manualBuyerName}
              onChange={e => onChangeManualField?.('name', e.target.value)}
            />
            <input
              required
              type="email"
              placeholder="Email Login Google"
              aria-label="Email Peserta Baru"
              value={manualBuyerEmail}
              onChange={e => onChangeManualField?.('email', e.target.value)}
            />
            <input
              type="tel"
              placeholder="Nomor WA (0812...)"
              aria-label="Nomor WA Peserta Baru"
              value={manualBuyerWhatsapp}
              onChange={e => onChangeManualField?.('whatsapp', e.target.value)}
            />
            <select
              aria-label="Pilih Paket Peserta Baru"
              value={manualPackageId}
              onChange={e => onChangeManualField?.('packageId', e.target.value)}
            >
              {salesPackages.map(sp => (
                <option key={sp.id} value={sp.id}>
                  {sp.title} ({formatRupiah(sp.discountPrice)})
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="admin-ow-btn is-primary"
              disabled={busy}
            >
              <Plus size={15} aria-hidden="true" />
              <span>Buat &amp; Aktifkan</span>
            </button>
          </form>
        )}

        {/* Toolbar Filter Ringkas & Rapi */}
        <div className="admin-ow-toolbar">
          <div className="admin-ow-toolbar-top">
            <label className="admin-ow-search">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                placeholder="Cari nama, email, WA, paket, atau ID order…"
                aria-label="Cari order"
                value={orderSearchQuery}
                onChange={e => onChangeSearchQuery(e.target.value)}
              />
              {orderSearchQuery && (
                <button
                  type="button"
                  className="admin-ow-search-clear"
                  aria-label="Hapus pencarian"
                  onClick={() => onChangeSearchQuery('')}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </label>

            <select
              className="admin-ow-pkg-select"
              aria-label="Filter berdasarkan paket"
              value={packageFilter}
              onChange={e => setPackageFilter(e.target.value)}
            >
              <option value="ALL">Semua Paket</option>
              {packageOptions.map(title => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>

          <div
            className="admin-ow-chip-group"
            role="group"
            aria-label="Filter status order"
          >
            <button
              type="button"
              className={`admin-ow-chip${
                orderStatusFilter === 'all' ? ' is-active' : ''
              }`}
              onClick={() => onChangeStatusFilter('all')}
            >
              Semua <span className="tabular-num">{metrics.total}</span>
            </button>
            <button
              type="button"
              className={`admin-ow-chip is-amber${
                orderStatusFilter === 'pending' ? ' is-active' : ''
              }`}
              onClick={() => onChangeStatusFilter('pending')}
            >
              Menunggu <span className="tabular-num">{metrics.pending}</span>
            </button>
            <button
              type="button"
              className={`admin-ow-chip is-emerald${
                orderStatusFilter === 'approved' ? ' is-active' : ''
              }`}
              onClick={() => onChangeStatusFilter('approved')}
            >
              Aktif / Lunas{' '}
              <span className="tabular-num">{metrics.approved}</span>
            </button>
            <button
              type="button"
              className={`admin-ow-chip is-rose${
                orderStatusFilter === 'rejected' ? ' is-active' : ''
              }`}
              onClick={() => onChangeStatusFilter('rejected')}
            >
              Ditolak <span className="tabular-num">{metrics.rejected}</span>
            </button>
          </div>
        </div>

        {/* Empty State */}
        {filteredOrders.length === 0 ? (
          <div className="admin-ow-empty">
            <div className="admin-ow-empty-icon" aria-hidden="true">
              <ShoppingBag size={24} />
            </div>
            <strong>
              {orders.length === 0
                ? 'Belum ada pesanan masuk'
                : 'Tidak ada order yang cocok dengan filter'}
            </strong>
            <p>
              {orders.length === 0
                ? 'Pesanan baru dari halaman pembelian QRIS akan otomatis tampil di sini.'
                : 'Coba ubah kata kunci pencarian, status, atau pilihan paket.'}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                className="admin-ow-btn is-secondary"
                onClick={() => {
                  onChangeStatusFilter('all');
                  onChangeSearchQuery('');
                  setPackageFilter('ALL');
                }}
              >
                Reset Filter
              </button>
            )}
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="admin-ow-table-wrap">
              <table
                className="admin-ow-table"
                data-testid="admin-orders-table"
              >
                <thead>
                  <tr>
                    <th className="col-id">ID &amp; Waktu</th>
                    <th className="col-buyer">Pembeli</th>
                    <th className="col-pkg">Paket</th>
                    <th className="col-amount">Nominal</th>
                    <th className="col-status">Status</th>
                    <th className="col-actions">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(ord => {
                    const meta = getStatusMeta(ord.status);
                    const dt = formatOrderDate(ord.createdAt);
                    const isRowProcessing = processingOrderId === ord.id;
                    const isApproving =
                      isRowProcessing && processingAction === 'approve';
                    const isRejecting =
                      isRowProcessing && processingAction === 'reject';
                    const isDeleting =
                      isRowProcessing && processingAction === 'delete';

                    return (
                      <tr
                        key={ord.id}
                        className={`admin-ow-row ${meta.className}`}
                      >
                        <td className="col-id">
                          <div className="admin-ow-id-cell">
                            <button
                              type="button"
                              className="admin-ow-id-btn tabular-num"
                              title="Salin ID Order"
                              onClick={() =>
                                void handleCopyText(ord.id, 'ID Order')
                              }
                            >
                              <span>{ord.id}</span>
                              {copiedId === ord.id ? (
                                <Check size={12} aria-hidden="true" />
                              ) : (
                                <Copy size={12} aria-hidden="true" />
                              )}
                            </button>
                            <small className="tabular-num">
                              {dt.date}
                              {dt.time ? ` · ${dt.time}` : ''}
                            </small>
                          </div>
                        </td>

                        <td className="col-buyer">
                          <div className="admin-ow-buyer-cell">
                            <strong>{ord.buyerName || 'Tanpa Nama'}</strong>
                            <span>{ord.buyerEmail}</span>
                            <small className="tabular-num">
                              WA: {ord.buyerWhatsapp || '—'}
                            </small>
                          </div>
                        </td>

                        <td className="col-pkg">
                          <span className="admin-ow-pkg-name">
                            {ord.packageTitle || ord.packageId}
                          </span>
                        </td>

                        <td className="col-amount tabular-num">
                          <strong>{formatRupiah(Number(ord.amount) || 0)}</strong>
                        </td>

                        <td className="col-status">
                          <span className={`admin-ow-status ${meta.className}`}>
                            {meta.shortLabel}
                          </span>
                        </td>

                        <td className="col-actions">
                          <div className="admin-ow-row-actions">
                            <button
                              type="button"
                              className="admin-ow-act-btn is-ghost is-icon-only"
                              title="Lihat detail order"
                              aria-label={`Detail order ${ord.id}`}
                              onClick={() => setDetailOrder(ord)}
                            >
                              <Eye size={14} aria-hidden="true" />
                            </button>

                            {(ord.status === 'pending' ||
                              ord.status === 'rejected') && (
                              <button
                                type="button"
                                className="admin-ow-act-btn is-approve"
                                disabled={isRowProcessing}
                                aria-label={`Setujui order ${ord.buyerName}`}
                                onClick={() => onApproveOrder(ord.id)}
                              >
                                {isApproving ? (
                                  <Loader2
                                    size={14}
                                    className="admin-ow-spin"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Check size={14} aria-hidden="true" />
                                )}
                                <span>
                                  {isApproving ? 'Proses…' : 'Setujui'}
                                </span>
                              </button>
                            )}

                            {ord.status === 'pending' && (
                              <button
                                type="button"
                                className="admin-ow-act-btn is-reject"
                                disabled={isRowProcessing}
                                aria-label={`Tolak order ${ord.buyerName}`}
                                onClick={() => setConfirmRejectOrder(ord)}
                              >
                                {isRejecting ? (
                                  <Loader2
                                    size={14}
                                    className="admin-ow-spin"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <XCircle size={14} aria-hidden="true" />
                                )}
                                <span>Tolak</span>
                              </button>
                            )}

                            {ord.status === 'rejected' &&
                              onDeleteRejectedOrder && (
                                <button
                                  type="button"
                                  className="admin-ow-act-btn is-delete"
                                  data-testid={`delete-order-${ord.id}`}
                                  disabled={isRowProcessing}
                                  aria-label={`Hapus permanen order ${ord.buyerName}`}
                                  onClick={() => setConfirmDeleteOrder(ord)}
                                >
                                  {isDeleting ? (
                                    <Loader2
                                      size={14}
                                      className="admin-ow-spin"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Trash2 size={14} aria-hidden="true" />
                                  )}
                                  <span>{isDeleting ? 'Hapus…' : 'Hapus'}</span>
                                </button>
                              )}

                            {ord.status === 'approved' && (
                              <a
                                href={buildOrderWaUrl(ord)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="admin-ow-act-btn is-wa"
                                data-testid={`wa-order-customer-${ord.id}`}
                                aria-label={`Kirim WA ke ${ord.buyerName}`}
                              >
                                <MessageCircle size={14} aria-hidden="true" />
                                <span>WA</span>
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARD LIST (360px - 859px, touch target >= 44px, 0 horizontal overflow) */}
            <div
              className="admin-ow-card-list"
              data-testid="admin-orders-mobile-cards"
            >
              {filteredOrders.map(ord => {
                const meta = getStatusMeta(ord.status);
                const dt = formatOrderDate(ord.createdAt);
                const isRowProcessing = processingOrderId === ord.id;
                const isApproving =
                  isRowProcessing && processingAction === 'approve';
                const isRejecting =
                  isRowProcessing && processingAction === 'reject';
                const isDeleting =
                  isRowProcessing && processingAction === 'delete';

                return (
                  <article
                    key={`card-${ord.id}`}
                    className={`admin-ow-card ${meta.className}`}
                  >
                    <div className="admin-ow-card-head">
                      <span className={`admin-ow-status ${meta.className}`}>
                        {meta.shortLabel}
                      </span>
                      <span className="admin-ow-card-time tabular-num">
                        {dt.date}
                        {dt.time ? ` · ${dt.time}` : ''}
                      </span>
                    </div>

                    <div className="admin-ow-card-body">
                      <strong className="admin-ow-card-name">
                        {ord.buyerName || 'Tanpa Nama'}
                      </strong>
                      <span className="admin-ow-card-email">
                        {ord.buyerEmail}
                      </span>
                      <div className="admin-ow-card-meta">
                        <span className="admin-ow-card-pkg">
                          {ord.packageTitle || ord.packageId}
                        </span>
                        <strong className="admin-ow-card-price tabular-num">
                          {formatRupiah(Number(ord.amount) || 0)}
                        </strong>
                      </div>
                      <small className="admin-ow-card-id tabular-num">
                        {ord.id} · WA: {ord.buyerWhatsapp || '—'}
                      </small>
                    </div>

                    <div className="admin-ow-card-actions">
                      <button
                        type="button"
                        className="admin-ow-m-btn is-ghost"
                        onClick={() => setDetailOrder(ord)}
                      >
                        <Eye size={15} aria-hidden="true" />
                        <span>Detail</span>
                      </button>

                      {(ord.status === 'pending' ||
                        ord.status === 'rejected') && (
                        <button
                          type="button"
                          className="admin-ow-m-btn is-approve"
                          disabled={isRowProcessing}
                          onClick={() => onApproveOrder(ord.id)}
                        >
                          {isApproving ? (
                            <Loader2
                              size={15}
                              className="admin-ow-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <Check size={15} aria-hidden="true" />
                          )}
                          <span>{isApproving ? 'Proses…' : 'Setujui'}</span>
                        </button>
                      )}

                      {ord.status === 'pending' && (
                        <button
                          type="button"
                          className="admin-ow-m-btn is-reject"
                          disabled={isRowProcessing}
                          onClick={() => setConfirmRejectOrder(ord)}
                        >
                          {isRejecting ? (
                            <Loader2
                              size={15}
                              className="admin-ow-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle size={15} aria-hidden="true" />
                          )}
                          <span>Tolak</span>
                        </button>
                      )}

                      {ord.status === 'rejected' && onDeleteRejectedOrder && (
                        <button
                          type="button"
                          className="admin-ow-m-btn is-delete"
                          data-testid={`delete-order-mobile-${ord.id}`}
                          disabled={isRowProcessing}
                          aria-label={`Hapus permanen order ${ord.buyerName}`}
                          onClick={() => setConfirmDeleteOrder(ord)}
                        >
                          {isDeleting ? (
                            <Loader2
                              size={15}
                              className="admin-ow-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <Trash2 size={15} aria-hidden="true" />
                          )}
                          <span>{isDeleting ? 'Hapus…' : 'Hapus'}</span>
                        </button>
                      )}

                      {ord.status === 'approved' && (
                        <a
                          href={buildOrderWaUrl(ord)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="admin-ow-m-btn is-wa"
                        >
                          <MessageCircle size={15} aria-hidden="true" />
                          <span>Kirim WA</span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Modal Detail Order & Bukti */}
      {detailOrder && (() => {
        const meta = getStatusMeta(detailOrder.status);
        const created = formatOrderDate(detailOrder.createdAt);
        const approved = formatOrderDate(detailOrder.approvedAt);
        const matchedUser = isOwner
          ? userByEmail.get((detailOrder.buyerEmail || '').trim().toLowerCase())
          : undefined;
        const isRowProcessing = processingOrderId === detailOrder.id;
        const isApproving = isRowProcessing && processingAction === 'approve';
        const isDeleting = isRowProcessing && processingAction === 'delete';
        return (
          <div
            className="admin-ow-modal-backdrop"
            role="presentation"
            onClick={e => {
              if (e.target === e.currentTarget) setDetailOrder(null);
            }}
          >
            <div
              className="admin-ow-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="admin-ow-detail-title"
              data-testid="admin-order-detail-modal"
            >
              <div className="admin-ow-modal-head">
                <div>
                  <span className={`admin-ow-status ${meta.className}`}>
                    {meta.label}
                  </span>
                  <h3 id="admin-ow-detail-title">Detail Order</h3>
                </div>
                <button
                  type="button"
                  className="admin-ow-icon-btn"
                  aria-label="Tutup detail order"
                  onClick={() => setDetailOrder(null)}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="admin-ow-modal-body">
                <div className="admin-ow-detail-grid">
                  <div className="admin-ow-detail-item">
                    <span>ID Order</span>
                    <button
                      type="button"
                      className="admin-ow-id-btn tabular-num"
                      onClick={() =>
                        void handleCopyText(detailOrder.id, 'ID Order')
                      }
                    >
                      <strong>{detailOrder.id}</strong>
                      <Copy size={13} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="admin-ow-detail-item">
                    <span>Nominal</span>
                    <strong className="admin-ow-detail-amount tabular-num">
                      {formatRupiah(Number(detailOrder.amount) || 0)}
                    </strong>
                  </div>
                  <div className="admin-ow-detail-item">
                    <span>Nama Pembeli</span>
                    <strong>{detailOrder.buyerName || '—'}</strong>
                  </div>
                  <div className="admin-ow-detail-item">
                    <span>Email Login Google</span>
                    <strong className="admin-ow-break">
                      {detailOrder.buyerEmail || '—'}
                    </strong>
                  </div>
                  <div className="admin-ow-detail-item">
                    <span>Nomor WhatsApp</span>
                    <strong className="tabular-num">
                      {detailOrder.buyerWhatsapp || '—'}
                    </strong>
                  </div>
                  <div className="admin-ow-detail-item">
                    <span>Paket Dipilih</span>
                    <strong>
                      {detailOrder.packageTitle || detailOrder.packageId}
                    </strong>
                  </div>
                  <div className="admin-ow-detail-item">
                    <span>Tanggal Masuk</span>
                    <strong className="tabular-num">
                      {created.date}
                      {created.time ? ` · ${created.time}` : ''}
                    </strong>
                  </div>
                  <div className="admin-ow-detail-item">
                    <span>Tanggal Aktivasi</span>
                    <strong className="tabular-num">
                      {detailOrder.approvedAt
                        ? `${approved.date}${approved.time ? ` · ${approved.time}` : ''}`
                        : 'Belum diaktifkan'}
                    </strong>
                  </div>
                </div>

                {isOwner && matchedUser && matchedUser.role !== 'admin' && (
                  <div className="admin-ow-owner-user-box">
                    <div>
                      <strong>Kontrol Member (Khusus Owner)</strong>
                      <small className="tabular-num">
                        Status: {matchedUser.enabled ? 'Aktif' : 'Nonaktif'} ·
                        Kuota pindah perangkat:{' '}
                        {matchedUser.deviceSwitchCount ?? 0}/
                        {matchedUser.deviceSwitchLimit ?? 3}x
                      </small>
                    </div>
                    <div className="admin-ow-owner-user-btns">
                      {onResetMemberDevice && (
                        <button
                          type="button"
                          className="admin-ow-btn is-secondary"
                          disabled={busy}
                          onClick={() => onResetMemberDevice(matchedUser)}
                        >
                          <Smartphone size={14} aria-hidden="true" />
                          <span>Reset Perangkat</span>
                        </button>
                      )}
                      {onToggleMemberEnabled && (
                        <button
                          type="button"
                          className="admin-ow-btn is-secondary"
                          disabled={busy}
                          onClick={() => onToggleMemberEnabled(matchedUser)}
                        >
                          {matchedUser.enabled ? 'Nonaktifkan' : 'Aktifkan'}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                <div className="admin-ow-proof-note">
                  Pembayaran diverifikasi melalui mutasi QRIS / konfirmasi
                  WhatsApp pembeli. Pastikan nominal &amp; email Google sudah
                  sesuai sebelum menekan Setujui.
                </div>
              </div>

              <div className="admin-ow-modal-foot">
                <a
                  href={
                    detailOrder.status === 'approved'
                      ? buildOrderWaUrl(detailOrder)
                      : buildContactBuyerWaUrl(detailOrder)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-ow-btn is-wa"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>
                    {detailOrder.status === 'approved'
                      ? 'Kirim Akses via WA'
                      : 'Hubungi via WA'}
                  </span>
                </a>

                {detailOrder.status === 'pending' && (
                  <button
                    type="button"
                    className="admin-ow-btn is-danger-outline"
                    disabled={isRowProcessing}
                    onClick={() => setConfirmRejectOrder(detailOrder)}
                  >
                    <XCircle size={15} aria-hidden="true" />
                    <span>Tolak Order</span>
                  </button>
                )}

                {detailOrder.status === 'rejected' && onDeleteRejectedOrder && (
                  <button
                    type="button"
                    className="admin-ow-btn is-danger-outline"
                    data-testid={`delete-order-modal-${detailOrder.id}`}
                    disabled={isRowProcessing}
                    onClick={() => setConfirmDeleteOrder(detailOrder)}
                  >
                    {isDeleting ? (
                      <Loader2
                        size={15}
                        className="admin-ow-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Trash2 size={15} aria-hidden="true" />
                    )}
                    <span>{isDeleting ? 'Menghapus…' : 'Hapus Permanen'}</span>
                  </button>
                )}

                {(detailOrder.status === 'pending' ||
                  detailOrder.status === 'rejected') && (
                  <button
                    type="button"
                    className="admin-ow-btn is-approve"
                    disabled={isRowProcessing}
                    onClick={() => onApproveOrder(detailOrder.id)}
                  >
                    {isApproving ? (
                      <Loader2
                        size={15}
                        className="admin-ow-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Check size={15} aria-hidden="true" />
                    )}
                    <span>
                      {isApproving ? 'Memproses…' : 'Setujui & Aktifkan'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modal Konfirmasi Tolak / Batalkan Order */}
      {confirmRejectOrder && (
        <div
          className="admin-ow-modal-backdrop is-top"
          role="presentation"
          onClick={e => {
            if (e.target === e.currentTarget) setConfirmRejectOrder(null);
          }}
        >
          <div
            className="admin-ow-modal is-confirm"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="admin-ow-confirm-title"
          >
            <div className="admin-ow-confirm-icon" aria-hidden="true">
              <AlertTriangle size={22} />
            </div>
            <h3 id="admin-ow-confirm-title">Tolak Order Ini?</h3>
            <p>
              Pesanan <strong>{confirmRejectOrder.id}</strong> atas nama{' '}
              <strong>{confirmRejectOrder.buyerName}</strong> (
              {confirmRejectOrder.packageTitle}) akan ditandai sebagai ditolak.
              Anda masih dapat menyetujuinya ulang kapan saja jika pembayaran
              terbukti valid.
            </p>
            <div className="admin-ow-confirm-actions">
              <button
                type="button"
                className="admin-ow-btn is-secondary"
                onClick={() => setConfirmRejectOrder(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="admin-ow-btn is-danger"
                disabled={processingOrderId === confirmRejectOrder.id}
                onClick={() => {
                  const targetId = confirmRejectOrder.id;
                  setConfirmRejectOrder(null);
                  setDetailOrder(prev =>
                    prev && prev.id === targetId ? null : prev
                  );
                  onRejectOrder(targetId);
                }}
              >
                <XCircle size={15} aria-hidden="true" />
                <span>Ya, Tolak Order</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Permanen Order Ditolak */}
      {confirmDeleteOrder && onDeleteRejectedOrder && (
        <div
          className="admin-ow-modal-backdrop is-top"
          role="presentation"
          onClick={e => {
            if (e.target === e.currentTarget) setConfirmDeleteOrder(null);
          }}
        >
          <div
            className="admin-ow-modal is-confirm"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="admin-ow-delete-title"
            data-testid="admin-delete-order-dialog"
          >
            <div className="admin-ow-confirm-icon" aria-hidden="true">
              <Trash2 size={22} />
            </div>
            <h3 id="admin-ow-delete-title">Hapus Permanen Order Ditolak?</h3>
            <p>
              Pesanan <strong className="tabular-num">{confirmDeleteOrder.id}</strong>{' '}
              atas nama <strong>{confirmDeleteOrder.buyerName}</strong> (
              {confirmDeleteOrder.packageTitle || confirmDeleteOrder.packageId}).
              <br />
              Order yang ditolak akan dihapus permanen dari daftar pengelola dan
              riwayat akun member.
            </p>
            <div className="admin-ow-confirm-actions">
              <button
                type="button"
                className="admin-ow-btn is-secondary"
                onClick={() => setConfirmDeleteOrder(null)}
              >
                Batal
              </button>
              <button
                type="button"
                className="admin-ow-btn is-danger"
                data-testid="confirm-delete-order-btn"
                disabled={processingOrderId === confirmDeleteOrder.id}
                onClick={() => {
                  const targetId = confirmDeleteOrder.id;
                  setConfirmDeleteOrder(null);
                  setDetailOrder(prev =>
                    prev && prev.id === targetId ? null : prev
                  );
                  onDeleteRejectedOrder(targetId);
                }}
              >
                {processingOrderId === confirmDeleteOrder.id &&
                processingAction === 'delete' ? (
                  <Loader2
                    size={15}
                    className="admin-ow-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <Trash2 size={15} aria-hidden="true" />
                )}
                <span>Hapus Permanen</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrderWorkspace;
