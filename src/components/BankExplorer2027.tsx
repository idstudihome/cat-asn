import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Database,
  Filter,
  Layers,
  ListChecks,
  Lock,
  RotateCcw,
  Search,
  Target,
  X
} from 'lucide-react';
import {
  ALL_2027_QUESTIONS,
  BLUEPRINT_2027
} from '../data/bank2027';
import type {
  Package,
  ParticipantProfile2027,
  PromoConfig2027,
  QuestionCategory
} from '../types';

type ExplorerProps = {
  participant: ParticipantProfile2027;
  onUpdateParticipant: (patch: Partial<ParticipantProfile2027>) => void;
  onStartLocalPackage: (pkg: Package) => void;
  isPremiumUser: boolean;
  onRequireAccount: (pkg?: Package) => void;
  promo: PromoConfig2027;
  onOpenQris: () => void;
  timelinePackages?: Package[];
  activeSalesPackageTitle?: string;
  onSelectStepPackage?: (pkg: Package) => void;
};

type TrackFilter = 'ALL' | 'CPNS' | 'PPPK' | 'PPPK_KE_ASN' | 'NON_GURU_ASN';

const DEFAULT_TIMELINE_STEPS: Package[] = [
  {
    id: 'twk-30',
    title: 'Fokus TWK · Penalaran Kebangsaan',
    mode: 'learn',
    duration: 6000,
    count: 30,
    official_format: false,
    exam_track: 'CPNS',
    badge: 'VIP · SKD CPNS'
  },
  {
    id: 'tiu-35',
    title: 'Fokus TIU · Numerik & Silogisme',
    mode: 'learn',
    duration: 6000,
    count: 35,
    official_format: false,
    exam_track: 'CPNS',
    badge: 'VIP · SKD CPNS'
  },
  {
    id: 'tkp-45',
    title: 'Fokus TKP · Dilema Birokrasi & AI',
    mode: 'learn',
    duration: 6000,
    count: 45,
    official_format: false,
    exam_track: 'CPNS',
    badge: 'VIP · SKD CPNS'
  },
  {
    id: 'latihan-100',
    title: 'Akselerasi Intensif · Semua Subtes',
    mode: 'learn',
    duration: 6000,
    count: 100,
    official_format: false,
    exam_track: 'CPNS',
    badge: 'VIP · INTENSIF'
  },
  {
    id: 'simulasi-110',
    title: 'Simulasi Penuh CAT BKN · Passing Grade',
    mode: 'exam',
    duration: 6000,
    count: 110,
    official_format: true,
    exam_track: 'CPNS',
    badge: 'VIP · CAT BKN'
  }
];

function getLockedCuriosityCopy(item: {
  examTrack?: string;
  subTrack?: string;
  category: string;
  topic: string;
}): string {
  const track = item.subTrack || item.examTrack || item.category;
  if (track === 'PPPK_KE_ASN') {
    return `Kunci poin penuh alih status PPPK→PNS pada kasus ${item.topic} yang sering mengecoh peserta.`;
  }
  if (track === 'NON_GURU_ASN') {
    return `Pola jawaban skor tertinggi layanan operasional & administrasi (${item.topic}) standar CAT BKN.`;
  }
  if (track === 'TEKNIS' || item.examTrack === 'PPPK') {
    return `Strategi memilih opsi bobot 5 kompetensi ${item.subTrack || 'PPPK'} pada studi kasus ${item.topic}.`;
  }
  if (item.category === 'TWK') {
    return `Bedah penalaran konstitusi & jebakan opsi pada materi ${item.topic} yang wajib dikuasai.`;
  }
  if (item.category === 'TIU') {
    return `Trik penyelesaian cepat 25 detik materi ${item.topic} tanpa terjebak hitungan panjang.`;
  }
  return `Rahasia membedakan opsi skor 5 vs skor 4 pada dilema kerja ${item.topic}.`;
}

