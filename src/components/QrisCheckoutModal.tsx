import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Lock,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  X
} from 'lucide-react';
import {
  ADMIN_WHATSAPP_NUMBER,
  buildWhatsAppConfirmationUrl,
  createOrder,
  formatRupiah
} from '../engine/localCatStorage';
import {
  configured,
  isProdMode,
  submitPublicOrderToServer,
  supabase
} from '../api';
import {
  isSafeCatalogImageUrl,
  normalizeCatalogImageUrl
} from '../engine/publicCatalogSync';
import { LegalIdentityStrip } from './LegalIdentityStrip';
import type {
  OrderRecord2027,
  PromoConfig2027,
  SalesPackage2027
} from '../types';

export const PENDING_CHECKOUT_PKG_STORAGE_KEY = 'cat_pending_checkout_pkg_v1';

export type ConfirmOrderNoticeMeta = {
  packageTitle: string;
  buyerName: string;
  buyerEmail: string;
  amount: number;
  whatsappUrl?: string;
};

type QrisCheckoutModalProps = {
  promo: PromoConfig2027;
  salesPackages: SalesPackage2027[];
  initialPackageId?: string;
  initialBuyerName?: string;
  initialBuyerEmail?: string;
  isGoogleAuthenticated?: boolean;
  singlePackageMode?: boolean;
  onClose: () => void;
  onOpenLogin: () => void;
  onGoogleLogin?: (packageId: string) => Promise<void> | void;
  onOrderCreated?: (order: OrderRecord2027) => void;
  onConfirmNotice?: (message: string, meta?: ConfirmOrderNoticeMeta) => void;
};

function isSafeImageSrc(url: string): boolean {
  const normalized = normalizeCatalogImageUrl(url);
  if (!normalized) return false;
  return isSafeCatalogImageUrl(normalized);
}

function GoogleMarkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function QrisCheckoutModal({
  promo,
  salesPackages,
  initialPackageId,
  initialBuyerName = '',
  initialBuyerEmail = '',
  isGoogleAuthenticated = false,
  singlePackageMode = true,
  onClose,
  onGoogleLogin,
  onOrderCreated,
  onConfirmNotice
}: QrisCheckoutModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    () =>
      initialPackageId ||
      salesPackages[0]?.id ||
      'pkg-01'
  );
  const [buyerName, setBuyerName] = useState(initialBuyerName);
  const [buyerEmail, setBuyerEmail] = useState(initialBuyerEmail);
  const [buyerWhatsapp, setBuyerWhatsapp] = useState('');
  const [identityConfirmed, setIdentityConfirmed] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [googleNotice, setGoogleNotice] = useState('');
  const [formError, setFormError] = useState('');
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [submittedOrder, setSubmittedOrder] =
    useState<OrderRecord2027 | null>(null);
  const [serverSyncState, setServerSyncState] = useState<
    'idle' | 'syncing' | 'synced' | 'failed'
  >('idle');
  const mountedRef = useRef(true);
  const copyTimerRef = useRef<number | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const prodMode = isProdMode();
  const googleAuthLocked = isGoogleAuthenticated && Boolean(initialBuyerEmail.trim());
  const requireGoogleFirst = configured && Boolean(supabase) && !isGoogleAuthenticated;
  const googleUnavailableInProd = prodMode && (!configured || !supabase);

  useEffect(() => {
    mountedRef.current = true;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      mountedRef.current = false;
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [onClose]);

  useEffect(() => {
    if (isGoogleAuthenticated) {
      if (initialBuyerEmail.trim()) {
        setBuyerEmail(initialBuyerEmail.trim());
      }
      if (initialBuyerName.trim() && !buyerName.trim()) {
        setBuyerName(initialBuyerName.trim());
      }
    }
  }, [isGoogleAuthenticated, initialBuyerEmail, initialBuyerName, buyerName]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [step]);

  const activePkg: SalesPackage2027 =
    salesPackages.find(p => p.id === selectedPkgId) ||
    salesPackages[0] || {
      id: 'pkg-01',
      packageCode: 'PKG-01',
      trackType: 'cpns_teknis',
      badge: 'Paling Laris',
      title: 'SKD CPNS 2026/2027',
      subtitle: '2 paket penuh SKD (TWK, TIU, TKP), visual figural & matriks 3×3.',
      targetFields: 'Seluruh Formasi CPNS Pusat & Daerah',
      originalPrice: promo.originalPrice,
      discountPrice: promo.discountPrice,
      qrisImageUrl: promo.qrisImageUrl,
      features: [],
      examPackageIds: []
    };

  const visiblePackages =
    singlePackageMode && initialPackageId
      ? salesPackages.filter(p => p.id === activePkg.id)
      : salesPackages;

  const activeDiscountPrice = activePkg.discountPrice || promo.discountPrice;
  const activeQrisUrl = normalizeCatalogImageUrl(activePkg.qrisImageUrl || promo.qrisImageUrl);

  useEffect(() => {
    setImgFailed(false);
  }, [activeQrisUrl]);

  const showCustomImage = isSafeImageSrc(activeQrisUrl) && !imgFailed;

  const waUrl = buildWhatsAppConfirmationUrl({
    buyerName: submittedOrder?.buyerName || buyerName,
    buyerEmail: submittedOrder?.buyerEmail || buyerEmail,
    buyerWhatsapp: submittedOrder?.buyerWhatsapp || buyerWhatsapp,
    packageTitle: submittedOrder?.packageTitle || activePkg.title,
    amount: submittedOrder?.amount || activeDiscountPrice,
    whatsappNumber: promo.whatsappNumber || ADMIN_WHATSAPP_NUMBER
  });

  function handleCopyNominal() {
    try {
      const p = navigator.clipboard?.writeText(String(activeDiscountPrice));
      if (p && typeof p.catch === 'function') {
        void p.catch(() => {});
      }
    } catch {
      // Fallback if clipboard API is restricted
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setCopied(false);
      copyTimerRef.current = null;
    }, 2500);
  }

  async function handleGoogleLoginForCheckout() {
    setFormError('');
    setGoogleNotice('');
    if (googleUnavailableInProd) {
      setGoogleNotice(
        'Login Google lagi gangguan sebentar. Coba lagi nanti atau langsung chat Admin via WA ya.'
      );
      return;
    }
    if (!configured || !supabase) {
      setGoogleNotice(
        'Login Google belum aktif di pratinjau ini. Kamu bisa isi Nama, Email, dan No. WA di bawah buat lanjut pesan.'
      );
      return;
    }
    const inIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();
    if (inIframe) {
      setGoogleNotice(
        'Jendela login Google diblokir di dalam iframe pratinjau. Buka di tab baru supaya bisa masuk dengan akun Google.'
      );
      return;
    }
    try {
      sessionStorage.setItem(PENDING_CHECKOUT_PKG_STORAGE_KEY, activePkg.id);
    } catch {
      // Abaikan jika sessionStorage dibatasi
    }
    setGoogleBusy(true);
    try {
      if (onGoogleLogin) {
        await onGoogleLogin(activePkg.id);
      }
    } catch (err) {
      if (mountedRef.current) {
        setGoogleNotice(
          err instanceof Error
            ? err.message
            : 'Belum bisa terhubung ke Google. Coba klik lagi ya.'
        );
      }
    } finally {
      if (mountedRef.current) {
        setGoogleBusy(false);
      }
    }
  }

  async function syncOrderToServer(order: OrderRecord2027) {
    if (!configured) {
      if (mountedRef.current) setServerSyncState('synced');
      return;
    }
    if (mountedRef.current) setServerSyncState('syncing');
    const ok = await submitPublicOrderToServer({
      id: order.id,
      buyerName: order.buyerName,
      buyerEmail: order.buyerEmail,
      buyerWhatsapp: order.buyerWhatsapp,
      packageId: order.packageId,
      packageTitle: order.packageTitle,
      amount: order.amount
    });
    if (mountedRef.current) {
      setServerSyncState(ok ? 'synced' : 'failed');
    }
  }

  function handleProceedToPaymentCanvas() {
    const cleanName = buyerName.trim();
    const cleanEmail = (googleAuthLocked ? initialBuyerEmail : buyerEmail).trim();
    const cleanWa = buyerWhatsapp.trim();

    if (cleanName.length < 2) {
      setFormError('Masukkan nama lengkap Anda terlebih dahulu.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Masukkan alamat email aktif yang valid ya.');
      return;
    }
    if (cleanWa.replace(/\D/g, '').length < 9) {
      setFormError('Masukkan nomor WhatsApp aktif Anda.');
      return;
    }
    if (!identityConfirmed) {
      setFormError(
        `Centang konfirmasi bahwa nama dan email sudah sesuai untuk paket ${activePkg.title}.`
      );
      return;
    }

    setFormError('');
    const order = createOrder({
      buyerName: cleanName,
      buyerEmail: cleanEmail,
      buyerWhatsapp: cleanWa,
      packageId: activePkg.id,
      packageTitle: activePkg.title,
      amount: activeDiscountPrice
    });
    // Sinkronisasi instan lintas tab (jika Dashboard Admin sedang terbuka di tab lain)
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('cat_siap_asn_orders_sync');
        ch.postMessage({ type: 'ORDER_CREATED', orderId: order.id });
        ch.close();
      }
    } catch {
      // Abaikan bila browser membatasi BroadcastChannel
    }
    setSubmittedOrder(order);
    onOrderCreated?.(order);
    setStep(2);
    void syncOrderToServer(order);
  }

  function handleConfirmWhatsappClick() {
    const finalName = submittedOrder?.buyerName || buyerName.trim();
    const finalEmail = submittedOrder?.buyerEmail || buyerEmail.trim();
    onConfirmNotice?.('Mohon tunggu konfirmasi admin ya.', {
      packageTitle: submittedOrder?.packageTitle || activePkg.title,
      buyerName: finalName,
      buyerEmail: finalEmail,
      amount: submittedOrder?.amount || activeDiscountPrice,
      whatsappUrl: waUrl
    });
    onClose();
  }

  // Deterministic 21x21 QR matrix for crisp vector QRIS rendering per package
  const qrSize = 21;
  const isFinderCell = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= qrSize - 7;
    const inBottomLeft = r >= qrSize - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const isFinderDark = (r: number, c: number) => {
    const lr = r >= qrSize - 7 ? r - (qrSize - 7) : r;
    const lc = c >= qrSize - 7 ? c - (qrSize - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const isDataDark = (r: number, c: number) => {
    if (r === 6 || c === 6) return (r + c) % 2 === 0;
    const pkgSalt = activePkg.id.length * 19;
    const seed = (r * 31 + c * 17 + activeDiscountPrice + pkgSalt) % 11;
    return seed < 5;
  };

  return (
    <div
      className="modal-overlay qris-modal-overlay"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="modal qris-modal qris-clean-popup qris-exec-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qris-modal-title"
        onClick={e => e.stopPropagation()}
      >
        <header className="qris-exec-topbar">
          <div className="qris-exec-topbar-meta">
            <span className="qris-exec-kicker">
              {step === 1 ? 'Pesan Paket' : 'QRIS'}
            </span>
            <h2 id="qris-modal-title">
              {step === 1
                ? requireGoogleFirst
                  ? 'Masuk dulu dengan akun Google'
                  : visiblePackages.length > 1
                    ? 'Pilih paket yang cocok'
                    : 'Cek data pesanan kamu'
                : 'Tinggal bayar & aktifkan'}
            </h2>
          </div>
          <button
            type="button"
            className="icon qris-exec-close-btn"
            aria-label="Tutup popup pembayaran QRIS"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </header>

        <div className="qris-exec-scroll-body" ref={bodyRef}>
          {step === 1 ? (
            <div className="qris-clean-step1 qris-modern-step1 qris-exec-step1">
              <div
                className={`qris-package-switcher ${
                  visiblePackages.length === 1 ? 'single-selected-pkg' : ''
                }`}
                role="group"
                aria-label="Paket yang dipilih"
              >
                {visiblePackages.map(pkg => {
                  const isSelected = pkg.id === activePkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      className={`qris-pkg-tab qris-exec-pkg-card ${isSelected ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedPkgId(pkg.id);
                        setImgFailed(false);
                        setIdentityConfirmed(false);
                      }}
                    >
                      <div className="qris-pkg-tab-top">
                        <div className="qris-exec-pkg-title-wrap">
                          <span className="qris-exec-pkg-badge">{pkg.badge}</span>
                          <strong>{pkg.title}</strong>
                        </div>
                        <div className="qris-exec-pkg-price">
                          {pkg.originalPrice > pkg.discountPrice && (
                            <del className="tabular-num">{formatRupiah(pkg.originalPrice)}</del>
                          )}
                          <span className="qris-pkg-tab-price tabular-num">
                            {formatRupiah(pkg.discountPrice)}
                          </span>
                        </div>
                      </div>
                      <small>{pkg.cardSummary || pkg.subtitle}</small>
                    </button>
                  );
                })}
              </div>

              {/* Strict Google-first gate saat Supabase OAuth aktif dan user belum login */}
              {requireGoogleFirst ? (
                <div
                  className="qris-gmail-first-gate"
                  data-testid="qris-gmail-first-gate"
                >
                  <p className="qris-gmail-first-lead">
                    Silakan masuk dengan akun Google dulu ya, biar pesanan{' '}
                    <strong>{activePkg.title}</strong> langsung nyambung ke
                    akunmu. Kalau akun baru, nanti tinggal isi Nama &amp; No. WA
                    lalu konfirmasi ke Admin.
                  </p>
                  <button
                    type="button"
                    className="qris-google-checkout-btn"
                    data-testid="qris-google-login-btn"
                    disabled={googleBusy || googleUnavailableInProd}
                    onClick={() => void handleGoogleLoginForCheckout()}
                  >
                    <GoogleMarkIcon />
                    <span>
                      {googleBusy
                        ? 'Menghubungkan ke Google…'
                        : 'Lanjutkan dengan Google'}
                    </span>
                  </button>
                  <p className="qris-gmail-first-hint">
                    Sudah punya paket aktif? Setelah masuk kamu langsung diarahkan ke beranda member.
                  </p>
                  {googleNotice && (
                    <p className="qris-google-notice" role="status">
                      {googleNotice}
                    </p>
                  )}
                </div>
              ) : (
                <>
                  {/* Google Identity Verification Box */}
                  {googleAuthLocked ? (
                    <div
                      className="qris-google-verified-card"
                      data-testid="qris-google-verified-card"
                    >
                      <div className="qris-google-verified-icon" aria-hidden="true">
                        <ShieldCheck size={20} strokeWidth={2} />
                      </div>
                      <div className="qris-google-verified-meta">
                        <span className="qris-google-verified-tag">Akun Google Terhubung</span>
                        <strong>{buyerEmail}</strong>
                      </div>
                      <span className="qris-google-lock-pill" title="Email dikunci sesuai akun Google">
                        <Lock size={12} /> Terkunci
                      </span>
                    </div>
                  ) : (
                    <div className="qris-google-login-box">
                      <button
                        type="button"
                        className="qris-google-checkout-btn"
                        data-testid="qris-google-login-btn"
                        disabled={googleBusy || googleUnavailableInProd}
                        onClick={() => void handleGoogleLoginForCheckout()}
                      >
                        <GoogleMarkIcon />
                        <span>
                          {googleBusy
                            ? 'Menghubungkan ke Google…'
                            : 'Lanjutkan dengan Google'}
                        </span>
                      </button>
                      <p className="qris-google-login-hint">
                        Masuk dengan akun Google biar pesanan langsung terhubung ke akunmu.
                      </p>
                      {googleNotice && (
                        <p className="qris-google-notice" role="status">
                          {googleNotice}
                        </p>
                      )}
                      <div className="qris-or-divider" aria-hidden="true">
                        <span>atau lanjut isi data</span>
                      </div>
                    </div>
                  )}

                  <div className="qris-buyer-form qris-modern-form qris-exec-form">
                    <label className="qris-modern-field">
                      <span>Nama Lengkap</span>
                      <input
                        type="text"
                        autoComplete="name"
                        aria-label="Nama Lengkap Peserta"
                        placeholder="Nama lengkap kamu"
                        value={buyerName}
                        onChange={e => {
                          setBuyerName(e.target.value);
                          if (formError) setFormError('');
                        }}
                      />
                    </label>
                    <div className="qris-buyer-two-cols">
                      <label className="qris-modern-field">
                        <span>Email Aktif</span>
                        <input
                          type="email"
                          autoComplete="email"
                          aria-label="Email Aktif Pemesan"
                          placeholder="nama@email.com"
                          value={googleAuthLocked ? initialBuyerEmail : buyerEmail}
                          readOnly={googleAuthLocked}
                          className={googleAuthLocked ? 'is-locked-field' : undefined}
                          onChange={e => {
                            if (googleAuthLocked) return;
                            setBuyerEmail(e.target.value);
                            if (formError) setFormError('');
                          }}
                        />
                      </label>
                      <label className="qris-modern-field">
                        <span>Nomor WhatsApp</span>
                        <input
                          type="tel"
                          autoComplete="tel"
                          aria-label="Nomor WhatsApp Peserta"
                          placeholder="0812xxxxxxxx"
                          value={buyerWhatsapp}
                          onChange={e => {
                            setBuyerWhatsapp(e.target.value);
                            if (formError) setFormError('');
                          }}
                        />
                      </label>
                    </div>

                    {/* Explicit Confirmation matching Name + Email to Ordered Package */}
                    <label
                      className={`qris-identity-confirm-box${identityConfirmed ? ' is-checked' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={identityConfirmed}
                        data-testid="qris-identity-confirm-checkbox"
                        onChange={e => {
                          setIdentityConfirmed(e.target.checked);
                          if (formError) setFormError('');
                        }}
                      />
                      <span className="qris-confirm-check-ui" aria-hidden="true">
                        {identityConfirmed && <Check size={12} strokeWidth={3} />}
                      </span>
                      <span className="qris-confirm-check-text">
                        Data <strong>nama</strong> &amp; <strong>email</strong> di atas sudah
                        benar buat paket <strong>{activePkg.title}</strong>.
                      </span>
                    </label>

                    {formError && (
                      <p className="qris-form-error" role="alert">
                        {formError}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    className="btn gold wide shimmer-btn qris-modern-submit-btn"
                    onClick={handleProceedToPaymentCanvas}
                  >
                    Pembayaran <ArrowRight size={17} />
                  </button>
                </>
              )}
              <LegalIdentityStrip variant="checkout" />
            </div>
          ) : (
            <div className="qris-clean-step2 qris-exec-step2">
              {/* Sleek Modern 2-Step Visual Indicator (replaces verbose old instructions) */}
              <div
                className="qris-exec-flow-strip"
                data-testid="qris-step2-instructions"
                aria-label="Tahap pembayaran QRIS"
              >
                <div className="qris-flow-pill is-active">
                  <span className="qris-flow-num">1</span>
                  <span className="qris-flow-label">Scan QRIS</span>
                </div>
                <span className="qris-flow-connector" aria-hidden="true" />
                <div className="qris-flow-pill">
                  <span className="qris-flow-num">2</span>
                  <span className="qris-flow-label">Kirim Bukti WA</span>
                </div>
                <span className="qris-flow-connector" aria-hidden="true" />
                <div className="qris-flow-pill">
                  <span className="qris-flow-num">3</span>
                  <span className="qris-flow-label">Akses Aktif</span>
                </div>
              </div>

              {/* Clean Order Summary Card */}
              <div className="qris-exec-summary-card">
                <div className="qris-exec-summary-head">
                  <div className="qris-exec-summary-pkg">
                    <span className="qris-exec-summary-label">Produk</span>
                    <strong>{activePkg.title}</strong>
                  </div>
                  <div className="qris-exec-summary-amount tabular-num">
                    {formatRupiah(activeDiscountPrice)}
                  </div>
                </div>
                <div className="qris-exec-summary-divider" />
                <div className="qris-exec-summary-grid">
                  <div className="qris-exec-summary-item">
                    <span>Nama</span>
                    <strong>{submittedOrder?.buyerName || buyerName}</strong>
                  </div>
                  <div className="qris-exec-summary-item">
                    <span>Email &amp; WA</span>
                    <strong>
                      {submittedOrder?.buyerWhatsapp || buyerWhatsapp} ·{' '}
                      {submittedOrder?.buyerEmail || buyerEmail}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Elevated QRIS Scan Frame */}
              <div
                className="qris-card-frame clean-frame qris-exec-qr-card"
                data-testid="qris-image-card"
              >
                <div className="qris-card-top qris-exec-qr-top">
                  <span className="qris-logo-text">QRIS</span>
                  <strong className="qris-clean-nominal tabular-num">
                    {formatRupiah(activeDiscountPrice)}
                  </strong>
                </div>

                <div className="qris-art-wrap qris-exec-qr-art">
                  {showCustomImage ? (
                    <img
                      key={activeQrisUrl}
                      src={activeQrisUrl}
                      alt={`Kode QRIS ${activePkg.title}`}
                      referrerPolicy="no-referrer"
                      className="qris-custom-img"
                      data-testid="qris-custom-img"
                      onError={() => setImgFailed(true)}
                    />
                  ) : (
                    <svg
                      viewBox="0 0 230 230"
                      className="qris-svg-code"
                      role="img"
                      aria-label={`Gambar QRIS Pembayaran ${activePkg.title}`}
                    >
                      <rect width="230" height="230" rx="14" fill="#ffffff" />
                      <g transform="translate(10, 10)">
                        {Array.from({ length: qrSize }).map((_, r) =>
                          Array.from({ length: qrSize }).map((__, c) => {
                            const dark = isFinderCell(r, c)
                              ? isFinderDark(r, c)
                              : isDataDark(r, c);
                            if (!dark) return null;
                            return (
                              <rect
                                key={`${r}-${c}`}
                                x={c * 10}
                                y={r * 10}
                                width="9.2"
                                height="9.2"
                                rx="1.5"
                                fill="#0b1330"
                              />
                            );
                          })
                        )}
                      </g>
                      <rect
                        x="84"
                        y="88"
                        width="62"
                        height="54"
                        rx="10"
                        fill="#0b1330"
                        stroke="#ffffff"
                        strokeWidth="4"
                      />
                      <text
                        x="115"
                        y="112"
                        textAnchor="middle"
                        fill="#ffb020"
                        fontSize="11"
                        fontWeight="800"
                      >
                        QRIS
                      </text>
                      <text
                        x="115"
                        y="126"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="8.5"
                        fontWeight="700"
                      >
                        {activePkg.trackType === 'non_guru' ? 'NON-GURU' : 'ASN 2027'}
                      </text>
                    </svg>
                  )}
                </div>

                <div className="qris-card-foot qris-exec-qr-foot">
                  <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span className="qris-exec-merchant" data-testid="qris-merchant-name">
                      {promo.merchantName}
                    </span>
                    {promo.nmid && (
                      <small
                        data-testid="qris-nmid-label"
                        className="tabular-num"
                        style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}
                      >
                        NMID: {promo.nmid}
                      </small>
                    )}
                  </div>
                  <button
                    type="button"
                    className={`qris-exec-copy-pill${copied ? ' is-copied' : ''}`}
                    onClick={handleCopyNominal}
                  >
                    {copied ? <CheckCircle2 size={13} /> : <Copy size={13} />}
                    <span>
                      {copied
                        ? 'Nominal Tersalin'
                        : `Salin ${formatRupiah(activeDiscountPrice)}`}
                    </span>
                  </button>
                </div>
              </div>

              {imgFailed && activeQrisUrl && (
                <p
                  className="notice warn"
                  role="status"
                  data-testid="qris-custom-img-error"
                  style={{ marginTop: 8, fontSize: 12 }}
                >
                  Gambar QRIS khusus gagal dimuat dari tautan yang disimpan. Sementara menampilkan kode cadangan.
                </p>
              )}

              <p className="qris-exec-scan-caption">
                Scan pakai m-banking atau e-wallet, lalu klik <strong>Konfirmasi</strong> buat
                kirim bukti ke WA Admin.
              </p>

              {configured && serverSyncState === 'failed' && submittedOrder && (
                <div className="notice warn" role="status" data-testid="qris-sync-warning">
                  <span>
                    Pesanan belum masuk otomatis ke Admin. Coba kirim ulang atau langsung kabarin
                    lewat WhatsApp.
                  </span>
                  <button
                    type="button"
                    className="btn ghost small"
                    data-testid="qris-retry-sync-btn"
                    onClick={() => void syncOrderToServer(submittedOrder)}
                  >
                    <RefreshCw size={14} /> Kirim Ulang
                  </button>
                </div>
              )}

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn wa-confirm-btn wide qris-exec-wa-cta"
                data-testid="whatsapp-confirm-link"
                onClick={handleConfirmWhatsappClick}
              >
                <MessageCircle size={17} /> Konfirmasi
              </a>

              <button
                type="button"
                className="btn secondary small wide qris-exec-back-btn"
                onClick={() => setStep(1)}
              >
                <ArrowLeft size={14} /> Ubah Data
              </button>
              <LegalIdentityStrip variant="checkout" />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
