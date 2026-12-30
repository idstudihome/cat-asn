import type { SalesPackage2027 } from '../../src/types';
import { HOME_FAQ_ITEMS, type HomeFaqItem } from '../../src/data/homeFaq';
import {
  buildPublicQuestionIndex,
  type PublicQuestionIndexData
} from '../../src/engine/publicQuestionIndex';
import {
  renderInlineRichTextToSafeHtml,
  renderOptionVisualToSafeHtml,
  renderRichQuestionSsrHtml,
  renderRichTextToSafeHtml
} from '../../src/engine/richQuestionContent';
import {
  HTML_NO_STORE_CACHE_HEADER,
  SEO_DEFAULT_DATE_MODIFIED,
  SEO_MIN_EXPLANATION_LENGTH,
  SEO_OG_IMAGE_URL,
  SEO_PACKAGE_ROUTES,
  SEO_PARENT_ECOSYSTEM_URL,
  SEO_PILLAR_ROUTES,
  SEO_QUESTIONS_PER_PAGE,
  SEO_SITE_NAME,
  SEO_SITE_ORIGIN,
  SEO_SITEMAP_CHUNK_SIZE,
  SEO_SOAL_HUB_PER_PAGE,
  SSR_SEO_DATA_SCRIPT_ID,
  buildAtomFeedXml,
  buildCanonicalLinkHeader,
  buildCanonicalUrl,
  buildCleanPaginationSearch,
  buildDomainQuestionsSitemapXml,
  buildHomeJsonLd,
  buildKisiKisiHubJsonLd,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildOfficialAnalysisFramework,
  buildPackageJsonLd,
  buildPaketHubJsonLd,
  buildPagesSitemapXml,
  buildPillarJsonLd,
  buildPublicQuestionContextSummary,
  buildQuestionJsonLd,
  buildQuestionMetaDescription,
  buildQuestionPath,
  buildQuestionTitle,
  buildRobotsTxt,
  buildSitemapIndexXml,
  buildSoalBidangHubJsonLd,
  buildSoalHubJsonLd,
  cleanVerbatimStemText,
  escapeHtml,
  getPackageRouteBySlug,
  getPillarBySlug,
  injectEdgeSeoIntoHtml,
  isBotProbePath,
  isPrivateSeoPath,
  normalizeCanonicalPath,
  passesSeoExplanationQualityGate,
  resolveEffectiveBidangSlug,
  sanitizePublicSeoQuestionForHydration,
  sanitizeQuestionForPublicSeo,
  serializeSafeJsonForScript,
  stripTrailingUjiLive,
  truncateAtWordBoundary,
  truncateText,
  type EdgeSeoInjectionInput,
  type PublicSeoHydrationItem,
  type PublicSeoHydrationPayload,
  type PublicSeoQuestion,
  type SeoBidangSlug,
  type SeoFeedEntry,
  type SeoPillarMeta,
  type SeoSitemapEntry
} from '../../src/engine/seoCatalog';
import { sanitizePublicCatalogPayload } from '../../src/engine/publicCatalogSync';
import {
  EDGE_CACHE_TTL_SECONDS,
  fetchRpcWithRetry,
  getOrSetEdgeJsonCache
} from './edgeCache';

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

export const EDGE_SEO_CACHE_HEADER = 'public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400';
export const HTML_SEO_CACHE_HEADER = HTML_NO_STORE_CACHE_HEADER;
export const SUPABASE_PAGE_SIZE = 1000;
export const SEO_EDGE_FETCH_TIMEOUT_MS = 1500;

interface CfHtmlRewriterElement {
  setAttribute(name: string, value: string): void;
  setInnerContent(content: string, options?: { html?: boolean }): void;
  append(content: string, options?: { html?: boolean }): void;
}
interface CfHtmlRewriterInstance {
  on(selector: string, handlers: { element?: (el: CfHtmlRewriterElement) => void }): CfHtmlRewriterInstance;
  transform(response: Response): Response;
}
type CfHtmlRewriterCtor = new () => CfHtmlRewriterInstance;

function buildHtmlSeoResponse(
  baseHtml: string,
  meta: EdgeSeoInjectionInput,
  status = 200,
  extraHeaders?: Record<string, string>
): Response {
  const headers = new Headers({
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': HTML_SEO_CACHE_HEADER,
    ...(extraHeaders || {})
  });
  if (status === 200 && meta.canonicalUrl && !headers.has('Link')) {
    headers.set('Link', buildCanonicalLinkHeader(meta.canonicalUrl));
  }

  const HtmlRewriterCtor = (globalThis as { HTMLRewriter?: CfHtmlRewriterCtor }).HTMLRewriter;
  if (typeof HtmlRewriterCtor === 'function' && baseHtml) {
    try {
      const safeTitle = escapeHtml(truncateAtWordBoundary(meta.title, 70));
      const safeDesc = escapeHtml(truncateAtWordBoundary(meta.description, 160));
      const safeCanonical = escapeHtml(meta.canonicalUrl);
      const safeRobots = escapeHtml(
        meta.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
      );
      const safeOgType = escapeHtml(meta.ogType || 'website');
      const safeOgImage = escapeHtml(SEO_OG_IMAGE_URL);
      const safeJsonLd = serializeSafeJsonForScript(meta.jsonLd);
      const hydrationTag = meta.hydrationData
        ? `<script id="${SSR_SEO_DATA_SCRIPT_ID}" type="application/json">${serializeSafeJsonForScript(
            meta.hydrationData.kind === 'soal'
              ? {
                  ...meta.hydrationData,
                  question: sanitizePublicSeoQuestionForHydration(meta.hydrationData.question)
                }
              : meta.hydrationData
          )}</script>`
        : '';
      const navExtras = [
        meta.prevUrl ? `<link rel="prev" href="${escapeHtml(meta.prevUrl)}" />` : '',
        meta.nextUrl ? `<link rel="next" href="${escapeHtml(meta.nextUrl)}" />` : '',
        ...(meta.extraLinks || []).map(
          l =>
            `<link rel="${escapeHtml(l.rel)}"${l.type ? ` type="${escapeHtml(l.type)}"` : ''} href="${escapeHtml(l.href)}"${l.title ? ` title="${escapeHtml(l.title)}"` : ''} />`
        ),
        hydrationTag
      ]
        .filter(Boolean)
        .join('\n    ');

      let sawJsonLd = false;
      const normalizedBase = baseHtml.replace(/%VITE_SITE_URL%/g, SEO_SITE_ORIGIN);
      const baseRes = new Response(normalizedBase, { status, headers });
      const rewriter = new HtmlRewriterCtor()
        .on('title', {
          element(el) {
            el.setInnerContent(safeTitle, { html: true });
          }
        })
        .on('meta[name="description"]', {
          element(el) {
            el.setAttribute('content', safeDesc);
          }
        })
        .on('meta[name="robots"]', {
          element(el) {
            el.setAttribute('content', safeRobots);
          }
        })
        .on('link[rel="canonical"]', {
          element(el) {
            el.setAttribute('href', safeCanonical);
          }
        })
        .on('meta[property="og:type"]', {
          element(el) {
            el.setAttribute('content', safeOgType);
          }
        })
        .on('meta[property="og:title"]', {
          element(el) {
            el.setAttribute('content', safeTitle);
          }
        })
        .on('meta[property="og:description"]', {
          element(el) {
            el.setAttribute('content', safeDesc);
          }
        })
        .on('meta[property="og:url"]', {
          element(el) {
            el.setAttribute('content', safeCanonical);
          }
        })
        .on('meta[property="og:image"]', {
          element(el) {
            el.setAttribute('content', safeOgImage);
          }
        })
        .on('meta[name="twitter:title"]', {
          element(el) {
            el.setAttribute('content', safeTitle);
          }
        })
        .on('meta[name="twitter:description"]', {
          element(el) {
            el.setAttribute('content', safeDesc);
          }
        })
        .on('script[type="application/ld+json"]', {
          element(el) {
            if (!sawJsonLd) {
              sawJsonLd = true;
              el.setInnerContent(safeJsonLd, { html: true });
            }
          }
        })
        .on('head', {
          element(el) {
            if (navExtras) {
              el.append(`\n    ${navExtras}\n  `, { html: true });
            }
          }
        });
      if (meta.bodyHtml) {
        const bodyHtml = meta.bodyHtml;
        rewriter.on('#root', {
          element(el) {
            el.setInnerContent(bodyHtml, { html: true });
          }
        });
      }
      return rewriter.transform(baseRes);
    } catch {
      // Fall back to deterministic regex injector below
    }
  }

  const html = injectEdgeSeoIntoHtml(baseHtml, meta);
  return new Response(html, { status, headers });
}

