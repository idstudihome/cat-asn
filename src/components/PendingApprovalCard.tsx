import React from 'react';
import {
  Clock3,
  LogOut,
  MessageCircle,
  Play,
  QrCode,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import type { ServerUserOrderSummary } from '../api';
import {
  ADMIN_WHATSAPP_NUMBER,
  formatRupiah,
  normalizeWhatsappPhone
} from '../engine/localCatStorage';

type PendingApprovalCardProps = {
  email: string;
  fullName: string;
  orders: ServerUserOrderSummary[];
  whatsappAdmin: string;
  busy?: boolean;
  onRefresh: () => void;
  onOrderPackage: () => void;
  onTryDemo: () => void;
  onSignOut: () => void;
};

export default function PendingApprovalCard({
  email,
  fullName,
  orders,
  whatsappAdmin,
  busy = false,
  onRefresh,
  onOrderPackage,
  onTryDemo,
  onSignOut
}: PendingApprovalCardProps) {
  const adminPhone =
    normalizeWhatsappPhone(whatsappAdmin || ADMIN_WHATSAPP_NUMBER) ||
    ADMIN_WHATSAPP_NUMBER;

  const latestPending = orders.find(o => o.status === 'pending') || null;
  const latestOrder = latestPending || orders[0] || null;
  const hasRejectedOnly =
    orders.length > 0 && orders.every(o => o.status === 'rejected');

  const waText = [
    'Halo Admin CAT Siap ASN,',
    'Saya sudah masuk menggunakan Google/Gmail dan menunggu persetujuan akses paket:',
    `Nama: ${fullName || '-'}`,
    `Gmail: ${email || '-'}`,
    ...(latestOrder
      ? [
          `Paket: ${latestOrder.package_title} (${latestOrder.id})`,
          `Nominal: ${formatRupiah(latestOrder.amount)}`
        ]
      : ['Status: Belum memilih paket'])
  ].join('\n');

  const waHref = `https://wa.me/${adminPhone}?text=${encodeURIComponent(waText)}`;

  return (
    <section
      className="pending-approval-gate"
      data-testid="pending-approval-gate"
      aria-labelledby="pending-approval-title"
    >
      <div className="pending-approval-card">
        <div className="pending-approval-icon-wrap" aria-hidden="true">
          <Clock3 size={28} strokeWidth={1.9} />
        </div>

        <span className="pending-approval-kicker">
          <ShieldCheck size={14} aria-hidden="true" />
          Akun Google Terverifikasi
        </span>

        <h1 id="pending-approval-title" className="pending-approval-title">
          {hasRejectedOnly
            ? 'Pesanan Memerlukan Verifikasi Ulang'
            : 'Menunggu Persetujuan Admin'}
        </h1>

        <p className="pending-approval-subtitle">
          Halo <strong>{fullName || email}</strong> (
          <span className="pending-approval-email">{email}</span>).{' '}
          {hasRejectedOnly
            ? 'Pesanan terakhir Anda belum dapat diverifikasi. Silakan hubungi Admin melalui WhatsApp atau lakukan pemesanan ulang.'
            : 'Akses ke paket berbayar akan otomatis terbuka setelah Admin memverifikasi pesanan dan menyetujui akun Gmail Anda.'}
        </p>

        {orders.length > 0 ? (
          <div className="pending-orders-list" aria-label="Status pesanan Anda">
            {orders.slice(0, 5).map(ord => {
              const statusLabel =
                ord.status === 'approved'
                  ? 'Disetujui (Menunggu Aktivasi)'
                  : ord.status === 'rejected'
                    ? 'Ditolak'
                    : 'Menunggu Verifikasi';
              const toneClass =
                ord.status === 'rejected'
                  ? 'is-rejected'
                  : ord.status === 'approved'
                    ? 'is-approved'
                    : 'is-pending';
              return (
                <div key={ord.id} className="pending-order-item">
                  <div className="pending-order-meta">
                    <strong>{ord.package_title}</strong>
                    <small className="tabular-num">
                      {ord.id} · {formatRupiah(ord.amount)}
                    </small>
                  </div>
                  <span className={`pending-order-pill ${toneClass}`}>
                    {statusLabel}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="pending-empty-order-note">
            Belum ada pesanan aktif atas alamat Gmail ini. Pilih paket yang Anda
            inginkan lalu konfirmasi pembayaran melalui WhatsApp Admin.
          </div>
        )}

        <div className="pending-approval-actions">
          <button
            type="button"
            className="btn gold"
            onClick={onRefresh}
            disabled={busy}
            data-testid="pending-refresh-status-btn"
          >
            <RefreshCw size={16} className={busy ? 'spin-icon' : undefined} />
            <span>{busy ? 'Memeriksa…' : 'Cek Status Lagi'}</span>
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn wa-confirm-btn"
            data-testid="pending-wa-confirm-btn"
          >
            <MessageCircle size={16} />
            <span>Konfirmasi via WhatsApp</span>
          </a>

          <button
            type="button"
            className="btn secondary"
            onClick={onOrderPackage}
            data-testid="pending-order-pkg-btn"
          >
            <QrCode size={16} />
            <span>{orders.length > 0 ? 'Pesan Paket Lain' : 'Pilih Paket Belajar'}</span>
          </button>
        </div>

        <div className="pending-approval-footer">
          <button
            type="button"
            className="pending-link-btn"
            onClick={onTryDemo}
          >
            <Play size={14} />
            <span>Uji Coba 10 Soal Gratis</span>
          </button>
          <button
            type="button"
            className="pending-link-btn is-logout"
            onClick={onSignOut}
            data-testid="pending-signout-btn"
          >
            <LogOut size={14} />
            <span>Keluar Akun</span>
          </button>
        </div>
      </div>
    </section>
  );
}
