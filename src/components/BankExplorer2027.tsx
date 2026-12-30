import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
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
  BLUEPRINT_2027,
  getShowcaseQuestionsForProduct
} from '../data/bank2027';
import { SIX_SALES_PACKAGES_2027 } from '../engine/packageCatalog';
import {
  PROVENANCE_DISCLAIMER_SHORT,
  resolveQuestionProvenance
} from '../engine/provenance';
import type {
  Package,
  ParticipantProfile2027,
  PromoConfig2027,
  Question,
  SalesPackage2027
} from '../types';
import { FiguralDiagram } from './FiguralDiagram';
import {
  RichOptionVisualPreview,
  RichStemAndStimulus,
  RichTextBlock,
  hasRichOptionVisuals,
  resolveOptionVisual
} from './RichQuestionRenderer';

type ExplorerProps = {
  participant: ParticipantProfile2027;
  onUpdateParticipant: (patch: Partial<ParticipantProfile2027>) => void;
  onStartLocalPackage: (pkg: Package) => void;
  isPremiumUser: boolean;
  onRequireAccount: (pkg?: Package) => void;
  promo: PromoConfig2027;
  salesPackages?: SalesPackage2027[];
  onOpenQris: () => void;
  timelinePackages?: Package[];
  activeSalesPackageTitle?: string;
  onSelectStepPackage?: (pkg: Package) => void;
};

const SUBTEST_LABELS: Record<string, string> = {
  TWK: 'TWK (Wawasan Kebangsaan)',
  TIU: 'TIU (Intelegensi Umum)',
  TKP: 'TKP (Karakteristik Pribadi)',
  TEKNIS: 'Kompetensi Teknis / Klinis',
  MANAJERIAL: 'Manajerial',
  SOSIOKULTURAL: 'Sosiokultural',
  WAWANCARA: 'Wawancara CAT',
  PPPK_KE_ASN: 'Transisi PPPK → PNS',
  NON_GURU_ASN: 'Teknis & Layanan Operasional'
};

function getSubtestKey(item: Question): string {
  return String(item.subTrack || item.category || 'TEKNIS').toUpperCase();
}

function getSubtestLabel(key: string): string {
  return SUBTEST_LABELS[key] || key.replace(/_/g, ' ');
}