export function buildPublicCatalogCacheKey(fnUrl: string): string {
  return `public-catalog:${fnUrl.trim().replace(/\/+$/, '')}`;
}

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

  const cacheKey = buildPublicCatalogCacheKey(fnUrl);
  const { data } = await getOrSetEdgeJsonCache<RemoteSeoCatalog>(
    cacheKey,
    EDGE_CACHE_TTL_SECONDS.PUBLIC_CATALOG,
    async () => {
      try {
        const res = await fetchRpcWithRetry(
          fnUrl,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({ action: 'public_get_catalog', data: {} })
          },
          SEO_EDGE_FETCH_TIMEOUT_MS,
          0
        );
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
  );
  return data;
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

export interface SeoThinItem {
  code: string;
  effectiveTrack: string;
  bidangSlug: SeoBidangSlug;
  category: string;
  topic: string;
  regulationRef: string;
  isFreeSample: boolean;
  updatedAt: string;
  explanationLen?: number;
}

export interface SeoSummaryData {
  totalUnique: number;
  countsByBidang: Record<SeoBidangSlug, number>;
  freeSamples: PublicSeoQuestion[];
  updatedAt: string;
  source: SeoDatasetSource;
  sourceDetail: string;
  cacheStatus?: 'HIT' | 'MISS' | 'BYPASS';
}

export interface SeoQuestionByCodeResult {
  found: boolean;
  question: PublicSeoQuestion | null;
  prev: { code: string; topic: string; isFreeSample?: boolean } | null;
  next: { code: string; topic: string; isFreeSample?: boolean } | null;
  related: Array<{ code: string; topic: string; isFreeSample?: boolean }>;
  updatedAt: string;
  source: SeoDatasetSource;
  sourceDetail: string;
  cacheStatus?: 'HIT' | 'MISS' | 'BYPASS';
}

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

function emptyCountsByBidang(): Record<SeoBidangSlug, number> {
  return {
    'skd-cpns': 0,
    'pppk-guru': 0,
    'cpns-pppk-nakes': 0,
    'pppk-teknis': 0,
    'ukom-nakes': 0,
    'sekolah-kedinasan': 0
  };
}

function mapRawRowToPublicSeoQuestion(r: Record<string, unknown>): PublicSeoQuestion {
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
}

function mapRawRowToThinItem(r: Record<string, unknown>): SeoThinItem {
  const effectiveSlug = resolveEffectiveBidangSlug({
    code: String(r.code || ''),
    bidangSlug: String(r.bidang_slug || r.bidangSlug || ''),
    effectiveTrack: String(r.effective_track || ''),
    packageCode: String(r.package_code || r.packageCode || ''),
    testTrack: String(r.testTrack || r.test_track || '')
  });
  const pillar = getPillarBySlug(effectiveSlug) || SEO_PILLAR_ROUTES[0];
  const updatedRaw = String(r.updated_at || r.updatedAt || '');
  const updatedAt = Number.isFinite(Date.parse(updatedRaw))
    ? new Date(updatedRaw).toISOString()
    : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;
  const rawExpLen = Number(r.explanation_len ?? r.explanationLen);
  const explanationLen = Number.isFinite(rawExpLen) && rawExpLen >= 0 ? Math.floor(rawExpLen) : undefined;
  return {
    code: String(r.code || '').trim(),
    effectiveTrack: String(r.effective_track || ''),
    bidangSlug: pillar.slug,
    category: String(r.category || 'TWK'),
    topic: String(r.topic || ''),
    regulationRef: String(r.regulationRef || r.regulation_ref || ''),
    isFreeSample: Boolean(r.is_free_sample ?? r.isFreeSample ?? false),
    updatedAt,
    ...(explanationLen !== undefined ? { explanationLen } : {})
  };
}

function buildEmptyMergedFromSummary(summary: SeoSummaryData): MergedSeoDataset {
  return {
    totalUnique: summary.totalUnique,
    byBidang: {
      'skd-cpns': [],
      'pppk-guru': [],
      'cpns-pppk-nakes': [],
      'pppk-teknis': [],
      'ukom-nakes': [],
      'sekolah-kedinasan': []
    },
    countsByBidang: summary.countsByBidang,
    freeSamples: summary.freeSamples,
    sitemapEntriesByBidang: {
      'skd-cpns': [],
      'pppk-guru': [],
      'cpns-pppk-nakes': [],
      'pppk-teknis': [],
      'ukom-nakes': [],
      'sekolah-kedinasan': []
    },
    feedEntries: [],
    updatedAt: summary.updatedAt,
    source: summary.source,
    sourceDetail: summary.sourceDetail
  };
}

function thinItemToPublicSeoPlaceholder(item: SeoThinItem): PublicSeoQuestion {
  const pillar = getPillarBySlug(item.bidangSlug) || SEO_PILLAR_ROUTES[0];
  return {
    code: item.code,
    bidangSlug: pillar.slug,
    domainLabel: pillar.shortName,
    category: item.category,
    subTrack: item.category,
    topic: item.topic,
    regulationRef: item.regulationRef,
    stem: '',
    options: [],
    isFreeSample: item.isFreeSample,
    updatedAt: item.updatedAt
  };
}

/**
 * Fetches lightweight aggregate counts + 60 deterministic free samples (~40-55 KB)
 * via `cat_public_seo_summary` cached in Cloudflare Edge Data Cache (`caches.default`) for 1 hour.
 */
export async function fetchSeoSummary(
  env: SeoEdgeEnv,
  localFallback?: PublicQuestionIndexData
): Promise<SeoSummaryData> {
  const { supabaseUrl, anonKey } = resolveSupabaseRuntimeConfig(env);
  if (supabaseUrl && anonKey) {
    const cacheKey = `seo-summary:${supabaseUrl}`;
    const cached = await getOrSetEdgeJsonCache<Omit<SeoSummaryData, 'cacheStatus'>>(
      cacheKey,
      EDGE_CACHE_TTL_SECONDS.SEO_SUMMARY,
      async () => {
        try {
          const endpoint = `${supabaseUrl}/rest/v1/rpc/cat_public_seo_summary`;
          const res = await fetchRpcWithRetry(
            endpoint,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                apikey: anonKey,
                Authorization: `Bearer ${anonKey}`
              },
              body: '{}'
            },
            SEO_EDGE_FETCH_TIMEOUT_MS,
            0
          );
          if (!res.ok) return null;
          const json = (await res.json().catch(() => null)) as Record<string, unknown> | null;
          if (!json || typeof json !== 'object') return null;

          const countsByBidang = emptyCountsByBidang();
          const rawCounts = (json.counts_by_bidang || {}) as Record<string, unknown>;
          for (const pillar of SEO_PILLAR_ROUTES) {
            const val = Number(rawCounts[pillar.slug]);
            if (Number.isFinite(val) && val >= 0) countsByBidang[pillar.slug] = Math.floor(val);
          }

          const rawFree = Array.isArray(json.free_samples)
            ? (json.free_samples as Record<string, unknown>[])
            : [];
          const freeSamples = rawFree
            .filter(r => typeof r.code === 'string' && r.code.trim().length > 0)
            .map(r => mapRawRowToPublicSeoQuestion({ ...r, is_free_sample: true }));

          const totalFromApi = Number(json.total_questions);
          const sumCounts = SEO_PILLAR_ROUTES.reduce((acc, p) => acc + countsByBidang[p.slug], 0);
          const totalUnique =
            Number.isFinite(totalFromApi) && totalFromApi >= 0 ? Math.floor(totalFromApi) : sumCounts;
          if (totalUnique === 0 && freeSamples.length === 0) return null;

          const latestRaw = String(json.latest_updated_at || '');
          const updatedAt = Number.isFinite(Date.parse(latestRaw))
            ? new Date(latestRaw).toISOString()
            : `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;

          return {
            totalUnique,
            countsByBidang,
            freeSamples,
            updatedAt,
            source: 'supabase_live' as const,
            sourceDetail: `Mode Hemat Egress: public.cat_public_seo_summary (${totalUnique} soal, ${freeSamples.length} sampel gratis).`
          };
        } catch {
          return null;
        }
      }
    );
    if (cached.data) {
      return { ...cached.data, cacheStatus: cached.cacheStatus };
    }
  }

  const base = localFallback || buildPublicQuestionIndex();
  return {
    totalUnique: base.totalUnique,
    countsByBidang: base.countsByBidang,
    freeSamples: base.freeSamples,
    updatedAt: new Date().toISOString(),
    source: 'fallback_seed',
    sourceDetail:
      supabaseUrl && anonKey
        ? 'Fallback seed lokal (RPC cat_public_seo_summary belum tersedia atau sedang tidak terjangkau).'
        : 'Env runtime SUPABASE_URL / SUPABASE_ANON_KEY belum tersedia di server.',
    cacheStatus: 'BYPASS'
  };
}

/**
 * Fetches 1 question by code (case-insensitive) + thin prev/next/related (~2-5 KB)
 * via `cat_public_seo_question_by_code` cached in Cloudflare Edge Data Cache for 6 hours.
 */
export async function fetchSeoQuestionByCode(
  env: SeoEdgeEnv,
  rawCode: string,
  localFallback?: PublicQuestionIndexData
): Promise<SeoQuestionByCodeResult> {
  const cleanCode = String(rawCode || '').trim();
  const normalizedKey = cleanCode.toUpperCase();
  const { supabaseUrl, anonKey } = resolveSupabaseRuntimeConfig(env);

  if (supabaseUrl && anonKey && normalizedKey) {
    let authoritativeNotFound = false;
    const cacheKey = `seo-q:${supabaseUrl}:${normalizedKey}`;
    const cached = await getOrSetEdgeJsonCache<Omit<SeoQuestionByCodeResult, 'cacheStatus'>>(
      cacheKey,
      EDGE_CACHE_TTL_SECONDS.QUESTION_BY_CODE,
      async () => {
        try {
          const endpoint = `${supabaseUrl}/rest/v1/rpc/cat_public_seo_question_by_code`;
          const res = await fetchRpcWithRetry(
            endpoint,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                apikey: anonKey,
                Authorization: `Bearer ${anonKey}`
              },
              body: JSON.stringify({ p_code: cleanCode })
            },
            SEO_EDGE_FETCH_TIMEOUT_MS,
            0
          );
          if (!res.ok) return null;
          const json = (await res.json().catch(() => null)) as Record<string, unknown> | null;
          if (!json || typeof json !== 'object' || typeof json.found !== 'boolean') return null;

          if (!json.found || !json.question || typeof json.question !== 'object') {
            authoritativeNotFound = true;
            // Do not cache 404s for 6h so newly uploaded questions resolve immediately
            return null;
          }

          const q = mapRawRowToPublicSeoQuestion(json.question as Record<string, unknown>);
          const mapLink = (raw: unknown) => {
            if (!raw || typeof raw !== 'object') return null;
            const obj = raw as Record<string, unknown>;
            const c = String(obj.code || '').trim();
            if (!c) return null;
            return {
              code: c,
              topic: String(obj.topic || ''),
              isFreeSample: Boolean(obj.is_free_sample ?? obj.isFreeSample ?? false)
            };
          };
          const relatedRaw = Array.isArray(json.related) ? json.related : [];
          const related = relatedRaw
            .map(mapLink)
            .filter((item): item is NonNullable<ReturnType<typeof mapLink>> => item !== null)
            .slice(0, 5);

          const latestRaw = String(json.latest_updated_at || q.updatedAt || '');
          const updatedAt = Number.isFinite(Date.parse(latestRaw))
            ? new Date(latestRaw).toISOString()
            : q.updatedAt;

          return {
            found: true,
            question: q,
            prev: mapLink(json.prev),
            next: mapLink(json.next),
            related,
            updatedAt,
            source: 'supabase_live' as const,
            sourceDetail: `Mode Hemat Egress: public.cat_public_seo_question_by_code (${q.code}).`
          };
        } catch {
          return null;
        }
      }
    );
    if (cached.data) {
      return { ...cached.data, cacheStatus: cached.cacheStatus };
    }
    if (authoritativeNotFound) {
      return {
        found: false,
        question: null,
        prev: null,
        next: null,
        related: [],
        updatedAt: `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`,
        source: 'supabase_live',
        sourceDetail: 'Kode soal tidak ditemukan di database live Supabase.',
        cacheStatus: cached.cacheStatus
      };
    }
  }

  // Fallback check against local seed index (covers local dev, offline, or pre-migration 22)
  const base = localFallback || buildPublicQuestionIndex();
  const target = cleanCode.toLowerCase();
  let foundQ: PublicSeoQuestion | null = null;
  let foundList: PublicSeoQuestion[] = [];
  let foundPos = -1;
  for (const pillar of SEO_PILLAR_ROUTES) {
    const list = base.byBidang[pillar.slug] || [];
    const pos = list.findIndex(item => item.code.toLowerCase() === target);
    if (pos >= 0) {
      foundQ = list[pos];
      foundList = list;
      foundPos = pos;
      break;
    }
  }
  if (!foundQ) {
    return {
      found: false,
      question: null,
      prev: null,
      next: null,
      related: [],
      updatedAt: `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`,
      source: 'fallback_seed',
      sourceDetail: 'Kode soal tidak ditemukan.',
      cacheStatus: 'BYPASS'
    };
  }
  const prev =
    foundPos > 0
      ? {
          code: foundList[foundPos - 1].code,
          topic: foundList[foundPos - 1].topic,
          isFreeSample: foundList[foundPos - 1].isFreeSample
        }
      : null;
  const next =
    foundPos >= 0 && foundPos < foundList.length - 1
      ? {
          code: foundList[foundPos + 1].code,
          topic: foundList[foundPos + 1].topic,
          isFreeSample: foundList[foundPos + 1].isFreeSample
        }
      : null;
  const related: Array<{ code: string; topic: string; isFreeSample?: boolean }> = [];
  for (let i = 0; i < foundList.length && related.length < 5; i += 1) {
    if (i === foundPos) continue;
    if (foundList[i].category === foundQ.category) {
      related.push({
        code: foundList[i].code,
        topic: foundList[i].topic,
        isFreeSample: foundList[i].isFreeSample
      });
    }
  }
  for (let i = 0; i < foundList.length && related.length < 5; i += 1) {
    if (i === foundPos || related.some(r => r.code === foundList[i].code)) continue;
    related.push({
      code: foundList[i].code,
      topic: foundList[i].topic,
      isFreeSample: foundList[i].isFreeSample
    });
  }
  return {
    found: true,
    question: foundQ,
    prev,
    next,
    related,
    updatedAt: foundQ.updatedAt,
    source: 'fallback_seed',
    sourceDetail: 'Fallback seed lokal.',
    cacheStatus: 'BYPASS'
  };
}

/**
 * Fetches thin question metadata slices (NO stem/options/explanation/tip)
 * via `cat_public_seo_sitemap_slice` cached in Cloudflare Edge Data Cache for 6 hours.
 */
export async function fetchSeoSitemapSlice(
  env: SeoEdgeEnv,
  track: SeoBidangSlug | null,
  limit = SUPABASE_PAGE_SIZE,
  offset = 0,
  localFallback?: PublicQuestionIndexData
): Promise<{
  items: SeoThinItem[];
  source: SeoDatasetSource;
  cacheStatus: 'HIT' | 'MISS' | 'BYPASS';
}> {
  const safeLimit = Math.max(1, Math.min(SUPABASE_PAGE_SIZE, Math.floor(limit) || SUPABASE_PAGE_SIZE));
  const safeOffset = Math.max(0, Math.floor(offset) || 0);
  const { supabaseUrl, anonKey } = resolveSupabaseRuntimeConfig(env);

  if (supabaseUrl && anonKey) {
    const cacheKey = `seo-slice:${supabaseUrl}:${track || 'ALL'}:${safeLimit}:${safeOffset}`;
    const cached = await getOrSetEdgeJsonCache<SeoThinItem[]>(
      cacheKey,
      EDGE_CACHE_TTL_SECONDS.SITEMAP_AND_FEED,
      async () => {
        try {
          const endpoint = `${supabaseUrl}/rest/v1/rpc/cat_public_seo_sitemap_slice`;
          const res = await fetchRpcWithRetry(
            endpoint,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                apikey: anonKey,
                Authorization: `Bearer ${anonKey}`
              },
              body: JSON.stringify({
                p_track: track,
                p_limit: safeLimit,
                p_offset: safeOffset
              })
            },
            SEO_EDGE_FETCH_TIMEOUT_MS,
            0
          );
          if (!res.ok) return null;
          const data = await res.json().catch(() => null);
          if (!Array.isArray(data)) return null;
          return (data as Record<string, unknown>[])
            .filter(r => typeof r.code === 'string' && r.code.trim().length > 0)
            .map(mapRawRowToThinItem);
        } catch {
          return null;
        }
      }
    );
    if (cached.data) {
      return {
        items: cached.data,
        source: 'supabase_live',
        cacheStatus: cached.cacheStatus
      };
    }
  }

  const base = localFallback || buildPublicQuestionIndex();
  const sourceList: PublicSeoQuestion[] = track
    ? base.byBidang[track] || []
    : SEO_PILLAR_ROUTES.flatMap(p => base.byBidang[p.slug] || []);
  const ordered =
    track === null && safeLimit <= 100
      ? [...sourceList].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
      : [...sourceList].sort((a, b) => a.code.localeCompare(b.code));
  const slice = ordered.slice(safeOffset, safeOffset + safeLimit).map(q => ({
    code: q.code,
    effectiveTrack: q.bidangSlug.toUpperCase().replace(/-/g, '_'),
    bidangSlug: q.bidangSlug,
    category: q.category,
    topic: q.topic,
    regulationRef: q.regulationRef,
    isFreeSample: q.isFreeSample,
    updatedAt: q.updatedAt
  }));
  return { items: slice, source: 'fallback_seed', cacheStatus: 'BYPASS' };
}

export async function fetchAllSeoThinItemsForBidang(
  env: SeoEdgeEnv,
  bidangSlug: SeoBidangSlug,
  localFallback?: PublicQuestionIndexData
): Promise<{ items: SeoThinItem[]; source: SeoDatasetSource }> {
  const all: SeoThinItem[] = [];
  let source: SeoDatasetSource = 'fallback_seed';
  for (let page = 0; page < 50; page += 1) {
    const res = await fetchSeoSitemapSlice(
      env,
      bidangSlug,
      SUPABASE_PAGE_SIZE,
      page * SUPABASE_PAGE_SIZE,
      localFallback
    );
    source = res.source;
    if (res.items.length === 0) break;
    all.push(...res.items);
    if (res.items.length < SUPABASE_PAGE_SIZE) break;
  }
  return { items: all, source };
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
      <a href="/kisi-kisi" style="color:#0F294A;text-decoration:none;">Kisi-Kisi</a>
      <a href="/paket" style="color:#0F294A;text-decoration:none;">Paket</a>
      <a href="/soal" style="color:#0F294A;text-decoration:none;">Bank Soal</a>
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
    <div style="margin-top:6px;"><a href="${SEO_PARENT_ECOSYSTEM_URL}" rel="noopener noreferrer" style="color:#0F294A;font-weight:600;text-decoration:none;">Ekosistem Belajar Studihome ID ↗</a></div>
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
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <a href="/paket">Paket Tryout</a> › <span>${escapeHtml(name)}</span></nav>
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
  dataset: MergedSeoDataset,
  origin = SEO_SITE_ORIGIN
): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
  canonicalPath: string;
  prevUrl?: string;
  nextUrl?: string;
} | null {
  const baseOrigin = (origin || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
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
        ? buildCanonicalUrl(`/kisi-kisi/${pillar.slug}`, baseOrigin)
        : `${baseOrigin}/kisi-kisi/${pillar.slug}?page=${safePage - 1}`
      : undefined;
  const nextUrl =
    safePage < totalPages
      ? `${baseOrigin}/kisi-kisi/${pillar.slug}?page=${safePage + 1}`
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
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <a href="/kisi-kisi">Kisi-Kisi</a> › <span>Kisi-Kisi ${escapeHtml(pillar.shortName)}</span></nav>
    <h1>${escapeHtml(pillar.title)}${safePage > 1 ? ` — Halaman ${safePage}` : ''}</h1>
    <p><strong>Ringkasan Jawaban Cepat:</strong> ${escapeHtml(pillar.answerFirstSummary)}</p>
    <p><small>Diperbarui: ${escapeHtml(dataset.updatedAt.slice(0, 10))} · Total ${total} butir soal terindeks · <a href="/paket/${pillar.packageSlug}">Lihat Paket ${escapeHtml(pillar.shortName)}</a></small></p>
    <table style="width:100%;border-collapse:collapse;margin:16px 0;"><tbody>${tableRows}</tbody></table>
    <p data-nosnippet><em>${escapeHtml(pillar.disclaimer)}</em></p>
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
    jsonLd: buildPillarJsonLd(pillar, total, dataset.updatedAt, baseOrigin),
    canonicalPath,
    prevUrl,
    nextUrl
  };
}

export function renderQuestionSsrBody(
  bidangSlug: string,
  code: string,
  dataset: MergedSeoDataset,
  origin = SEO_SITE_ORIGIN
): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
  canonicalUrl: string;
  isFreeSample: boolean;
} | null {
  const baseOrigin = (origin || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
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
  const framework = buildOfficialAnalysisFramework(q, pillar);
  const richSsr = renderRichQuestionSsrHtml({
    stem: q.stem,
    richContent: q.richContent
  });
  const canonicalUrl = buildCanonicalUrl(buildQuestionPath(pillar.slug, q.code), baseOrigin);
  const optionsHtml = q.options
    .map(opt => {
      const vis = opt.visual || q.richContent?.option_visuals?.[opt.id.toUpperCase()];
      const visHtml = vis ? `<div>${renderOptionVisualToSafeHtml(vis, `Opsi ${opt.id}`)}</div>` : '';
      return `<li><strong>${escapeHtml(opt.id)}.</strong> ${visHtml}${q.richContent ? renderInlineRichTextToSafeHtml(opt.text) : escapeHtml(opt.text)}</li>`;
    })
    .join('');

  // STRICT PAYWALL BOUNDARY: paid questions NEVER include answerKey, scores, explanation, or tip
  const explanationSection = q.isFreeSample
    ? `<section class="free-sample-explanation" style="margin-top:18px;padding:16px;border:1px solid #86efac;background:#f0fdf4;border-radius:10px;">
        <h2>Kunci &amp; Pembahasan Sampel Gratis</h2>
        <p><strong>Jawaban Terbaik: ${escapeHtml(q.answerKey || '')}</strong></p>
        ${q.explanation ? `<div>${q.richContent ? renderRichTextToSafeHtml(q.explanation) : `<p>${escapeHtml(q.explanation)}</p>`}</div>` : ''}
        ${q.tip ? `<p><strong>Trik Cepat:</strong> ${q.richContent ? renderInlineRichTextToSafeHtml(q.tip) : escapeHtml(q.tip)}</p>` : ''}
      </section>`
    : `<section class="paywall-locked-explanation" data-nosnippet style="margin-top:18px;padding:18px;border:1px solid #cbd5e1;background:#eef5ff;border-radius:10px;">
        <h2>Kunci Jawaban &amp; Pembahasan Lengkap Terkunci</h2>
        <p>Masuk dengan akun Google atau aktifkan paket <strong>${escapeHtml(pillar.shortName)}</strong> untuk membuka kunci jawaban, bobot penilaian resmi, pembahasan mendalam, dan trik cepat untuk soal <strong>${escapeHtml(q.code)}</strong>.</p>
        <p><a href="/paket/${pillar.packageSlug}" style="display:inline-block;padding:10px 18px;background:#0B1F3A;color:#fff;text-decoration:none;border-radius:8px;font-weight:700;">Aktifkan Paket ${escapeHtml(pillar.shortName)}</a></p>
      </section>`;

  const frameworkSection = `<section class="official-framework-box" style="margin-top:18px;padding:16px;border:1px solid #e2e8f0;background:#f8fafc;border-radius:10px;">
      <h2>Rujukan Kisi-Kisi &amp; Kerangka Analisis Resmi</h2>
      <dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px 16px;margin:0;font-size:14px;">
        <div><dt style="color:#475569;font-size:12px;">Regulasi Acuan</dt><dd style="margin:0;font-weight:600;">${escapeHtml(framework.regulationRef)}</dd></div>
        <div><dt style="color:#475569;font-size:12px;">Bidang &amp; Subtes</dt><dd style="margin:0;font-weight:600;">${escapeHtml(framework.bidangLabel)} · ${escapeHtml(framework.subtestLabel)}</dd></div>
        <div><dt style="color:#475569;font-size:12px;">Sistem Skor Resmi</dt><dd style="margin:0;font-weight:600;">${escapeHtml(framework.scoringSystem)}</dd></div>
        <div><dt style="color:#475569;font-size:12px;">Target Waktu CAT BKN</dt><dd style="margin:0;font-weight:600;">${escapeHtml(framework.targetPace)}</dd></div>
      </dl>
      <p style="margin:10px 0 0;font-size:12px;color:#334155;"><em>${escapeHtml(framework.qualityStamp)}</em></p>
    </section>`;

  const relatedHtml = related
    .map(
      r => `<li><a href="${buildQuestionPath(pillar.slug, r.code)}">${escapeHtml(r.code)} — ${escapeHtml(r.topic)}</a></li>`
    )
    .join('');

  const html = `${renderMinimalNavHeader()}<main data-ssr-route="question" data-question-code="${escapeHtml(q.code)}" data-free-sample="${q.isFreeSample ? 'true' : 'false'}" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <a href="/kisi-kisi">Kisi-Kisi</a> › <a href="/kisi-kisi/${pillar.slug}">Kisi-Kisi ${escapeHtml(pillar.shortName)}</a> › <span>${escapeHtml(q.code)}</span></nav>
    <h1>Soal ${escapeHtml(pillar.shortName)} ${escapeHtml(q.code)}: ${escapeHtml(truncateText(q.topic, 80))}</h1>
    <p><span style="display:inline-block;padding:4px 10px;background:#fef3c7;color:#92400e;border-radius:6px;font-size:13px;font-weight:600;">${escapeHtml(q.regulationRef)}</span> · <span>${escapeHtml(q.category)}</span>${q.isFreeSample ? ' · <strong>Sampel Gratis</strong>' : ''}</p>
    <article>
      <div class="question-stem">${q.richContent ? richSsr.stemHtml : `<p>${escapeHtml(richSsr.plainStem)}</p>`}</div>
      ${richSsr.richBlocksHtml}
      ${richSsr.visualHtml}
      <ol type="A">${optionsHtml}</ol>
      <p data-nosnippet style="color:#475569;font-size:14px;">${escapeHtml(contextSummary)}</p>
    </article>
    ${frameworkSection}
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
    title: buildQuestionTitle(q, pillar),
    description: buildQuestionMetaDescription(q, pillar),
    html,
    jsonLd: buildQuestionJsonLd(q, pillar, baseOrigin),
    canonicalUrl,
    isFreeSample: q.isFreeSample
  };
}

function buildRedirect301(location: string): Response {
  return new Response(null, {
    status: 301,
    headers: {
      Location: location,
      'Cache-Control': 'public, max-age=3600'
    }
  });
}

function buildBotProbe404(): Response {
  return new Response('404 Not Found', {
    status: 404,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}

function isKnownStaticAssetPath(pathname: string): boolean {
  const lower = pathname.toLowerCase();
  return (
    lower.startsWith('/assets/') ||
    lower.startsWith('/images/') ||
    lower.startsWith('/figural/') ||
    lower === '/sw.js' ||
    lower === '/manifest.webmanifest' ||
    lower === '/favicon.ico' ||
    /\.(png|jpg|jpeg|webp|svg|ico|js|mjs|css|woff2?|ttf|map|json|txt|xml)$/.test(lower)
  );
}

export function renderKisiKisiHubSsrBody(dataset: MergedSeoDataset): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
} {
  const rows = SEO_PILLAR_ROUTES.map(pillar => {
    const count = dataset.countsByBidang[pillar.slug] || 0;
    const duration = pillar.structureRows[1]?.value || '-';
    return `<tr>
      <td style="padding:10px;border:1px solid #cbd5e1;"><a href="/kisi-kisi/${pillar.slug}"><strong>${escapeHtml(pillar.shortName)}</strong></a></td>
      <td style="padding:10px;border:1px solid #cbd5e1;">${escapeHtml(pillar.regulationRef)}</td>
      <td style="padding:10px;border:1px solid #cbd5e1;">${escapeHtml(duration)}</td>
      <td style="padding:10px;border:1px solid #cbd5e1;">${escapeHtml(pillar.passingGradeSummary)}</td>
      <td style="padding:10px;border:1px solid #cbd5e1;text-align:right;">${count.toLocaleString('id-ID')}</td>
    </tr>`;
  }).join('');

  const html = `${renderMinimalNavHeader()}<main data-ssr-route="kisi-kisi-hub" style="max-width:1040px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <span>Kisi-Kisi</span></nav>
    <h1>Kisi-Kisi Resmi CAT BKN &amp; UKOM 2026/2027 (6 Jalur Lengkap)</h1>
    <p>Ringkasan perbandingan regulasi terbaru (KepmenPANRB 674/2026, 406/2026, 347–349/2024, dan Blueprint UKOM 180 soal), durasi, ambang batas, serta jumlah butir soal aktif di bank soal CAT — Cetak ASN Terbaik.</p>
    <p><small>Diperbarui: ${escapeHtml(dataset.updatedAt.slice(0, 10))} · Total ${dataset.totalUnique.toLocaleString('id-ID')} butir soal aktif</small></p>
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;margin:16px 0;">
        <thead>
          <tr style="background:#f1f5f9;">
            <th style="text-align:left;padding:10px;border:1px solid #cbd5e1;">Jalur / Bidang</th>
            <th style="text-align:left;padding:10px;border:1px solid #cbd5e1;">Regulasi Acuan</th>
            <th style="text-align:left;padding:10px;border:1px solid #cbd5e1;">Struktur &amp; Durasi</th>
            <th style="text-align:left;padding:10px;border:1px solid #cbd5e1;">Ambang Batas / Skor</th>
            <th style="text-align:right;padding:10px;border:1px solid #cbd5e1;">Soal Live</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <h2>Pilih Panduan Kisi-Kisi</h2>
    <ul>${SEO_PILLAR_ROUTES.map(p => `<li><a href="/kisi-kisi/${p.slug}"><strong>${escapeHtml(p.title)}</strong></a> — ${escapeHtml(p.answerFirstSummary)}</li>`).join('')}</ul>
  </main>${renderSeoFooter()}`;

  return {
    title: 'Kisi-Kisi Resmi CAT BKN & UKOM 2026/2027 (6 Jalur)',
    description:
      'Perbandingan lengkap kisi-kisi 6 jalur seleksi CAT BKN & UKOM Nakes CBT 2026/2027: regulasi, durasi, passing grade, dan tautan bank soal live.',
    html,
    jsonLd: buildKisiKisiHubJsonLd(dataset.countsByBidang, dataset.updatedAt)
  };
}

export function renderPaketHubSsrBody(
  dataset: MergedSeoDataset,
  salesPackages?: readonly Partial<SalesPackage2027>[]
): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
} {
  const cards = SEO_PACKAGE_ROUTES.map(meta => {
    const live = salesPackages?.find(p => p.id === meta.packageId);
    const title = live?.title ? stripTrailingUjiLive(live.title) : meta.title;
    const desc = (live?.subtitle || live?.cardSummary || meta.shortSummary).trim();
    const price =
      typeof live?.discountPrice === 'number' && live.discountPrice > 0
        ? live.discountPrice
        : meta.defaultPrice;
    const count = dataset.countsByBidang[meta.bidangSlug] || 0;
    return `<article style="border:1px solid #cbd5e1;border-radius:12px;padding:16px;margin-bottom:14px;">
      <h2><a href="/paket/${meta.slug}">${escapeHtml(title)}</a></h2>
      <p>${escapeHtml(desc)}</p>
      <p><strong>Rp.${price.toLocaleString('id-ID')}</strong> (sekali bayar) · ${count.toLocaleString('id-ID')} soal aktif · <a href="/kisi-kisi/${meta.bidangSlug}">Lihat Kisi-Kisi</a></p>
    </article>`;
  }).join('');

  const html = `${renderMinimalNavHeader()}<main data-ssr-route="paket-hub" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <span>Paket Tryout</span></nav>
    <h1>Daftar 6 Paket Tryout CAT BKN &amp; UKOM 2026/2027</h1>
    <p>Pilih paket simulasi CAT BKN &amp; UKOM Nakes CBT sekali bayar sesuai formasi target Anda, lengkap dengan pembahasan ringkas dan evaluasi ambang batas otomatis.</p>
    ${cards}
  </main>${renderSeoFooter()}`;

  return {
    title: 'Daftar 6 Paket Tryout CAT BKN & UKOM 2026/2027',
    description:
      'Katalog lengkap 6 paket tryout CAT BKN & UKOM Nakes CBT 2026/2027 sekali bayar beserta jumlah soal live dan kisi-kisi resmi.',
    html,
    jsonLd: buildPaketHubJsonLd(salesPackages)
  };
}

export function renderSoalHubSsrBody(dataset: MergedSeoDataset): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
} {
  const stats = SEO_PILLAR_ROUTES.map(pillar => {
    const count = dataset.countsByBidang[pillar.slug] || 0;
    return `<li><a href="/kisi-kisi/${pillar.slug}"><strong>${escapeHtml(pillar.shortName)}</strong></a>: ${count.toLocaleString('id-ID')} soal aktif</li>`;
  }).join('');

  const verifiedFree = dataset.freeSamples.filter(q => q.isFreeSample);
  const freeSections = SEO_PILLAR_ROUTES.map(pillar => {
    const items = verifiedFree.filter(q => q.bidangSlug === pillar.slug).slice(0, 10);
    if (items.length === 0) return '';
    return `<section style="margin-top:16px;">
      <h3>Sampel Gratis ${escapeHtml(pillar.shortName)} (${items.length} Soal)</h3>
      <ul>${items.map(q => `<li><a href="${buildQuestionPath(pillar.slug, q.code)}"><strong>${escapeHtml(q.code)}</strong> — ${escapeHtml(q.topic)}</a></li>`).join('')}</ul>
    </section>`;
  }).join('');

  const html = `${renderMinimalNavHeader()}<main data-ssr-route="soal-hub" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <span>Bank Soal</span></nav>
    <h1>Bank Soal Latihan CAT BKN &amp; UKOM 2026/2027</h1>
    <p>Total <strong>${dataset.totalUnique.toLocaleString('id-ID')} butir soal aktif</strong> terindeks rapi di 6 bidang seleksi. Soal berbayar tidak menampilkan kunci atau pembahasan di halaman publik; sampel gratis dapat dipelajari terbuka.</p>
    <h2>Statistik Soal Live per Bidang</h2>
    <ul>${stats}</ul>
    <h2>Direktori Soal Sampel Gratis (Hingga 60 Soal)</h2>
    ${freeSections || '<p>Buka daftar kisi-kisi di atas untuk menjelajahi seluruh butir soal latihan per bidang.</p>'}
  </main>${renderSeoFooter()}`;

  return {
    title: 'Bank Soal Latihan CAT BKN & UKOM 2026/2027',
    description: `Direktori ${dataset.totalUnique.toLocaleString('id-ID')} soal latihan CAT BKN & UKOM Nakes CBT 2026/2027 per bidang beserta tautan soal sampel gratis terbuka.`,
    html,
    jsonLd: buildSoalHubJsonLd(dataset.countsByBidang, dataset.freeSamples, dataset.updatedAt)
  };
}

function renderNotFoundHtml(baseHtml: string, pathTried: string): string {
  return injectEdgeSeoIntoHtml(baseHtml, {
    title: 'Halaman Tidak Ditemukan (404) | CAT — Cetak ASN Terbaik',
    description: 'Halaman atau kode soal yang Anda cari tidak tersedia. Kembali ke beranda, daftar paket, atau kisi-kisi resmi.',
    canonicalUrl: buildCanonicalUrl('/'),
    robots: 'noindex, follow',
    hydrationData: { kind: 'notfound', path: pathTried },
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: '404 Not Found' },
    bodyHtml: `${renderMinimalNavHeader()}<main data-ssr-route="not-found" style="max-width:720px;margin:48px auto;padding:28px 20px;text-align:center;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;">
      <p style="font-size:13px;font-weight:700;letter-spacing:0.08em;color:#f59e0b;margin:0 0 8px;">ERROR 404</p>
      <h1 style="margin:0 0 10px;">Halaman Tidak Ditemukan</h1>
      <p style="color:#475569;margin:0 0 20px;">Alamat <code>${escapeHtml(pathTried)}</code> tidak tersedia di CAT — Cetak ASN Terbaik.</p>
      <p style="display:flex;justify-content:center;flex-wrap:wrap;gap:10px;">
        <a href="/" style="display:inline-block;padding:10px 18px;background:#0F294A;color:#fff;text-decoration:none;border-radius:8px;font-weight:700;">Beranda</a>
        <a href="/paket" style="display:inline-block;padding:10px 18px;background:#e2e8f0;color:#0F294A;text-decoration:none;border-radius:8px;font-weight:700;">Daftar Paket</a>
        <a href="/kisi-kisi" style="display:inline-block;padding:10px 18px;background:#e2e8f0;color:#0F294A;text-decoration:none;border-radius:8px;font-weight:700;">Kisi-Kisi 6 Jalur</a>
      </p>
    </main>${renderSeoFooter()}`
  });
}

