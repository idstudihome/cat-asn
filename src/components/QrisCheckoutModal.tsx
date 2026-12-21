import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  MessageCircle,
  QrCode,
  RefreshCw,
  X
} from 'lucide-react';
import {
  ADMIN_WHATSAPP_NUMBER,
  buildAdminConfirmPackageWaUrl,
  buildWhatsAppConfirmationUrl,
  createOrder,
  formatRupiah
} from '../engine/localCatStorage';
import { configured, submitPublicOrderToServer } from '../api';
import type {
  OrderRecord2027,
  PromoConfig2027,
  SalesPackage2027
} from '../types';

type QrisCheckoutModalProps = {
  promo: PromoConfig2027;
  salesPackages: SalesPackage2027[];
  initialPackageId?: string;
  initialBuyerName?: string;
  initialBuyerEmail?: string;
  singlePackageMode?: boolean;
  onClose: () => void;
  onOpenLogin: () => void;
  onOrderCreated?: (order: OrderRecord2027) => void;
  onConfirmNotice?: (message: string) => void;
};

function isSafeImageSrc(url: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('data:image/')
  );
}

export default function QrisCheckoutModal({
  promo,
  salesPackages,
  initialPackageId,
  initialBuyerName = '',
  initialBuyerEmail = '',
  singlePackageMode = true,
  onClose,
  onOpenLogin,
  onOrderCreated,
  onConfirmNotice
}: QrisCheckoutModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    () =>
      initialPackageId ||
      salesPackages[0]?.id ||
      'paket-pppk-guru-bidang'
  );
  const [buyerName, setBuyerName] = useState(initialBuyerName);
  const [buyerEmail, setBuyerEmail] = useState(initialBuyerEmail);
  const [buyerWhatsapp, setBuyerWhatsapp] = useState('');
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

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const activePkg: SalesPackage2027 =
    salesPackages.find(p => p.id === selectedPkgId) ||
    salesPackages[0] || {
      id: 'paket-pppk-guru-bidang',
      trackType: 'pppk_guru_bidang',
      badge: 'PAKET 1 · PPPK-PNS GURU',
      title: 'Paket PPPK Guru & Bidang Lainnya',
      subtitle: 'Fokus Seleksi PPPK Guru, Nakes, Fungsional & Alih Status',
      targetFields: 'PPPK Guru & Bidang Fungsional Lainnya',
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
  const activeQrisUrl = activePkg.qrisImageUrl || promo.qrisImageUrl;

  const showCustomImage = isSafeImageSrc(activeQrisUrl) && !imgFailed;

  const waUrl = buildWhatsAppConfirmationUrl({
    buyerName: submittedOrder?.buyerName || buyerName,
    buyerEmail: submittedOrder?.buyerEmail || buyerEmail,
    buyerWhatsapp: submittedOrder?.buyerWhatsapp || buyerWhatsapp,
    packageTitle: submittedOrder?.packageTitle || activePkg.title,
    amount: submittedOrder?.amount || activeDiscountPrice,
    whatsappNumber: promo.whatsappNumber || ADMIN_WHATSAPP_NUMBER
  });

  const adminConfirmWaUrl = buildAdminConfirmPackageWaUrl({
    packageTitle: activePkg.title,
    amount: activeDiscountPrice,
    buyerName: submittedOrder?.buyerName || buyerName,
    buyerEmail: submittedOrder?.buyerEmail || buyerEmail,
    buyerWhatsapp: submittedOrder?.buyerWhatsapp || buyerWhatsapp,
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
    const cleanEmail = buyerEmail.trim();
    const cleanWa = buyerWhatsapp.trim();

    if (cleanName.length < 2) {
      setFormError('Masukkan nama lengkap Anda terlebih dahulu.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Masukkan alamat email aktif yang valid.');
      return;
    }
    if (cleanWa.replace(/\D/g, '').length < 9) {
      setFormError('Masukkan nomor WhatsApp aktif Anda.');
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
    onConfirmNotice?.('Mohon tunggu konfirmasi admin ya.');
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
      className="modal-overlay"
      role="presentation"
      onClick={onClose}
    >
      <section
        className="modal qris-modal qris-clean-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qris-modal-title"
        onClick={e => e.stopPropagation()}
      >
        <button
          type="button"
          className="icon close"
          aria-label="Tutup popup pembayaran QRIS"
          onClick={onClose}
        >
          <X />
        </button>

        {step === 1 ? (
          <div className="qris-clean-step1 qris-modern-step1">
            <div className="qris-compact-head-bar">
              <h2 id="qris-modal-title">
                {visiblePackages.length > 1 ? 'Pilih Paket & Data Pemesan' : 'Order Paket'}
              </h2>
            </div>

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
                    className={`qris-pkg-tab ${isSelected ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedPkgId(pkg.id);
                      setImgFailed(false);
                    }}
                  >
                    <div className="qris-pkg-tab-top">
                      <strong>{pkg.title}</strong>
                      <span className="qris-pkg-tab-price tabular-num">
                        {formatRupiah(pkg.discountPrice)}
                      </span>
                    </div>
                    <small>{pkg.subtitle}</small>
                  </button>
                );
              })}
            </div>

            <div className="qris-buyer-form qris-modern-form">
              <label className="qris-modern-field">
                <span>Nama Lengkap</span>
                <input
                  type="text"
                  autoComplete="off"
                  aria-label="Nama Lengkap Peserta"
                  placeholder="Tulis nama lengkap Anda"
                  value={buyerName}
                  onChange={e => {
                    setBuyerName(e.target.value);
                    if (formError) setFormError('');
                  }}
                />
              </label>
              <div className="qris-buyer-two-cols">
                <label className="qris-modern-field">
                  <span>Email</span>
                  <input
                    type="email"
                    autoComplete="off"
                    aria-label="Email Aktif Pemesan"
                    placeholder="nama@email.com"
                    value={buyerEmail}
                    onChange={e => {
                      setBuyerEmail(e.target.value);
                      if (formError) setFormError('');
                    }}
                  />
                </label>
                <label className="qris-modern-field">
                  <span>Nomor WhatsApp</span>
                  <input
                    type="tel"
                    autoComplete="off"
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
          </div>
        ) : (
          <>
            <div className="qris-clean-header qris-modern-header">
              <div className="qris-clean-title-row">
                <div className="qris-modern-title-group">
                  <h2 id="qris-modal-title">{activePkg.title}</h2>
                </div>
                <div className="qris-clean-price-tag qris-modern-price-pill">
                  <strong>{formatRupiah(activeDiscountPrice)}</strong>
                </div>
              </div>
            </div>

            <div className="qris-clean-step2">
              <div
                className="qris-step2-instruction-box"
                data-testid="qris-step2-instructions"
              >
                <strong>Cara Pembayaran QRIS & Konfirmasi Admin:</strong>
                <ol>
                  <li>
                    Scan kode <b>QRIS</b> di bawah melalui Mobile Banking /
                    E-Wallet sesuai nominal{' '}
                    <b>{formatRupiah(activeDiscountPrice)}</b>.
                  </li>
                  <li>
                    Klik tombol <b>Konfirmasi</b> di bawah untuk mengirim bukti
                    pembayaran ke WhatsApp Admin dan menerima{' '}
                    <b>8 Angka Kode Masuk</b>.
                  </li>
                </ol>
              </div>

              <div className="qris-clean-info-card">
                <div className="qris-clean-info-item">
                  <span>Produk</span>
                  <strong>{activePkg.title}</strong>
                </div>
                <div className="qris-clean-info-item">
                  <span>Nama Peserta</span>
                  <strong>{buyerName}</strong>
                </div>
                <div className="qris-clean-info-item">
                  <span>WA & Email Login</span>
                  <strong>
                    {buyerWhatsapp} · {buyerEmail}
                  </strong>
                </div>
              </div>

              <div className="qris-card-frame clean-frame" data-testid="qris-image-card">
                <div className="qris-card-top">
                  <span className="qris-logo-text">QRIS</span>
                  <strong className="qris-clean-nominal">
                    {formatRupiah(activeDiscountPrice)}
                  </strong>
                </div>

                <div className="qris-art-wrap">
                  {showCustomImage ? (
                    <img
                      src={activeQrisUrl}
                      alt={`Kode QRIS ${activePkg.title}`}
                      referrerPolicy="no-referrer"
                      className="qris-custom-img"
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

                <div className="qris-card-foot">
                  <span>{promo.merchantName}</span>
                  <button
                    type="button"
                    className="subtle"
                    onClick={handleCopyNominal}
                  >
                    <Copy size={13} />{' '}
                    {copied
                      ? 'Tersalin'
                      : `Salin ${formatRupiah(activeDiscountPrice)}`}
                  </button>
                </div>
              </div>

              {configured && serverSyncState === 'failed' && submittedOrder && (
                <div className="notice warn" role="status" data-testid="qris-sync-warning">
                  <span>
                    Pesanan belum tercatat otomatis di sistem Admin. Kirim ulang atau langsung konfirmasi lewat WhatsApp.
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
                className="btn wa-confirm-btn wide"
                data-testid="whatsapp-confirm-link"
                onClick={handleConfirmWhatsappClick}
              >
                <MessageCircle size={17} /> Konfirmasi
              </a>

              <button
                type="button"
                className="btn secondary small wide"
                onClick={() => setStep(1)}
              >
                <ArrowLeft size={14} /> Ubah Data
              </button>
            </div>
          </>
        )}

        <div className="qris-bottom-links single-row">
          <a
            href={adminConfirmWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="qris-modern-bottom-btn"
            data-testid="qris-confirm-admin-wa-link"
          >
            <MessageCircle size={14} />
            <span>Konfirmasi Admin</span>
          </a>
          <button
            type="button"
            className="qris-modern-bottom-btn primary-soft"
            onClick={onOpenLogin}
          >
            <QrCode size={14} />
            <span>Sudah Punya Kode</span>
          </button>
        </div>
      </section>
    </div>
  );
}