function getProductThresholdMeta(pkg: SalesPackage2027 | null): {
  title: string;
  rule: string;
  regulation: string;
} {
  if (!pkg) {
    return {
      title: 'Ringkasan Ambang Batas & Kelulusan Resmi',
      rule: 'SKD CPNS: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166 (Total ≥ 311) · Kedinasan: TKP ≥ 156 · PPPK: Sistem Peringkat Terbaik (tanpa ambang absolut).',
      regulation: 'KepmenPANRB No. 674 Tahun 2026 (CPNS), KepmenPANRB No. 406 Tahun 2026 (Kedinasan), KepmenPANRB No. 347/348/349 Tahun 2024 (PPPK) & UU No. 20/2023'
    };
  }
  if (pkg.id === 'pkg-06' || pkg.trackType === 'kedinasan') {
    return {
      title: `Standar Kelulusan · ${pkg.title}`,
      rule: 'TWK ≥ 65 (30 soal) · TIU ≥ 80 (35 soal) · TKP ≥ 156 (45 soal) · Total 110 soal / 100 menit.',
      regulation: pkg.regulationLabel || 'KepmenPANRB No. 406 Tahun 2026 · SKD Sekolah Kedinasan (TWK 65 / TIU 80 / TKP 156)'
    };
  }
  if (pkg.id === 'pkg-01' || pkg.trackType === 'cpns_teknis') {
    return {
      title: `Standar Kelulusan · ${pkg.title}`,
      rule: 'Umum: TWK ≥ 65 · TIU ≥ 80 · TKP ≥ 166 (Total ≥ 311). Cumlaude/Diaspora: TIU ≥ 85 (Total ≥ 311). Disabilitas/Papua/Daerah Tertinggal: TIU ≥ 60 (Total ≥ 286).',
      regulation: pkg.regulationLabel || 'KepmenPANRB No. 674 Tahun 2026 · CAT BKN (110 soal · 100 menit)'
    };
  }
  if (pkg.id === 'pkg-05' || pkg.trackType === 'ukom_nakes') {
    return {
      title: `Standar Kelulusan · ${pkg.title}`,
      rule: 'Exit Exam wajib STR: 180 vignette klinis dalam 180 menit (target 1 soal/menit). Nilai batas lulus ditetapkan lewat standar setting nasional.',
      regulation: pkg.regulationLabel || 'UU No. 17/2023 tentang Kesehatan · Uji Kompetensi Nasional Nakes'
    };
  }
  return {
    title: `Standar Kelulusan · ${pkg.title}`,
    rule: 'Tidak memakai ambang batas absolut — kelulusan ditentukan peringkat terbaik (ranking) per formasi dari total akumulasi Teknis + Manajerial + Sosiokultural + Wawancara (145 soal · maks 670 poin).',
    regulation: pkg.regulationLabel || 'KepmenPANRB No. 347/348/349 Tahun 2024 · PermenPANRB No. 38/2017'
  };
}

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
  salesPackages,
  onOpenQris
}: ExplorerProps) {
  const [activeTab, setActiveTab] = useState<'database' | 'blueprint'>(
    'database'
  );
  const [trackFilter, setTrackFilter] = useState<string>('ALL');
  const [subFilter, setSubFilter] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);

  const productOptions = useMemo<SalesPackage2027[]>(() => {
    return Array.isArray(salesPackages) && salesPackages.length > 0
      ? salesPackages
      : SIX_SALES_PACKAGES_2027;
  }, [salesPackages]);

  const selectedProduct = useMemo<SalesPackage2027 | null>(() => {
    if (trackFilter === 'ALL') return null;
    return productOptions.find(sp => sp.id === trackFilter) || null;
  }, [trackFilter, productOptions]);

  useEffect(() => {
    if (trackFilter !== 'ALL' && !productOptions.some(sp => sp.id === trackFilter)) {
      setTrackFilter('ALL');
      setSubFilter('ALL');
    }
  }, [trackFilter, productOptions]);

  const baseQuestionPool = useMemo<Question[]>(() => {
    if (!selectedProduct) {
      return ALL_2027_QUESTIONS;
    }
    return getShowcaseQuestionsForProduct({
      id: selectedProduct.id,
      trackType: selectedProduct.trackType,
      bankTrackId: selectedProduct.bankTrackId
    });
  }, [selectedProduct]);

  const availableSubtests = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of baseQuestionPool) {
      const key = getSubtestKey(q);
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([key, count]) => ({
      key,
      label: getSubtestLabel(key),
      count
    }));
  }, [baseQuestionPool]);

  const productThresholdMeta = useMemo(
    () => getProductThresholdMeta(selectedProduct),
    [selectedProduct]
  );

  const hasActiveFilter =
    trackFilter !== 'ALL' || subFilter !== 'ALL' || query.trim().length > 0;

  const filteredQuestions = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return baseQuestionPool.filter(item => {
      const sub = getSubtestKey(item);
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
  }, [baseQuestionPool, subFilter, query]);

  // Safe SEO & GEO structured data (public metadata only — never exposes locked VIP stems or answer keys)
  const seoIndexPayload = useMemo(() => {
    const topicSet = new Set<string>();
    const regSet = new Set<string>();
    const trackCounts: Record<string, number> = {};

    for (const q of ALL_2027_QUESTIONS) {
      if (q.topic) topicSet.add(q.topic);
      if (q.regulationRef) regSet.add(q.regulationRef);
      const trackKey = `${q.examTrack || 'CPNS'} - ${q.subTrack || q.category}`;
      trackCounts[trackKey] = (trackCounts[trackKey] || 0) + 1;
    }

    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : '';

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${origin}/#modul-bank-soal`,
          name: 'Modul & Bank Soal CAT BKN 2026/2027 — CAT Cetak ASN Terbaik',
          description: `Katalog terkurasi ${ALL_2027_QUESTIONS.length} soal latihan & simulasi CAT BKN meliputi TWK, TIU, TKP, PPPK Guru, Nakes, Teknis & Operasional, UKOM Nakes CBT, dan Sekolah Kedinasan lengkap dengan acuan regulasi resmi.`,
          inLanguage: 'id-ID',
          about: Array.from(topicSet).slice(0, 60).map(topic => ({
            '@type': 'Thing',
            name: topic
          })),
          keywords: [
            'CAT BKN 2026',
            'CAT BKN 2027',
            'SKD CPNS TWK TIU TKP',
            'PPPK Guru SJT',
            'PPPK Tenaga Kesehatan',
            'PPPK Teknis Operasional',
            'UKOM Nakes CBT',
            'Sekolah Kedinasan',
            ...Array.from(regSet).slice(0, 20)
          ].join(', '),
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: Object.keys(trackCounts).length,
            itemListElement: Object.entries(trackCounts).map(([label, count], idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: `${label} (${count} soal)`
            }))
          }
        },
        {
          '@type': 'ItemList',
          name: 'Kisi-Kisi & Ambang Batas Resmi CAT BKN 2026/2027',
          numberOfItems: BLUEPRINT_2027.length,
          itemListElement: BLUEPRINT_2027.map((bp, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Course',
              name: bp.title,
              description: `${bp.track} — Ambang batas ${bp.passingGrade} / ${bp.maxScore}. ${bp.legalBasis || ''}`.trim(),
              provider: {
                '@type': 'Organization',
                name: 'CAT — Cetak ASN Terbaik'
              }
            }
          }))
        }
      ]
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const scriptId = 'cat-modul-seo-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    const createdHere = !scriptEl;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(seoIndexPayload);
    return () => {
      if (createdHere && scriptEl?.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, [seoIndexPayload]);

  return (
    <div
      className="explorer-2027 modul-page-shell"
      itemScope
      itemType="https://schema.org/CollectionPage"
    >
      <meta
        itemProp="name"
        content="Modul & Bank Soal CAT BKN 2026/2027 — CAT Cetak ASN Terbaik"
      />
      <meta
        itemProp="description"
        content={`Bank ${ALL_2027_QUESTIONS.length} soal CAT BKN CPNS, PPPK Guru, Nakes, Teknis, UKOM Nakes, dan Sekolah Kedinasan lengkap dengan acuan regulasi resmi.`}
      />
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
              : 'Jelajahi soal recall, field report (FR), prediksi, kisi-kisi, dan ambang batas CAT BKN.'}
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
                <span>Dapatkan Promo!</span>
                <ArrowRight size={15} strokeWidth={1.75} />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* DIREKTORI SOAL RECALL, FR, PREDIKSI, KISI-KISI & AMBANG BATAS */}
      <section className="modul-directory-header" aria-label="Soal recall, FR, prediksi, kisi-kisi, dan ambang batas">
        <div className="modul-directory-title-card">
          <div className="modul-directory-title-copy">
            <h2>
              {isPremiumUser
                ? 'Bank Soal & Ambang Batas'
                : 'Soal Recall, FR (Field Report), Prediksi, Kisi-kisi, & Ambang Batas'}
            </h2>
            <p>
              {isPremiumUser
                ? 'Saring seluruh soal berdasarkan jalur CPNS atau PPPK beserta ambang batas terbaru.'
                : 'Saring pola soal berdasarkan jalur seleksi dan pelajari standar penilaian CAT BKN.'}
            </p>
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
                      setTrackFilter(e.target.value);
                      setSubFilter('ALL');
                    }}
                  >
                    <option value="ALL">
                      {isPremiumUser
                        ? `Semua Jalur (${ALL_2027_QUESTIONS.length})`
                        : 'Semua Jalur & Produk'}
                    </option>
                    {productOptions.map(sp => (
                      <option key={sp.id} value={sp.id}>
                        {sp.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="smart-select-field">
                  <span className="smart-select-label">Subtes</span>
                  <select
                    aria-label="Filter Subtes"
                    className="smart-filter-select"
                    value={subFilter}
                    onChange={e => setSubFilter(e.target.value)}
                  >
                    <option value="ALL">
                      {isPremiumUser
                        ? `Semua Subtes (${baseQuestionPool.length})`
                        : 'Semua Subtes'}
                    </option>
                    {availableSubtests.map(sub => (
                      <option key={sub.key} value={sub.key}>
                        {isPremiumUser ? `${sub.label} (${sub.count})` : sub.label}
                      </option>
                    ))}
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

          <div
            className="modul-threshold-banner"
            data-testid="modul-threshold-banner"
            style={{
              margin: '12px 0 14px',
              padding: '12px 16px',
              borderRadius: 14,
              border: '1px solid #dbe4f0',
              background: '#f8fafc',
              display: 'grid',
              gap: 4
            }}
          >
            <strong style={{ fontSize: 13.5, color: '#0f172a' }}>
              {productThresholdMeta.title}
            </strong>
            <span style={{ fontSize: 13, color: '#334155', lineHeight: 1.5 }}>
              {productThresholdMeta.rule}
            </span>
            <small style={{ fontSize: 11.5, color: '#64748b' }}>
              Acuan regulasi: {productThresholdMeta.regulation}
            </small>
            <small
              data-testid="modul-provenance-disclaimer"
              style={{ fontSize: 11, color: '#475569', lineHeight: 1.45 }}
            >
              {PROVENANCE_DISCLAIMER_SHORT}
            </small>
          </div>

          <div className="review-list explorer-question-list">
            {filteredQuestions.map((item, idx) => {
              const best = item.options.find(o => o.score === 5);
              const isGraduated = item.category === 'TKP';
              const isLockedForGuest = !isPremiumUser && idx >= 3;
              const provenance = resolveQuestionProvenance(item);

              if (isLockedForGuest) {
                return (
                  <article
                    key={item.code}
                    className="explorer-item locked-question-card compact-locked-card"
                    data-testid="locked-question-card"
                    data-seo-code={item.code}
                    data-seo-track={item.examTrack || 'CPNS'}
                    data-seo-topic={item.topic}
                    itemScope
                    itemType="https://schema.org/LearningResource"
                  >
                    <meta itemProp="identifier" content={item.code} />
                    <meta
                      itemProp="educationalLevel"
                      content={`${item.examTrack || 'CPNS'} · ${item.subTrack || item.category}`}
                    />
                    <meta itemProp="about" content={item.topic} />
                    <meta itemProp="isAccessibleForFree" content="false" />
                    {item.regulationRef && (
                      <meta itemProp="citation" content={item.regulationRef} />
                    )}

                    <div className="compact-locked-top">
                      <span className="explorer-code tabular-num">{item.code}</span>
                      <span className="locked-track-tag">
                        {item.examTrack || 'CPNS'} ·{' '}
                        {item.subTrack || item.category}
                      </span>
                      <span className="locked-topic-tag" itemProp="name">
                        {item.topic}
                      </span>
                      <span
                        className="locked-reg-tag"
                        data-testid="question-provenance-tag"
                      >
                        {provenance.badgeLabel}
                      </span>
                    </div>

                    {item.regulationRef && (
                      <div className="compact-locked-reg">
                        <span className="locked-reg-tag">{item.regulationRef}</span>
                      </div>
                    )}

                    <div className="compact-locked-bottom">
                      <p className="locked-curiosity-text" itemProp="description">
                        <Lock size={12} aria-hidden="true" />
                        <span>{getLockedCuriosityCopy(item)}</span>
                      </p>

                      <button
                        type="button"
                        className="btn small gold compact-lock-cta"
                        onClick={onOpenQris}
                      >
                        <Lock size={12} strokeWidth={2} aria-hidden="true" />
                        <span>Buka VIP</span>
                      </button>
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
                  <summary className="explorer-summary">
                    <div className="explorer-summary-head">
                      <div className="explorer-summary-id-group">
                        <span className="explorer-code tabular-num">{item.code}</span>
                        <strong className="explorer-track-strong">
                          {item.examTrack || 'CPNS'} ·{' '}
                          {item.subTrack || item.category}
                        </strong>
                      </div>
                      <span className="explorer-key-readout tabular-num">
                        Kunci {best?.id} (+5)
                      </span>
                    </div>

                    <div className="explorer-meta-row explorer-meta-clean explorer-meta-desc">
                      <span>{item.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className="explorer-reg-quiet"
                        data-testid="question-provenance-tag"
                      >
                        {provenance.badgeLabel}
                      </span>
                      {item.regulationRef && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="explorer-reg-quiet">
                            {item.regulationRef}
                          </span>
                        </>
                      )}
                      {!isPremiumUser && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="explorer-free-sample-tag">
                            Sampel Soal #{idx + 1}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="explorer-stem">{item.stem}</p>
                  </summary>

                  <div className="review-body">
                    {item.richContent ? (
                      <RichStemAndStimulus
                        stem={item.stem}
                        richContent={item.richContent}
                        legacyVisual={item.visual}
                        imageUrl={item.imageUrl}
                        imageAlt={item.imageAlt}
                        code={item.code}
                      />
                    ) : (
                      <>
                        {item.imageUrl && (
                          <figure className="figural-image-frame">
                            <img
                              src={item.imageUrl}
                              alt={item.imageAlt || `Diagram figural ${item.code}`}
                              className="figural-image-asset"
                              loading="lazy"
                              decoding="async"
                            />
                          </figure>
                        )}
                        {item.visual && <FiguralDiagram visual={item.visual} />}
                      </>
                    )}
                    <div
                      className={`options explorer-options-grid ${
                        hasRichOptionVisuals(item.options, item.richContent)
                          ? 'rich-opt-grid'
                          : ''
                      }`.trim()}
                    >
                      {item.options.map(o => {
                        const resolvedVis = resolveOptionVisual(o, item.richContent);
                        return (
                          <div
                            key={o.id}
                            className={`option locked explorer-opt-card ${
                              o.score === 5 ? 'selected' : ''
                            }`}
                          >
                            <div className="explorer-opt-top-row">
                              <span className="option-letter">{o.id}</span>
                              <span
                                className={`pill explorer-opt-weight ${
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
                            <div className="explorer-opt-content">
                              {resolvedVis && (
                                <RichOptionVisualPreview
                                  visual={resolvedVis}
                                  alt={`Gambar opsi ${o.id}`}
                                />
                              )}
                              <span>
                                {item.richContent ? <RichTextBlock text={o.text} inline /> : o.text}
                              </span>
                              {o.reason && (
                                <small className="explorer-opt-reason">
                                  {o.reason}
                                </small>
                              )}
                            </div>
                          </div>
                        );
                      })}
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
                    {bp.id === 'ukom-nakes-cbt'
                      ? 'Exit Exam STR'
                      : bp.passingGrade > 0
                        ? `Ambang ${bp.passingGrade} / ${bp.maxScore}`
                        : `Peringkat Terbaik · Maks ${bp.maxScore}`}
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