function findQuestionCaseInsensitive(
  dataset: MergedSeoDataset,
  rawCode: string
): PublicSeoQuestion | null {
  const target = String(rawCode || '').trim().toLowerCase();
  if (!target) return null;
  for (const pillar of SEO_PILLAR_ROUTES) {
    const found = (dataset.byBidang[pillar.slug] || []).find(
      q => q.code.toLowerCase() === target
    );
    if (found) return found;
  }
  return null;
}

function toHydrationItem(q: PublicSeoQuestion): PublicSeoHydrationItem {
  return {
    code: q.code,
    bidangSlug: q.bidangSlug,
    topic: q.topic,
    category: q.category,
    regulationRef: q.regulationRef,
    isFreeSample: Boolean(q.isFreeSample)
  };
}

export function buildHydrationPayloadForRoute(
  rawPath: string,
  searchParams: URLSearchParams,
  dataset: MergedSeoDataset
): { status: 200 | 404; payload: PublicSeoHydrationPayload } {
  const normPath = normalizeCanonicalPath(rawPath || '/');
  const lower = normPath.toLowerCase();

  if (lower === '/kisi-kisi') {
    return {
      status: 200,
      payload: {
        kind: 'kisiHub',
        path: '/kisi-kisi',
        totalUnique: dataset.totalUnique,
        countsByBidang: dataset.countsByBidang,
        updatedAt: dataset.updatedAt
      }
    };
  }

  if (lower === '/paket') {
    return {
      status: 200,
      payload: {
        kind: 'paketHub',
        path: '/paket',
        totalUnique: dataset.totalUnique,
        countsByBidang: dataset.countsByBidang,
        updatedAt: dataset.updatedAt
      }
    };
  }

  if (lower === '/soal') {
    const verifiedFree = dataset.freeSamples.filter(q => q.isFreeSample);
    const balanced: PublicSeoHydrationItem[] = [];
    for (const pillar of SEO_PILLAR_ROUTES) {
      const items = verifiedFree
        .filter(q => q.bidangSlug === pillar.slug)
        .slice(0, 10)
        .map(toHydrationItem);
      balanced.push(...items);
    }
    return {
      status: 200,
      payload: {
        kind: 'soalHub',
        path: '/soal',
        totalUnique: dataset.totalUnique,
        countsByBidang: dataset.countsByBidang,
        updatedAt: dataset.updatedAt,
        freeSamples: balanced
      }
    };
  }

  const paketMatch = /^\/paket\/([^/]+)$/i.exec(lower);
  if (paketMatch) {
    const meta = getPackageRouteBySlug(paketMatch[1]);
    if (!meta) {
      return { status: 404, payload: { kind: 'notfound', path: normPath } };
    }
    const pillar = getPillarBySlug(meta.bidangSlug)!;
    const list = dataset.byBidang[pillar.slug] || [];
    return {
      status: 200,
      payload: {
        kind: 'paket',
        path: `/paket/${meta.slug}`,
        slug: meta.slug,
        totalForPillar: list.length,
        sampleItems: list.slice(0, 6).map(toHydrationItem)
      }
    };
  }

  const pillarMatch = /^\/kisi-kisi\/([^/]+)$/i.exec(lower);
  if (pillarMatch) {
    const pillar = getPillarBySlug(pillarMatch[1]);
    if (!pillar) {
      return { status: 404, payload: { kind: 'notfound', path: normPath } };
    }
    const list = dataset.byBidang[pillar.slug] || [];
    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / SEO_QUESTIONS_PER_PAGE));
    const pageParam = Number(searchParams.get('page') || '1') || 1;
    const safePage = Math.max(1, Math.min(totalPages, Math.floor(pageParam)));
    const start = (safePage - 1) * SEO_QUESTIONS_PER_PAGE;
    const items = list.slice(start, start + SEO_QUESTIONS_PER_PAGE).map(toHydrationItem);
    const canonicalPath =
      safePage > 1 ? `/kisi-kisi/${pillar.slug}?page=${safePage}` : `/kisi-kisi/${pillar.slug}`;
    return {
      status: 200,
      payload: {
        kind: 'kisi',
        path: canonicalPath,
        slug: pillar.slug,
        page: safePage,
        total,
        totalPages,
        items
      }
    };
  }

  const soalMatch = /^\/soal\/([^/]+)\/([^/]+)$/i.exec(normPath);
  if (soalMatch) {
    let decodedCode = soalMatch[2];
    try {
      decodedCode = decodeURIComponent(soalMatch[2]);
    } catch {
      // Keep raw segment
    }
    const found = findQuestionCaseInsensitive(dataset, decodedCode);
    if (!found) {
      return { status: 404, payload: { kind: 'notfound', path: normPath } };
    }
    const list = dataset.byBidang[found.bidangSlug] || [];
    const pos = list.findIndex(q => q.code.toLowerCase() === found.code.toLowerCase());
    const q = pos >= 0 ? list[pos] : found;
    const prev = pos > 0 ? { code: list[pos - 1].code, topic: list[pos - 1].topic } : null;
    const next =
      pos >= 0 && pos < list.length - 1
        ? { code: list[pos + 1].code, topic: list[pos + 1].topic }
        : null;
    const related: Array<{ code: string; topic: string }> = [];
    for (let i = 0; i < list.length && related.length < 5; i += 1) {
      if (i === pos) continue;
      if (list[i].category === q.category) {
        related.push({ code: list[i].code, topic: list[i].topic });
      }
    }
    for (let i = 0; i < list.length && related.length < 5; i += 1) {
      if (i === pos || related.some(r => r.code === list[i].code)) continue;
      related.push({ code: list[i].code, topic: list[i].topic });
    }
    return {
      status: 200,
      payload: {
        kind: 'soal',
        path: buildQuestionPath(q.bidangSlug, q.code),
        slug: q.bidangSlug,
        code: q.code,
        question: sanitizePublicSeoQuestionForHydration(q),
        prev,
        next,
        related
      }
    };
  }

  return { status: 404, payload: { kind: 'notfound', path: normPath } };
}

