import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';
import {
  SEO_PACKAGE_ROUTES,
  SEO_PILLAR_ROUTES,
  SEO_QUESTIONS_PER_PAGE,
  buildPublicQuestionContextSummary,
  buildQuestionPath,
  getPackageRouteBySlug,
  getPillarBySlug,
  stripTrailingUjiLive
} from '../engine/seoCatalog';
import {
  buildPublicQuestionIndex,
  getPublicQuestionBySlugAndCode,
  getPublicQuestionsPage
} from '../engine/publicQuestionIndex';
import type { SalesPackage2027 } from '../types';

export interface PublicSeoRouteViewProps {
  pathname: string;
  search: string;
  salesPackages: SalesPackage2027[];
  onNavigate: (path: string) => void;
  onBackHome: () => void;
  onBuyPackage: (packageId: string) => void;
  onOpenLogin: () => void;
  onStartDemo: (packageId: string) => void;
  dashboardCta?: { label: string; onClick: () => void };
}

export const PublicSeoRouteView: React.FC<PublicSeoRouteViewProps> = ({
  pathname,
  search,
  salesPackages,
  onNavigate,
  onBackHome,
  onBuyPackage,
  onOpenLogin,
  onStartDemo,
  dashboardCta
}) => {
  const route = useMemo(() => {
    const clean = pathname.replace(/\/+$/, '') || '/';
    const lower = clean.toLowerCase();
    if (lower === '/kisi-kisi') {
      return { kind: 'kisiHub' as const };
    }
    if (lower === '/paket') {
      return { kind: 'paketHub' as const };
    }
    if (lower === '/soal') {
      return { kind: 'soalHub' as const };
    }
    const paketMatch = /^\/paket\/([^/]+)$/i.exec(clean);
    if (paketMatch) {
      return { kind: 'paket' as const, slug: paketMatch[1] };
    }
    const pillarMatch = /^\/kisi-kisi\/([^/]+)$/i.exec(clean);
    if (pillarMatch) {
      const sp = new URLSearchParams(search || '');
      const page = Number(sp.get('page') || '1') || 1;
      return { kind: 'kisi' as const, slug: pillarMatch[1], page };
    }
    const soalMatch = /^\/soal\/([^/]+)\/([^/]+)$/i.exec(clean);
    if (soalMatch) {
      let decoded = soalMatch[2];
      try {
        decoded = decodeURIComponent(soalMatch[2]);
      } catch {
        // Keep raw segment
      }
      return { kind: 'soal' as const, slug: soalMatch[1], code: decoded };
    }
    return { kind: 'notfound' as const };
  }, [pathname, search]);

  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const renderDashboardReturnBar = () => {
    if (!dashboardCta) return null;
    return (
      <div
        className="public-seo-dashboard-return"
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: 12
        }}
      >
        <button
          type="button"
          className="btn secondary"
          onClick={dashboardCta.onClick}
        >
          <ShieldCheck size={15} aria-hidden="true" />
          <span>{dashboardCta.label}</span>
        </button>
      </div>
    );
  };

  const renderNotFoundCard = (heading: string, message: string) => (
    <section className="public-seo-shell" data-testid="seo-not-found-page">
      {renderDashboardReturnBar()}
      <div className="public-seo-card" style={{ textAlign: 'center', padding: '32px 24px' }}>
        <span className="public-seo-badge">ERROR 404</span>
        <h1>{heading}</h1>
        <p className="public-seo-lead">{message}</p>
        <div className="public-seo-cta-row" style={{ justifyContent: 'center' }}>
          <button type="button" className="btn primary" onClick={onBackHome}>
            Beranda
          </button>
          <a
            href="/paket"
            className="btn secondary"
            onClick={e => handleInternalLink(e, '/paket')}
          >
            Daftar Paket
          </a>
          <a
            href="/kisi-kisi"
            className="btn secondary"
            onClick={e => handleInternalLink(e, '/kisi-kisi')}
          >
            Kisi-Kisi 6 Jalur
          </a>
        </div>
      </div>
    </section>
  );

  if (route.kind === 'kisiHub') {
    const idx = buildPublicQuestionIndex();
    return (
      <section className="public-seo-shell" data-testid="seo-kisi-hub-page">
        {renderDashboardReturnBar()}
        <nav className="public-seo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={e => handleInternalLink(e, '/')}>Beranda</a>
          <span>›</span>
          <span>Kisi-Kisi</span>
        </nav>

        <article className="public-seo-card">
          <span className="public-seo-badge">6 Jalur Seleksi · 2026/2027</span>
          <h1>Kisi-Kisi Resmi CAT BKN &amp; UKOM 2026/2027 (6 Jalur Lengkap)</h1>
          <p className="public-seo-lead">
            Ringkasan perbandingan regulasi terbaru (KepmenPANRB 674/2026, 406/2026,
            347–349/2024, dan Blueprint UKOM 180 soal), durasi, ambang batas, serta
            jumlah butir soal aktif ({idx.totalUnique.toLocaleString('id-ID')} soal).
          </p>

          <div className="public-seo-table-wrap">
            <table className="public-seo-table">
              <thead>
                <tr>
                  <th>Jalur / Bidang</th>
                  <th>Regulasi Acuan</th>
                  <th>Struktur &amp; Durasi</th>
                  <th>Ambang Batas / Skor</th>
                  <th>Soal Live</th>
                </tr>
              </thead>
              <tbody>
                {SEO_PILLAR_ROUTES.map(pillar => {
                  const count = idx.countsByBidang[pillar.slug] || 0;
                  const duration = pillar.structureRows[1]?.value || '-';
                  return (
                    <tr key={pillar.slug}>
                      <td>
                        <a
                          href={`/kisi-kisi/${pillar.slug}`}
                          onClick={e => handleInternalLink(e, `/kisi-kisi/${pillar.slug}`)}
                        >
                          <strong>{pillar.shortName}</strong>
                        </a>
                      </td>
                      <td>{pillar.regulationRef}</td>
                      <td>{duration}</td>
                      <td>{pillar.passingGradeSummary}</td>
                      <td>{count.toLocaleString('id-ID')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="public-seo-divider" />
          <h2>Pilih Panduan Kisi-Kisi</h2>
          <ul className="public-seo-q-list">
            {SEO_PILLAR_ROUTES.map(p => (
              <li key={p.slug}>
                <a
                  href={`/kisi-kisi/${p.slug}`}
                  onClick={e => handleInternalLink(e, `/kisi-kisi/${p.slug}`)}
                >
                  <strong>{p.title}</strong>
                </a>{' '}
                — {p.answerFirstSummary}
              </li>
            ))}
          </ul>
        </article>
      </section>
    );
  }

  if (route.kind === 'paketHub') {
    const idx = buildPublicQuestionIndex();
    return (
      <section className="public-seo-shell" data-testid="seo-paket-hub-page">
        {renderDashboardReturnBar()}
        <nav className="public-seo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={e => handleInternalLink(e, '/')}>Beranda</a>
          <span>›</span>
          <span>Paket Tryout</span>
        </nav>

        <article className="public-seo-card">
          <span className="public-seo-badge">Sekali Bayar · Akses Selamanya</span>
          <h1>Daftar 6 Paket Tryout CAT BKN &amp; UKOM 2026/2027</h1>
          <p className="public-seo-lead">
            Pilih paket simulasi CAT BKN &amp; UKOM Nakes CBT sesuai formasi target Anda,
            lengkap dengan pembahasan terstruktur dan evaluasi ambang batas otomatis.
          </p>

          <div style={{ display: 'grid', gap: 14 }}>
            {SEO_PACKAGE_ROUTES.map(meta => {
              const live = salesPackages.find(p => p.id === meta.packageId);
              const title = live?.title ? stripTrailingUjiLive(live.title) : meta.title;
              const desc = (live?.subtitle || live?.cardSummary || meta.shortSummary).trim();
              const price =
                typeof live?.discountPrice === 'number' && live.discountPrice > 0
                  ? live.discountPrice
                  : meta.defaultPrice;
              const count = idx.countsByBidang[meta.bidangSlug] || 0;
              return (
                <article key={meta.slug} className="public-seo-price-bar" style={{ margin: 0 }}>
                  <div style={{ flex: '1 1 280px' }}>
                    <h2 style={{ margin: '0 0 6px' }}>
                      <a
                        href={`/paket/${meta.slug}`}
                        onClick={e => handleInternalLink(e, `/paket/${meta.slug}`)}
                      >
                        {title}
                      </a>
                    </h2>
                    <p style={{ margin: '0 0 6px', fontSize: 14, color: '#334155' }}>{desc}</p>
                    <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>
                      <strong>Rp.{price.toLocaleString('id-ID')}</strong> (sekali bayar) ·{' '}
                      {count.toLocaleString('id-ID')} soal aktif ·{' '}
                      <a
                        href={`/kisi-kisi/${meta.bidangSlug}`}
                        onClick={e => handleInternalLink(e, `/kisi-kisi/${meta.bidangSlug}`)}
                      >
                        Lihat Kisi-Kisi
                      </a>
                    </p>
                  </div>
                  <div className="public-seo-cta-row">
                    <button
                      type="button"
                      className="btn primary"
                      onClick={() => onBuyPackage(meta.packageId)}
                    >
                      <ShoppingBag size={15} aria-hidden="true" />
                      <span>Beli Paket</span>
                    </button>
                    <a
                      href={`/paket/${meta.slug}`}
                      className="btn secondary"
                      onClick={e => handleInternalLink(e, `/paket/${meta.slug}`)}
                    >
                      Detail
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </article>
      </section>
    );
  }

  if (route.kind === 'soalHub') {
    const idx = buildPublicQuestionIndex();
    const verifiedFree = idx.freeSamples.filter(q => q.isFreeSample);
    return (
      <section className="public-seo-shell" data-testid="seo-soal-hub-page">
        {renderDashboardReturnBar()}
        <nav className="public-seo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={e => handleInternalLink(e, '/')}>Beranda</a>
          <span>›</span>
          <span>Bank Soal</span>
        </nav>

        <article className="public-seo-card">
          <span className="public-seo-badge">Katalog Publik · Zero Leak</span>
          <h1>Bank Soal Latihan CAT BKN &amp; UKOM 2026/2027</h1>
          <p className="public-seo-lead">
            Total <strong>{idx.totalUnique.toLocaleString('id-ID')} butir soal aktif</strong>{' '}
            terindeks rapi di 6 bidang seleksi. Soal berbayar tidak menampilkan kunci atau
            pembahasan di halaman publik; sampel gratis dapat dipelajari terbuka.
          </p>

          <h2>Statistik Soal Live per Bidang</h2>
          <ul className="public-seo-q-list">
            {SEO_PILLAR_ROUTES.map(pillar => (
              <li key={pillar.slug}>
                <a
                  href={`/kisi-kisi/${pillar.slug}`}
                  onClick={e => handleInternalLink(e, `/kisi-kisi/${pillar.slug}`)}
                >
                  <strong>{pillar.shortName}</strong>
                </a>
                : {(idx.countsByBidang[pillar.slug] || 0).toLocaleString('id-ID')} soal aktif
              </li>
            ))}
          </ul>

          <div className="public-seo-divider" />
          <h2>Direktori Soal Sampel Gratis (Hingga 60 Soal)</h2>
          {SEO_PILLAR_ROUTES.map(pillar => {
            const items = verifiedFree
              .filter(q => q.bidangSlug === pillar.slug)
              .slice(0, 10);
            if (items.length === 0) return null;
            return (
              <section key={pillar.slug} style={{ marginTop: 14 }}>
                <h3 style={{ margin: '0 0 6px', fontSize: 15, color: '#0b1f3a' }}>
                  Sampel Gratis {pillar.shortName} ({items.length} Soal)
                </h3>
                <ul className="public-seo-q-list">
                  {items.map(q => (
                    <li key={q.code}>
                      <a
                        href={buildQuestionPath(pillar.slug, q.code)}
                        onClick={e =>
                          handleInternalLink(e, buildQuestionPath(pillar.slug, q.code))
                        }
                      >
                        <strong>{q.code}</strong> — {q.topic}
                      </a>
                      <span className="public-seo-free-chip">Sampel Gratis</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </article>
      </section>
    );
  }

  if (route.kind === 'paket') {
    const meta = getPackageRouteBySlug(route.slug);
    if (!meta) {
      return renderNotFoundCard(
        '404 — Paket Tidak Ditemukan',
        'Halaman paket yang Anda cari tidak tersedia di CAT — Cetak ASN Terbaik.'
      );
    }
    const pillar = getPillarBySlug(meta.bidangSlug)!;
    const live = salesPackages.find(p => p.id === meta.packageId);
    const title = live?.title ? stripTrailingUjiLive(live.title) : meta.title;
    const desc = (live?.subtitle || live?.cardSummary || meta.shortSummary).trim();
    const price =
      typeof live?.discountPrice === 'number' && live.discountPrice > 0
        ? live.discountPrice
        : meta.defaultPrice;
    const origPrice =
      typeof live?.originalPrice === 'number' && live.originalPrice > price
        ? live.originalPrice
        : meta.defaultOriginalPrice;
    const features =
      Array.isArray(live?.features) && live.features.length > 0
        ? live.features
        : [
            'Simulasi CAT standar BKN & timer nyata',
            'Pembahasan lengkap & evaluasi ambang batas',
            'Sekali bayar, akses materi selamanya'
          ];
    const samplePage = getPublicQuestionsPage(pillar.slug, 1, 6);

    return (
      <section className="public-seo-shell" data-testid="seo-package-page">
        {renderDashboardReturnBar()}
        <nav className="public-seo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={e => handleInternalLink(e, '/')}>Beranda</a>
          <span>›</span>
          <a href="/paket" onClick={e => handleInternalLink(e, '/paket')}>Paket Tryout</a>
          <span>›</span>
          <span>{title}</span>
        </nav>

        <article className="public-seo-card">
          <span className="public-seo-badge">{meta.regulationRef}</span>
          <h1>{title}</h1>
          <p className="public-seo-lead">{desc}</p>

          <div className="public-seo-price-bar">
            <div>
              {origPrice > price && (
                <del className="public-seo-price-orig">
                  Rp{origPrice.toLocaleString('id-ID')}
                </del>
              )}
              <strong className="public-seo-price-now">
                Rp{price.toLocaleString('id-ID')}
              </strong>
              <span className="public-seo-price-note">Sekali bayar</span>
            </div>
            <div className="public-seo-cta-row">
              <button
                type="button"
                className="btn primary"
                onClick={() => onBuyPackage(meta.packageId)}
              >
                <ShoppingBag size={16} aria-hidden="true" />
                <span>Beli Paket Sekarang</span>
              </button>
              <button
                type="button"
                className="btn secondary"
                onClick={() => onStartDemo(meta.packageId)}
              >
                <BookOpen size={16} aria-hidden="true" />
                <span>Uji Coba Gratis</span>
              </button>
            </div>
          </div>

          <h2>Keunggulan Paket</h2>
          <ul className="public-seo-feature-list">
            {features.map((feat, idx) => (
              <li key={idx}>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="public-seo-divider" />

          <div className="public-seo-subhead">
            <h2>Kisi-Kisi &amp; Latihan {pillar.shortName}</h2>
            <a
              href={`/kisi-kisi/${pillar.slug}`}
              onClick={e => handleInternalLink(e, `/kisi-kisi/${pillar.slug}`)}
            >
              Lihat Semua ({samplePage?.total || 0} Soal) →
            </a>
          </div>
          <ul className="public-seo-q-list">
            {(samplePage?.items || []).map(q => (
              <li key={q.code}>
                <a
                  href={buildQuestionPath(pillar.slug, q.code)}
                  onClick={e => handleInternalLink(e, buildQuestionPath(pillar.slug, q.code))}
                >
                  <strong>{q.code}</strong> — {q.topic}
                </a>
                {q.isFreeSample && <span className="public-seo-free-chip">Sampel Gratis</span>}
              </li>
            ))}
          </ul>
        </article>

        <nav className="public-seo-crosslinks" aria-label="Paket lainnya">
          {SEO_PACKAGE_ROUTES.map(p => (
            <a
              key={p.slug}
              href={`/paket/${p.slug}`}
              className={p.slug === meta.slug ? 'is-active' : undefined}
              onClick={e => handleInternalLink(e, `/paket/${p.slug}`)}
            >
              {p.title.replace(/^Paket\s+/i, '')}
            </a>
          ))}
        </nav>
      </section>
    );
  }

  if (route.kind === 'kisi') {
    const pillar = getPillarBySlug(route.slug);
    if (!pillar) {
      return renderNotFoundCard(
        '404 — Kisi-Kisi Tidak Ditemukan',
        'Jalur kisi-kisi yang Anda cari tidak tersedia di CAT — Cetak ASN Terbaik.'
      );
    }
    const paged = getPublicQuestionsPage(pillar.slug, route.page, SEO_QUESTIONS_PER_PAGE)!;
    const startNum = (paged.page - 1) * SEO_QUESTIONS_PER_PAGE + 1;
    const prevPath =
      paged.page > 1
        ? paged.page === 2
          ? `/kisi-kisi/${pillar.slug}`
          : `/kisi-kisi/${pillar.slug}?page=${paged.page - 1}`
        : null;
    const nextPath =
      paged.page < paged.totalPages
        ? `/kisi-kisi/${pillar.slug}?page=${paged.page + 1}`
        : null;

    return (
      <section className="public-seo-shell" data-testid="seo-pillar-page">
        {renderDashboardReturnBar()}
        <nav className="public-seo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={e => handleInternalLink(e, '/')}>Beranda</a>
          <span>›</span>
          <a href="/kisi-kisi" onClick={e => handleInternalLink(e, '/kisi-kisi')}>Kisi-Kisi</a>
          <span>›</span>
          <span>Kisi-Kisi {pillar.shortName}</span>
        </nav>

        <article className="public-seo-card">
          <span className="public-seo-badge">{pillar.regulationRef}</span>
          <h1>
            {pillar.title}
            {paged.page > 1 ? ` — Halaman ${paged.page}` : ''}
          </h1>
          <p className="public-seo-lead">{pillar.answerFirstSummary}</p>

          <div className="public-seo-table-wrap">
            <table className="public-seo-table">
              <tbody>
                {pillar.structureRows.map(row => (
                  <tr key={row.label}>
                    <th>{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="public-seo-disclaimer">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>{pillar.disclaimer}</span>
          </p>

          <div className="public-seo-cta-row">
            <button
              type="button"
              className="btn primary"
              onClick={() => onBuyPackage(pillar.packageId)}
            >
              <ShoppingBag size={16} aria-hidden="true" />
              <span>Beli Paket {pillar.shortName}</span>
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={() => onStartDemo(pillar.packageId)}
            >
              Coba 10 Soal Gratis
            </button>
          </div>

          <div className="public-seo-divider" />

          <h2>
            Daftar Soal {pillar.shortName} (Halaman {paged.page} / {paged.totalPages} · Total{' '}
            {paged.total} Soal)
          </h2>
          <ol start={startNum} className="public-seo-q-list">
            {paged.items.map(q => (
              <li key={q.code}>
                <a
                  href={buildQuestionPath(pillar.slug, q.code)}
                  onClick={e => handleInternalLink(e, buildQuestionPath(pillar.slug, q.code))}
                >
                  <strong>{q.code}</strong> — {q.topic}
                </a>
                {q.isFreeSample && <span className="public-seo-free-chip">Sampel Gratis</span>}
              </li>
            ))}
          </ol>

          <nav className="public-seo-pagination" aria-label="Paginasi soal">
            {prevPath ? (
              <a
                rel="prev"
                href={prevPath}
                onClick={e => handleInternalLink(e, prevPath)}
              >
                <ArrowLeft size={15} aria-hidden="true" /> Sebelumnya
              </a>
            ) : (
              <span />
            )}
            <span>
              Halaman {paged.page} dari {paged.totalPages}
            </span>
            {nextPath ? (
              <a
                rel="next"
                href={nextPath}
                onClick={e => handleInternalLink(e, nextPath)}
              >
                Berikutnya <ArrowRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span />
            )}
          </nav>
        </article>

        <nav className="public-seo-crosslinks" aria-label="Bidang kisi-kisi lainnya">
          {SEO_PILLAR_ROUTES.map(p => (
            <a
              key={p.slug}
              href={`/kisi-kisi/${p.slug}`}
              className={p.slug === pillar.slug ? 'is-active' : undefined}
              onClick={e => handleInternalLink(e, `/kisi-kisi/${p.slug}`)}
            >
              {p.shortName}
            </a>
          ))}
        </nav>
      </section>
    );
  }

  if (route.kind === 'soal') {
    const pillar = getPillarBySlug(route.slug);
    const data = pillar ? getPublicQuestionBySlugAndCode(pillar.slug, route.code) : null;
    if (!pillar || !data) {
      return renderNotFoundCard(
        '404 — Soal Tidak Ditemukan',
        'Kode soal yang Anda cari tidak tersedia di katalog publik.'
      );
    }

    const { question: q, prev, next, related } = data;
    const contextSummary = buildPublicQuestionContextSummary(q, pillar);

    return (
      <section className="public-seo-shell" data-testid="seo-question-page">
        {renderDashboardReturnBar()}
        <nav className="public-seo-breadcrumb" aria-label="Breadcrumb">
          <a href="/" onClick={e => handleInternalLink(e, '/')}>Beranda</a>
          <span>›</span>
          <a href="/kisi-kisi" onClick={e => handleInternalLink(e, '/kisi-kisi')}>Kisi-Kisi</a>
          <span>›</span>
          <a
            href={`/kisi-kisi/${pillar.slug}`}
            onClick={e => handleInternalLink(e, `/kisi-kisi/${pillar.slug}`)}
          >
            Kisi-Kisi {pillar.shortName}
          </a>
          <span>›</span>
          <span>{q.code}</span>
        </nav>

        <article className="public-seo-card">
          <div className="public-seo-q-meta">
            <span className="public-seo-badge">{q.regulationRef}</span>
            <span className="public-seo-cat-tag">{q.category}</span>
            {q.isFreeSample && <span className="public-seo-free-chip">Sampel Gratis</span>}
          </div>

          <h1>
            Soal {pillar.shortName} {q.code}: {q.topic}
          </h1>
          <p className="public-seo-context">{contextSummary}</p>

          <div className="public-seo-stem-box">
            <p>{q.stem}</p>
            <ol type="A" className="public-seo-options">
              {q.options.map(opt => (
                <li key={opt.id}>
                  <strong>{opt.id}.</strong> {opt.text}
                </li>
              ))}
            </ol>
          </div>

          {q.isFreeSample ? (
            <section className="public-seo-free-explain">
              <h2>Kunci &amp; Pembahasan Sampel Gratis</h2>
              <p>
                <strong>Jawaban Terbaik: {q.answerKey}</strong>
              </p>
              {q.explanation && <p>{q.explanation}</p>}
              {q.tip && (
                <p>
                  <strong>Trik Cepat:</strong> {q.tip}
                </p>
              )}
            </section>
          ) : (
            <section className="paywall-locked-explanation" data-nosnippet>
              <div className="paywall-locked-head">
                <Lock size={18} aria-hidden="true" />
                <h2>Kunci Jawaban &amp; Pembahasan Lengkap Terkunci</h2>
              </div>
              <p>
                Masuk dengan akun Google atau aktifkan paket{' '}
                <strong>{pillar.shortName}</strong> untuk membuka kunci jawaban, bobot
                resmi, pembahasan terstruktur, dan trik cepat untuk soal{' '}
                <strong>{q.code}</strong>.
              </p>
              <div className="public-seo-cta-row">
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => onBuyPackage(pillar.packageId)}
                >
                  Aktifkan Paket {pillar.shortName}
                </button>
                <button type="button" className="btn secondary" onClick={onOpenLogin}>
                  Masuk Akun Google
                </button>
              </div>
            </section>
          )}

          <nav className="public-seo-pagination" aria-label="Navigasi antar soal">
            {prev ? (
              <a
                rel="prev"
                href={buildQuestionPath(pillar.slug, prev.code)}
                onClick={e => handleInternalLink(e, buildQuestionPath(pillar.slug, prev.code))}
              >
                <ArrowLeft size={15} aria-hidden="true" /> {prev.code}
              </a>
            ) : (
              <span />
            )}
            <a
              href={`/kisi-kisi/${pillar.slug}`}
              onClick={e => handleInternalLink(e, `/kisi-kisi/${pillar.slug}`)}
            >
              Kisi-Kisi {pillar.shortName}
            </a>
            {next ? (
              <a
                rel="next"
                href={buildQuestionPath(pillar.slug, next.code)}
                onClick={e => handleInternalLink(e, buildQuestionPath(pillar.slug, next.code))}
              >
                {next.code} <ArrowRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span />
            )}
          </nav>

          <div className="public-seo-divider" />
          <h2>5 Soal Terkait</h2>
          <ul className="public-seo-q-list">
            {related.map(r => (
              <li key={r.code}>
                <a
                  href={buildQuestionPath(pillar.slug, r.code)}
                  onClick={e => handleInternalLink(e, buildQuestionPath(pillar.slug, r.code))}
                >
                  <strong>{r.code}</strong> — {r.topic}
                </a>
              </li>
            ))}
          </ul>
        </article>
      </section>
    );
  }

  return renderNotFoundCard(
    'Halaman Tidak Ditemukan',
    `Alamat ${pathname} tidak tersedia di CAT — Cetak ASN Terbaik.`
  );
};

export default PublicSeoRouteView;
