import type { SalesPackage2027 } from '../../src/types';
import { HOME_FAQ_ITEMS, type HomeFaqItem } from '../../src/data/homeFaq';
import {
  buildPublicQuestionIndex,
  type PublicQuestionIndexData
} from '../../src/engine/publicQuestionIndex';
import {
  SEO_DEFAULT_DATE_MODIFIED,
  SEO_PACKAGE_ROUTES,
  SEO_PILLAR_ROUTES,
  SEO_QUESTIONS_PER_PAGE,
  SEO_SITE_NAME,
  SEO_SITE_ORIGIN,
  buildAtomFeedXml,
  buildCanonicalUrl,
  buildDomainQuestionsSitemapXml,
  buildHomeJsonLd,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildPackageJsonLd,
  buildPagesSitemapXml,
  buildPillarJsonLd,
  buildPublicQuestionContextSummary,
  buildQuestionJsonLd,
  buildQuestionPath,
  buildRobotsTxt,
  buildSitemapIndexXml,
  escapeHtml,
  getPackageRouteBySlug,
  getPillarBySlug,
  injectEdgeSeoIntoHtml,
  isPrivateSeoPath,
  normalizeCanonicalPath,
  resolveEffectiveBidangSlug,
  sanitizeQuestionForPublicSeo,
  stripTrailingUjiLive,
  truncateText,
  type PublicSeoQuestion,
  type SeoBidangSlug,
  type SeoFeedEntry,
  type SeoPillarMeta,
  type SeoSitemapEntry
} from '../../src/engine/seoCatalog';
import { sanitizePublicCatalogPayload } from '../../src/engine/publicCatalogSync';

export interface SeoEdgeEnv {
  SUPABASE_URL?: string;
  VITE_SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  VITE_API_FUNCTION_URL?: string;
  SITE_URL?: string;
  VITE_SITE_URL?: string;
  INDEXNOW_KEY?: string;
  ALLOWED_ORIGINS?: string;
  CF_PAGES?: string;
  CF_PAGES_URL?: string;
}

export const EDGE_SEO_CACHE_HEADER = 'public, s-maxage=120, stale-while-revalidate=600';
export const SUPABASE_PAGE_SIZE = 1000;

/**
 * Paginates any range-based Supabase/PostgREST query cleanly so >1,000 rows
 * (e.g. 2,117+ or 10,000+ questions) are NEVER truncated by PostgREST's default 1,000-row cap.
 */
export async function paginateSupabaseRows<T>(
  fetchRange: (from: number, to: number) => Promise<T[]>,
  pageSize = SUPABASE_PAGE_SIZE,
  maxPages = 50
): Promise<T[]> {
  const results: T[] = [];
  for (let page = 0; page < maxPages; page += 1) {
    const from = page * pageSize;
    const to = from + pageSize - 1;
    const chunk = await fetchRange(from, to);
    if (!Array.isArray(chunk) || chunk.length === 0) break;
    results.push(...chunk);
    if (chunk.length < pageSize) break;
  }
  return results;
}

interface RemoteSeoCatalog {
  salesPackages?: Partial<SalesPackage2027>[];
  faqItems?: HomeFaqItem[];
  updatedAt?: string;
}

async function fetchRemotePublicCatalog(env: SeoEdgeEnv): Promise<RemoteSeoCatalog | null> {
  const supabaseUrl = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const fnUrl = (
    env.VITE_API_FUNCTION_URL ||
    (supabaseUrl ? `${supabaseUrl}/functions/v1/cat-api` : '')
  ).trim();
  if (!fnUrl) return null;
  const anonKey = (
    env.SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (anonKey) {
    headers.apikey = anonKey;
    headers.Authorization = `Bearer ${anonKey}`;
  }

  try {
    const res = await fetch(fnUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'public_get_catalog', data: {} }),
      signal: AbortSignal.timeout(4_500)
    });
    if (!res.ok) return null;
    const json = (await res.json().catch(() => null)) as {
      data?: { catalog?: unknown };
      catalog?: unknown;
    } | null;
    const raw = json?.data?.catalog ?? json?.catalog ?? null;
    const clean = raw ? sanitizePublicCatalogPayload(raw) : null;
    if (!clean) return null;
    return {
      salesPackages: clean.salesPackages,
      faqItems: clean.faqItems,
      updatedAt: clean.updatedAt
    };
  } catch {
    return null;
  }
}

interface RemoteSeoFetchResult {
  rows: PublicSeoQuestion[] | null;
  detail: string;
}