function buildFreeSampleAnalysisHtml(q: PublicSeoQuestion, pillar: SeoPillarMeta): string {
  const cat = String(q.subTrack || q.category || '').toUpperCase();
  const isWeighted =
    cat === 'TKP' ||
    cat === 'MANAJERIAL' ||
    cat === 'SOSIOKULTURAL' ||
    cat === 'WAWANCARA' ||
    (pillar.slug === 'pppk-guru' && cat === 'TEKNIS');

  const scoreRows =
    isWeighted && q.optionScores && Object.keys(q.optionScores).length > 0
      ? `<div style="margin-top:12px;">
          <h3>Analisis Bobot Opsi (Skala Resmi)</h3>
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <thead><tr style="background:#dcfce7;"><th style="text-align:left;padding:6px 8px;border:1px solid #86efac;">Opsi</th><th style="text-align:left;padding:6px 8px;border:1px solid #86efac;">Ringkasan Pilihan</th><th style="text-align:center;padding:6px 8px;border:1px solid #86efac;">Bobot</th></tr></thead>
            <tbody>${q.options
              .map(
                opt =>
                  `<tr><td style="padding:6px 8px;border:1px solid #86efac;"><strong>${escapeHtml(opt.id)}</strong></td><td style="padding:6px 8px;border:1px solid #86efac;">${escapeHtml(truncateText(opt.text, 120))}</td><td style="padding:6px 8px;border:1px solid #86efac;text-align:center;"><strong>${Number(q.optionScores?.[opt.id] ?? 0)}</strong></td></tr>`
              )
              .join('')}</tbody>
          </table>
        </div>`
      : `<div style="margin-top:12px;">
          <h3>Prinsip Eliminasi Opsi &amp; Cek Cepat</h3>
          <p style="font-size:13.5px;margin:4px 0 0;">Bandingkan tiap pengecoh terhadap konsep kunci pada soal, eliminasi pernyataan yang bertentangan dengan definisi atau regulasi ${escapeHtml(q.regulationRef || pillar.regulationRef)}, dan pastikan jawaban akhir konsisten dengan konteks pertanyaan.</p>
        </div>`;

  return `<section class="free-sample-explanation" style="margin-top:18px;padding:16px;border:1px solid #86efac;background:#f0fdf4;border-radius:10px;">
        <h2>Kunci &amp; Pembahasan Sampel Gratis</h2>
        <p><strong>Jawaban Terbaik: ${escapeHtml(q.answerKey || '')}</strong></p>
        ${q.explanation ? `<p>${escapeHtml(q.explanation)}</p>` : ''}
        ${q.tip ? `<p><strong>Trik Cepat / Rumus Praktis:</strong> ${escapeHtml(q.tip)}</p>` : ''}
        ${scoreRows}
      </section>`;
}

