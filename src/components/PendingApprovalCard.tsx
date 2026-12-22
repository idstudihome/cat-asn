import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  QrCode,
  RefreshCw,
  Save,
  ShieldCheck,
  UserCheck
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
  whatsappNumber?: string;
  orders: ServerUserOrderSummary[];
  whatsappAdmin: string;
  busy?: boolean;
  embedded?: boolean;
  onRefresh: () => void;
  onOrderPackage: () => void;
  onTryDemo: () => void;
  onGoDashboard?: () => void;
  onSaveContactInfo?: (info: {
    fullName: string;
    whatsapp: string;
  }) => Promise<void> | void;
  onSignOut: () => void;
};

export default function PendingApprovalCard({
  email,
  fullName,
  whatsappNumber = '',
  orders,
  whatsappAdmin,
  busy = false,
  embedded = false,
  onRefresh,
  onOrderPackage,
  onTryDemo,
  onGoDashboard,
  onSaveContactInfo,
  onSignOut
}: PendingApprovalCardProps) {
  const adminPhone =
    normalizeWhatsappPhone(whatsappAdmin || ADMIN_WHATSAPP_NUMBER) ||
    ADMIN_WHATSAPP_NUMBER;

  const [nameInput, setNameInput] = useState(fullName || '');
  const [waInput, setWaInput] = useState(whatsappNumber || '');
  const [contactOpen, setContactOpen] = useState(
    () =>
      Boolean(onSaveContactInfo) &&
      ((fullName || '').trim().length < 2 ||
        normalizeWhatsappPhone(whatsappNumber || '').length < 9)
  );
  const [contactSaving, setContactSaving] = useState(false);
  const [contactSaved, setContactSaved] = useState(false);
  const [contactError, setContactError] = useState('');

  useEffect(() => {
    if (fullName && !nameInput) {
      setNameInput(fullName);
    }
  }, [fullName, nameInput]);

  useEffect(() => {
    if (whatsappNumber && !waInput) {
      setWaInput(whatsappNumber);
    }
  }, [whatsappNumber, waInput]);

  const effectiveName = (nameInput || fullName || '').trim();
  const effectiveWa = (waInput || whatsappNumber || '').trim();
  const hasCompleteContact =
    effectiveName.length >= 2 && normalizeWhatsappPhone(effectiveWa).length >= 9;

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const latestPending = pendingOrders[0] || null;
  const latestOrder = latestPending || orders[0] || null;
  const hasRejectedOnly =
    orders.length > 0 && orders.every(o => o.status === 'rejected');

  const buildOrderWaHref = (ord: ServerUserOrderSummary | null) => {
    const waText = [
      'Halo Admin CAT Siap ASN,',
      'Saya ingin konfirmasi pembelian & verifikasi akses paket untuk akun Google/Gmail saya:',
      `Nama: ${effectiveName || '-'}`,
      `WhatsApp: ${effectiveWa || '-'}`,
      `Gmail: ${email || '-'}`,
      ...(ord
        ? [
            `Paket: ${ord.package_title} (${ord.id})`,
            `Nominal: ${formatRupiah(ord.amount)}`
          ]
        : ['Status: Belum memilih paket'])
    ].join('\n');
    return `https://wa.me/${adminPhone}?text=${encodeURIComponent(waText)}`;
  };

  const primaryWaHref = buildOrderWaHref(latestOrder);

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSaveContactInfo) return;
    const cleanName = nameInput.trim();
    const cleanWaDigits = normalizeWhatsappPhone(waInput);
    if (cleanName.length < 2) {
      setContactError('Masukkan nama lengkap minimal 2 huruf.');
      return;
    }
    if (cleanWaDigits.length < 9) {
      setContactError('Masukkan nomor WhatsApp aktif yang valid.');
      return;
    }
    setContactError('');
    setContactSaving(true);
    setContactSaved(false);
    try {
      await onSaveContactInfo({ fullName: cleanName, whatsapp: cleanWaDigits });
      setContactSaved(true);
      setContactOpen(false);
    } catch (err) {
      setContactError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan data kontak. Silakan coba lagi.'
      );
    } finally {
      setContactSaving(false);
    }
  };

  return (
    <section
      className={`pending-approval-gate${embedded ? ' is-embedded' : ''}`}
      data-testid="pending-approval-gate"
      aria-labelledby="pending-approval-title"
    >
      <div className="pending-approval-card">
        <div className="pending-card-head-row">
          <div className="pending-approval-icon-wrap" aria-hidden="true">
            {hasRejectedOnly ? (
              <Lock size={24} strokeWidth={2} />
            ) : (
              <Clock3 size={24} strokeWidth={2} />
            )}
          </div>
          <div className="pending-head-copy">
            <span className="pending-approval-kicker">
              <ShieldCheck size={13} aria-hidden="true" />
              {hasRejectedOnly
                ? 'Perlu Cek Ulang'
                : 'Sudah Masuk'}
            </span>
            <h1 id="pending-approval-title" className="pending-approval-title">
              {hasRejectedOnly
                ? 'Pesanan Perlu Dicek Ulang'
                : 'Menunggu Persetujuan Admin'}
            </h1>
          </div>
        </div>

        <p className="pending-approval-subtitle">
          Hai <strong>{effectiveName || email}</strong> (
          <span className="pending-approval-email">{email}</span>).{' '}
          {hasRejectedOnly
            ? 'Pesanan terakhirmu belum cocok saat dicek. Chat Admin lewat WA atau pesan ulang ya.'
            : 'Paketmu masih terkunci sampai Admin cek pembayaran. Klik tombol WA di bawah biar cepat diaktifkan.'}
        </p>

        {/* FOKUS UTAMA: TOMBOL KONFIRMASI PEMBELIAN VIA WHATSAPP ADMIN */}
        <a
          href={primaryWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="pending-wa-hero-btn"
          data-testid="pending-wa-confirm-btn"
        >
          <span className="pending-wa-hero-icon" aria-hidden="true">
            <MessageCircle size={22} strokeWidth={2.2} />
          </span>
          <span className="pending-wa-hero-copy">
            <strong>Konfirmasi Admin via WhatsApp</strong>
            <small>
              {latestOrder
                ? `${latestOrder.package_title} · ${formatRupiah(latestOrder.amount)}`
                : 'Kirim bukti transfer & aktifkan akses paket'}
            </small>
          </span>
          <ArrowRight size={19} className="pending-wa-hero-arrow" aria-hidden="true" />
        </a>

        {/* TAHAP LANJUTAN: LENGKAPI NAMA & NOMOR WHATSAPP SETELAH MASUK */}
        {onSaveContactInfo && (
          <div
            className={`pending-contact-panel${contactOpen ? ' is-open' : ''}`}
            data-testid="pending-contact-panel"
          >
            <div className="pending-contact-head">
              <div className="pending-contact-title-wrap">
                <UserCheck size={16} aria-hidden="true" />
                <div>
                  <strong>
                    {hasCompleteContact
                      ? 'Nama & No. WA sudah lengkap'
                      : 'Lengkapi Nama & No. WA'}
                  </strong>
                  <small>
                    {hasCompleteContact
                      ? `${effectiveName} · ${effectiveWa}`
                      : 'Biar Admin gampang cocokin pembayaran & kabarin kamu.'}
                  </small>
                </div>
              </div>
              <button
                type="button"
                className="pending-contact-toggle-btn"
                data-testid="pending-toggle-contact-btn"
                onClick={() => {
                  setContactOpen(prev => !prev);
                  setContactSaved(false);
                }}
              >
                {contactOpen ? 'Tutup' : hasCompleteContact ? 'Ubah' : 'Isi Data'}
              </button>
            </div>

            {contactSaved && !contactOpen && (
              <p className="pending-contact-saved-note" role="status">
                <CheckCircle2 size={14} aria-hidden="true" />
                Sip, nama &amp; nomor WA sudah tersimpan dan langsung ikut di pesan WA Admin.
              </p>
            )}

            {contactOpen && (
              <form
                className="pending-contact-form"
                onSubmit={e => void handleSaveContact(e)}
                data-testid="pending-contact-form"
              >
                <div className="pending-contact-grid">
                  <label className="pending-contact-field">
                    <span>Nama Lengkap</span>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="Contoh: Rina Kartika"
                      value={nameInput}
                      data-testid="pending-contact-name-input"
                      onChange={e => {
                        setNameInput(e.target.value);
                        if (contactError) setContactError('');
                      }}
                    />
                  </label>
                  <label className="pending-contact-field">
                    <span>Nomor WhatsApp Aktif</span>
                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder="0812xxxxxxxx"
                      value={waInput}
                      data-testid="pending-contact-wa-input"
                      onChange={e => {
                        setWaInput(e.target.value);
                        if (contactError) setContactError('');
                      }}
                    />
                  </label>
                </div>
                {contactError && (
                  <p className="pending-contact-error" role="alert">
                    {contactError}
                  </p>
                )}
                <div className="pending-contact-actions">
                  <button
                    type="submit"
                    className="btn small pending-contact-save-btn"
                    disabled={contactSaving}
                    data-testid="pending-contact-save-btn"
                  >
                    <Save size={14} />
                    <span>{contactSaving ? 'Menyimpan…' : 'Simpan Data'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* DAFTAR PAKET TERKUNCI / RIWAYAT PESANAN */}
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
                  <div className="pending-order-icon" aria-hidden="true">
                    {ord.status === 'approved' ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <Lock size={15} />
                    )}
                  </div>
                  <div className="pending-order-meta">
                    <strong>{ord.package_title}</strong>
                    <small className="tabular-num">
                      {ord.id} · {formatRupiah(ord.amount)}
                    </small>
                  </div>
                  <div className="pending-order-right">
                    <span className={`pending-order-pill ${toneClass}`}>
                      {statusLabel}
                    </span>
                    {ord.status === 'pending' && orders.length > 1 && (
                      <a
                        href={buildOrderWaHref(ord)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pending-mini-wa-link"
                      >
                        <MessageCircle size={12} /> WA
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="pending-empty-order-note">
            Belum ada pesanan di akun Gmail ini. Pilih paket yang kamu mau, lalu
            konfirmasi ke WA Admin buat aktifkan aksesnya.
          </div>
        )}

        {/* NAVIGASI CEPAT SEKUNDER: LATIHAN, DASHBOARD, CEK STATUS, PESAN PAKET */}
        <div className="pending-secondary-grid">
          <button
            type="button"
            className="pending-feature-btn is-latihan"
            onClick={onTryDemo}
            data-testid="pending-latihan-btn"
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>Latihan</span>
          </button>

          {onGoDashboard ? (
            <button
              type="button"
              className="pending-feature-btn is-dashboard"
              onClick={onGoDashboard}
              data-testid="pending-dashboard-btn"
            >
              <LayoutDashboard size={16} aria-hidden="true" />
              <span>Dashboard</span>
            </button>
          ) : (
            <button
              type="button"
              className="pending-feature-btn"
              onClick={onRefresh}
              disabled={busy}
              data-testid="pending-refresh-status-btn"
            >
              <RefreshCw size={15} className={busy ? 'spin-icon' : undefined} />
              <span>{busy ? 'Memeriksa…' : 'Cek Status Lagi'}</span>
            </button>
          )}

          {onGoDashboard && (
            <button
              type="button"
              className="pending-feature-btn"
              onClick={onRefresh}
              disabled={busy}
              data-testid="pending-refresh-status-btn"
            >
              <RefreshCw size={15} className={busy ? 'spin-icon' : undefined} />
              <span>{busy ? 'Memeriksa…' : 'Cek Status'}</span>
            </button>
          )}

          <button
            type="button"
            className="pending-feature-btn"
            onClick={onOrderPackage}
            data-testid="pending-order-pkg-btn"
          >
            <QrCode size={15} aria-hidden="true" />
            <span>{orders.length > 0 ? 'Pesan Paket' : 'Pilih Paket'}</span>
          </button>
        </div>

        <div className="pending-approval-footer">
          <span className="pending-trust-caption">
            Paket langsung kebuka begitu Admin cek pembayaranmu.
          </span>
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
