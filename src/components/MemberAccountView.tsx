import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  History,
  LogOut,
  MessageCircle,
  Save,
  Settings,
  Shield,
  Sliders,
  UserCheck
} from 'lucide-react';
import {
  getOrderedPracticeQuestions,
  getPackagePracticeMeta
} from '../data/memberPracticeBanks';
import { isPppkTrack } from '../engine/bknCompliance2027';
import { downloadPracticePdf } from '../engine/practicePdfExport';
import { loadPracticeProgress } from './MemberLatihanView';
import PWAInstallButton from './PWAInstallButton';
import { getDeviceLabel, type ServerProfile } from '../api';
import type { ExamTextScale } from './SscasnExamView';
import type {
  Attempt,
  ManagedUser2027,
  ParticipantProfile2027,
  SalesPackage2027
} from '../types';

export interface MemberAccountViewProps {
  activeUser: ManagedUser2027 | null;
  sessionEmail?: string;
  serverProfile?: ServerProfile | null;
  isAdmin: boolean;
  orderedPackage: SalesPackage2027 | undefined;
  participant: ParticipantProfile2027;
  history: Partial<Attempt>[];
  whatsappAdmin: string;
  examTextScale: ExamTextScale;
  onChangeExamTextScale: (scale: ExamTextScale) => void;
  onSaveParticipant: (profile: ParticipantProfile2027) => void;
  onOpenAttempt: (attemptId: string) => void;
  onGoLatihan: () => void;
  onGoSimulasi: () => void;
  onGoAdmin: () => void;
  onLogout: () => void;
}

const formatDateId = (iso?: string): string => {
  if (!iso) return 'Aktif';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return 'Aktif';
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(parsed);
};

const formatDateTimeId = (iso?: string): string => {
  if (!iso) return '—';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return '—';
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(parsed);
};

const sanitizeWhatsappDigits = (raw: string): string => {
  const digits = (raw || '').replace(/[^0-9]/g, '');
  if (!digits) return '6281234567890';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return digits;
};

