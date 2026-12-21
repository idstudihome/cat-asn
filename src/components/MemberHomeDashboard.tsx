import React, { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock3,
  FileText,
  Play,
  QrCode
} from 'lucide-react';
import { isPppkTrack } from '../engine/bknCompliance2027';
import type { Attempt, SalesPackage2027 } from '../types';

export interface MemberHomePackageItem {
  id: string;
  title: string;
  mode: string;
  count: number;
  duration: number;
  description?: string;
}

export interface MemberHomeDashboardProps {
  participantName: string;
  activeSalesPkg: SalesPackage2027 | undefined;
  verifiedSalesPackages: SalesPackage2027[];
  scopedModules: MemberHomePackageItem[];
  history: Partial<Attempt>[];
  bankCount?: number;
  onGoLatihan: () => void;
  onGoTryout: () => void;
  onStartModule: (pkgId: string) => void;
  onOpenHistory: () => void;
  onOrderPackage: () => void;
}

interface SubtestScoreCard {
  code: string;
  label: string;
  score: number;
  max: number;
  pg: number | null;
  passed: boolean | null;
  barClass: string;
}

const MemberHomeDashboard: React.FC<MemberHomeDashboardProps> = ({
  participantName,
  activeSalesPkg,
  verifiedSalesPackages,
  scopedModules,
  history,
  bankCount,
  onGoLatihan,
  onGoTryout,
  onStartModule,
  onOpenHistory,
  onOrderPackage
}) => {
  const firstName = (participantName || 'Peserta').trim().split(/\s+/)[0] || 'Peserta';
  const primaryExam =
    scopedModules.find(m => m.mode === 'exam') || scopedModules[0];

  const latestFinished = useMemo(() => {
    const finished = history.filter(
      h => h.result && typeof h.result.total === 'number'
    );
    return finished[0] || null;
  }, [history]);

  const isPppkPackage = useMemo(() => {
    if (latestFinished?.result) {
      return (
        latestFinished.result.ranking_mode === true ||
        isPppkTrack(
          latestFinished.result.exam_track || latestFinished.exam_track,
          latestFinished.package_id
        )
      );
    }
    const track = activeSalesPkg?.trackType || '';
    return track.startsWith('pppk_');
  }, [latestFinished, activeSalesPkg?.trackType]);

  const scoreSummary = useMemo(() => {
    const res = latestFinished?.result;
    if (!res) return null;

    const subMax = res.subtest_max || {};
    const cards: SubtestScoreCard[] = isPppkPackage
      ? [
          {
            code: 'TEKNIS',
            label: 'Kompetensi Teknis',
            score: res.TEKNIS ?? res.TWK + res.TIU,
            max: subMax.TEKNIS ?? Math.max(90, (res.counts?.TEKNIS || 90) * 5),
            pg: null,
            passed: null,
            barClass: 'is-blue'
          },
          {
            code: 'MANAJERIAL',
            label: 'Manajerial',
            score: res.MANAJERIAL ?? 0,
            max:
              subMax.MANAJERIAL ??
              Math.max(25, (res.counts?.MANAJERIAL || 25) * 4),
            pg: null,
            passed: null,
            barClass: 'is-emerald'
          },
          {
            code: 'SOSIO',
            label: 'Sosiokultural',
            score: res.SOSIOKULTURAL ?? 0,
            max:
              subMax.SOSIOKULTURAL ??
              Math.max(20, (res.counts?.SOSIOKULTURAL || 20) * 4),
            pg: null,
            passed: null,
            barClass: 'is-amber'
          }
        ]
      : [
          {
            code: 'TWK',
            label: 'Wawasan Kebangsaan',
            score: res.TWK,
            max: subMax.TWK ?? 150,
            pg: 65,
            passed: res.TWK >= 65,
            barClass: 'is-blue'
          },
          {
            code: 'TIU',
            label: 'Intelegensi Umum',
            score: res.TIU,
            max: subMax.TIU ?? 175,
            pg: 80,
            passed: res.TIU >= 80,
            barClass: 'is-emerald'
          },
          {
            code: 'TKP',
            label: 'Karakteristik Pribadi',
            score: res.TKP,
            max: subMax.TKP ?? 225,
            pg: 166,
            passed: res.TKP >= 166,
            barClass: 'is-amber'
          }
        ];

    const totalPct =
      res.maximum > 0 ? Math.min(100, Math.round((res.total / res.maximum) * 100)) : 0;

    return {
      title: latestFinished?.title || 'Tryout Terakhir',
      total: res.total,
      maximum: res.maximum,
      totalPct,
      passed: res.passed,
      cards
    };
  }, [latestFinished, isPppkPackage]);

  const rules = [
    'Pastikan koneksi internet stabil dan perangkat dalam kondisi baterai cukup sebelum memulai tryout.',
    'Waktu ujian berjalan otomatis sejak tombol mulai ditekan dan sesi akan terkumpul saat waktu habis.',
    'Setiap jawaban tersimpan otomatis di perangkat sehingga tetap aman bila halaman termuat ulang.',
    'Skor per subtes, status ambang batas, dan pembahasan lengkap langsung tampil di menu Akun dan Latihan.'
  ];

  const durationMin = primaryExam ? Math.round(primaryExam.duration / 60) : isPppkPackage ? 130 : 100;
  const totalSoal = primaryExam ? primaryExam.count : isPppkPackage ? 145 : 110;

  return (
    <div
      className="mhd-dashboard"
      data-testid="member-home-dashboard"
    >
      {/* 1. HERO BANNER */}
      <section className="mhd-hero-banner" aria-label="Ringkasan paket dan akses cepat">
        <img
          src="/images/navy-backdrop.webp"
          alt=""
          className="mhd-hero-bg"
          aria-hidden="true"
        />
        <div className="mhd-hero-scrim" aria-hidden="true" />
        <div className="mhd-hero-content">
          <div className="mhd-hero-copy">
            <span className="mhd-hero-kicker">
              Halo, {firstName}
            </span>
            <h1 className="mhd-hero-title">
              {activeSalesPkg
                ? activeSalesPkg.title
                : 'Ruang Belajar CAT Siap ASN'}
            </h1>
            <p className="mhd-hero-desc">
              {activeSalesPkg
                ? `Akses aktif untuk ${verifiedSalesPackages.map(sp => sp.title).join(', ')}. Lanjutkan latihan terfokus atau simulasi CAT berwaktu.`
                : 'Pilih paket sesuai bidang formasi untuk mengaktifkan simulasi CAT dan bank latihan lengkap.'}
            </p>
            <div className="mhd-hero-pills">
              <span className="mhd-pill">
                <FileText size={13} aria-hidden="true" />
                {isPppkPackage ? 'PPPK' : 'SKD CPNS'}
              </span>
              <span className="mhd-pill tabular-num">
                <Clock3 size={13} aria-hidden="true" />
                {durationMin} menit
              </span>
              <span className="mhd-pill tabular-num">
                <BookOpen size={13} aria-hidden="true" />
                {totalSoal} soal
              </span>
              {typeof bankCount === 'number' && bankCount > 0 && (
                <span className="mhd-pill tabular-num">
                  {bankCount} Butir
                </span>
              )}
            </div>
          </div>

          <div className="mhd-hero-actions">
            {activeSalesPkg ? (
              <>
                <button
                  type="button"
                  className="mhd-cta-yellow"
                  onClick={onGoTryout}
                >
                  <Play size={16} fill="currentColor" aria-hidden="true" />
                  <span>Mulai Tryout</span>
                </button>
                <button
                  type="button"
                  className="mhd-cta-ghost"
                  onClick={onGoLatihan}
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>Mulai Latihan</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="mhd-cta-yellow"
                onClick={onOrderPackage}
              >
                <QrCode size={16} aria-hidden="true" />
                <span>Order Paket Sekarang</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {Array.isArray(activeSalesPkg?.folderSubtracks) &&
        activeSalesPkg.folderSubtracks.length > 0 && (
          <div
            className="mhd-folder-strip"
            data-testid="mhd-folder-strip"
            aria-label="Folder sub-bidang aktif"
          >
            <span className="mhd-folder-strip-label">Folder Aktif</span>
            <div className="mhd-folder-strip-items">
              {activeSalesPkg.folderSubtracks.map((folder, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="mhd-folder-item"
                  onClick={onGoTryout}
                >
                  {folder}
                </button>
              ))}
            </div>
          </div>
        )}

      {/* 2. KETENTUAN TRYOUT */}
      <section className="mhd-card mhd-rules-card" aria-label="Ketentuan Tryout">
        <div className="mhd-card-head">
          <h2>Ketentuan Tryout</h2>
        </div>
        <ol className="mhd-rules-list">
          {rules.map((rule, idx) => (
            <li key={idx}>
              <span className="mhd-rule-num tabular-num">{idx + 1}</span>
              <p>{rule}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. HASIL SKOR TERBARU */}
      <section className="mhd-card mhd-scores-card" aria-label="Hasil Skor">
        <div className="mhd-card-head">
          <div>
            <h2>Hasil Skor</h2>
            {scoreSummary && (
              <p className="mhd-card-sub">{scoreSummary.title}</p>
            )}
          </div>
          {history.length > 0 && (
            <button
              type="button"
              className="mhd-link-btn"
              onClick={onOpenHistory}
            >
              Lihat Riwayat
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        {!scoreSummary ? (
          <div className="mhd-empty-score">
            <div className="mhd-empty-icon" aria-hidden="true">
              <Award size={26} />
            </div>
            <div>
              <strong>Belum ada hasil tryout</strong>
              <p>
                Selesaikan satu sesi tryout untuk melihat skor total dan rincian nilai tiap subtes di sini.
              </p>
            </div>
            {activeSalesPkg && (
              <button
                type="button"
                className="mhd-cta-navy"
                onClick={onGoTryout}
              >
                Mulai Tryout Pertama
              </button>
            )}
          </div>
        ) : (
          <div className="mhd-scores-layout">
            <div className="mhd-score-total-box">
              <div className="mhd-total-icon" aria-hidden="true">
                <Award size={24} />
              </div>
              <div className="mhd-total-body">
                <span className="mhd-total-kicker">TOTAL SKOR</span>
                <div className="mhd-total-num-row tabular-num">
                  <strong>{scoreSummary.total}</strong>
                  <span>/ {scoreSummary.maximum}</span>
                </div>
                <span
                  className={`mhd-status-pill ${
                    isPppkPackage
                      ? 'is-info'
                      : scoreSummary.passed
                        ? 'is-pass'
                        : 'is-warn'
                  }`}
                >
                  {isPppkPackage
                    ? 'Pemeringkatan'
                    : scoreSummary.passed
                      ? 'Lulus PG'
                      : 'Perlu Latihan'}
                </span>
                <div className="mhd-progress-track">
                  <div
                    className="mhd-progress-fill is-total"
                    style={{ width: `${scoreSummary.totalPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mhd-subtest-grid">
              {scoreSummary.cards.map(sub => {
                const pct =
                  sub.max > 0 ? Math.min(100, Math.round((sub.score / sub.max) * 100)) : 0;
                return (
                  <div key={sub.code} className="mhd-subtest-box">
                    <div className="mhd-subtest-top">
                      <span className="mhd-sub-code">{sub.code}</span>
                      {sub.passed !== null && (
                        <span
                          className={`mhd-mini-status ${
                            sub.passed ? 'is-pass' : 'is-warn'
                          }`}
                        >
                          {sub.passed ? 'Lulus' : 'Belum'}
                        </span>
                      )}
                    </div>
                    <p className="mhd-sub-label">{sub.label}</p>
                    <div className="mhd-sub-score-row tabular-num">
                      <strong>{sub.score}</strong>
                      <span>/ {sub.max}</span>
                    </div>
                    <div className="mhd-progress-track">
                      <div
                        className={`mhd-progress-fill ${sub.barClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    {sub.pg !== null && (
                      <small className="mhd-pg-note tabular-num">
                        Ambang batas: {sub.pg}
                      </small>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 4. MODUL TERVERIFIKASI RINGKAS */}
      {scopedModules.length > 0 && (
        <section className="mhd-card mhd-modules-card" aria-label="Modul aktif Anda">
          <div className="mhd-card-head">
            <div>
              <h2>Modul Aktif</h2>
              <p className="mhd-card-sub">Produk Terverifikasi Admin</p>
            </div>
            <span className="mhd-card-count tabular-num">
              {scopedModules.length} modul
            </span>
          </div>
          <div className="mhd-modules-list">
            {scopedModules.map(mod => (
              <div key={mod.id} className="mhd-module-row">
                <div className="mhd-module-copy">
                  <strong>{mod.title}</strong>
                  <span className="tabular-num">
                    {mod.count} soal · {Math.round(mod.duration / 60)} menit ·{' '}
                    {mod.mode === 'exam' ? 'Tryout CAT' : 'Latihan'}
                  </span>
                </div>
                <button
                  type="button"
                  className="mhd-module-btn"
                  onClick={() => onStartModule(mod.id)}
                >
                  {mod.mode === 'exam' ? 'Mulai' : 'Latih'}
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MemberHomeDashboard;