function buildQuestionSsrFromBundle(
  bundle: SeoQuestionByCodeResult,
  origin = SEO_SITE_ORIGIN
): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
  canonicalUrl: string;
  isFreeSample: boolean;
  passesQualityGate: boolean;
  hydrationPayload: PublicSeoHydrationPayload;
} | null {
  if (!bundle.found || !bundle.question) return null;
  const baseOrigin = (origin || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
  const q = bundle.question;
  const pillar = getPillarBySlug(q.bidangSlug);
  if (!pillar) return null;

  const passesQualityGate = passesSeoExplanationQualityGate(q);
  const contextSummary = buildPublicQuestionContextSummary(q, pillar);
  const framework = buildOfficialAnalysisFramework(q, pillar);
  const richSsr = renderRichQuestionSsrHtml({
    stem: q.stem,
    richContent: q.richContent
  });
  const canonicalUrl = buildCanonicalUrl(buildQuestionPath(pillar.slug, q.code), baseOrigin);
  const optionsHtml = q.options
    .map(opt => {
      const vis = opt.visual || q.richContent?.option_visuals?.[opt.id.toUpperCase()];
      const visHtml = vis ? `<div>${renderOptionVisualToSafeHtml(vis, `Opsi ${opt.id}`)}</div>` : '';
      return `<li><strong>${escapeHtml(opt.id)}.</strong> ${visHtml}${q.richContent ? renderInlineRichTextToSafeHtml(opt.text) : escapeHtml(opt.text)}</li>`;
    })
    .join('');

  // STRICT PAYWALL BOUNDARY: paid questions NEVER include answerKey, scores, explanation, or tip
  const explanationSection = q.isFreeSample
    ? buildFreeSampleAnalysisHtml(q, pillar)
    : `<section class="paywall-locked-explanation" data-nosnippet style="margin-top:18px;padding:18px;border:1px solid #cbd5e1;background:#eef5ff;border-radius:10px;">
        <h2>Kunci Jawaban &amp; Pembahasan Lengkap Terkunci</h2>
        <p>Masuk dengan akun Google atau aktifkan paket <strong>${escapeHtml(pillar.shortName)}</strong> untuk membuka kunci jawaban, bobot penilaian resmi, pembahasan mendalam, dan trik cepat untuk soal <strong>${escapeHtml(q.code)}</strong>.</p>
        <p><a href="/paket/${pillar.packageSlug}" style="display:inline-block;padding:10px 18px;background:#0B1F3A;color:#fff;text-decoration:none;border-radius:8px;font-weight:700;">Aktifkan Paket ${escapeHtml(pillar.shortName)}</a></p>
      </section>`;

  const frameworkSection = `<section class="official-framework-box" style="margin-top:18px;padding:16px;border:1px solid #e2e8f0;background:#f8fafc;border-radius:10px;">
      <h2>Rujukan Kisi-Kisi &amp; Kerangka Analisis Resmi</h2>
      <dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px 16px;margin:0;font-size:14px;">
        <div><dt style="color:#475569;font-size:12px;">Regulasi Acuan</dt><dd style="margin:0;font-weight:600;">${escapeHtml(framework.regulationRef)}</dd></div>
        <div><dt style="color:#475569;font-size:12px;">Bidang &amp; Subtes</dt><dd style="margin:0;font-weight:600;">${escapeHtml(framework.bidangLabel)} · ${escapeHtml(framework.subtestLabel)}</dd></div>
        <div><dt style="color:#475569;font-size:12px;">Sistem Skor Resmi</dt><dd style="margin:0;font-weight:600;">${escapeHtml(framework.scoringSystem)}</dd></div>
        <div><dt style="color:#475569;font-size:12px;">Target Waktu CAT BKN</dt><dd style="margin:0;font-weight:600;">${escapeHtml(framework.targetPace)}</dd></div>
      </dl>
      <p style="margin:10px 0 0;font-size:12px;color:#334155;"><em>${escapeHtml(framework.qualityStamp)}</em></p>
    </section>`;

  const relatedHtml = bundle.related
    .map(
      r => `<li><a href="${buildQuestionPath(pillar.slug, r.code)}">${escapeHtml(r.code)} — ${escapeHtml(r.topic)}</a></li>`
    )
    .join('');

  const html = `${renderMinimalNavHeader()}<main data-ssr-route="question" data-question-code="${escapeHtml(q.code)}" data-free-sample="${q.isFreeSample ? 'true' : 'false'}" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <a href="/soal">Soal</a> › <a href="/soal/${pillar.slug}">${escapeHtml(pillar.shortName)}</a> › <span>${escapeHtml(q.code)}</span></nav>
    <h1>Soal ${escapeHtml(pillar.shortName)} ${escapeHtml(q.code)}: ${escapeHtml(truncateText(q.topic, 80))}</h1>
    <p><span style="display:inline-block;padding:4px 10px;background:#fef3c7;color:#92400e;border-radius:6px;font-size:13px;font-weight:600;">${escapeHtml(q.regulationRef)}</span> · <span>${escapeHtml(q.category)}</span> · <span>Indikator: ${escapeHtml(truncateText(q.topic, 60))}</span>${q.isFreeSample ? ' · <strong>Sampel Gratis</strong>' : ''}</p>
    <article>
      <div class="question-stem">${q.richContent ? richSsr.stemHtml : `<p>${escapeHtml(richSsr.plainStem)}</p>`}</div>
      ${richSsr.richBlocksHtml}
      ${richSsr.visualHtml}
      <ol type="A">${optionsHtml}</ol>
      <p data-nosnippet style="color:#475569;font-size:14px;">${escapeHtml(contextSummary)}</p>
    </article>
    ${frameworkSection}
    ${explanationSection}
    <nav aria-label="Navigasi antar soal" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:24px;padding-top:16px;border-top:1px solid #e2e8f0;">
      ${bundle.prev ? `<a rel="prev" href="${buildQuestionPath(pillar.slug, bundle.prev.code)}">← Soal Sebelumnya (${escapeHtml(bundle.prev.code)})</a>` : '<span></span>'}
      <a href="/soal/${pillar.slug}">Hub Soal ${escapeHtml(pillar.shortName)}</a>
      <a href="/kisi-kisi/${pillar.slug}">Kisi-Kisi ${escapeHtml(pillar.shortName)}</a>
      ${bundle.next ? `<a rel="next" href="${buildQuestionPath(pillar.slug, bundle.next.code)}">Soal Berikutnya (${escapeHtml(bundle.next.code)}) →</a>` : '<span></span>'}
    </nav>
    <section style="margin-top:20px;">
      <h2>Soal Terkait di Submateri Ini</h2>
      <ul>${relatedHtml}</ul>
      <p style="font-size:13px;color:#475569;margin-top:12px;">Bagian dari ekosistem belajar <a href="${SEO_PARENT_ECOSYSTEM_URL}" rel="noopener noreferrer" style="color:#0F294A;font-weight:600;">Studihome ID</a> · Kembali ke <a href="/soal/${pillar.slug}">Hub ${escapeHtml(pillar.shortName)}</a> atau <a href="/kisi-kisi/${pillar.slug}">Panduan Kisi-Kisi ${escapeHtml(pillar.shortName)}</a>.</p>
    </section>
  </main>${renderSeoFooter()}`;

  const hydrationPayload: PublicSeoHydrationPayload = {
    kind: 'soal',
    path: buildQuestionPath(pillar.slug, q.code),
    slug: pillar.slug,
    code: q.code,
    question: sanitizePublicSeoQuestionForHydration(q),
    prev: bundle.prev ? { code: bundle.prev.code, topic: bundle.prev.topic } : null,
    next: bundle.next ? { code: bundle.next.code, topic: bundle.next.topic } : null,
    related: bundle.related.map(r => ({ code: r.code, topic: r.topic }))
  };

  return {
    title: buildQuestionTitle(q, pillar),
    description: buildQuestionMetaDescription(q, pillar),
    html,
    jsonLd: buildQuestionJsonLd(q, pillar, baseOrigin),
    canonicalUrl,
    isFreeSample: q.isFreeSample,
    passesQualityGate,
    hydrationPayload
  };
}

function buildSoalBidangSsrFromSlice(
  pillar: SeoPillarMeta,
  summary: SeoSummaryData,
  pageItems: SeoThinItem[],
  pageNum: number,
  origin = SEO_SITE_ORIGIN
): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
  canonicalPath: string;
  prevUrl?: string;
  nextUrl?: string;
  hydrationPayload: PublicSeoHydrationPayload;
} {
  const baseOrigin = (origin || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
  const total = summary.countsByBidang[pillar.slug] || pageItems.length;
  const totalPages = Math.max(1, Math.ceil(total / SEO_SOAL_HUB_PER_PAGE));
  const safePage = Math.max(1, Math.min(totalPages, Math.floor(pageNum) || 1));
  const start = (safePage - 1) * SEO_SOAL_HUB_PER_PAGE;

  const canonicalPath =
    safePage > 1 ? `/soal/${pillar.slug}?page=${safePage}` : `/soal/${pillar.slug}`;
  const prevUrl =
    safePage > 1
      ? safePage === 2
        ? buildCanonicalUrl(`/soal/${pillar.slug}`, baseOrigin)
        : `${baseOrigin}/soal/${pillar.slug}?page=${safePage - 1}`
      : undefined;
  const nextUrl =
    safePage < totalPages
      ? `${baseOrigin}/soal/${pillar.slug}?page=${safePage + 1}`
      : undefined;

  const itemsHtml = pageItems
    .map(
      q =>
        `<li><a href="${buildQuestionPath(pillar.slug, q.code)}"><strong>${escapeHtml(q.code)}</strong> — ${escapeHtml(q.topic)}</a>${q.isFreeSample ? ' <span>(Sampel Gratis)</span>' : ''}</li>`
    )
    .join('');

  const html = `${renderMinimalNavHeader()}<main data-ssr-route="soal-bidang" data-bidang="${escapeHtml(pillar.slug)}" style="max-width:960px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,sans-serif;color:#0F172A;line-height:1.6;">
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <a href="/soal">Soal</a> › <span>${escapeHtml(pillar.shortName)}</span></nav>
    <h1>Bank Soal ${escapeHtml(pillar.shortName)} 2026/2027${safePage > 1 ? ` — Halaman ${safePage}` : ''}</h1>
    <p>${escapeHtml(pillar.answerFirstSummary)} Total <strong>${total.toLocaleString('id-ID')} butir soal</strong> mengacu ${escapeHtml(pillar.regulationRef)}.</p>
    <p><a href="/kisi-kisi/${pillar.slug}">Lihat Kisi-Kisi ${escapeHtml(pillar.shortName)}</a> · <a href="/paket/${pillar.packageSlug}">Paket Tryout ${escapeHtml(pillar.shortName)}</a> · <a href="${SEO_PARENT_ECOSYSTEM_URL}" rel="noopener noreferrer">Studihome ID</a></p>
    <h2>Daftar Soal (Halaman ${safePage} dari ${totalPages})</h2>
    <ol start="${start + 1}">${itemsHtml}</ol>
    <nav aria-label="Paginasi soal" style="display:flex;gap:14px;margin-top:16px;">
      ${prevUrl ? `<a rel="prev" href="${escapeHtml(prevUrl)}">← Halaman Sebelumnya</a>` : ''}
      <span>Halaman ${safePage} / ${totalPages}</span>
      ${nextUrl ? `<a rel="next" href="${escapeHtml(nextUrl)}">Halaman Berikutnya →</a>` : ''}
    </nav>
  </main>${renderSeoFooter()}`;

  const hydrationPayload: PublicSeoHydrationPayload = {
    kind: 'soalBidang',
    path: canonicalPath,
    slug: pillar.slug,
    page: safePage,
    total,
    totalPages,
    items: pageItems.map(q => ({
      code: q.code,
      bidangSlug: pillar.slug,
      topic: q.topic,
      category: q.category,
      regulationRef: q.regulationRef,
      isFreeSample: q.isFreeSample
    }))
  };

  return {
    title:
      safePage > 1
        ? `Bank Soal ${pillar.shortName} (Hal. ${safePage}) | CAT`
        : `Bank Soal ${pillar.shortName} 2026/2027 | CAT`,
    description: truncateText(
      `Kumpulan ${total.toLocaleString('id-ID')} soal latihan ${pillar.shortName} sesuai ${pillar.regulationRef} dengan navigasi per subtes.`,
      155
    ),
    html,
    jsonLd: buildSoalBidangHubJsonLd(pillar, total, summary.updatedAt, baseOrigin),
    canonicalPath,
    prevUrl,
    nextUrl,
    hydrationPayload
  };
}

function buildPillarSsrFromSlice(
  pillar: SeoPillarMeta,
  summary: SeoSummaryData,
  pageItems: SeoThinItem[],
  pageNum: number,
  origin = SEO_SITE_ORIGIN
): {
  title: string;
  description: string;
  html: string;
  jsonLd: Record<string, unknown>;
  canonicalPath: string;
  prevUrl?: string;
  nextUrl?: string;
  hydrationPayload: PublicSeoHydrationPayload;
} {
  const baseOrigin = (origin || SEO_SITE_ORIGIN).trim().replace(/\/+$/, '');
  const total = summary.countsByBidang[pillar.slug] || pageItems.length;
  const totalPages = Math.max(1, Math.ceil(total / SEO_QUESTIONS_PER_PAGE));
  const safePage = Math.max(1, Math.min(totalPages, Math.floor(pageNum) || 1));
  const start = (safePage - 1) * SEO_QUESTIONS_PER_PAGE;

  const canonicalPath =
    safePage > 1 ? `/kisi-kisi/${pillar.slug}?page=${safePage}` : `/kisi-kisi/${pillar.slug}`;
  const prevUrl =
    safePage > 1
      ? safePage === 2
        ? buildCanonicalUrl(`/kisi-kisi/${pillar.slug}`, baseOrigin)
        : `${baseOrigin}/kisi-kisi/${pillar.slug}?page=${safePage - 1}`
      : undefined;
  const nextUrl =
    safePage < totalPages
      ? `${baseOrigin}/kisi-kisi/${pillar.slug}?page=${safePage + 1}`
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
    <nav aria-label="Breadcrumb"><a href="/">Beranda</a> › <a href="/kisi-kisi">Kisi-Kisi</a> › <span>Kisi-Kisi ${escapeHtml(pillar.shortName)}</span></nav>
    <h1>${escapeHtml(pillar.title)}${safePage > 1 ? ` — Halaman ${safePage}` : ''}</h1>
    <p><strong>Ringkasan Jawaban Cepat:</strong> ${escapeHtml(pillar.answerFirstSummary)}</p>
    <p><small>Diperbarui: ${escapeHtml(summary.updatedAt.slice(0, 10))} · Total ${total} butir soal terindeks · <a href="/paket/${pillar.packageSlug}">Lihat Paket ${escapeHtml(pillar.shortName)}</a></small></p>
    <table style="width:100%;border-collapse:collapse;margin:16px 0;"><tbody>${tableRows}</tbody></table>
    <p data-nosnippet><em>${escapeHtml(pillar.disclaimer)}</em></p>
    <h2>Daftar Soal Latihan ${escapeHtml(pillar.shortName)} (Halaman ${safePage} dari ${totalPages})</h2>
    <ol start="${start + 1}">${itemsHtml}</ol>
    <nav aria-label="Paginasi soal" style="display:flex;gap:14px;margin-top:16px;">
      ${prevUrl ? `<a rel="prev" href="${escapeHtml(prevUrl)}">← Halaman Sebelumnya</a>` : ''}
      <span>Halaman ${safePage} / ${totalPages}</span>
      ${nextUrl ? `<a rel="next" href="${escapeHtml(nextUrl)}">Halaman Berikutnya →</a>` : ''}
    </nav>
  </main>${renderSeoFooter()}`;

  const hydrationPayload: PublicSeoHydrationPayload = {
    kind: 'kisi',
    path: canonicalPath,
    slug: pillar.slug,
    page: safePage,
    total,
    totalPages,
    items: pageItems.map(q => ({
      code: q.code,
      bidangSlug: pillar.slug,
      topic: q.topic,
      category: q.category,
      regulationRef: q.regulationRef,
      isFreeSample: q.isFreeSample
    }))
  };

  return {
    title: safePage > 1 ? `${pillar.title} (Hal. ${safePage})` : pillar.title,
    description: truncateText(pillar.metaDescription, 155),
    html,
    jsonLd: buildPillarJsonLd(pillar, total, summary.updatedAt, baseOrigin),
    canonicalPath,
    prevUrl,
    nextUrl,
    hydrationPayload
  };
}

export async function resolvePublicSeoPageResponse(
  rawPathWithQuery: string,
  env: SeoEdgeEnv
): Promise<{ status: 200 | 404; payload: PublicSeoHydrationPayload }> {
  let pathname = '/';
  let searchParams = new URLSearchParams();
  try {
    const parsed = new URL(rawPathWithQuery || '/', SEO_SITE_ORIGIN);
    pathname = parsed.pathname;
    searchParams = parsed.searchParams;
  } catch {
    return { status: 404, payload: { kind: 'notfound', path: String(rawPathWithQuery || '/') } };
  }
  if (isBotProbePath(pathname) || isPrivateSeoPath(pathname)) {
    return { status: 404, payload: { kind: 'notfound', path: pathname } };
  }

  const normPath = normalizeCanonicalPath(pathname);
  const lower = normPath.toLowerCase();

  // Single question -> lightweight RPC cat_public_seo_question_by_code (~2-5 KB)
  const soalMatch = /^\/soal\/([^/]+)\/([^/]+)$/i.exec(normPath);
  if (soalMatch) {
    let decodedCode = soalMatch[2];
    try {
      decodedCode = decodeURIComponent(soalMatch[2]);
    } catch {
      // Keep raw segment
    }
    const bundle = await fetchSeoQuestionByCode(env, decodedCode);
    const rendered = buildQuestionSsrFromBundle(bundle);
    if (!rendered) {
      return { status: 404, payload: { kind: 'notfound', path: normPath } };
    }
    return { status: 200, payload: rendered.hydrationPayload };
  }

  // Pillar pagination -> summary + thin slice (~10-20 KB)
  const pillarMatch = /^\/kisi-kisi\/([^/]+)$/i.exec(lower);
  if (pillarMatch) {
    const pillar = getPillarBySlug(pillarMatch[1]);
    if (!pillar) {
      return { status: 404, payload: { kind: 'notfound', path: normPath } };
    }
    const summary = await fetchSeoSummary(env);
    const total = summary.countsByBidang[pillar.slug] || 0;
    const totalPages = Math.max(1, Math.ceil(total / SEO_QUESTIONS_PER_PAGE));
    const pageParam = Number(searchParams.get('page') || '1') || 1;
    const safePage = Math.max(1, Math.min(totalPages, Math.floor(pageParam)));
    const start = (safePage - 1) * SEO_QUESTIONS_PER_PAGE;
    const slice = await fetchSeoSitemapSlice(env, pillar.slug, SEO_QUESTIONS_PER_PAGE, start);
    const rendered = buildPillarSsrFromSlice(pillar, summary, slice.items, safePage);
    return { status: 200, payload: rendered.hydrationPayload };
  }

  // Package detail -> summary + 6 thin sample items
  const paketMatch = /^\/paket\/([^/]+)$/i.exec(lower);
  if (paketMatch) {
    const meta = getPackageRouteBySlug(paketMatch[1]);
    if (!meta) {
      return { status: 404, payload: { kind: 'notfound', path: normPath } };
    }
    const pillar = getPillarBySlug(meta.bidangSlug)!;
    const [summary, slice] = await Promise.all([
      fetchSeoSummary(env),
      fetchSeoSitemapSlice(env, pillar.slug, 6, 0)
    ]);
    return {
      status: 200,
      payload: {
        kind: 'paket',
        path: `/paket/${meta.slug}`,
        slug: meta.slug,
        totalForPillar: summary.countsByBidang[pillar.slug] || slice.items.length,
        sampleItems: slice.items.map(q => ({
          code: q.code,
          bidangSlug: pillar.slug,
          topic: q.topic,
          category: q.category,
          regulationRef: q.regulationRef,
          isFreeSample: q.isFreeSample
        }))
      }
    };
  }

  // Standalone /soal/:bidang hub pagination -> summary + thin slice (20/page)
  const soalDirMatch = /^\/soal\/([^/]+)$/i.exec(lower);
  if (soalDirMatch) {
    const pillar = getPillarBySlug(soalDirMatch[1]);
    if (!pillar) {
      return { status: 404, payload: { kind: 'notfound', path: normPath } };
    }
    const summary = await fetchSeoSummary(env);
    const total = summary.countsByBidang[pillar.slug] || 0;
    const totalPages = Math.max(1, Math.ceil(total / SEO_SOAL_HUB_PER_PAGE));
    const pageParam = Number(searchParams.get('page') || '1') || 1;
    const safePage = Math.max(1, Math.min(totalPages, Math.floor(pageParam)));
    const start = (safePage - 1) * SEO_SOAL_HUB_PER_PAGE;
    const slice = await fetchSeoSitemapSlice(env, pillar.slug, SEO_SOAL_HUB_PER_PAGE, start);
    const rendered = buildSoalBidangSsrFromSlice(pillar, summary, slice.items, safePage);
    return { status: 200, payload: rendered.hydrationPayload };
  }

  // Hubs (/kisi-kisi, /paket, /soal) -> summary only
  if (lower === '/kisi-kisi' || lower === '/paket' || lower === '/soal') {
    const summary = await fetchSeoSummary(env);
    return buildHydrationPayloadForRoute(pathname, searchParams, buildEmptyMergedFromSummary(summary));
  }

  return { status: 404, payload: { kind: 'notfound', path: normPath } };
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

  // 0. Fast-reject common bot scanner probes (zero DB hit)
  if (isBotProbePath(pathname)) {
    return buildBotProbe404();
  }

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

  // 3. Dynamic Sitemap Index & Chunked Sub-Sitemaps (Quality Gate + Edge Data Cache)
  if (pathname === '/sitemap.xml') {
    const summary = await fetchSeoSummary(env);
    return new Response(
      buildSitemapIndexXml(summary.updatedAt, origin, summary.countsByBidang),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': EDGE_SEO_CACHE_HEADER
        }
      }
    );
  }

  if (pathname === '/sitemap-hub.xml' || pathname === '/sitemap-pages.xml') {
    const summary = await fetchSeoSummary(env);
    return new Response(buildPagesSitemapXml(summary.updatedAt, origin), {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  const subSitemapMatch = /^\/sitemap-soal-([a-z0-9-]+?)(?:-(\d+))?\.xml$/i.exec(pathname);
  if (subSitemapMatch) {
    const pillar = getPillarBySlug(subSitemapMatch[1]);
    if (!pillar) {
      return new Response('Not Found', {
        status: 404,
        headers: { 'X-Robots-Tag': 'noindex, nofollow' }
      });
    }
    const chunkIndex = subSitemapMatch[2] ? Math.max(1, Math.floor(Number(subSitemapMatch[2]))) : null;
    const { items } = await fetchAllSeoThinItemsForBidang(env, pillar.slug);
    // Quality Gate: exclude any row whose explanation_len is explicitly reported below 80 chars
    const qualified = items.filter(item =>
      typeof item.explanationLen === 'number'
        ? item.explanationLen >= SEO_MIN_EXPLANATION_LENGTH
        : true
    );
    const sliced =
      chunkIndex !== null
        ? qualified.slice(
            (chunkIndex - 1) * SEO_SITEMAP_CHUNK_SIZE,
            chunkIndex * SEO_SITEMAP_CHUNK_SIZE
          )
        : qualified;
    if (chunkIndex !== null && sliced.length === 0 && qualified.length > 0) {
      return new Response('Not Found', {
        status: 404,
        headers: { 'X-Robots-Tag': 'noindex, nofollow' }
      });
    }
    const entries: SeoSitemapEntry[] = sliced.map(item => ({
      code: item.code,
      bidangSlug: pillar.slug,
      updatedAt: item.updatedAt
    }));
    return new Response(buildDomainQuestionsSitemapXml(pillar.slug, entries, origin), {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  // 4. Dynamic Atom 1.0 Feed (WebSub Google Hub) — thin 100-item slice
  if (pathname === '/feed-soal.xml') {
    const { items } = await fetchSeoSitemapSlice(env, null, 100, 0);
    const feedEntries: SeoFeedEntry[] = items.map(q => ({
      code: q.code,
      bidangSlug: q.bidangSlug,
      topic: q.topic,
      category: q.category,
      regulationRef: q.regulationRef,
      stemSummary: `${q.category} · ${q.topic}`.slice(0, 180),
      updatedAt: q.updatedAt,
      isFreeSample: q.isFreeSample
    }));
    const latestUpdatedAt =
      feedEntries[0]?.updatedAt || `${SEO_DEFAULT_DATE_MODIFIED}T00:00:00.000Z`;
    return new Response(buildAtomFeedXml(feedEntries, latestUpdatedAt, origin), {
      status: 200,
      headers: {
        'Content-Type': 'application/atom+xml; charset=utf-8',
        'Cache-Control': EDGE_SEO_CACHE_HEADER
      }
    });
  }

  // 5. GEO Markdown Files (summary only — ~45 KB cached 1h)
  if (pathname === '/llms.txt' || pathname === '/llms-full.txt') {
    const summary = await fetchSeoSummary(env);
    const input = {
      totalUniqueQuestions: summary.totalUnique,
      countsByBidang: summary.countsByBidang,
      freeSamples: summary.freeSamples,
      origin,
      updatedAt: summary.updatedAt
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

  // Private paths handled by middleware for X-Robots-Tag header
  if (isPrivateSeoPath(pathname)) {
    return null;
  }

  // Skip real static files (assets, images, icons, js, css, etc.)
  if (isKnownStaticAssetPath(pathname)) {
    return null;
  }

  // 6. Smart 301 Redirects & Canonical Normalization (no redirect chains)
  const normPath = normalizeCanonicalPath(pathname);
  const lowerNormPath = normPath.toLowerCase();
  const hasTrailingSlash = pathname.length > 1 && pathname.endsWith('/');

  // 6a. /soal/:bidang -> Standalone Hub page (paginated 20/page, self-canonical, Link header)
  const soalDirMatch = /^\/soal\/([^/]+)$/i.exec(normPath);
  if (soalDirMatch) {
    const pillar = getPillarBySlug(soalDirMatch[1]);
    if (!pillar) {
      const baseHtml = await loadBaseHtml();
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }
      });
    }
    if (hasTrailingSlash || normPath !== lowerNormPath) {
      const qs = buildCleanPaginationSearch(url.searchParams, true);
      return buildRedirect301(`${origin}/soal/${pillar.slug}${qs}`);
    }
    const pageParam = Number(url.searchParams.get('page') || '1') || 1;
    const [baseHtml, summary] = await Promise.all([loadBaseHtml(), fetchSeoSummary(env)]);
    const total = summary.countsByBidang[pillar.slug] || 0;
    const totalPages = Math.max(1, Math.ceil(total / SEO_SOAL_HUB_PER_PAGE));
    const safePage = Math.max(1, Math.min(totalPages, Math.floor(pageParam)));
    const start = (safePage - 1) * SEO_SOAL_HUB_PER_PAGE;
    const slice = await fetchSeoSitemapSlice(env, pillar.slug, SEO_SOAL_HUB_PER_PAGE, start);
    const rendered = buildSoalBidangSsrFromSlice(pillar, summary, slice.items, safePage, origin);
    return buildHtmlSeoResponse(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: `${origin}${rendered.canonicalPath}`,
      ogType: 'website',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html,
      prevUrl: rendered.prevUrl,
      nextUrl: rendered.nextUrl,
      hydrationData: rendered.hydrationPayload
    });
  }

  // 6b. /soal/:bidang/:kode -> Smart single-hop 301 + lightweight single-question RPC (~2-5 KB)
  const soalMatch = /^\/soal\/([^/]+)\/([^/]+)$/i.exec(normPath);
  if (soalMatch) {
    let decodedCode = soalMatch[2];
    try {
      decodedCode = decodeURIComponent(soalMatch[2]);
    } catch {
      // Keep raw segment if malformed encoding
    }
    const [baseHtml, bundle] = await Promise.all([
      loadBaseHtml(),
      fetchSeoQuestionByCode(env, decodedCode)
    ]);
    if (!bundle.found || !bundle.question) {
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }
      });
    }
    const canonicalPath = buildQuestionPath(bundle.question.bidangSlug, bundle.question.code);
    if (pathname !== canonicalPath) {
      return buildRedirect301(`${origin}${canonicalPath}`);
    }
    const rendered = buildQuestionSsrFromBundle(bundle, origin);
    if (!rendered) {
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }
      });
    }
    const robotsDirective = rendered.passesQualityGate
      ? 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
      : 'noindex, follow';
    const extraHeaders: Record<string, string> = rendered.passesQualityGate
      ? {}
      : { 'X-Robots-Tag': 'noindex, follow' };
    return buildHtmlSeoResponse(
      baseHtml,
      {
        title: rendered.title,
        description: rendered.description,
        canonicalUrl: rendered.canonicalUrl,
        robots: robotsDirective,
        ogType: 'article',
        jsonLd: rendered.jsonLd,
        bodyHtml: rendered.html,
        hydrationData: rendered.hydrationPayload
      },
      200,
      extraHeaders
    );
  }

  // 6c. Trailing slash / uppercase normalization for all other public routes
  if (normPath !== '/' && (hasTrailingSlash || normPath !== lowerNormPath)) {
    const allowPage = /^\/(?:kisi-kisi|soal)\/[^/]+$/i.test(lowerNormPath);
    const qs = buildCleanPaginationSearch(url.searchParams, allowPage);
    return buildRedirect301(`${origin}${lowerNormPath}${qs}`);
  }

  // 7. SSR HTML Routes (HTML ALWAYS no-cache, no-store, must-revalidate for v10 anti-stale safety)
  if (lowerNormPath === '/') {
    const [baseHtml, summary, catalog] = await Promise.all([
      loadBaseHtml(),
      fetchSeoSummary(env),
      fetchRemotePublicCatalog(env)
    ]);
    const dataset = buildEmptyMergedFromSummary(summary);
    return buildHtmlSeoResponse(baseHtml, {
      title: 'CAT — Cetak ASN Terbaik | Tryout CAT BKN 2026/2027',
      description:
        'Tryout CAT BKN 2026/2027 CPNS, PPPK Guru, Nakes, Teknis, UKOM Nakes CBT & Kedinasan dengan uji coba 10 soal diagnostik dan evaluasi passing grade otomatis.',
      canonicalUrl: buildCanonicalUrl('/', origin),
      ogType: 'website',
      jsonLd: buildHomeJsonLd(catalog?.salesPackages, catalog?.faqItems, origin),
      bodyHtml: renderHomeSsrBody(dataset, catalog?.salesPackages, catalog?.faqItems)
    });
  }

  if (lowerNormPath === '/uji-coba') {
    const baseHtml = await loadBaseHtml();
    const canonicalUrl = buildCanonicalUrl('/uji-coba', origin);
    const title = 'Uji Coba CAT BKN Gratis — Diagnostik 10 Soal | CAT — Cetak ASN Terbaik';
    const description =
      'Coba simulasi CAT BKN 2026/2027 gratis 10 soal diagnostik untuk SKD CPNS, PPPK Guru, Nakes, dan Teknis lengkap dengan evaluasi passing grade otomatis serta pembahasan audio.';
    const jsonLd: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: title,
          url: canonicalUrl,
          description,
          inLanguage: 'id-ID',
          isPartOf: {
            '@type': 'WebSite',
            name: 'CAT — Cetak ASN Terbaik',
            url: buildCanonicalUrl('/', origin)
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Beranda',
              item: buildCanonicalUrl('/', origin)
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Uji Coba Gratis',
              item: canonicalUrl
            }
          ]
        }
      ]
    };
    const bodyHtml = [
      '<article class="seo-ssr-article">',
      '<nav aria-label="Breadcrumb"><a href="/">Beranda</a> &rsaquo; <span>Uji Coba Gratis</span></nav>',
      '<h1>Uji Coba CAT BKN Gratis 2026/2027 — Diagnostik 10 Soal</h1>',
      `<p>${escapeHtml(description)}</p>`,
      '<section><h2>Pilihan Jalur Uji Coba Diagnostik</h2><ul>',
      '<li><strong>SKD CPNS 2027</strong> — TWK, TIU &amp; TKP (Simulasi BKN)</li>',
      '<li><strong>PPPK Guru 2027</strong> — Kompetensi Teknis Guru, Manajerial, Sosiokultural &amp; Wawancara</li>',
      '<li><strong>PPPK &amp; CPNS Nakes 2027</strong> — Uji Klinis Tenaga Kesehatan &amp; Kompetensi ASN</li>',
      '<li><strong>PPPK Teknis &amp; Non-Guru 2027</strong> — Kompetensi Teknis Umum, Manajerial &amp; Wawancara</li>',
      '</ul></section>',
      '<p>Jelajahi juga <a href="/paket">Daftar 6 Paket Tryout</a>, <a href="/kisi-kisi">Kisi-Kisi CAT BKN 2027</a>, dan <a href="/soal">Bank Soal Publik</a>.</p>',
      '</article>'
    ].join('');
    return buildHtmlSeoResponse(baseHtml, {
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      jsonLd,
      bodyHtml
    });
  }

  if (lowerNormPath === '/kisi-kisi') {
    const [baseHtml, summary] = await Promise.all([loadBaseHtml(), fetchSeoSummary(env)]);
    const dataset = buildEmptyMergedFromSummary(summary);
    const rendered = renderKisiKisiHubSsrBody(dataset);
    const hydration = buildHydrationPayloadForRoute('/kisi-kisi', url.searchParams, dataset);
    return buildHtmlSeoResponse(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: buildCanonicalUrl('/kisi-kisi', origin),
      ogType: 'website',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html,
      hydrationData: hydration.payload
    });
  }

  if (lowerNormPath === '/paket') {
    const [baseHtml, summary, catalog] = await Promise.all([
      loadBaseHtml(),
      fetchSeoSummary(env),
      fetchRemotePublicCatalog(env)
    ]);
    const dataset = buildEmptyMergedFromSummary(summary);
    const rendered = renderPaketHubSsrBody(dataset, catalog?.salesPackages);
    const hydration = buildHydrationPayloadForRoute('/paket', url.searchParams, dataset);
    return buildHtmlSeoResponse(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: buildCanonicalUrl('/paket', origin),
      ogType: 'website',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html,
      hydrationData: hydration.payload
    });
  }

  if (lowerNormPath === '/soal') {
    const [baseHtml, summary] = await Promise.all([loadBaseHtml(), fetchSeoSummary(env)]);
    const dataset = buildEmptyMergedFromSummary(summary);
    const rendered = renderSoalHubSsrBody(dataset);
    const hydration = buildHydrationPayloadForRoute('/soal', url.searchParams, dataset);
    return buildHtmlSeoResponse(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: buildCanonicalUrl('/soal', origin),
      ogType: 'website',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html,
      hydrationData: hydration.payload
    });
  }

  const paketMatch = /^\/paket\/([^/]+)$/i.exec(lowerNormPath);
  if (paketMatch) {
    const meta = getPackageRouteBySlug(paketMatch[1]);
    if (!meta) {
      const baseHtml = await loadBaseHtml();
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }
      });
    }
    const pillar = getPillarBySlug(meta.bidangSlug)!;
    const [baseHtml, summary, sampleSlice, catalog] = await Promise.all([
      loadBaseHtml(),
      fetchSeoSummary(env),
      fetchSeoSitemapSlice(env, pillar.slug, 6, 0),
      fetchRemotePublicCatalog(env)
    ]);
    const dataset = buildEmptyMergedFromSummary(summary);
    dataset.byBidang[pillar.slug] = sampleSlice.items.map(thinItemToPublicSeoPlaceholder);
    const rendered = renderPackageSsrBody(paketMatch[1], dataset, catalog?.salesPackages);
    if (!rendered) {
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }
      });
    }
    const hydrationPayload: PublicSeoHydrationPayload = {
      kind: 'paket',
      path: `/paket/${meta.slug}`,
      slug: meta.slug,
      totalForPillar: summary.countsByBidang[pillar.slug] || sampleSlice.items.length,
      sampleItems: sampleSlice.items.map(q => ({
        code: q.code,
        bidangSlug: pillar.slug,
        topic: q.topic,
        category: q.category,
        regulationRef: q.regulationRef,
        isFreeSample: q.isFreeSample
      }))
    };
    return buildHtmlSeoResponse(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: buildCanonicalUrl(lowerNormPath, origin),
      ogType: 'website',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html,
      hydrationData: hydrationPayload
    });
  }

  const pillarMatch = /^\/kisi-kisi\/([^/]+)$/i.exec(lowerNormPath);
  if (pillarMatch) {
    const pillar = getPillarBySlug(pillarMatch[1]);
    if (!pillar) {
      const baseHtml = await loadBaseHtml();
      return new Response(renderNotFoundHtml(baseHtml, normPath), {
        status: 404,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }
      });
    }
    const pageParam = Number(url.searchParams.get('page') || '1') || 1;
    const [baseHtml, summary] = await Promise.all([loadBaseHtml(), fetchSeoSummary(env)]);
    const total = summary.countsByBidang[pillar.slug] || 0;
    const totalPages = Math.max(1, Math.ceil(total / SEO_QUESTIONS_PER_PAGE));
    const safePage = Math.max(1, Math.min(totalPages, Math.floor(pageParam)));
    const start = (safePage - 1) * SEO_QUESTIONS_PER_PAGE;
    const slice = await fetchSeoSitemapSlice(env, pillar.slug, SEO_QUESTIONS_PER_PAGE, start);
    const rendered = buildPillarSsrFromSlice(pillar, summary, slice.items, safePage, origin);
    return buildHtmlSeoResponse(baseHtml, {
      title: rendered.title,
      description: rendered.description,
      canonicalUrl: `${origin}${rendered.canonicalPath}`,
      ogType: 'article',
      jsonLd: rendered.jsonLd,
      bodyHtml: rendered.html,
      prevUrl: rendered.prevUrl,
      nextUrl: rendered.nextUrl,
      hydrationData: rendered.hydrationPayload
    });
  }

  // 8. Catch-all real HTTP 404 (Anti-Soft-404: never redirect to / and never return 200)
  const baseHtml = await loadBaseHtml();
  return new Response(renderNotFoundHtml(baseHtml, normPath), {
    status: 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': HTML_SEO_CACHE_HEADER
    }
  });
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