export function resolveSupabaseRuntimeConfig(env: SeoEdgeEnv): {
  supabaseUrl: string;
  anonKey: string;
  functionUrl: string;
} {
  let supabaseUrl = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const explicitFn = (env.VITE_API_FUNCTION_URL || '').trim().replace(/\/+$/, '');
  if (!supabaseUrl && explicitFn) {
    try {
      supabaseUrl = new URL(explicitFn).origin;
    } catch {
      supabaseUrl = '';
    }
  }
  const anonKey = (
    env.SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();
  const functionUrl = explicitFn || (supabaseUrl ? `${supabaseUrl}/functions/v1/cat-api` : '');
  return { supabaseUrl, anonKey, functionUrl };
}

async function fetchRemoteSeoQuestions(env: SeoEdgeEnv): Promise<RemoteSeoFetchResult> {
  const { supabaseUrl, anonKey } = resolveSupabaseRuntimeConfig(env);
  if (!supabaseUrl || !anonKey) {
    return {
      rows: null,
      detail: 'Env runtime SUPABASE_URL / SUPABASE_ANON_KEY belum tersedia di server.'
    };
  }

  let fetchError = '';
  try {
    const rows = await paginateSupabaseRows<Record<string, unknown>>(async (from, to) => {
      const endpoint = `${supabaseUrl}/rest/v1/rpc/cat_public_seo_questions`;
      // NOTE: Do NOT send PostgREST Range header for scalar jsonb RPC — it causes HTTP 416 on offset >= 1000.
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`
        },
        body: JSON.stringify({ p_limit: to - from + 1, p_offset: from }),
        signal: AbortSignal.timeout(8_000)
      });
      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        fetchError = `RPC cat_public_seo_questions HTTP ${res.status}${errBody ? `: ${errBody.slice(0, 120)}` : ''}`;
        return [];
      }
      const data = await res.json().catch(() => null);
      if (!Array.isArray(data)) {
        fetchError = 'Respons RPC cat_public_seo_questions bukan array JSON.';
        return [];
      }
      return data as Record<string, unknown>[];
    }, SUPABASE_PAGE_SIZE);

    if (rows.length === 0) {
      return {
        rows: null,
        detail: fetchError || 'Tabel soal live Supabase kosong (0 baris dikembalikan RPC).'
      };
    }

    const mapped = rows
      .filter(r => typeof r.code === 'string' && r.code.trim().length > 0)
      .map(r => {
        const effectiveSlug = resolveEffectiveBidangSlug({
          code: String(r.code || ''),
          bidangSlug: String(r.bidang_slug || r.bidangSlug || ''),
          effectiveTrack: String(r.effective_track || ''),
          packageCode: String(r.package_code || r.packageCode || ''),
          testTrack: String(r.testTrack || r.test_track || '')
        });
        const pillar = getPillarBySlug(effectiveSlug) || SEO_PILLAR_ROUTES[0];
        const isFreeSample = Boolean(r.is_free_sample ?? r.isFreeSample ?? false);
        return sanitizeQuestionForPublicSeo(r, pillar.slug, isFreeSample);
      });

    if (mapped.length === 0) {
      return {
        rows: null,
        detail: 'Tidak ada baris soal valid dari RPC cat_public_seo_questions.'
      };
    }

    return {
      rows: mapped,
      detail: `Terhubung langsung ke public.cat_public_seo_questions (${mapped.length} soal).`
    };
  } catch (err) {
    return {
      rows: null,
      detail: `Gagal menghubungi Supabase RPC: ${err instanceof Error ? err.message.slice(0, 120) : 'timeout/jaringan'}`
    };
  }
}

export type SeoDatasetSource = 'supabase_live' | 'fallback_seed';

export interface MergedSeoDataset {
  totalUnique: number;
  byBidang: Record<SeoBidangSlug, PublicSeoQuestion[]>;
  countsByBidang: Record<SeoBidangSlug, number>;
  freeSamples: PublicSeoQuestion[];
  sitemapEntriesByBidang: Record<SeoBidangSlug, SeoSitemapEntry[]>;
  feedEntries: SeoFeedEntry[];
  updatedAt: string;
  source: SeoDatasetSource;
  sourceDetail: string;
}

export async function loadSeoDataset(
  env: SeoEdgeEnv,
  localFallback?: PublicQuestionIndexData
): Promise<MergedSeoDataset> {
  const remote = await fetchRemoteSeoQuestions(env);

  if (!remote.rows || remote.rows.length === 0) {
    const base = localFallback || buildPublicQuestionIndex();
    return {
      totalUnique: base.totalUnique,
      byBidang: base.byBidang,
      countsByBidang: base.countsByBidang,
      freeSamples: base.freeSamples,
      sitemapEntriesByBidang: base.sitemapEntriesByBidang,
      feedEntries: base.feedEntries,
      updatedAt: new Date().toISOString(),
      source: 'fallback_seed',
      sourceDetail: remote.detail
    };
  }

  // Supabase Live is authoritative when available (prevents resurrecting archived/deleted seed rows)
  const dedupMap = new Map<string, PublicSeoQuestion>();
  for (const q of remote.rows) {
    dedupMap.set(`${q.bidangSlug}:${q.code.toLowerCase()}`, q);
  }

  const byBidang: Record<SeoBidangSlug, PublicSeoQuestion[]> = {
    'skd-cpns': [],
    'pppk-guru': [],
    'cpns-pppk-nakes': [],
    'pppk-teknis': [],
    'ukom-nakes': [],
    'sekolah-kedinasan': []
  };
  const sitemapEntriesByBidang: Record<SeoBidangSlug, SeoSitemapEntry[]> = {
    'skd-cpns': [],
    'pppk-guru': [],
    'cpns-pppk-nakes': [],
    'pppk-teknis': [],
    'ukom-nakes': [],
    'sekolah-kedinasan': []
  };
  const freeSamples: PublicSeoQuestion[] = [];
  const allLive: PublicSeoQuestion[] = [];

  for (const q of dedupMap.values()) {
    byBidang[q.bidangSlug].push(q);
    sitemapEntriesByBidang[q.bidangSlug].push({
      code: q.code,
      bidangSlug: q.bidangSlug,
      updatedAt: q.updatedAt
    });
    if (q.isFreeSample) freeSamples.push(q);
    allLive.push(q);
  }

  for (const pillar of SEO_PILLAR_ROUTES) {
    byBidang[pillar.slug].sort((a, b) => a.code.localeCompare(b.code));
  }

  const countsByBidang: Record<SeoBidangSlug, number> = {
    'skd-cpns': byBidang['skd-cpns'].length,
    'pppk-guru': byBidang['pppk-guru'].length,
    'cpns-pppk-nakes': byBidang['cpns-pppk-nakes'].length,
    'pppk-teknis': byBidang['pppk-teknis'].length,
    'ukom-nakes': byBidang['ukom-nakes'].length,
    'sekolah-kedinasan': byBidang['sekolah-kedinasan'].length
  };

  allLive.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  const feedEntries: SeoFeedEntry[] = allLive.slice(0, 100).map(q => ({
    code: q.code,
    bidangSlug: q.bidangSlug,
    topic: q.topic,
    category: q.category,
    regulationRef: q.regulationRef,
    stemSummary: q.stem.slice(0, 180),
    updatedAt: q.updatedAt,
    isFreeSample: q.isFreeSample
  }));

  return {
    totalUnique: allLive.length,
    byBidang,
    countsByBidang,
    freeSamples,
    sitemapEntriesByBidang,
    feedEntries,
    updatedAt: allLive[0]?.updatedAt || `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`,
    source: 'supabase_live',
    sourceDetail: remote.detail
  };
}

function renderMinimalNavHeader(): string {
  return `<header class="seo-ssr-header" style="max-width:960px;margin:0 auto;padding:16px 20px;border-bottom:1px solid #dbe4f0;display:flex;justify-content:space-between;align-items:center;gap:12px;">
    <a href="/" style="font-weight:800;color:#0B1F3A;text-decoration:none;font-size:18px;">${escapeHtml(SEO_SITE_NAME)}</a>
    <nav aria-label="Navigasi Utama" style="display:flex;gap:14px;flex-wrap:wrap;font-size:14px;">
      <a href="/kisi-kisi/skd-cpns" style="color:#0F294A;text-decoration:none;">Kisi-Kisi</a>
      <a href="/paket/skd-cpns-2027" style="color:#0F294A;text-decoration:none;">Paket</a>
    </nav>
  </header>`;
}

function renderSeoFooter(): string {
  const pkgLinks = SEO_PILLAR_ROUTES.map(
    p => `<a href="/paket/${p.packageSlug}" style="color:#334155;text-decoration:none;white-space:nowrap;">${escapeHtml(p.shortName)}</a>`
  ).join(' ');
  const pillarLinks = SEO_PILLAR_ROUTES.map(
    p => `<a href="/kisi-kisi/${p.slug}" style="color:#334155;text-decoration:none;white-space:nowrap;">${escapeHtml(p.shortName)}</a>`
  ).join(' ');
  return `<footer class="seo-ssr-footer" style="max-width:960px;margin:32px auto 24px;padding:18px 20px;border-top:1px solid #dbe4f0;font-size:13px;color:#475569;line-height:1.8;text-align:center;">
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;"><strong>Paket:</strong> ${pkgLinks}</div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;"><strong>Kisi-Kisi:</strong> ${pillarLinks}</div>
  </footer>`;
}

export function renderHomeSsrBody(
  dataset: MergedSeoDataset,
  salesPackages?: readonly Partial<SalesPackage2027>[],
  faqItems?: readonly HomeFaqItem[]
): string {
  const faqs = faqItems && faqItems.length > 0 ? faqItems : HOME_FAQ_ITEMS;
  const pkgsHtml = SEO_PACKAGE_ROUTES.map(meta => {
    const live = salesPackages?.find(p => p.id === meta.packageId);
    const title = live?.title ? stripTrailingUjiLive(live.title) : meta.title;
    const price =
      typeof live?.discountPrice === 'number' && live.discountPrice > 0
        ? live.discountPrice
        : meta.defaultPrice;
    return `<li><a href="/paket/${meta.slug}"><strong>${escapeHtml(title)}</strong></a> — Rp${price.toLocaleString('id-ID')} (${escapeHtml(meta.regulationRef)})</li>`;
  }).join('');

  const pillarsHtml = SEO_PILLAR_ROUTES.map(
    p =>
      `<li><a href="/kisi-kisi/${p.slug}"><strong>${escapeHtml(p.title)}</strong></a> — ${dataset.countsByBidang[p.slug] || 0} butir soal</li>`
  ).join('');

  const faqHtml = faqs
    .map(f => `<dt><strong>${escapeHtml(f.question)}</strong></dt><dd>${escapeHtml(f.answer)}</dd>`)
    .join('');

  return `${renderMinimalNavHeader()}<main data-ssr-route="home" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <h1>CAT — Cetak ASN Terbaik: Simulasi CAT BKN 2026/2027</h1>
    <p>Latihan mandiri SKD CPNS, PPPK Guru, PPPK Nakes, PPPK Teknis, UKOM Nakes CBT, dan Sekolah Kedinasan dengan ${dataset.totalUnique} butir soal terstruktur, timer asli, evaluasi ambang batas otomatis, dan uji coba 10 soal diagnostik gratis.</p>
    <section><h2>6 Paket Belajar Kanonik</h2><ul>${pkgsHtml}</ul></section>
    <section><h2>6 Halaman Pilar Kisi-Kisi 2026/2027</h2><ul>${pillarsHtml}</ul></section>
    <section><h2>Pertanyaan Umum</h2><dl>${faqHtml}</dl></section>
  </main>${renderSeoFooter()}`;
}

export function renderPackageSsrBody(
  pkgSlug: string,
  dataset: MergedSeoDataset,
  salesPackages?: readonly Partial<SalesPackage2027>[]
): { title: string; description: string; html: string; jsonLd: Record<string, unknown> } | null {
  const meta = getPackageRouteBySlug(pkgSlug);
  if (!meta) return null;
  const pillar = getPillarBySlug(meta.bidangSlug)!;
  const live = salesPackages?.find(p => p.id === meta.packageId);
  const name = live?.title ? stripTrailingUjiLive(live.title) : meta.title;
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
      : ['Simulasi CAT standar BKN & timer nyata', 'Pembahasan lengkap & evaluasi ambang batas', 'Sekali bayar, akses materi selamanya'];

  const sampleList = (dataset.byBidang[pillar.slug] || []).slice(0, 6);
  const html = `${renderMinimalNavHeader()}<main data-ssr-route="package" data-package-slug="${escapeHtml(meta.slug)}" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <span>${escapeHtml(name)}</span></nav>
    <h1>${escapeHtml(name)}</h1>
    <p>${escapeHtml(desc)}</p>
    <p><strong>Harga:</strong> Rp${price.toLocaleString('id-ID')}${origPrice > price ? ` <del>Rp${origPrice.toLocaleString('id-ID')}</del>` : ''} (sekali bayar)</p>
    <p><strong>Regulasi Acuan:</strong> ${escapeHtml(meta.regulationRef)}</p>
    <h2>Keunggulan Paket</h2>
    <ul>${features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
    <h2>Jelajahi Kisi-Kisi &amp; Soal ${escapeHtml(pillar.shortName)}</h2>
    <p><a href="/kisi-kisi/${pillar.slug}">Buka Panduan Kisi-Kisi ${escapeHtml(pillar.shortName)} (${dataset.countsByBidang[pillar.slug] || 0} Soal)</a></p>
    <ul>${sampleList.map(q => `<li><a href="${buildQuestionPath(pillar.slug, q.code)}">${escapeHtml(q.code)} — ${escapeHtml(q.topic)}</a></li>`).join('')}</ul>
  </main>${renderSeoFooter()}`;

  return {
    title: `${name} | CAT — Cetak ASN Terbaik`,
    description: truncateText(meta.metaDescription, 155),
    html,
    jsonLd: buildPackageJsonLd(meta, live)
  };
}

export function renderPillarSsrBody(
  bidangSlug: string,
  pageNum: number,
  dataset: MergedSeoDataset
): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
  canonicalPath: string;
  prevUrl?: string;
  nextUrl?: string;
} | null {
  const pillar = getPillarBySlug(bidangSlug);
  if (!pillar) return null;
  const list = dataset.byBidang[pillar.slug] || [];
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / SEO_QUESTIONS_PER_PAGE));
  const safePage = Math.max(1, Math.min(totalPages, Math.floor(pageNum) || 1));
  const start = (safePage - 1) * SEO_QUESTIONS_PER_PAGE;
  const pageItems = list.slice(start, start + SEO_QUESTIONS_PER_PAGE);

  const canonicalPath =
    safePage > 1 ? `/kisi-kisi/${pillar.slug}?page=${safePage}` : `/kisi-kisi/${pillar.slug}`;
  const prevUrl =
    safePage > 1
      ? safePage === 2
        ? buildCanonicalUrl(`/kisi-kisi/${pillar.slug}`)
        : `${SEO_SITE_ORIGIN}/kisi-kisi/${pillar.slug}?page=${safePage - 1}`
      : undefined;
  const nextUrl =
    safePage < totalPages
      ? `${SEO_SITE_ORIGIN}/kisi-kisi/${pillar.slug}?page=${safePage + 1}`
      : undefined;

  const tableRows = pillar.structureRows
    .map(r => `<tr><th style="text-align:left;padding:8px;border:1px solid #cbd5e1;">${escapeHtml(r.label)}</th><td style="padding:8px;border:1px solid #cbd5e1;">${escapeHtml(r.value)}</td></tr>`)
    .join('');

  const itemsHtml = pageItems
    .map(
      q =>
        `<li><a href="${buildQuestionPath(pillar.slug, q.code)}"><strong>${escapeHtml(q.code)}</strong> — ${escapeHtml(q.topic)}</a>${q.isFreeSample ? ' <span>(Sampel Gratis)</span>' : ''}</li>`
    )
    .join('');

  const html = `${renderMinimalNavHeader()}<main data-ssr-route="pillar" data-bidang="${escapeHtml(pillar.slug)}" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <span>Kisi-Kisi ${escapeHtml(pillar.shortName)}</span></nav>
    <h1>${escapeHtml(pillar.title)}${safePage > 1 ? ` — Halaman ${safePage}` : ''}</h1>
    <p><strong>Ringkasan Jawaban Cepat:</strong> ${escapeHtml(pillar.answerFirstSummary)}</p>
    <p><small>Diperbarui: ${escapeHtml(dataset.updatedAt.slice(0, 10))} · Total ${total} butir soal terindeks · <a href="/paket/${pillar.packageSlug}">Lihat Paket ${escapeHtml(pillar.shortName)}</a></small></p>
    <table style="width:100%;border-collapse:collapse;margin:16px 0;"><tbody>${tableRows}</tbody></table>
    <p><em>${escapeHtml(pillar.disclaimer)}</em></p>
    <h2>Daftar Soal Latihan ${escapeHtml(pillar.shortName)} (Halaman ${safePage} dari ${totalPages})</h2>
    <ol start="${start + 1}">${itemsHtml}</ol>
    <nav aria-label="Paginasi soal" style="display:flex;gap:14px;margin-top:16px;">
      ${prevUrl ? `<a rel="prev" href="${escapeHtml(prevUrl)}">← Halaman Sebelumnya</a>` : ''}
      <span>Halaman ${safePage} / ${totalPages}</span>
      ${nextUrl ? `<a rel="next" href="${escapeHtml(nextUrl)}">Halaman Berikutnya →</a>` : ''}
    </nav>
  </main>${renderSeoFooter()}`;

  return {
    title:
      safePage > 1
        ? `${pillar.title} (Hal. ${safePage})`
        : pillar.title,
    description: truncateText(pillar.metaDescription, 155),
    html,
    jsonLd: buildPillarJsonLd(pillar, total, dataset.updatedAt),
    canonicalPath,
    prevUrl,
    nextUrl
  };
}

export function renderQuestionSsrBody(
  bidangSlug: string,
  code: string,
  dataset: MergedSeoDataset
): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
  canonicalUrl: string;
  isFreeSample: boolean;
} | null {
  const pillar = getPillarBySlug(bidangSlug);
  if (!pillar) return null;
  const list = dataset.byBidang[pillar.slug] || [];
  const target = String(code || '').trim().toLowerCase();
  const pos = list.findIndex(q => q.code.toLowerCase() === target);
  if (pos === -1) return null;

  const q = list[pos];
  const prev = pos > 0 ? list[pos - 1] : null;
  const next = pos < list.length - 1 ? list[pos + 1] : null;
  const related: PublicSeoQuestion[] = [];
  for (let i = 0; i < list.length && related.length < 5; i += 1) {
    if (i === pos) continue;
    if (list[i].category === q.category) related.push(list[i]);
  }
  for (let i = 0; i < list.length && related.length < 5; i += 1) {
    if (i === pos || related.some(r => r.code === list[i].code)) continue;
    related.push(list[i]);
  }

  const contextSummary = buildPublicQuestionContextSummary(q, pillar);
  const canonicalUrl = buildCanonicalUrl(buildQuestionPath(pillar.slug, q.code));
  const optionsHtml = q.options
    .map(opt => `<li><strong>${escapeHtml(opt.id)}.</strong> ${escapeHtml(opt.text)}</li>`)
    .join('');

  // STRICT PAYWALL BOUNDARY: paid questions NEVER include answerKey, scores, explanation, or tip
  const explanationSection = q.isFreeSample
    ? `<section class="free-sample-explanation" style="margin-top:18px;padding:16px;border:1px solid #86efac;background:#f0fdf4;border-radius:10px;">
        <h2>Kunci &amp; Pembahasan Sampel Gratis</h2>
        <p><strong>Jawaban Terbaik: ${escapeHtml(q.answerKey || '')}</strong></p>
        ${q.explanation ? `<p>${escapeHtml(q.explanation)}</p>` : ''}
        ${q.tip ? `<p><strong>Trik Cepat:</strong> ${escapeHtml(q.tip)}</p>` : ''}
      </section>`
    : `<section class="paywall-locked-explanation" data-nosnippet style="margin-top:18px;padding:18px;border:1px solid #cbd5e1;background:#eef5ff;border-radius:10px;">
        <h2>Kunci Jawaban &amp; Pembahasan Lengkap Terkunci</h2>
        <p>Masuk dengan akun Google atau aktifkan paket <strong>${escapeHtml(pillar.shortName)}</strong> untuk membuka kunci jawaban, bobot penilaian resmi, pembahasan mendalam, dan trik cepat untuk soal <strong>${escapeHtml(q.code)}</strong>.</p>
        <p><a href="/paket/${pillar.packageSlug}" style="display:inline-block;padding:10px 18px;background:#0B1F3A;color:#fff;text-decoration:none;border-radius:8px;font-weight:700;">Aktifkan Paket ${escapeHtml(pillar.shortName)}</a></p>
      </section>`;

  const relatedHtml = related
    .map(
      r => `<li><a href="${buildQuestionPath(pillar.slug, r.code)}">${escapeHtml(r.code)} — ${escapeHtml(r.topic)}</a></li>`
    )
    .join('');

  const html = `${renderMinimalNavHeader()}<main data-ssr-route="question" data-question-code="${escapeHtml(q.code)}" data-free-sample="${q.isFreeSample ? 'true' : 'false'}" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <a href="/kisi-kisi/${pillar.slug}">Kisi-Kisi ${escapeHtml(pillar.shortName)}</a> › <span>${escapeHtml(q.code)}</span></nav>
    <h1>Soal ${escapeHtml(pillar.shortName)} ${escapeHtml(q.code)}: ${escapeHtml(truncateText(q.topic, 80))}</h1>
    <p><span style="display:inline-block;padding:4px 10px;background:#fef3c7;color:#92400e;border-radius:6px;font-size:13px;font-weight:600;">${escapeHtml(q.regulationRef)}</span> · <span>${escapeHtml(q.category)}</span>${q.isFreeSample ? ' · <strong>Sampel Gratis</strong>' : ''}</p>
    <p>${escapeHtml(contextSummary)}</p>
    <article>
      <h2>Pertanyaan</h2>
      <p>${escapeHtml(q.stem)}</p>
      <ol type="A">${optionsHtml}</ol>
    </article>
    ${explanationSection}
    <nav aria-label="Navigasi antar soal" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:24px;padding-top:16px;border-top:1px solid #e2e8f0;">
      ${prev ? `<a rel="prev" href="${buildQuestionPath(pillar.slug, prev.code)}">← Soal Sebelumnya (${escapeHtml(prev.code)})</a>` : '<span></span>'}
      <a href="/kisi-kisi/${pillar.slug}">Kisi-Kisi ${escapeHtml(pillar.shortName)}</a>
      ${next ? `<a rel="next" href="${buildQuestionPath(pillar.slug, next.code)}">Soal Berikutnya (${escapeHtml(next.code)}) →</a>` : '<span></span>'}
    </nav>
    <section style="margin-top:20px;">
      <h2>5 Soal Terkait</h2>
      <ul>${relatedHtml}</ul>
    </section>
  </main>${renderSeoFooter()}`;

  return {
    title: truncateText(`${q.code} — Soal ${pillar.shortName}: ${q.topic}`, 60),
    description: truncateText(`${q.regulationRef}. ${q.stem}`, 155),
    html,
    jsonLd: buildQuestionJsonLd(q, pillar),
    canonicalUrl,
    isFreeSample: q.isFreeSample
  };
}

function renderNotFoundHtml(baseHtml: string, pathTried: string): string {
  return injectEdgeSeoIntoHtml(baseHtml, {
    title: 'Halaman Tidak Ditemukan (404) | CAT — Cetak ASN Terbaik',
    description: 'Halaman atau kode soal yang Anda cari tidak tersedia. Kembali ke beranda atau daftar kisi-kisi resmi.',
    canonicalUrl: buildCanonicalUrl('/'),
    robots: 'noindex, follow',
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: '404 Not Found' },
    bodyHtml: `${renderMinimalNavHeader()}<main style="max-width:720px;margin:48px auto;padding:24px 20px;text-align:center;">
      <h1>404 — Halaman Tidak Ditemukan</h1>
      <p>Alamat <code>${escapeHtml(pathTried)}</code> tidak ditemukan.</p>
      <p><a href="/">Kembali ke Beranda</a> · <a href="/kisi-kisi/skd-cpns">Lihat Kisi-Kisi SKD CPNS</a></p>
    </main>${renderSeoFooter()}`
  });
}

export async function handleSeoEdgeRequest(
  request: Request,
  env: SeoEdgeEnv,
  loadBaseHtml: () => Promise<string>
): Promise<Response | null> {
  if (request.method !== 'GET' && request.method !== 'HEAD') return null;

  const url = new URL(request.url);
  const pathname = url.pathname;
  const origin = (env.SITE_URL || env.VITE_SITE_URL || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
  const indexNowKey = (env.INDEXNOW_KEY || '').trim();

  // 1. IndexNow verification key files
  if (pathname === '/indexnow-key.txt' || (indexNowKey && pathname === `/${indexNowKey}.txt`)) {
    if (!indexNowKey) {
      return new Response('INDEXNOW_KEY_NOT_CONFIGURED', {
        status: 404,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
    return new Response(indexNowKey, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  }

  // 2. Dynamic robots.txt
  if (pathname === '/robots.txt') {
    return new Response(buildRobotsTxt(origin), {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  // 3. Dynamic Sitemap Index & 7 Sub-Sitemaps
  if (pathname === '/sitemap.xml') {
    const dataset = await loadSeoDataset(env);
    return new Response(buildSitemapIndexXml(dataset.updatedAt, origin), {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  if (pathname === '/sitemap-pages.xml') {
    const dataset = await loadSeoDataset(env);
    return new Response(buildPagesSitemapXml(dataset.updatedAt, origin), {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  const subSitemapMatch = /^\/sitemap-soal-([a-z0-9-]+)\.xml$/i.exec(pathname);
  if (subSitemapMatch) {
    const pillar = getPillarBySlug(subSitemapMatch[1]);
    if (!pillar) {
      return new Response('Not Found', { status: 404 });
    }
    const dataset = await loadSeoDataset(env);
    return new Response(
      buildDomainQuestionsSitemapXml(pillar.slug, dataset.sitemapEntriesByBidang[pillar.slug], origin),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': EDGE_SEO_CACHE_HEADER
        }
      }
    );
  }

  // 4. Dynamic Atom 1.0 Feed (WebSub Google Hub)
  if (pathname === '/feed-soal.xml') {
    const dataset = await loadSeoDataset(env);
    return new Response(buildAtomFeedXml(dataset.feedEntries, dataset.updatedAt, origin), {
      status: 200,
      headers: {
        'Content-Type': 'application/atom+xml; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  // 5. GEO Markdown Files
  if (pathname === '/llms.txt' || pathname === '/llms-full.txt') {
    const dataset = await loadSeoDataset(env);
    const input = {
      totalUniqueQuestions: dataset.totalUnique,
      countsByBidang: dataset.countsByBidang,
      freeSamples: dataset.freeSamples,
      origin,
      updatedAt: dataset.updatedAt
    };
    const body = pathname === '/llms.txt' ? buildLlmsTxt(input) : buildLlmsFullTxt(input);
    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  // 6. SSR HTML Routes: /, /paket/:slug, /kisi-kisi/:bidang, /soal/:bidang/:kode
  const normPath = normalizeCanonicalPath(pathname);

  if (normPath === '/') {
    const [baseHtml, dataset, catalog] = await Promise.all([
      loadBaseHtml(),
      loadSeoDataset(env),
      fetchRemotePublicCatalog(env)
    ]);
    const html = injectEdgeSeoIntoHtml(baseHtml, {
      title: 'CAT — Cetak ASN Terbaik | Tryout CAT BKN 2026/2027',
      description:
        'Tryout CAT BKN 2026/2027 CPNS, PPPK Guru, Nakes, Teknis, UKOM Nakes CBT & Kedinasan dengan uji coba 10 soal diagnostik dan evaluasi passing grade otomatis.',
      canonicalUrl: buildCanonicalUrl('/', origin),
      ogType: 'website',
      jsonLd: buildHomeJsonLd(catalog?.salesPackages, catalog?.faqItems, origin),
      bodyHtml: renderHomeSsrBody(dataset, catalog?.salesPackages, catalog?.faqItems)
    });
    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  const paketMatch = /^\/paket\/([^/]+)$/i.exec(normPath);
  if (paketMatch) {
    const [baseHtml, dataset, catalog] = await Promise.all([
      loadBaseHtml(),
      loadSeoDataset(env),
      fetchRemotePublicCatalog(env)
    ]);
    const rendered = renderPackageSsrBody(paketMatch[1], dataset, catalog?.salesPackages);
    if (!rendered) {
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, follow'
        }
      });
    }
    const html = injectEdgeSeoIntoHtml(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: buildCanonicalUrl(normPath, origin),
      ogType: 'website',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html
    });
    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  const pillarMatch = /^\/kisi-kisi\/([^/]+)$/i.exec(normPath);
  if (pillarMatch) {
    const pageParam = Number(url.searchParams.get('page') || '1');
    const [baseHtml, dataset] = await Promise.all([loadBaseHtml(), loadSeoDataset(env)]);
    const rendered = renderPillarSsrBody(pillarMatch[1], pageParam, dataset);
    if (!rendered) {
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, follow'
        }
      });
    }
    const html = injectEdgeSeoIntoHtml(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: `${origin}${rendered.canonicalPath}`,
      ogType: 'article',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html,
      prevUrl: rendered.prevUrl,
      nextUrl: rendered.nextUrl
    });
    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  const soalMatch = /^\/soal\/([^/]+)\/([^/]+)$/i.exec(normPath);
  if (soalMatch) {
    const [baseHtml, dataset] = await Promise.all([loadBaseHtml(), loadSeoDataset(env)]);
    let decodedCode = soalMatch[2];
    try {
      decodedCode = decodeURIComponent(soalMatch[2]);
    } catch {
      // Keep raw segment if malformed encoding
    }
    const rendered = renderQuestionSsrBody(soalMatch[1], decodedCode, dataset);
    if (!rendered) {
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, follow'
        }
      });
    }
    const html = injectEdgeSeoIntoHtml(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: rendered.canonicalUrl,
      ogType: 'article',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html
    });
    return new Response(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  // Private paths handled by middleware for X-Robots-Tag header
  if (isPrivateSeoPath(normPath)) {
    return null;
  }

  return null;
}

export function collectAuditPaywallReport(
  dataset: MergedSeoDataset,
  origin = SEO_SITE_ORIGIN
): {
  totalChecked: number;
  freeSampleCount: number;
  paidCount: number;
  leaksFound: number;
  missingDescriptionCount: number;
  source: SeoDatasetSource;
  sourceDetail: string;
  jsonLdValid: boolean;
  canonicalValid: boolean;
} {
  let freeSampleCount = 0;
  let paidCount = 0;
  let leaksFound = 0;
  let missingDescriptionCount = 0;
  let jsonLdValid = true;
  const safeOrigin = (origin || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
  const canonicalValid = safeOrigin.startsWith('https://') && buildCanonicalUrl('/', safeOrigin) === `${safeOrigin}/`;

  for (const pillar of SEO_PILLAR_ROUTES) {
    const list = dataset.byBidang[pillar.slug] || [];
    let checkedPaidSchema = false;
    let checkedFreeSchema = false;
    for (const q of list) {
      if (!q.stem || !q.stem.trim()) missingDescriptionCount += 1;
      if (q.isFreeSample) {
        freeSampleCount += 1;
        if (!checkedFreeSchema) {
          const ld = JSON.stringify(buildQuestionJsonLd(q, pillar, safeOrigin));
          if (!ld.includes('https://schema.org') || !ld.includes('"@type":"Quiz"')) {
            jsonLdValid = false;
          }
          checkedFreeSchema = true;
        }
      } else {
        paidCount += 1;
        if (q.answerKey || q.optionScores || q.explanation || q.tip) {
          leaksFound += 1;
        }
        if (!checkedPaidSchema) {
          const ld = JSON.stringify(buildQuestionJsonLd(q, pillar, safeOrigin));
          if (
            !ld.includes('"isAccessibleForFree":false') ||
            !ld.includes('.paywall-locked-explanation') ||
            ld.includes('acceptedAnswer') ||
            ld.includes('answerKey')
          ) {
            jsonLdValid = false;
          }
          checkedPaidSchema = true;
        }
      }
    }
  }

  return {
    totalChecked: freeSampleCount + paidCount,
    freeSampleCount,
    paidCount,
    leaksFound,
    missingDescriptionCount,
    source: dataset.source,
    sourceDetail: dataset.sourceDetail,
    jsonLdValid,
    canonicalValid
  };
}