export default function BankExplorer2027({
  isPremiumUser,
  onRequireAccount,
  onOpenQris,
  timelinePackages,
  activeSalesPackageTitle,
  onSelectStepPackage
}: ExplorerProps) {
  const [activeTab, setActiveTab] = useState<'database' | 'blueprint'>(
    'database'
  );
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('ALL');
  const [subFilter, setSubFilter] = useState<'ALL' | QuestionCategory>('ALL');
  const [query, setQuery] = useState('');
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);

  const stepPackages =
    timelinePackages && timelinePackages.length > 0
      ? timelinePackages
      : DEFAULT_TIMELINE_STEPS;

  const handleStepSelect = (pkg: Package) => {
    if (onSelectStepPackage) {
      onSelectStepPackage(pkg);
    } else {
      onRequireAccount(pkg);
    }
  };

  const hasActiveFilter =
    trackFilter !== 'ALL' || subFilter !== 'ALL' || query.trim().length > 0;

  const filteredQuestions = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return ALL_2027_QUESTIONS.filter(item => {
      if (trackFilter !== 'ALL' && (item.examTrack || 'CPNS') !== trackFilter) {
        return false;
      }
      const sub = item.subTrack || item.category;
      if (subFilter !== 'ALL' && sub !== subFilter) {
        return false;
      }
      if (!qLower) return true;
      return (
        item.code.toLowerCase().includes(qLower) ||
        item.topic.toLowerCase().includes(qLower) ||
        (item.regulationRef || '').toLowerCase().includes(qLower) ||
        item.stem.toLowerCase().includes(qLower) ||
        (item.explanation || '').toLowerCase().includes(qLower)
      );
    });
  }, [trackFilter, subFilter, query]);

  return (
    <div className="explorer-2027 modul-page-shell">
      {/* Header Modul Bersih & Profesional */}
      <header className="modul-hero-banner">
        <div className="modul-hero-copy">
          <h1>
            {isPremiumUser
              ? 'Bank Soal & Modul Latihan'
              : 'Modul & Kisi-kisi 2027'}
          </h1>
          <p>
            {isPremiumUser
              ? `${ALL_2027_QUESTIONS.length} butir soal SKD CPNS dan Kompetensi PPPK tersedia lengkap dengan pembahasan.`
              : 'Pilih tahapan latihan atau jelajahi contoh soal dan ambang batas CAT BKN.'}
          </p>
        </div>

        <div className="modul-hero-actions">
          {isPremiumUser ? (
            <span className="date-pill">
              {ALL_2027_QUESTIONS.length} Butir Terbuka
            </span>
          ) : (
            <div className="promo-center-cta-wrap">
              <button
                type="button"
                className="btn-cool-promo centered-cool-promo"
                onClick={onOpenQris}
              >
                <span>Dapatkan Promo Terbatas!</span>
                <ArrowRight size={15} strokeWidth={1.75} />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* BAGIAN 1: PILIH LANGKAH BELAJAR ANDA */}
      <section
        className="seamless-steps-section modul-steps-section"
        aria-label="Langkah belajar dan simulasi CAT BKN"
      >
        <div className="minimal-section-bar">
          <div className="minimal-section-title">
            <h2>Pilih langkah belajar Anda</h2>
            <p>
              {isPremiumUser && activeSalesPackageTitle
                ? activeSalesPackageTitle
                : 'Urutan latihan per subtes hingga simulasi penuh berbatas waktu.'}
            </p>
          </div>
          <span className="pill dark">
            {isPremiumUser
              ? `${stepPackages.length} Modul`
              : '5 Tahap'}
          </span>
        </div>

        <div
          className="seamless-steps-grid"
          data-testid="learning-timeline"
        >
          {stepPackages.map((p, i) => {
            const stepIndex = i + 1;
            const stepNum = String(stepIndex).padStart(2, '0');
            const isCard4Yellow = stepIndex === 4;
            const isCard5Navy = stepIndex === 5;
            const cardToneClass = isCard4Yellow
              ? 'step-card-4 soft-yellow-card'
              : isCard5Navy
                ? 'step-card-5 navy-blue-card'
                : `step-card-${stepIndex} clean-white-card`;
            return (
              <article
                className={`seamless-step-card package ${cardToneClass}`}
                key={p.id}
              >
                <div className="seamless-step-top">
                  <div className="seamless-step-badge-group">
                    <span className="seamless-step-num">{stepNum}</span>
                    <span className="seamless-step-type">
                      {p.mode === 'exam'
                        ? 'SIMULASI CAT BKN'
                        : isCard4Yellow
                          ? 'AKSELERASI INTENSIF'
                          : 'LATIHAN FOKUS'}
                    </span>
                  </div>
                  {!isPremiumUser && (
                    <span className="pill gold-pill step-vip-tag">
                      <Lock size={11} strokeWidth={1.75} /> VIP
                    </span>
                  )}
                </div>

                <div className="seamless-step-content">
                  <h3>{p.title}</h3>
                  <p className="seamless-step-desc">
                    {p.description ||
                      (p.mode === 'exam'
                        ? 'Simulasi penuh identik CAT BKN dengan evaluasi Passing Grade otomatis.'
                        : isCard4Yellow
                          ? 'Latihan lintas subtes HOTS untuk menguji kecepatan dan ketepatan.'
                          : 'Latihan terfokus per subtes dengan pembahasan langkah demi langkah.')}
                  </p>
                </div>

                <div className="seamless-step-footer">
                  <div className="package-meta">
                    <span>
                      {isPremiumUser ? `${p.count} soal` : 'Standar CAT BKN'}
                    </span>
                    <span>
                      <Clock3 size={14} strokeWidth={1.75} />
                      {Math.round(p.duration / 60)} menit
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`btn small step-action-btn ${
                      isCard5Navy
                        ? 'gold'
                        : isCard4Yellow
                          ? 'yellow-dark-btn'
                          : ''
                    }`}
                    onClick={() => handleStepSelect(p)}
                  >
                    {p.mode === 'exam' ? 'Mulai simulasi' : 'Mulai belajar'}
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* BAGIAN 2: BANK SOAL & AMBANG BATAS (2 TAB RINGKAS TANPA DUPLIKASI) */}
      <section className="modul-directory-header" aria-label="Bank soal dan ambang batas">
        <div className="minimal-section-bar">
          <div className="minimal-section-title">
            <h2>{isPremiumUser ? 'Bank Soal & Ambang Batas' : 'Contoh Soal & Ambang Batas'}</h2>
          </div>
        </div>

        <div
          className="modern-module-tabs two-col-module-tabs"
          role="tablist"
          aria-label="Navigasi Modul 2027"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'database'}
            className={`modern-module-tab ${
              activeTab === 'database' ? 'active' : ''
            }`}
            onClick={() => setActiveTab('database')}
          >
            <span className="module-tab-icon">
              <Database size={18} />
            </span>
            <span className="module-tab-copy">
              <strong>
                {isPremiumUser
                  ? `Bank Soal (${ALL_2027_QUESTIONS.length})`
                  : 'Contoh Soal & Pembahasan'}
              </strong>
              <small>Cari soal berdasarkan jalur & subtes</small>
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'blueprint'}
            className={`modern-module-tab ${
              activeTab === 'blueprint' ? 'active' : ''
            }`}
            onClick={() => setActiveTab('blueprint')}
          >
            <span className="module-tab-icon">
              <Layers size={18} />
            </span>
            <span className="module-tab-copy">
              <strong>Ambang Batas & Kisi-Kisi</strong>
              <small>Jumlah soal, bobot & syarat lulus</small>
            </span>
          </button>
        </div>
      </section>

      {/* TAB 1: BANK SOAL 2027 DENGAN TOMBOL SEARCH RAPI & FILTER DROPDOWN MODERN */}
      {activeTab === 'database' && (
        <section className="explorer-section">
          <div className="smart-filter-card" data-testid="smart-filter-card">
            <div className="smart-filter-toolbar">
              <form
                className="smart-search-form"
                onSubmit={e => {
                  e.preventDefault();
                  searchInputRef.current?.blur();
                }}
              >
                <div className="smart-search-box">
                  <Search size={16} className="smart-search-icon" />
                  <input
                    ref={searchInputRef}
                    aria-label="Cari soal 2027"
                    placeholder="Cari kode (CAT001 / PPPK026), topik, atau regulasi…"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                  />
                  {query && (
                    <button
                      type="button"
                      className="smart-clear-input"
                      aria-label="Bersihkan pencarian"
                      onClick={() => setQuery('')}
                    >
                      <X size={13} />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="smart-search-submit-btn"
                    aria-label="Jalankan pencarian soal"
                  >
                    <Search size={13} />
                    <span>Cari</span>
                  </button>
                </div>
              </form>

              <div className="smart-dropdowns-wrap">
                <label className="smart-select-field">
                  <span className="smart-select-label">
                    <Filter size={12} /> Jalur
                  </span>
                  <select
                    aria-label="Filter Jalur Seleksi"
                    className="smart-filter-select"
                    value={trackFilter}
                    onChange={e => {
                      setTrackFilter(e.target.value as TrackFilter);
                      setSubFilter('ALL');
                    }}
                  >
                    <option value="ALL">
                      {isPremiumUser ? 'Semua Jalur (150)' : 'Semua Jalur 2027'}
                    </option>
                    <option value="CPNS">
                      {isPremiumUser ? 'SKD CPNS (110)' : 'SKD CPNS'}
                    </option>
                    <option value="PPPK_KE_ASN">
                      {isPremiumUser
                        ? 'Alih Status PPPK ke PNS (7)'
                        : 'Alih Status PPPK ke PNS'}
                    </option>
                    <option value="NON_GURU_ASN">
                      {isPremiumUser
                        ? 'Non-Guru ke ASN / Teknis-Operasional (8)'
                        : 'Non-Guru ke ASN / Teknis-Operasional'}
                    </option>
                    <option value="PPPK">
                      {isPremiumUser
                        ? 'Kompetensi PPPK (25)'
                        : 'Kompetensi PPPK'}
                    </option>
                  </select>
                </label>

                <label className="smart-select-field">
                  <span className="smart-select-label">Subtes</span>
                  <select
                    aria-label="Filter Subtes"
                    className="smart-filter-select"
                    value={subFilter}
                    onChange={e =>
                      setSubFilter(e.target.value as 'ALL' | QuestionCategory)
                    }
                  >
                    <option value="ALL">Semua Subtes</option>
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                    <option value="PPPK_KE_ASN">Transisi PPPK→PNS</option>
                    <option value="NON_GURU_ASN">Non-Guru→ASN</option>
                    <option value="TEKNIS">PPPK Teknis</option>
                    <option value="MANAJERIAL">PPPK Manajerial</option>
                    <option value="SOSIOKULTURAL">PPPK Sosiokultural</option>
                    <option value="WAWANCARA">PPPK Wawancara</option>
                  </select>
                </label>

                {hasActiveFilter && (
                  <div className="smart-filter-status">
                    <button
                      type="button"
                      className="smart-reset-btn"
                      onClick={() => {
                        setTrackFilter('ALL');
                        setSubFilter('ALL');
                        setQuery('');
                      }}
                    >
                      <RotateCcw size={13} /> Reset
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="review-list explorer-question-list">
            {filteredQuestions.map((item, idx) => {
              const best = item.options.find(o => o.score === 5);
              const isGraduated = item.category === 'TKP';
              const isLockedForGuest = !isPremiumUser && idx >= 3;

              if (isLockedForGuest) {
                return (
                  <article
                    key={item.code}
                    className="explorer-item locked-question-card compact-locked-card"
                    data-testid="locked-question-card"
                  >
                    <div className="compact-locked-row">
                      <div className="compact-locked-main">
                        <div className="compact-locked-labels">
                          <span className="explorer-code">{item.code}</span>
                          <span className="locked-track-tag">
                            {item.examTrack || 'CPNS'} ·{' '}
                            {item.subTrack || item.category}
                          </span>
                          <span className="locked-topic-tag">{item.topic}</span>
                          {item.regulationRef && (
                            <span className="locked-reg-tag">
                              {item.regulationRef}
                            </span>
                          )}
                        </div>
                        <p className="locked-curiosity-text">
                          <Lock size={12} aria-hidden="true" />
                          <span>{getLockedCuriosityCopy(item)}</span>
                        </p>
                      </div>

                      <div className="compact-locked-actions">
                        <button
                          type="button"
                          className="btn small gold compact-lock-cta"
                          onClick={onOpenQris}
                        >
                          <Lock size={13} strokeWidth={1.75} /> Buka VIP
                        </button>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <details
                  key={item.code}
                  open={idx === 0}
                  className="explorer-item"
                >
                  <summary>
                    <span className="explorer-code">{item.code}</span>
                    <div>
                      <div className="explorer-meta-row">
                        <span className="pill dark">
                          {item.examTrack || 'CPNS'} ·{' '}
                          {item.subTrack || item.category}
                        </span>
                        <span className="pill">{item.topic}</span>
                        {item.regulationRef && (
                          <span className="cat-reg-badge">
                            {item.regulationRef}
                          </span>
                        )}
                        {!isPremiumUser && (
                          <span className="pill pg-pass">
                            Sampel Gratis #{idx + 1}
                          </span>
                        )}
                      </div>
                      <p className="explorer-stem">{item.stem}</p>
                    </div>
                    <span className="pill pg-pass">
                      Kunci: {best?.id} (+5)
                    </span>
                  </summary>

                  <div className="review-body">
                    <div className="options">
                      {item.options.map(o => (
                        <div
                          key={o.id}
                          className={`option locked ${
                            o.score === 5 ? 'selected' : ''
                          }`}
                        >
                          <span className="option-letter">{o.id}</span>
                          <div className="explorer-opt-content">
                            <span>{o.text}</span>
                            {o.reason && (
                              <small className="explorer-opt-reason">
                                {o.reason}
                              </small>
                            )}
                          </div>
                          <span
                            className={`pill ${
                              o.score === 5
                                ? 'pg-pass'
                                : (o.score || 0) >= 3
                                  ? ''
                                  : 'pg-fail'
                            }`}
                          >
                            Bobot {o.score ?? 0}/5
                          </span>
                        </div>
                      ))}
                    </div>

                    <section className="explanation">
                      <div className="explain-title">
                        <BookOpen size={19} />
                        <strong>
                          Pembahasan ({isGraduated ? 'Skala 1–5' : 'Kunci +5'})
                        </strong>
                      </div>
                      <p>{item.explanation}</p>
                      <div className="tip">
                        <p>
                          <b>Poin Kunci:</b>
                          <br />
                          {item.tip}
                        </p>
                      </div>
                    </section>
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 2: AMBANG BATAS & KISI-KISI */}
      {activeTab === 'blueprint' && (
        <section className="explorer-section">
          <div className="package-grid blueprint-grid">
            {BLUEPRINT_2027.map(bp => (
              <article className="package featured" key={bp.id}>
                <div className="package-top">
                  <span className="pill dark">{bp.track}</span>
                  <span className="pill tabular-num">
                    Ambang {bp.passingGrade} / {bp.maxScore}
                  </span>
                </div>
                <h3>{bp.title}</h3>
                <p className="bp-legal">
                  <b>Regulasi:</b> {bp.legalBasis}
                </p>
                <div className="package-meta">
                  <span className="tabular-num">
                    <ListChecks size={15} /> {bp.questionCount} soal
                  </span>
                  <span>
                    <Target size={15} /> {bp.scoringRule}
                  </span>
                </div>
                <ul className="instruction-list bp-indicators">
                  {bp.indicators.map((ind, i) => (
                    <li key={i}>{ind}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