const MemberAccountView: React.FC<MemberAccountViewProps> = ({
  activeUser,
  sessionEmail,
  serverProfile,
  isAdmin,
  orderedPackage,
  participant,
  history,
  whatsappAdmin,
  examTextScale,
  onChangeExamTextScale,
  onSaveParticipant,
  onOpenAttempt,
  onGoLatihan,
  onGoSimulasi,
  onGoAdmin,
  onLogout
}) => {
  const [showCode, setShowCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfFeedback, setPdfFeedback] = useState('');
  const [profileForm, setProfileForm] =
    useState<ParticipantProfile2027>(participant);
  const [profileSaved, setProfileSaved] = useState(false);
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const mountedRef = useRef(true);
  const copyTimerRef = useRef<number | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const pdfTimerRef = useRef<number | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
      if (pdfTimerRef.current !== null) window.clearTimeout(pdfTimerRef.current);
    };
  }, []);

  const meta = useMemo(
    () => getPackagePracticeMeta(orderedPackage),
    [orderedPackage]
  );

  const practiceQuestions = useMemo(
    () => getOrderedPracticeQuestions(orderedPackage?.id, { shuffle: false }),
    [orderedPackage?.id]
  );

  const practiceProgress = useMemo(
    () =>
      orderedPackage?.id ? loadPracticeProgress(orderedPackage.id) : null,
    [orderedPackage?.id]
  );

  const practiceStats = useMemo(() => {
    const scores = practiceProgress?.scores || {};
    const answeredCount = Object.keys(scores).length;
    const masteredCount = Object.values(scores).filter(s => s >= 4).length;
    const total = practiceQuestions.length;
    const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
    return { answeredCount, masteredCount, total, pct };
  }, [practiceProgress, practiceQuestions.length]);

  const simulationStats = useMemo(() => {
    const finished = history.filter(h => h.result && typeof h.result.total === 'number');
    const bestScore = finished.reduce(
      (max, item) => Math.max(max, item.result?.total ?? 0),
      0
    );
    const passedCount = finished.filter(item => item.result?.passed === true).length;
    return {
      totalSessions: history.length,
      bestScore,
      passedCount
    };
  }, [history]);

  const displayName =
    activeUser?.name || participant.fullName || 'Peserta Siap ASN';
  const displayEmail = activeUser?.email || sessionEmail || '—';
  const displayWhatsapp = activeUser?.whatsapp || '—';
  const displayCode = activeUser?.loginCode || '';

  const maskedCode = displayCode
    ? `${displayCode.slice(0, 2)}••••${displayCode.slice(-2)}`
    : 'Terverifikasi';

  const whatsappHelpUrl = useMemo(() => {
    const phone = sanitizeWhatsappDigits(whatsappAdmin);
    const text = encodeURIComponent(
      `Halo Admin studihome.id, saya ${displayName} (${displayEmail}) dari paket ${meta.packageTitle}. Saya membutuhkan bantuan terkait akun saya.`
    );
    return `https://wa.me/${phone}?text=${text}`;
  }, [whatsappAdmin, displayName, displayEmail, meta.packageTitle]);

  const handleCopyCode = async () => {
    if (!displayCode || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(displayCode);
      if (!mountedRef.current) return;
      setCopiedCode(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        if (mountedRef.current) setCopiedCode(false);
      }, 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const handleDownloadPdf = () => {
    if (pdfBusy || practiceQuestions.length === 0) return;
    setPdfBusy(true);
    setPdfFeedback('Menyusun modul PDF lengkap...');
    if (pdfTimerRef.current !== null) window.clearTimeout(pdfTimerRef.current);
    pdfTimerRef.current = window.setTimeout(() => {
      pdfTimerRef.current = null;
      if (!mountedRef.current) return;
      try {
        const summary = downloadPracticePdf({
          packageTitle: meta.packageTitle,
          memberName: displayName,
          memberEmail: displayEmail,
          questions: practiceQuestions,
          watermarkText: 'studihome.id',
          siteUrl: 'https://studihome.id'
        });
        if (mountedRef.current) {
          setPdfFeedback(
            `Berhasil mengunduh ${summary.fileName} (${summary.questionCount} soal · ${summary.pageCount} halaman).`
          );
        }
      } catch {
        if (mountedRef.current) {
          setPdfFeedback(
            'Gagal menyusun file PDF di browser ini. Silakan coba ulang.'
          );
        }
      } finally {
        if (mountedRef.current) {
          setPdfBusy(false);
        }
      }
    }, 20);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveParticipant(profileForm);
    setProfileSaved(true);
    if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setProfileSaved(false);
    }, 2400);
  };

  return (
    <section
      className="member-section-shell member-account-shell"
      data-testid="member-account-view"
      aria-label="Menu Akun Pengguna"
    >
      {/* Header Identitas Akun */}
      <header className="member-account-hero">
        <div className="member-account-identity">
          <div className="member-account-avatar" aria-hidden="true">
            {displayName.slice(0, 1).toUpperCase()}
          </div>
          <div className="member-account-identity-copy">
            <p className="member-eyebrow">
              {isAdmin ? 'Administrator · Akses Penuh' : 'Peserta Aktif · Akses Terverifikasi'}
            </p>
            <h2 className="member-page-title">{displayName}</h2>
            <p className="member-account-meta-line">
              <span>{displayEmail}</span>
              <span aria-hidden="true">·</span>
              <span>{displayWhatsapp}</span>
              <span aria-hidden="true">·</span>
              <span>Aktif {formatDateId(activeUser?.approvedAt)}</span>
            </p>
          </div>
        </div>

        <div className="member-account-top-actions">
          <PWAInstallButton />
          <a
            href={whatsappHelpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="member-ghost-btn"
            data-testid="account-contact-admin-btn"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>Hubungi Admin</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>

          {isAdmin && (
            <button
              type="button"
              className="member-ghost-btn"
              onClick={onGoAdmin}
              data-testid="account-open-admin-btn"
            >
              <Settings size={15} aria-hidden="true" />
              <span>Panel Admin</span>
            </button>
          )}

          <button
            type="button"
            className="member-danger-btn"
            onClick={onLogout}
            data-testid="account-logout-btn"
          >
            <LogOut size={15} aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      {/* Ringkasan 4 KPI Belajar */}
      <div className="member-kpi-grid" aria-label="Ringkasan progres belajar">
        <div className="member-kpi-card">
          <span className="member-kpi-label">Paket Aktif</span>
          <strong className="member-kpi-value member-kpi-value-sm">
            {meta.trackLabel}
          </strong>
          <span className="member-kpi-sub">{meta.packageTitle}</span>
        </div>

        <div className="member-kpi-card">
          <span className="member-kpi-label">Progres Latihan FR</span>
          <strong className="member-kpi-value tabular-nums">
            {practiceStats.answeredCount}
            <span className="member-kpi-denom">/{practiceStats.total}</span>
          </strong>
          <span className="member-kpi-sub">
            {practiceStats.pct}% dikerjakan · {practiceStats.masteredCount} dikuasai
          </span>
        </div>

        <div className="member-kpi-card">
          <span className="member-kpi-label">Sesi Tryout CAT</span>
          <strong className="member-kpi-value tabular-nums">
            {simulationStats.totalSessions}
          </strong>
          <span className="member-kpi-sub">
            {simulationStats.passedCount} sesi memenuhi ambang batas
          </span>
        </div>

        <div className="member-kpi-card">
          <span className="member-kpi-label">Skor Tryout Tertinggi</span>
          <strong className="member-kpi-value tabular-nums">
            {simulationStats.bestScore}
          </strong>
          <span className="member-kpi-sub">Akumulasi poin CAT BKN</span>
        </div>
      </div>

      {/* Grid 2 Kolom: Detail Akun + Unduh PDF */}
      <div className="member-account-two-col">
        {/* Card Detail Informasi Akun */}
        <article className="member-card">
          <div className="member-card-header">
            <div className="member-card-title-row">
              <UserCheck size={17} aria-hidden="true" />
              <h3>Detail Informasi Akun</h3>
            </div>
            <button
              type="button"
              className="member-inline-link-btn"
              onClick={() => setShowProfileEditor(prev => !prev)}
            >
              {showProfileEditor ? 'Tutup Form' : 'Ubah Profil CAT'}
            </button>
          </div>

          <dl className="member-detail-list">
            <div>
              <dt>Nama Peserta</dt>
              <dd>{displayName}</dd>
            </div>
            <div>
              <dt>Email Terdaftar</dt>
              <dd>{displayEmail}</dd>
            </div>
            <div>
              <dt>No. WhatsApp</dt>
              <dd className="tabular-nums">{displayWhatsapp}</dd>
            </div>
            <div>
              <dt>Paket yang Diorder</dt>
              <dd>{meta.packageTitle}</dd>
            </div>
            <div>
              <dt>Perangkat Aktif</dt>
              <dd data-testid="account-device-status">
                {isAdmin || serverProfile?.device_unlimited
                  ? 'Bebas Batas Perangkat (Admin/Owner)'
                  : serverProfile?.active_device_label || getDeviceLabel()}
              </dd>
            </div>
            {!(isAdmin || serverProfile?.device_unlimited) && (
              <div>
                <dt>Kuota Pindah (30 Hari)</dt>
                <dd
                  className="tabular-nums"
                  data-testid="account-device-quota"
                >
                  {serverProfile?.device_switch_count ??
                    activeUser?.deviceSwitchCount ??
                    0}{' '}
                  / {serverProfile?.device_switch_limit ?? 3} terpakai (sisa{' '}
                  {serverProfile?.device_switch_remaining ??
                    Math.max(
                      0,
                      3 - (activeUser?.deviceSwitchCount ?? 0)
                    )}
                  x)
                </dd>
              </div>
            )}
            {displayCode && (
              <div>
                <dt>Kode Masuk Pribadi</dt>
                <dd className="member-code-cell">
                  <code className="member-code-value tabular-nums">
                    {showCode ? displayCode : maskedCode}
                  </code>
                  <button
                    type="button"
                    className="member-icon-mini-btn"
                    onClick={() => setShowCode(v => !v)}
                    aria-label={showCode ? 'Sembunyikan kode masuk' : 'Tampilkan kode masuk'}
                  >
                    {showCode ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  <button
                    type="button"
                    className="member-icon-mini-btn"
                    onClick={handleCopyCode}
                    aria-label="Salin kode masuk"
                  >
                    {copiedCode ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </dd>
              </div>
            )}
            <div>
              <dt>Formasi / Instansi</dt>
              <dd>
                {participant.formation || '—'} · {participant.agency || '—'}
              </dd>
            </div>
          </dl>

          {showProfileEditor && (
            <form
              className="member-profile-form"
              onSubmit={handleSaveProfile}
              aria-label="Edit profil peserta CAT BKN"
            >
              <div className="member-profile-form-grid">
                <label>
                  <span>Nama Lengkap di Kartu CAT</span>
                  <input
                    type="text"
                    value={profileForm.fullName}
                    onChange={e =>
                      setProfileForm(prev => ({
                        ...prev,
                        fullName: e.target.value
                      }))
                    }
                    required
                  />
                </label>
                <label>
                  <span>Nomor Peserta / NIK</span>
                  <input
                    type="text"
                    value={profileForm.participantNumber}
                    onChange={e =>
                      setProfileForm(prev => ({
                        ...prev,
                        participantNumber: e.target.value
                      }))
                    }
                  />
                </label>
                <label>
                  <span>Formasi Target</span>
                  <input
                    type="text"
                    value={profileForm.formation}
                    onChange={e =>
                      setProfileForm(prev => ({
                        ...prev,
                        formation: e.target.value
                      }))
                    }
                  />
                </label>
                <label>
                  <span>Instansi Tujuan</span>
                  <input
                    type="text"
                    value={profileForm.agency}
                    onChange={e =>
                      setProfileForm(prev => ({
                        ...prev,
                        agency: e.target.value
                      }))
                    }
                  />
                </label>
              </div>

              <div className="member-profile-form-footer">
                <button type="submit" className="member-primary-btn">
                  <Save size={15} aria-hidden="true" />
                  <span>Simpan Profil Peserta</span>
                </button>
                {profileSaved && (
                  <span className="member-inline-success" role="status">
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Profil tersimpan
                  </span>
                )}
              </div>
            </form>
          )}
        </article>

        {/* Card Unduh Modul PDF Latihan + Pengaturan */}
        <div className="member-account-right-stack">
          <article className="member-card member-pdf-card">
            <div className="member-card-header">
              <div className="member-card-title-row">
                <FileText size={17} aria-hidden="true" />
                <h3>Unduh Modul Latihan (.pdf)</h3>
              </div>
            </div>

            <button
              type="button"
              className="member-primary-btn member-pdf-btn"
              onClick={handleDownloadPdf}
              disabled={pdfBusy || practiceQuestions.length === 0}
              data-testid="download-practice-pdf-btn"
            >
              <Download size={16} aria-hidden="true" />
              <span>
                {pdfBusy
                  ? 'Menyusun Dokumen PDF...'
                  : 'Unduh PDF Soal & Pembahasan (.pdf)'}
              </span>
            </button>

            {pdfFeedback && (
              <p className="member-pdf-feedback" role="status">
                {pdfFeedback}
              </p>
            )}
          </article>

          {/* Preferensi Tampilan Wajib */}
          <article className="member-card member-prefs-card">
            <div className="member-card-header">
              <div className="member-card-title-row">
                <Sliders size={16} aria-hidden="true" />
                <h3>Preferensi Membaca Soal</h3>
              </div>
            </div>
            <div className="member-prefs-row">
              <div>
                <strong>Ukuran Teks Default</strong>
                <p>Diterapkan di sesi Latihan dan Tryout CAT.</p>
              </div>
              <div
                className="member-scale-group"
                role="group"
                aria-label="Pilih ukuran teks default"
              >
                {(
                  [
                    { id: 'normal', label: 'A-' },
                    { id: 'comfort', label: 'Normal' },
                    { id: 'large', label: 'A+' }
                  ] as const
                ).map(item => (
                  <button
                    key={item.id}
                    type="button"
                    className={`member-scale-btn${examTextScale === item.id ? ' is-active' : ''}`}
                    onClick={() => onChangeExamTextScale(item.id)}
                    aria-pressed={examTextScale === item.id}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Riwayat Belajar */}
      <article
        className="member-card member-history-card"
        data-testid="member-learning-history"
      >
        <div className="member-card-header">
          <div className="member-card-title-row">
            <History size={17} aria-hidden="true" />
            <h3>Riwayat Belajar &amp; Evaluasi Tryout</h3>
          </div>
          <div className="member-history-header-actions">
            <button
              type="button"
              className="member-inline-link-btn"
              onClick={onGoLatihan}
            >
              <BookOpen size={14} aria-hidden="true" />
              Lanjut Latihan
            </button>
            <button
              type="button"
              className="member-inline-link-btn"
              onClick={onGoSimulasi}
            >
              <Award size={14} aria-hidden="true" />
              Mulai Tryout Baru
            </button>
          </div>
        </div>

        {/* Progress Bar Latihan FR */}
        <div className="member-practice-progress-strip">
          <div className="member-practice-progress-head">
            <span>Progres Bank Latihan · {meta.packageTitle}</span>
            <strong className="tabular-nums">
              {practiceStats.answeredCount} / {practiceStats.total} soal (
              {practiceStats.pct}%)
            </strong>
          </div>
          <div
            className="member-progress-track"
            role="progressbar"
            aria-valuenow={practiceStats.pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="member-progress-fill"
              style={{ width: `${Math.min(100, practiceStats.pct)}%` }}
            />
          </div>
        </div>

        {history.length === 0 ? (
          <div className="member-history-empty">
            <Clock3 size={24} aria-hidden="true" />
            <h4>Belum ada riwayat tryout tersimpan</h4>
            <p>
              Mulai sesi Tryout CAT 2027 pertama Anda untuk melihat grafik
              nilai per subtes, status ambang batas, dan evaluasi soal lengkap.
            </p>
            <button
              type="button"
              className="member-primary-btn"
              onClick={onGoSimulasi}
            >
              Mulai Tryout CAT 2027
            </button>
          </div>
        ) : (
          <div className="member-history-list">
            {history.map((item, idx) => {
              const res = item.result;
              const isActive = item.status === 'active';
              const isPppk =
                res?.ranking_mode === true ||
                isPppkTrack(res?.exam_track || item.exam_track, item.package_id) ||
                (res?.TEKNIS !== undefined && res.TEKNIS > 0);
              const statusLabel = isActive
                ? 'Sedang Berlangsung'
                : isPppk
                  ? 'Pemeringkatan PPPK'
                  : res?.passed === true
                    ? 'Lulus Ambang Batas'
                    : res?.passed === false
                      ? 'Belum Memenuhi PG'
                      : 'Selesai Latihan';
              const statusTone = isActive
                ? 'is-review'
                : isPppk || res?.passed === true || res?.passed === null
                  ? 'is-passed'
                  : 'is-review';
              return (
                <div
                  key={item.id || `hist-${idx}`}
                  className="member-history-row"
                >
                  <div className="member-history-row-main">
                    <div className="member-history-title-line">
                      <strong>{item.title || 'Tryout CAT BKN 2027'}</strong>
                      <span className={`member-status-tag ${statusTone}`}>
                        {statusLabel}
                      </span>
                    </div>
                    <p className="member-history-subline">
                      <span>{formatDateTimeId(res?.finished_at || item.started_at)}</span>
                      <span aria-hidden="true">·</span>
                      {res ? (
                        isPppk ? (
                          <span className="tabular-nums">
                            Teknis {res.TEKNIS ?? 0} · Manajerial{' '}
                            {res.MANAJERIAL ?? 0} · Sosio {res.SOSIOKULTURAL ?? 0}
                            {res.WAWANCARA !== undefined
                              ? ` · Wawancara ${res.WAWANCARA}`
                              : ''}
                          </span>
                        ) : (
                          <span className="tabular-nums">
                            TWK {res.TWK} · TIU {res.TIU} · TKP {res.TKP}
                          </span>
                        )
                      ) : (
                        <span>{isActive ? 'Sesi aktif' : 'Sesi tersimpan'}</span>
                      )}
                    </p>
                  </div>

                  <div className="member-history-row-right">
                    {res && (
                      <div className="member-history-score tabular-nums">
                        <span className="member-history-score-num">
                          {res.total}
                        </span>
                        <span className="member-history-score-max">
                          /{res.maximum}
                        </span>
                      </div>
                    )}
                    {item.id && (
                      <button
                        type="button"
                        className="member-ghost-btn member-history-open-btn"
                        onClick={() => onOpenAttempt(item.id!)}
                      >
                        {isActive ? 'Lanjutkan' : 'Evaluasi'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </article>

      {/* Catatan Keamanan Akun */}
      <footer className="member-account-security-note">
        <Shield size={15} aria-hidden="true" />
        <span>
          Jaga kerahasiaan kode masuk pribadi Anda. Seluruh riwayat latihan dan
          unduhan PDF dipersonalisasi khusus untuk akun{' '}
          <strong>{displayEmail}</strong> di studihome.id.
        </span>
      </footer>
    </section>
  );
};

export default MemberAccountView;
