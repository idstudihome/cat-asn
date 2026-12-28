// @vitest-environment node
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  HTML_NO_STORE_CACHE_HEADER,
  SEO_PACKAGE_ROUTES,
  SEO_PILLAR_ROUTES,
  SEO_SITE_ORIGIN,
  SEO_STATIC_CORE_PAGE_COUNT,
  SSR_SEO_DATA_SCRIPT_ID,
  WEBSUB_HUB_URL,
  buildAtomFeedXml,
  buildDomainQuestionsSitemapXml,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildPagesSitemapXml,
  buildQuestionJsonLd,
  buildRobotsTxt,
  buildSitemapIndexXml,
  resolveEffectiveBidangSlug,
  sanitizeQuestionForPublicSeo,
  serializeSafeJsonForScript,
  stripTrailingUjiLive
} from '../src/engine/seoCatalog';
import { buildPublicQuestionIndex } from '../src/engine/publicQuestionIndex';
import {
  PUBLIC_CATALOG_SSE_PATH,
  isPublicSeoStaticPath,
  shouldOpenPublicCatalogEventSource
} from '../src/engine/publicCatalogSync';
import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_FALLBACK_ENDPOINT,
  INDEXNOW_WAVE_SIZE,
  buildDeltaUrlsForQuestions,
  resetAutoIndexMemoryState,
  runAutoIndexPush,
  validateAllowlistedSeoUrl
} from '../functions/_lib/autoIndexEngine';
import {
  buildHydrationPayloadForRoute,
  collectAuditPaywallReport,
  handleSeoEdgeRequest,
  loadSeoDataset,
  paginateSupabaseRows,
  renderQuestionSsrBody,
  resolvePublicSeoPageResponse
} from '../functions/_lib/seoEdge';
import {
  onRequestGet as seoAdminGet,
  onRequestPost as seoAdminPost
} from '../functions/api/seo-admin';
import { onRequestGet as publicSeoPageGet } from '../functions/api/public-seo-page';
import { onRequest as pagesMiddlewareOnRequest } from '../functions/_middleware';

describe('SEO, GEO & Full Auto-Indexing Push', () => {
  beforeEach(() => {
    resetAutoIndexMemoryState();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('strictly strips paid question secrets from public SEO objects, HTML SSR, and JSON-LD', async () => {
    const rawPaid = {
      code: 'SECRET-PAID-999',
      category: 'TWK',
      topic: 'Integritas Konstitusi',
      regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
      stem: 'Seorang ASN menemukan indikasi gratifikasi pada proyek pengadaan. Langkah tepat sesuai kode etik adalah?',
      answerKey: 'D',
      explanation: 'RAHASIA_PEMBAHASAN_BERBAYAR_XYZ',
      tip: 'RAHASIA_TIP_CEPAT_XYZ',
      options: [
        { id: 'A', text: 'Mengabaikan temuan tersebut', score: 0, reason: 'ALASAN_RAHASIA_A' },
        { id: 'B', text: 'Menunggu perintah atasan', score: 0, reason: 'ALASAN_RAHASIA_B' },
        { id: 'C', text: 'Membahasnya di media sosial', score: 0, reason: 'ALASAN_RAHASIA_C' },
        { id: 'D', text: 'Melaporkan melalui saluran UPG resmi', score: 5, reason: 'ALASAN_RAHASIA_D' },
        { id: 'E', text: 'Menerima lalu menyumbangkan', score: 0, reason: 'ALASAN_RAHASIA_E' }
      ]
    };

    const sanitizedPaid = sanitizeQuestionForPublicSeo(rawPaid, 'skd-cpns', false);
    expect(sanitizedPaid.answerKey).toBeUndefined();
    expect(sanitizedPaid.optionScores).toBeUndefined();
    expect(sanitizedPaid.explanation).toBeUndefined();
    expect(sanitizedPaid.tip).toBeUndefined();
    const serializedPaid = JSON.stringify(sanitizedPaid);
    expect(serializedPaid).not.toContain('RAHASIA_PEMBAHASAN_BERBAYAR_XYZ');
    expect(serializedPaid).not.toContain('RAHASIA_TIP_CEPAT_XYZ');
    expect(serializedPaid).not.toContain('ALASAN_RAHASIA_D');
    expect(serializedPaid).not.toContain('"score"');
    expect(serializedPaid).not.toContain('"reason"');

    const dataset = await loadSeoDataset({});
    const audit = collectAuditPaywallReport(dataset);
    expect(audit.totalChecked).toBeGreaterThanOrEqual(2117);
    expect(audit.leaksFound).toBe(0);
    expect(audit.paidCount).toBeGreaterThan(2000);
    expect(audit.freeSampleCount).toBeGreaterThan(0);

    // Inspect an actual paid question via SSR HTML + JSON-LD
    const paidSample = dataset.byBidang['skd-cpns'].find(q => !q.isFreeSample);
    expect(paidSample).toBeTruthy();
    const paidRendered = renderQuestionSsrBody('skd-cpns', paidSample!.code, dataset);
    expect(paidRendered).toBeTruthy();
    expect(paidRendered!.isFreeSample).toBe(false);
    expect(paidRendered!.html).toContain('paywall-locked-explanation');
    expect(paidRendered!.html).toContain('data-nosnippet');
    const paidJsonLdStr = JSON.stringify(paidRendered!.jsonLd);
    expect(paidJsonLdStr).toContain('"isAccessibleForFree":false');
    expect(paidJsonLdStr).toContain('.paywall-locked-explanation');
    expect(paidJsonLdStr).not.toContain('acceptedAnswer');
    expect(paidJsonLdStr).not.toContain('optionScores');
    expect(paidJsonLdStr).not.toContain('answerKey');

    // Inspect a free sample question: must expose Quiz -> Question -> acceptedAnswer
    const freeSample = dataset.byBidang['skd-cpns'].find(q => q.isFreeSample);
    expect(freeSample).toBeTruthy();
    const freeJsonLd = buildQuestionJsonLd(freeSample!, SEO_PILLAR_ROUTES[0]);
    const freeJsonLdStr = JSON.stringify(freeJsonLd);
    expect(freeJsonLdStr).toContain('"@type":"Quiz"');
    expect(freeJsonLdStr).toContain('"@type":"Question"');
    expect(freeJsonLdStr).toContain('"acceptedAnswer"');
  });

  it('batches 180-question upload into 1 IndexNow POST + 1 WebSub POST, enforces allowlist, cooldown, and 429 Retry-After', async () => {
    const calls: Array<{ url: string; method: string; body: string }> = [];
    const mockFetch: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      calls.push({
        url,
        method: init?.method || 'GET',
        body: typeof init?.body === 'string' ? init.body : ''
      });
      if (url === INDEXNOW_ENDPOINT) {
        return new Response(null, { status: 202 });
      }
      if (url === WEBSUB_HUB_URL) {
        return new Response(null, { status: 204 });
      }
      return new Response('unexpected', { status: 404 });
    };

    const batchQuestions = Array.from({ length: 180 }, (_, idx) => ({
      code: `BULK-${String(idx + 1).padStart(3, '0')}`,
      packageCode: 'PKG-01',
      domainId: 'CPNS_UMUM'
    }));
    const deltaUrls = buildDeltaUrlsForQuestions(batchQuestions, SEO_SITE_ORIGIN);
    // 180 soal + / + /kisi-kisi/skd-cpns + /paket/skd-cpns-2027 = 183 unique URLs
    expect(deltaUrls.length).toBe(183);

    // Inject disallowed URLs to prove strict allowlist rejection
    const mixedUrls = [
      ...deltaUrls,
      `${SEO_SITE_ORIGIN}/admin`,
      `${SEO_SITE_ORIGIN}/admin/seo`,
      `${SEO_SITE_ORIGIN}/member/dashboard`,
      `${SEO_SITE_ORIGIN}/api/cat-api`,
      `${SEO_SITE_ORIGIN}/kisi-kisi/skd-cpns?token=abc`,
      `https://evil.example.com/soal/skd-cpns/X1`,
      `http://cat.studihome.id/soal/skd-cpns/X2`
    ];
    expect(validateAllowlistedSeoUrl(`${SEO_SITE_ORIGIN}/admin`)).toBeNull();
    expect(validateAllowlistedSeoUrl(`${SEO_SITE_ORIGIN}/api/secret`)).toBeNull();
    expect(validateAllowlistedSeoUrl(`${SEO_SITE_ORIGIN}/kisi-kisi/skd-cpns?page=2`)).toBeNull();

    const t0 = 1_766_650_000_000;
    const res1 = await runAutoIndexPush({
      rawUrls: mixedUrls,
      trigger: 'Auto: Unggah XLS (180 soal)',
      env: { INDEXNOW_KEY: 'test-server-only-key', SITE_URL: SEO_SITE_ORIGIN },
      fetchImpl: mockFetch,
      nowMs: t0
    });

    expect(res1.ok).toBe(true);
    expect(res1.indexNowRequests).toBe(1);
    expect(res1.webSubRequests).toBe(1);
    expect(res1.sentCount).toBe(183);
    expect(res1.rejectedCount).toBe(7);
    expect(res1.indexNowStatus).toBe(202);
    expect(res1.webSubStatus).toBe(204);
    expect(calls.filter(c => c.url === INDEXNOW_ENDPOINT).length).toBe(1);
    expect(calls.filter(c => c.url === WEBSUB_HUB_URL).length).toBe(1);
    const indexNowBody = JSON.parse(calls[0].body);
    expect(indexNowBody.urlList.length).toBe(183);
    expect(indexNowBody.keyLocation).toBe(`${SEO_SITE_ORIGIN}/indexnow-key.txt`);

    // Second push within 10 minutes must skip all 183 URLs due to cooldown
    const res2 = await runAutoIndexPush({
      rawUrls: deltaUrls,
      trigger: 'Auto: Edit Soal Ulang',
      env: { INDEXNOW_KEY: 'test-server-only-key', SITE_URL: SEO_SITE_ORIGIN },
      fetchImpl: mockFetch,
      nowMs: t0 + 60_000
    });
    expect(res2.indexNowRequests).toBe(0);
    expect(res2.skippedCooldownCount).toBe(183);
    expect(res2.sentCount).toBe(0);

    // HTTP 429 + Retry-After handling
    resetAutoIndexMemoryState();
    const rateLimitedFetch: typeof fetch = async () =>
      new Response('Too Many Requests', {
        status: 429,
        headers: { 'retry-after': '120' }
      });
    const res429 = await runAutoIndexPush({
      rawUrls: [`${SEO_SITE_ORIGIN}/soal/skd-cpns/NEW-429`],
      trigger: 'Test 429',
      env: { INDEXNOW_KEY: 'test-server-only-key', SITE_URL: SEO_SITE_ORIGIN },
      fetchImpl: rateLimitedFetch,
      nowMs: t0,
      publishWebSub: false
    });
    expect(res429.indexNowStatus).toBe(429);
    expect(res429.sentCount).toBe(0);

    let calledDuringBackoff = false;
    const resBackoff = await runAutoIndexPush({
      rawUrls: [`${SEO_SITE_ORIGIN}/soal/skd-cpns/NEW-430`],
      trigger: 'Test Backoff',
      env: { INDEXNOW_KEY: 'test-server-only-key', SITE_URL: SEO_SITE_ORIGIN },
      fetchImpl: async () => {
        calledDuringBackoff = true;
        return new Response(null, { status: 202 });
      },
      nowMs: t0 + 30_000,
      publishWebSub: false
    });
    expect(calledDuringBackoff).toBe(false);
    expect(resBackoff.indexNowRequests).toBe(0);
  });

  it('paginates Supabase >1,000 rows without truncation and builds valid sitemap index, Atom feed, robots.txt, and llms*.txt', async () => {
    const ranges: Array<[number, number]> = [];
    const totalMock = 2350;
    const rows = await paginateSupabaseRows(async (from, to) => {
      ranges.push([from, to]);
      const count = Math.max(0, Math.min(to - from + 1, totalMock - from));
      return Array.from({ length: count }, (_, i) => ({ id: from + i + 1 }));
    }, 1000);
    expect(rows.length).toBe(2350);
    expect(ranges).toEqual([
      [0, 999],
      [1000, 1999],
      [2000, 2999]
    ]);

    const idx = buildPublicQuestionIndex();
    expect(idx.totalUnique).toBeGreaterThanOrEqual(2117);

    const robots = buildRobotsTxt(SEO_SITE_ORIGIN);
    expect(robots).toContain('User-agent: Googlebot');
    expect(robots).toContain('User-agent: OAI-SearchBot');
    expect(robots).toContain('User-agent: Claude-SearchBot');
    expect(robots).toContain('User-agent: PerplexityBot');
    expect(robots).toContain('Disallow: /admin');
    expect(robots).toContain(`Sitemap: ${SEO_SITE_ORIGIN}/sitemap.xml`);
    expect(robots).toContain(`Sitemap: ${SEO_SITE_ORIGIN}/feed-soal.xml`);

    const sitemapIndex = buildSitemapIndexXml(new Date().toISOString(), SEO_SITE_ORIGIN);
    expect(sitemapIndex).toContain('/sitemap-hub.xml');
    let totalQuestionLocs = 0;
    for (const pillar of SEO_PILLAR_ROUTES) {
      expect(sitemapIndex).toContain(`/sitemap-soal-${pillar.slug}.xml`);
      const xml = buildDomainQuestionsSitemapXml(
        pillar.slug,
        idx.sitemapEntriesByBidang[pillar.slug],
        SEO_SITE_ORIGIN
      );
      totalQuestionLocs += (xml.match(/<loc>/g) || []).length;
    }
    expect(totalQuestionLocs).toBe(idx.totalUnique);

    const pagesXml = buildPagesSitemapXml(new Date().toISOString(), SEO_SITE_ORIGIN);
    expect((pagesXml.match(/<loc>/g) || []).length).toBe(SEO_STATIC_CORE_PAGE_COUNT);
    expect(pagesXml).toContain(`${SEO_SITE_ORIGIN}/kisi-kisi</loc>`);
    expect(pagesXml).toContain(`${SEO_SITE_ORIGIN}/paket</loc>`);
    expect(pagesXml).toContain(`${SEO_SITE_ORIGIN}/soal</loc>`);

    const atom = buildAtomFeedXml(idx.feedEntries, new Date().toISOString(), SEO_SITE_ORIGIN);
    expect(atom).toContain('<feed xmlns="http://www.w3.org/2005/Atom">');
    expect(atom).toContain(`<link rel="hub" href="${WEBSUB_HUB_URL}"/>`);
    expect(atom).toContain('<entry>');
    expect(atom).not.toContain('optionScores');
    expect(atom).not.toContain('answerKey');
    expect(atom).not.toContain('Kunci Sampel Gratis');

    const llms = buildLlmsTxt({
      totalUniqueQuestions: idx.totalUnique,
      countsByBidang: idx.countsByBidang,
      freeSamples: idx.freeSamples
    });
    expect(llms).toContain('Peraturan BKN No. 5 Tahun 2024');
    expect(llms).toContain('/sitemap.xml');
    expect(llms).toContain('/feed-soal.xml');

    const llmsFull = buildLlmsFullTxt({
      totalUniqueQuestions: idx.totalUnique,
      countsByBidang: idx.countsByBidang,
      freeSamples: idx.freeSamples
    });
    expect(llmsFull).toContain('Sampel Soal Gratis Terkurasi');
    expect(llmsFull.split('### ').length - 1).toBeLessThanOrEqual(60);

    // True HTTP 404 for unknown question & package slugs
    const res404 = await handleSeoEdgeRequest(
      new Request(`${SEO_SITE_ORIGIN}/soal/skd-cpns/TIDAK-ADA-999`),
      { SITE_URL: SEO_SITE_ORIGIN },
      async () => '<!doctype html><html lang="id"><head></head><body><div id="root"></div></body></html>'
    );
    expect(res404?.status).toBe(404);
    expect(res404?.headers.get('X-Robots-Tag')).toContain('noindex');
  });

  it('cleans up snippet noise: removes "Uji Live" and keeps track codes strictly inside data-track', () => {
    expect(stripTrailingUjiLive('SKD CPNS 2027 Uji Live')).toBe('SKD CPNS 2027');
    expect(stripTrailingUjiLive('SKD CPNS 2027')).toBe('SKD CPNS 2027');

    const catalogPath = path.resolve(process.cwd(), '.data', 'public-catalog.json');
    if (existsSync(catalogPath)) {
      const raw = readFileSync(catalogPath, 'utf8');
      expect(raw).not.toMatch(/Uji Live/i);
    }

    const showcaseSrc = readFileSync(
      path.resolve(process.cwd(), 'src', 'components', 'PackageShowcase.tsx'),
      'utf8'
    );
    expect(showcaseSrc).toContain('data-track={demoTrack}');
    expect(showcaseSrc).not.toContain('className="sr-only">{demoTrack}');
  });

  it('verifies admin Bearer JWT without service role key, reads live cat_public_seo_questions without Range header, and returns diagnostic status codes', async () => {
    const supabaseUrl = 'https://mockproj.supabase.co';
    const anonKey = 'mock-anon-key';
    const env = {
      CF_PAGES: '1',
      ALLOWED_ORIGINS: SEO_SITE_ORIGIN,
      SITE_URL: SEO_SITE_ORIGIN,
      VITE_SUPABASE_URL: supabaseUrl,
      VITE_SUPABASE_ANON_KEY: anonKey,
      INDEXNOW_KEY: 'mock-indexnow-key'
    };

    const recordedCalls: Array<{ url: string; headers: Record<string, string> }> = [];
    const buildHeadersRecord = (h?: HeadersInit): Record<string, string> => {
      const out: Record<string, string> = {};
      if (!h) return out;
      if (h instanceof Headers) {
        h.forEach((v, k) => {
          out[k.toLowerCase()] = v;
        });
      } else if (Array.isArray(h)) {
        for (const [k, v] of h) out[k.toLowerCase()] = v;
      } else {
        for (const [k, v] of Object.entries(h)) out[k.toLowerCase()] = String(v);
      }
      return out;
    };

    const liveRows = [
      {
        code: 'LIVE-FREE-01',
        bidang_slug: 'skd-cpns',
        category: 'TWK',
        topic: 'Pancasila Sila Pertama',
        regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
        stem: 'Makna sila pertama Pancasila dalam tata kelola pelayanan publik adalah?',
        options: [
          { id: 'A', text: 'Menjamin kebebasan beragama dan toleransi' },
          { id: 'B', text: 'Mengutamakan golongan tertentu' }
        ],
        answerKey: 'A',
        explanation: 'Pembahasan sampel gratis.',
        is_free_sample: true
      },
      {
        code: 'LIVE-PAID-01',
        bidang_slug: 'ukom-nakes',
        category: 'KEPERAWATAN',
        topic: 'High-Alert Medication',
        regulationRef: 'Blueprint UKOM 180 Soal',
        stem: 'Tindakan paling aman sebelum memberikan obat kategori high-alert adalah?',
        options: [
          { id: 'A', text: 'Verifikasi ganda independen oleh dua perawat' },
          { id: 'B', text: 'Memberikan langsung tanpa label' }
        ],
        is_free_sample: false
      }
    ];

    let indexNowReturnStatus = 202;
    let roleToReturn = 'participant';
    let enabledToReturn = true;

    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      const hdrs = buildHeadersRecord(init?.headers);
      recordedCalls.push({ url, headers: hdrs });

      if (url === `${supabaseUrl}/auth/v1/user`) {
        if (hdrs.authorization === 'Bearer valid-jwt') {
          return new Response(JSON.stringify({ id: 'u-1', email: 'owner@studihome.id' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }
        return new Response(JSON.stringify({ message: 'Invalid JWT' }), { status: 401 });
      }
      if (url === `${supabaseUrl}/functions/v1/cat-api`) {
        return new Response(
          JSON.stringify({
            data: { role: roleToReturn, enabled: enabledToReturn, email: 'owner@studihome.id' }
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (url === `${supabaseUrl}/rest/v1/rpc/cat_public_seo_questions`) {
        // Ensure PostgREST Range header is NEVER sent for scalar jsonb RPC
        expect(hdrs.range).toBeUndefined();
        const bodyObj = JSON.parse(String(init?.body || '{}')) as { p_offset?: number };
        const pageData = (bodyObj.p_offset || 0) === 0 ? liveRows : [];
        return new Response(JSON.stringify(pageData), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (url === `${supabaseUrl}/rest/v1/rpc/cat_public_seo_summary`) {
        return new Response(
          JSON.stringify({
            total_questions: liveRows.length,
            counts_by_bidang: {
              'skd-cpns': 1,
              'pppk-guru': 0,
              'cpns-pppk-nakes': 0,
              'pppk-teknis': 0,
              'ukom-nakes': 1,
              'sekolah-kedinasan': 0
            },
            free_samples: [liveRows[0]],
            latest_updated_at: '2026-12-01T00:00:00.000Z'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (url === `${supabaseUrl}/rest/v1/rpc/cat_public_seo_sitemap_slice`) {
        const bodyObj = JSON.parse(String(init?.body || '{}')) as { p_track?: string | null; p_offset?: number };
        if ((bodyObj.p_offset || 0) > 0) {
          return new Response(JSON.stringify([]), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        const filtered = liveRows.filter(r => !bodyObj.p_track || r.bidang_slug === bodyObj.p_track);
        return new Response(
          JSON.stringify(
            filtered.map(r => ({
              code: r.code,
              bidang_slug: r.bidang_slug,
              category: r.category,
              topic: r.topic,
              is_free_sample: r.is_free_sample,
              updated_at: '2026-12-01T00:00:00.000Z'
            }))
          ),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (url.startsWith(`${supabaseUrl}/rest/v1/cat_seo_auto_index_logs`)) {
        // Simulate optional log table not yet created — must never break API with 500
        return new Response(JSON.stringify({ message: 'relation does not exist' }), { status: 404 });
      }
      if (url === INDEXNOW_ENDPOINT) {
        return indexNowReturnStatus === 429
          ? new Response('Too Many Requests', { status: 429, headers: { 'retry-after': '180' } })
          : new Response(null, { status: indexNowReturnStatus });
      }
      if (url === WEBSUB_HUB_URL) {
        return new Response(null, { status: 204 });
      }
      return new Response('not mocked', { status: 404 });
    });

    const mkPost = (body: Record<string, unknown>, auth?: string) =>
      new Request(`${SEO_SITE_ORIGIN}/api/seo-admin`, {
        method: 'POST',
        headers: {
          Origin: SEO_SITE_ORIGIN,
          Host: 'cat.studihome.id',
          'Content-Type': 'application/json',
          ...(auth ? { Authorization: auth } : {})
        },
        body: JSON.stringify(body)
      });

    // 1. Missing Bearer token -> 401 with specific diagnostic message
    const res401 = await seoAdminPost({ request: mkPost({ action: 'audit_paywall' }), env });
    expect(res401.status).toBe(401);
    const body401 = (await res401.json()) as { message: string };
    expect(body401.message).toContain('401');

    // 2. Non-admin role -> 403 with specific diagnostic message
    roleToReturn = 'participant';
    const res403 = await seoAdminPost({
      request: mkPost({ action: 'audit_paywall' }, 'Bearer valid-jwt'),
      env
    });
    expect(res403.status).toBe(403);
    const body403 = (await res403.json()) as { message: string };
    expect(body403.message).toMatch(/owner/i);

    // 2b. Staff admin role (enabled) -> 403 Owner-only
    roleToReturn = 'admin';
    enabledToReturn = true;
    const resAdmin403 = await seoAdminPost({
      request: mkPost({ action: 'audit_paywall' }, 'Bearer valid-jwt'),
      env
    });
    expect(resAdmin403.status).toBe(403);

    // 3. Disabled owner -> 403
    roleToReturn = 'owner';
    enabledToReturn = false;
    const resDisabled = await seoAdminPost({
      request: mkPost({ action: 'audit_paywall' }, 'Bearer valid-jwt'),
      env
    });
    expect(resDisabled.status).toBe(403);

    // 4. Active owner (exact cat-api flat shape: data.role + data.enabled) -> GET status returns supabase_live
    roleToReturn = 'owner';
    enabledToReturn = true;
    const resGet = await seoAdminGet({
      request: new Request(`${SEO_SITE_ORIGIN}/api/seo-admin`, {
        method: 'GET',
        headers: { Host: 'cat.studihome.id', Authorization: 'Bearer valid-jwt' }
      }),
      env
    });
    expect(resGet.status).toBe(200);
    const statusJson = (await resGet.json()) as {
      ok: boolean;
      source: string;
      totalQuestionUrls: number;
    };
    expect(statusJson.ok).toBe(true);
    expect(statusJson.source).toBe('supabase_live');
    expect(statusJson.totalQuestionUrls).toBe(2);

    // 5. Audit Paywall & Meta -> 200 OK with enriched JSON-LD & canonical validation
    const resAudit = await seoAdminPost({
      request: mkPost({ action: 'audit_paywall' }, 'Bearer valid-jwt'),
      env
    });
    expect(resAudit.status).toBe(200);
    const auditJson = (await resAudit.json()) as {
      ok: boolean;
      source: string;
      report: {
        totalChecked: number;
        leaksFound: number;
        jsonLdValid: boolean;
        canonicalValid: boolean;
        source: string;
      };
    };
    expect(auditJson.ok).toBe(true);
    expect(auditJson.source).toBe('supabase_live');
    expect(auditJson.report.totalChecked).toBe(2);
    expect(auditJson.report.leaksFound).toBe(0);
    expect(auditJson.report.jsonLdValid).toBe(true);
    expect(auditJson.report.canonicalValid).toBe(true);

    // 6. Initial Push -> 200 OK (IndexNow + WebSub called even though log table returned 404)
    const resPushOk = await seoAdminPost({
      request: mkPost({ action: 'push_all' }, 'Bearer valid-jwt'),
      env
    });
    expect(resPushOk.status).toBe(200);
    const pushOkJson = (await resPushOk.json()) as {
      ok: boolean;
      result: { indexNowStatus: number; webSubStatus: number };
    };
    expect(pushOkJson.ok).toBe(true);
    expect(pushOkJson.result.indexNowStatus).toBe(202);
    expect(pushOkJson.result.webSubStatus).toBe(204);
    expect(recordedCalls.some(c => c.url === INDEXNOW_ENDPOINT)).toBe(true);
    expect(recordedCalls.some(c => c.url === WEBSUB_HUB_URL)).toBe(true);

    // 7. IndexNow HTTP 429 -> surfaces exact 429 status & Retry-After message
    indexNowReturnStatus = 429;
    const resPush429 = await seoAdminPost({
      request: mkPost({ action: 'push_all' }, 'Bearer valid-jwt'),
      env
    });
    expect(resPush429.status).toBe(429);
    const push429Json = (await resPush429.json()) as { message: string; retryAfterSeconds: number };
    expect(push429Json.retryAfterSeconds).toBe(180);
    expect(push429Json.message).toContain('180');
  });

  it('maps UKOM* to ukom-nakes and KED* to sekolah-kedinasan across SQL RPC & Edge SSR with 10 free samples per bidang (60 total) and zero leak on paid rows', async () => {
    expect(
      resolveEffectiveBidangSlug({
        code: 'UKOM27-CBT-001',
        bidangSlug: 'cpns-pppk-nakes',
        packageCode: 'PKG-03'
      })
    ).toBe('ukom-nakes');
    expect(
      resolveEffectiveBidangSlug({
        code: 'ukom-ners-015',
        bidangSlug: 'skd-cpns'
      })
    ).toBe('ukom-nakes');
    expect(
      resolveEffectiveBidangSlug({
        code: 'KED27-SKD-001',
        bidangSlug: 'skd-cpns',
        packageCode: 'PKG-01'
      })
    ).toBe('sekolah-kedinasan');
    expect(
      resolveEffectiveBidangSlug({
        code: 'ked27-tkp-009',
        bidangSlug: 'pppk-teknis'
      })
    ).toBe('sekolah-kedinasan');

    // Verify SQL migration enforces UKOM*/KED* mapping, ROW_NUMBER() <= 10, and NULL stripping for paid rows
    const sqlSrc = readFileSync(
      path.resolve(process.cwd(), 'install', 'sql', '19-public-seo-and-auto-index.sql'),
      'utf8'
    );
    expect(sqlSrc).toContain("upper(q.code) like 'UKOM%' then 'UKOM_NAKES'");
    expect(sqlSrc).toContain("upper(q.code) like 'KED%' then 'SEKOLAH_KEDINASAN'");
    expect(sqlSrc).toMatch(/row_number\(\)\s+over\s*\(\s*partition by c\.effective_track/i);
    expect(sqlSrc).toContain('(r.sample_rn <= 10) as is_free_sample');
    expect(sqlSrc).toContain("'answer_key',");
    expect(sqlSrc).toContain('else null');

    // Simulate 6 bidang x 12 questions (10 free + 2 paid each = 60 free, 12 paid)
    const mockSupabaseUrl = 'https://mockseo.supabase.co';
    const specs: Array<{ prefix: string; rawSlug: string; expectedSlug: string }> = [
      { prefix: 'CPNS27', rawSlug: 'skd-cpns', expectedSlug: 'skd-cpns' },
      { prefix: 'GURU27', rawSlug: 'pppk-guru', expectedSlug: 'pppk-guru' },
      { prefix: 'NAKES27', rawSlug: 'cpns-pppk-nakes', expectedSlug: 'cpns-pppk-nakes' },
      { prefix: 'TEK27', rawSlug: 'pppk-teknis', expectedSlug: 'pppk-teknis' },
      // Deliberately pass wrong raw bidang_slug to prove prefix rule overrides it
      { prefix: 'UKOM27-CBT', rawSlug: 'cpns-pppk-nakes', expectedSlug: 'ukom-nakes' },
      { prefix: 'KED27-SKD', rawSlug: 'skd-cpns', expectedSlug: 'sekolah-kedinasan' }
    ];
    const simulatedRows = specs.flatMap(spec =>
      Array.from({ length: 12 }, (_, idx) => {
        const isFree = idx < 10;
        const code = `${spec.prefix}-${String(idx + 1).padStart(3, '0')}`;
        return {
          code,
          bidang_slug: spec.rawSlug,
          category: 'TWK',
          topic: `Topik ${code}`,
          regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
          stem: `Pertanyaan simulasi untuk kode ${code}?`,
          options: isFree
            ? [
                { id: 'A', text: 'Jawaban benar', score: 5 },
                { id: 'B', text: 'Jawaban pengecoh', score: 0 }
              ]
            : [
                { id: 'A', text: 'Jawaban A' },
                { id: 'B', text: 'Jawaban B' }
              ],
          answer_key: isFree ? 'A' : null,
          explanation: isFree ? `Pembahasan lengkap ${code}.` : null,
          tip: isFree ? `Trik cepat ${code}.` : null,
          is_free_sample: isFree
        };
      })
    );

    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url === `${mockSupabaseUrl}/rest/v1/rpc/cat_public_seo_questions`) {
        const body = JSON.parse(String(init?.body || '{}')) as { p_offset?: number };
        const page = (body.p_offset || 0) === 0 ? simulatedRows : [];
        return new Response(JSON.stringify(page), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      return new Response('unexpected', { status: 404 });
    });

    const dataset = await loadSeoDataset({
      SUPABASE_URL: mockSupabaseUrl,
      SUPABASE_ANON_KEY: 'mock-anon'
    });
    expect(dataset.source).toBe('supabase_live');
    expect(dataset.countsByBidang['ukom-nakes']).toBe(12);
    expect(dataset.countsByBidang['sekolah-kedinasan']).toBe(12);

    const audit = collectAuditPaywallReport(dataset, SEO_SITE_ORIGIN);
    expect(audit.totalChecked).toBe(72);
    expect(audit.freeSampleCount).toBe(60);
    expect(audit.paidCount).toBe(12);
    expect(audit.leaksFound).toBe(0);
    expect(audit.jsonLdValid).toBe(true);

    // Free sample UKOM27-CBT-001 -> open explanation, tip, Quiz/Question/acceptedAnswer
    const ukomFree = renderQuestionSsrBody('ukom-nakes', 'UKOM27-CBT-001', dataset);
    expect(ukomFree).toBeTruthy();
    expect(ukomFree!.isFreeSample).toBe(true);
    expect(ukomFree!.html).toContain('Sampel Gratis');
    expect(ukomFree!.html).toContain('Pembahasan lengkap UKOM27-CBT-001.');
    expect(ukomFree!.html).toContain('Trik cepat UKOM27-CBT-001.');
    expect(JSON.stringify(ukomFree!.jsonLd)).toContain('"acceptedAnswer"');
    expect(JSON.stringify(ukomFree!.jsonLd)).toContain('"suggestedAnswer"');

    // Paid KED27-SKD-011 -> locked paywall, zero leak, isAccessibleForFree: false
    const kedPaid = renderQuestionSsrBody('sekolah-kedinasan', 'KED27-SKD-011', dataset);
    expect(kedPaid).toBeTruthy();
    expect(kedPaid!.isFreeSample).toBe(false);
    expect(kedPaid!.html).toContain('paywall-locked-explanation');
    expect(kedPaid!.html).not.toContain('Pembahasan lengkap');
    expect(kedPaid!.html).not.toContain('Trik cepat');
    expect(JSON.stringify(kedPaid!.jsonLd)).toContain('"isAccessibleForFree":false');
    expect(JSON.stringify(kedPaid!.jsonLd)).not.toContain('acceptedAnswer');

    // llms-full.txt includes balanced 10 free samples per bidang (60 total)
    const llmsFull = buildLlmsFullTxt({
      totalUniqueQuestions: dataset.totalUnique,
      countsByBidang: dataset.countsByBidang,
      freeSamples: dataset.freeSamples
    });
    expect(llmsFull).toContain('## Sampel Gratis UKOM Nakes (10 Soal)');
    expect(llmsFull).toContain('## Sampel Gratis Kedinasan (10 Soal)');
    expect((llmsFull.match(/^### /gm) || []).length).toBe(60);
  });

  it('ships exact BrandLogoMark favicon assets in public/ and references them in index.html without removing verification meta tags', () => {
    const requiredAssets = [
      'favicon.svg',
      'favicon-48x48.png',
      'favicon-192x192.png',
      'apple-touch-icon.png',
      'favicon.ico'
    ];
    for (const file of requiredAssets) {
      expect(existsSync(path.resolve(process.cwd(), 'public', file))).toBe(true);
    }

    const brandLogoSrc = readFileSync(
      path.resolve(process.cwd(), 'src', 'components', 'BrandLogoMark.tsx'),
      'utf8'
    );
    const faviconSvg = readFileSync(
      path.resolve(process.cwd(), 'public', 'favicon.svg'),
      'utf8'
    );
    expect(faviconSvg).toContain('#0F294A');
    expect(faviconSvg).toContain('#F59E0B');
    expect(faviconSvg).toContain('M172.53 82.50A68 68 0 1 0 172.53 173.50L145.78 149.41A32 32 0 1 1 145.78 106.59Z');
    expect(brandLogoSrc).toContain('M172.53 82.50A68 68 0 1 0 172.53 173.50L145.78 149.41A32 32 0 1 1 145.78 106.59Z');

    const indexHtml = readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
    expect(indexHtml).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />');
    expect(indexHtml).toContain('<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png?v=2" />');
    expect(indexHtml).toContain('<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png?v=2" />');
    expect(indexHtml).toContain('<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2" />');
    expect(indexHtml).toContain('name="google-site-verification" content="vVqbxMHGrjPUrztfCFFVQJykqwTExiiaLiv0Rh1QN4g"');
    expect(indexHtml).toContain('name="msvalidate.01" content="AC216898037564F55B4542CA326E3535"');

    const robots = readFileSync(path.resolve(process.cwd(), 'public', 'robots.txt'), 'utf8');
    expect(robots).not.toMatch(/Disallow:\s*\/favicon/i);
    expect(robots).not.toMatch(/Disallow:\s*\/apple-touch-icon/i);
  });

  it('normalizes trailing slash & casing with single-hop 301, serves 3 hub pages (CollectionPage, 0 leak), and returns real 404 with noindex,nofollow', async () => {
    const baseTemplate = async () =>
      '<!doctype html><html lang="id"><head></head><body><div id="root"></div></body></html>';
    const env = { SITE_URL: SEO_SITE_ORIGIN };

    // 1. Trailing slash & uppercase normalization + keep valid ?page=N, drop utm junk
    const idx = buildPublicQuestionIndex();
    const skdSample = idx.byBidang['skd-cpns'][0];
    const ukomSeedSample = idx.byBidang['ukom-nakes'][0];
    expect(skdSample).toBeTruthy();
    expect(ukomSeedSample).toBeTruthy();

    const redirectCases: Array<[string, string]> = [
      ['/kisi-kisi/', `${SEO_SITE_ORIGIN}/kisi-kisi`],
      ['/paket/', `${SEO_SITE_ORIGIN}/paket`],
      ['/soal/', `${SEO_SITE_ORIGIN}/soal`],
      [
        '/Kisi-Kisi/SKD-CPNS/?page=2&utm_source=fb',
        `${SEO_SITE_ORIGIN}/kisi-kisi/skd-cpns?page=2`
      ],
      ['/soal/skd-cpns/', `${SEO_SITE_ORIGIN}/soal/skd-cpns`],
      [
        `/soal/cpns-pppk-nakes/${ukomSeedSample.code}`,
        `${SEO_SITE_ORIGIN}/soal/ukom-nakes/${ukomSeedSample.code}`
      ],
      [
        `/soal/skd-cpns/${skdSample.code.toLowerCase()}`,
        `${SEO_SITE_ORIGIN}/soal/skd-cpns/${skdSample.code}`
      ]
    ];

    for (const [inputPath, expectedLoc] of redirectCases) {
      const res = await handleSeoEdgeRequest(
        new Request(`${SEO_SITE_ORIGIN}${inputPath}`),
        env,
        baseTemplate
      );
      expect(res?.status, inputPath).toBe(301);
      expect(res?.headers.get('Location'), inputPath).toBe(expectedLoc);
    }

    // 1b. Live Supabase question moved bidang (UKOM27-CBT-001) -> single-hop 301
    const mockSupabaseUrl = 'https://mockukom301.supabase.co';
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url === `${mockSupabaseUrl}/rest/v1/rpc/cat_public_seo_question_by_code`) {
        return new Response(
          JSON.stringify({
            found: true,
            question: {
              code: 'UKOM27-CBT-001',
              bidang_slug: 'cpns-pppk-nakes',
              category: 'KEPERAWATAN',
              topic: 'Triage Gawat Darurat',
              stem: 'Pasien prioritas merah pada triase IGD?',
              options: [
                { id: 'A', text: 'Opsi A' },
                { id: 'B', text: 'Opsi B' }
              ],
              is_free_sample: false
            },
            prev: null,
            next: null,
            related: [],
            latest_updated_at: '2026-12-01T00:00:00.000Z'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response('unexpected', { status: 404 });
    });
    const movedUkomRes = await handleSeoEdgeRequest(
      new Request(`${SEO_SITE_ORIGIN}/soal/cpns-pppk-nakes/UKOM27-CBT-001`),
      { ...env, SUPABASE_URL: mockSupabaseUrl, SUPABASE_ANON_KEY: 'mock' },
      baseTemplate
    );
    expect(movedUkomRes?.status).toBe(301);
    expect(movedUkomRes?.headers.get('Location')).toBe(
      `${SEO_SITE_ORIGIN}/soal/ukom-nakes/UKOM27-CBT-001`
    );
    vi.unstubAllGlobals();

    // 2. Three parent hub directory pages -> HTTP 200 SSR + CollectionPage + ItemList + BreadcrumbList
    for (const hubPath of ['/kisi-kisi', '/paket', '/soal']) {
      const res = await handleSeoEdgeRequest(
        new Request(`${SEO_SITE_ORIGIN}${hubPath}`),
        env,
        baseTemplate
      );
      expect(res?.status, hubPath).toBe(200);
      const html = await res!.text();
      expect(html, hubPath).toContain('"@type":"CollectionPage"');
      expect(html, hubPath).toContain('"@type":"ItemList"');
      expect(html, hubPath).toContain('"@type":"BreadcrumbList"');
      if (hubPath === '/soal') {
        expect(html).not.toContain('paywall-locked-explanation');
        expect(html).not.toContain('"answerKey"');
        expect(html).not.toContain('optionScores');
      }
    }

    // 3. Unknown routes & bot probes -> real HTTP 404 + X-Robots-Tag: noindex, nofollow
    const fetchSpy = vi.fn(async () => new Response('unexpected', { status: 500 }));
    vi.stubGlobal('fetch', fetchSpy);

    for (const probePath of ['/wp-login.php', '/.env', '/xmlrpc.php']) {
      const res = await handleSeoEdgeRequest(
        new Request(`${SEO_SITE_ORIGIN}${probePath}`),
        { ...env, SUPABASE_URL: 'https://mockproj.supabase.co', SUPABASE_ANON_KEY: 'mock' },
        baseTemplate
      );
      expect(res?.status, probePath).toBe(404);
      expect(res?.headers.get('X-Robots-Tag'), probePath).toBe('noindex, nofollow');
    }
    expect(fetchSpy).not.toHaveBeenCalled();

    for (const missingPath of ['/halaman-tidak-ada', '/kisi-kisi/ngawur']) {
      const res = await handleSeoEdgeRequest(
        new Request(`${SEO_SITE_ORIGIN}${missingPath}`),
        env,
        baseTemplate
      );
      expect(res?.status, missingPath).toBe(404);
      expect(res?.headers.get('X-Robots-Tag'), missingPath).toBe('noindex, nofollow');
      const html = await res!.text();
      expect(html).toContain('name="robots" content="noindex, follow"');
      expect(html).toContain('href="/paket"');
      expect(html).toContain('href="/kisi-kisi"');
    }

    // 4. llms.txt references all 3 hub pages
    const llms = buildLlmsTxt({
      totalUniqueQuestions: idx.totalUnique,
      countsByBidang: idx.countsByBidang,
      freeSamples: idx.freeSamples
    });
    expect(llms).toContain(`${SEO_SITE_ORIGIN}/kisi-kisi`);
    expect(llms).toContain(`${SEO_SITE_ORIGIN}/paket`);
    expect(llms).toContain(`${SEO_SITE_ORIGIN}/soal`);
  });

  it('hardens public/sw.js to v10: bypasses HTML/assets/scripts/styles/fonts/workers/SEO routes and never caches text/html', async () => {
    const swSrc = readFileSync(path.resolve(process.cwd(), 'public', 'sw.js'), 'utf8');
    expect(swSrc).toContain("const CACHE_VERSION = 'v10';");
    expect(swSrc).toContain('self.skipWaiting()');
    expect(swSrc).toContain('self.clients.claim()');
    expect(swSrc).not.toContain('SHELL_CACHE');
    expect(swSrc).not.toContain('ASSETS_CACHE');
    expect(swSrc).not.toContain("cache.put('/',");

    const vm = await import('node:vm');
    const listeners = new Map<string, (e: Record<string, unknown>) => void>();
    const cachePuts: string[] = [];
    const mockCache = {
      put: async (key: unknown) => {
        cachePuts.push(String(key));
      },
      match: async () => undefined,
      add: async () => undefined
    };

    let fetchHandler: (url: string, init?: RequestInit) => Promise<Record<string, unknown>> =
      async () => ({
        ok: true,
        status: 200,
        type: 'basic',
        redirected: false,
        headers: { get: () => 'image/png' },
        url: `${SEO_SITE_ORIGIN}/icon-192.png`,
        clone: () => ({})
      });

    const sandbox = {
      URL,
      Set,
      Promise,
      Response: {
        error: () => ({ __isNetworkError: true, ok: false, status: 0 }),
        redirect: (url: string, status: number) => ({
          __isSyntheticRedirect: true,
          url,
          status
        })
      },
      self: {
        location: { origin: SEO_SITE_ORIGIN },
        skipWaiting: () => Promise.resolve(),
        clients: { claim: () => Promise.resolve() },
        addEventListener: (type: string, fn: (e: Record<string, unknown>) => void) => {
          listeners.set(type, fn);
        }
      },
      caches: {
        open: async () => mockCache,
        match: async () => undefined,
        keys: async () => ['cat-app-shell-v9', 'cat-app-assets-v9', 'cat-app-static-v9', 'cat-app-static-v10'],
        delete: async () => true
      },
      fetch: (url: string, init?: RequestInit) => fetchHandler(url, init)
    };

    vm.runInNewContext(swSrc, sandbox);
    const onFetch = listeners.get('fetch');
    expect(onFetch).toBeTypeOf('function');

    const dispatchFetch = (rawUrl: string, mode = 'cors', destination = '') => {
      let responded: Promise<unknown> | null = null;
      const pending: Array<Promise<unknown>> = [];
      onFetch!({
        request: { url: rawUrl, method: 'GET', mode, destination },
        respondWith: (p: Promise<unknown>) => {
          responded = p;
        },
        waitUntil: (p: Promise<unknown>) => {
          pending.push(p);
        }
      });
      return { responded, pending };
    };

    // Bypassed HTML, hashed assets, scripts, styles, SEO routes, metadata, & trailing-slash URLs
    const bypassed: Array<[string, string, string]> = [
      ['/', 'navigate', 'document'],
      ['/index.html', 'navigate', 'document'],
      ['/assets/index-CDZJ13XB.js', 'cors', 'script'],
      ['/assets/style-ABC123.css', 'no-cors', 'style'],
      ['/assets/chunk-OLD.mjs', 'cors', 'script'],
      ['/sw.js', 'same-origin', 'serviceworker'],
      ['/asset-recovery.js', 'no-cors', 'script'],
      ['/fonts/inter.woff2', 'cors', 'font'],
      ['/kisi-kisi', 'navigate', 'document'],
      ['/kisi-kisi/', 'navigate', 'document'],
      ['/kisi-kisi/skd-cpns', 'navigate', 'document'],
      ['/paket', 'navigate', 'document'],
      ['/paket/', 'navigate', 'document'],
      ['/paket/skd-cpns-2027', 'navigate', 'document'],
      ['/soal', 'navigate', 'document'],
      ['/soal/', 'navigate', 'document'],
      ['/soal/cpns-pppk-nakes/UKOM27-CBT-001', 'navigate', 'document'],
      ['/sitemap.xml', 'cors', ''],
      ['/sitemap-pages.xml', 'cors', ''],
      ['/feed-soal.xml', 'cors', ''],
      ['/llms.txt', 'cors', ''],
      ['/llms-full.txt', 'cors', ''],
      ['/robots.txt', 'cors', ''],
      ['/indexnow-key.txt', 'cors', ''],
      ['/random-trailing/', 'navigate', 'document']
    ];
    for (const [p, mode, dest] of bypassed) {
      const { responded } = dispatchFetch(`${SEO_SITE_ORIGIN}${p}`, mode, dest);
      expect(responded, `should bypass ${p} (${mode}/${dest})`).toBeNull();
    }

    // Safe icon path MUST NOT cache text/html fallback responses
    fetchHandler = async () => ({
      ok: true,
      status: 200,
      type: 'basic',
      redirected: false,
      headers: { get: () => 'text/html; charset=utf-8' },
      url: `${SEO_SITE_ORIGIN}/icon-192.png`,
      clone: () => ({})
    });
    const htmlIcon = dispatchFetch(`${SEO_SITE_ORIGIN}/icon-192.png`, 'no-cors', 'image');
    expect(htmlIcon.responded).not.toBeNull();
    await htmlIcon.responded!;
    expect(cachePuts.length).toBe(0);

    // Safe icon path MUST NOT cache opaqueredirect
    fetchHandler = async () => ({
      ok: false,
      status: 0,
      type: 'opaqueredirect',
      redirected: false,
      headers: { get: () => '' },
      url: '',
      clone: () => ({})
    });
    const opqIcon = dispatchFetch(`${SEO_SITE_ORIGIN}/favicon.ico`, 'no-cors', 'image');
    expect(opqIcon.responded).not.toBeNull();
    const opqRes = (await opqIcon.responded!) as { type: string };
    expect(opqRes.type).toBe('opaqueredirect');
    expect(cachePuts.length).toBe(0);

    // Activate event purges legacy v9 caches and keeps only v10 STATIC_CACHE
    const deletedKeys: string[] = [];
    sandbox.caches.delete = async (key: string) => {
      deletedKeys.push(key);
      return true;
    };
    const onActivate = listeners.get('activate');
    expect(onActivate).toBeTypeOf('function');
    let activatePromise: Promise<unknown> | null = null;
    onActivate!({
      waitUntil: (p: Promise<unknown>) => {
        activatePromise = p;
      }
    });
    await activatePromise!;
    expect(deletedKeys).toContain('cat-app-shell-v9');
    expect(deletedKeys).toContain('cat-app-assets-v9');
    expect(deletedKeys).toContain('cat-app-static-v9');
    expect(deletedKeys).not.toContain('cat-app-static-v10');
  });

  it('blocks SPA text/html fallback on missing/stale /assets/* bundles, enforces anti-stale HTML Cache-Control, and verifies Vite base & _headers', async () => {
    // 1. _middleware.ts returns HTTP 404 text/plain when Cloudflare SPA fallback returns 200 text/html for missing hashed bundles
    const staleAssets = [
      '/assets/index-CDZJ13XB.js',
      '/assets/index-TIDAKADA.css',
      '/assets/chunk-OLD.mjs',
      '/assets/module.wasm',
      '/fonts/missing.woff2',
      '/images/missing.webp'
    ];
    for (const assetPath of staleAssets) {
      const res = await pagesMiddlewareOnRequest({
        request: new Request(`${SEO_SITE_ORIGIN}${assetPath}`),
        env: { SITE_URL: SEO_SITE_ORIGIN },
        next: async () =>
          new Response('<!doctype html><html><body>SPA Fallback</body></html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' }
          }),
        waitUntil: () => {}
      });
      expect(res.status, assetPath).toBe(404);
      expect(res.headers.get('Content-Type'), assetPath).toContain('text/plain');
      expect(res.headers.get('Content-Type'), assetPath).not.toContain('text/html');
      expect(res.headers.get('Cache-Control'), assetPath).toBe('no-store');
      expect(res.headers.get('X-Robots-Tag'), assetPath).toBe('noindex, nofollow');
    }

    // 2. Real JS asset passes through with immutable 1-year Cache-Control
    const validJsRes = await pagesMiddlewareOnRequest({
      request: new Request(`${SEO_SITE_ORIGIN}/assets/index-REALHASH.js`),
      env: { SITE_URL: SEO_SITE_ORIGIN },
      next: async () =>
        new Response('export const ok = true;', {
          status: 200,
          headers: { 'Content-Type': 'application/javascript; charset=utf-8' }
        }),
      waitUntil: () => {}
    });
    expect(validJsRes.status).toBe(200);
    expect(validJsRes.headers.get('Content-Type')).toContain('application/javascript');
    expect(validJsRes.headers.get('Cache-Control')).toBe('public, max-age=31536000, immutable');

    // 3. HTML SSR routes all return anti-stale Cache-Control while keeping SEO metadata intact
    const baseTemplate = async () =>
      readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
    for (const htmlRoute of ['/', '/kisi-kisi', '/paket', '/soal']) {
      const res = await handleSeoEdgeRequest(
        new Request(`${SEO_SITE_ORIGIN}${htmlRoute}`),
        { SITE_URL: SEO_SITE_ORIGIN },
        baseTemplate
      );
      expect(res?.status, htmlRoute).toBe(200);
      expect(res?.headers.get('Cache-Control'), htmlRoute).toBe(HTML_NO_STORE_CACHE_HEADER);
      const html = await res!.text();
      expect(html, htmlRoute).toContain('application/ld+json');
      expect(html, htmlRoute).toContain('rel="canonical"');
      expect(html, htmlRoute).toContain('google-site-verification');
      expect(html, htmlRoute).toContain('msvalidate.01');
      expect(html, htmlRoute).toContain('/favicon.svg?v=2');
    }

    // 4. public/_headers, vite.config.ts, and public/asset-recovery.js checks
    const headersFile = readFileSync(path.resolve(process.cwd(), 'public', '_headers'), 'utf8');
    expect(headersFile).toMatch(/\/assets\/\*\s+Cache-Control:\s*public, max-age=31536000, immutable/);
    expect(headersFile).toMatch(/\/sw\.js\s+Cache-Control:\s*no-cache, no-store, must-revalidate/);
    expect(headersFile).toMatch(/\/index\.html\s+Cache-Control:\s*no-cache, no-store, must-revalidate/);
    expect(headersFile).toMatch(/\/asset-recovery\.js\s+Cache-Control:\s*no-cache, no-store, must-revalidate/);

    const viteCfg = readFileSync(path.resolve(process.cwd(), 'vite.config.ts'), 'utf8');
    expect(viteCfg).toMatch(/base:\s*['"]\/['"]/);

    const recoverySrc = readFileSync(path.resolve(process.cwd(), 'public', 'asset-recovery.js'), 'utf8');
    expect(recoverySrc).toContain('cat_asset_reload_ts');
    expect(recoverySrc).toContain('60000');
  });

  it('prevents EventSource SSE MIME errors by disabling EventSource on SEO routes, 404s, and Cloudflare Pages production', () => {
    expect(PUBLIC_CATALOG_SSE_PATH.startsWith('/')).toBe(true);
    expect(PUBLIC_CATALOG_SSE_PATH).toBe('/api/public-catalog/stream');

    // Public SEO & 404 paths
    expect(isPublicSeoStaticPath('/kisi-kisi')).toBe(true);
    expect(isPublicSeoStaticPath('/kisi-kisi/skd-cpns')).toBe(true);
    expect(isPublicSeoStaticPath('/paket')).toBe(true);
    expect(isPublicSeoStaticPath('/paket/skd-cpns-2027')).toBe(true);
    expect(isPublicSeoStaticPath('/soal')).toBe(true);
    expect(isPublicSeoStaticPath('/soal/ukom-nakes/UKOM27-CBT-001')).toBe(true);
    expect(isPublicSeoStaticPath('/halaman-tidak-ada')).toBe(true);
    expect(isPublicSeoStaticPath('/')).toBe(false);
    expect(isPublicSeoStaticPath('/admin')).toBe(false);
    expect(isPublicSeoStaticPath('/member')).toBe(false);

    // Never open EventSource on public SEO routes even in dev
    expect(
      shouldOpenPublicCatalogEventSource('/soal/ukom-nakes/UKOM27-CBT-001', {
        isDev: true,
        isProd: false,
        hostname: '127.0.0.1',
        hasEventSource: true
      })
    ).toBe(false);

    // Never open EventSource on Cloudflare Pages production (cat.studihome.id / *.pages.dev)
    expect(
      shouldOpenPublicCatalogEventSource('/', {
        isDev: false,
        isProd: true,
        hostname: 'cat.studihome.id',
        hasEventSource: true
      })
    ).toBe(false);
    expect(
      shouldOpenPublicCatalogEventSource('/', {
        isDev: true,
        isProd: false,
        hostname: 'cat.studihome.id',
        hasEventSource: true
      })
    ).toBe(false);
    expect(
      shouldOpenPublicCatalogEventSource('/', {
        isDev: true,
        isProd: false,
        hostname: 'cat-siap-asn.pages.dev',
        hasEventSource: true
      })
    ).toBe(false);

    // Allow only on dev non-SEO routes
    expect(
      shouldOpenPublicCatalogEventSource('/', {
        isDev: true,
        isProd: false,
        hostname: '127.0.0.1',
        hasEventSource: true
      })
    ).toBe(true);
    expect(
      shouldOpenPublicCatalogEventSource('/admin', {
        isDev: true,
        isProd: false,
        hostname: 'localhost',
        hasEventSource: true
      })
    ).toBe(true);
  });

  it('embeds XSS-safe sanitized __CAT_SSR_SEO_DATA__ JSON for SSR hydration and serves /api/public-seo-page with zero paid leak', async () => {
    // 1. XSS safety check for script-tag serialization
    const xssSample = serializeSafeJsonForScript({
      text: '</script><script>alert(1)</script> & test\u2028\u2029'
    });
    expect(xssSample).not.toContain('</script>');
    expect(xssSample).not.toContain('<script>');
    expect(xssSample).toContain('\\u003c/script\\u003e');
    expect(xssSample).toContain('\\u0026');
    expect(xssSample).toContain('\\u2028');
    expect(xssSample).toContain('\\u2029');

    // 2. Mock live Supabase RPC with 1 paid UKOM question + 1 free sample UKOM question
    const mockSupabaseUrl = 'https://mockhydration.supabase.co';
    const liveRows = [
      {
        code: 'UKOM27-CBT-001',
        bidang_slug: 'cpns-pppk-nakes',
        category: 'KEPERAWATAN',
        topic: 'KMB </script><script>alert(9)</script>',
        regulationRef: 'Blueprint UKOM 180 Soal',
        stem: 'Pasien dewasa mengalami sesak napas akut setelah transfusi darah. Tindakan prioritas perawat adalah?',
        options: [
          { id: 'A', text: 'Hentikan transfusi segera dan pertahankan akses IV NaCl 0,9%', score: 5 },
          { id: 'B', text: 'Lanjutkan transfusi dengan kecepatan lambat', score: 0 }
        ],
        answer_key: 'RAHASIA-KUNCI-PAID-001',
        explanation: 'RAHASIA-PEMBAHASAN-PAID-001',
        tip: 'RAHASIA-TIP-PAID-001',
        is_free_sample: false
      },
      {
        code: 'UKOM27-CBT-002',
        bidang_slug: 'ukom-nakes',
        category: 'KEPERAWATAN',
        topic: 'Keselamatan Pasien SKP 1',
        regulationRef: 'Blueprint UKOM 180 Soal',
        stem: 'Dua identitas wajib yang digunakan saat identifikasi pasien sebelum pemberian obat adalah?',
        options: [
          { id: 'A', text: 'Nama lengkap dan tanggal lahir atau nomor rekam medis', score: 5 },
          { id: 'B', text: 'Nomor kamar dan warna gelang', score: 0 }
        ],
        answer_key: 'A',
        explanation: 'SKP 1 mewajibkan minimal dua identitas unik pasien.',
        tip: 'Jangan pernah gunakan nomor kamar sebagai identitas pasien.',
        is_free_sample: true
      }
    ];

    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url === `${mockSupabaseUrl}/rest/v1/rpc/cat_public_seo_questions`) {
        const body = JSON.parse(String(init?.body || '{}')) as { p_offset?: number };
        const page = (body.p_offset || 0) === 0 ? liveRows : [];
        return new Response(JSON.stringify(page), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (url === `${mockSupabaseUrl}/rest/v1/rpc/cat_public_seo_question_by_code`) {
        const body = JSON.parse(String(init?.body || '{}')) as { p_code?: string };
        const target = String(body.p_code || '').toUpperCase();
        const found = liveRows.find(r => r.code.toUpperCase() === target);
        return new Response(
          JSON.stringify(
            found
              ? {
                  found: true,
                  question: found,
                  prev: null,
                  next: null,
                  related: liveRows
                    .filter(r => r.code !== found.code)
                    .map(r => ({ code: r.code, topic: r.topic, is_free_sample: r.is_free_sample })),
                  latest_updated_at: '2026-12-01T00:00:00.000Z'
                }
              : { found: false, question: null, prev: null, next: null, related: [], latest_updated_at: null }
          ),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (url === `${mockSupabaseUrl}/rest/v1/rpc/cat_public_seo_summary`) {
        return new Response(
          JSON.stringify({
            total_questions: liveRows.length,
            counts_by_bidang: {
              'skd-cpns': 0,
              'pppk-guru': 0,
              'cpns-pppk-nakes': 0,
              'pppk-teknis': 0,
              'ukom-nakes': 2,
              'sekolah-kedinasan': 0
            },
            free_samples: [liveRows[1]],
            latest_updated_at: '2026-12-01T00:00:00.000Z'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response('not mocked', { status: 404 });
    });

    const env = {
      SITE_URL: SEO_SITE_ORIGIN,
      SUPABASE_URL: mockSupabaseUrl,
      SUPABASE_ANON_KEY: 'mock-anon'
    };
    const baseTemplate = async () =>
      '<!doctype html><html lang="id"><head><title>Base</title></head><body><div id="root"></div></body></html>';

    // 3. SSR HTML for paid live UKOM27-CBT-001 embeds sanitized JSON payload (0 secret leak, XSS escaped)
    const paidSsrRes = await handleSeoEdgeRequest(
      new Request(`${SEO_SITE_ORIGIN}/soal/ukom-nakes/UKOM27-CBT-001`),
      env,
      baseTemplate
    );
    expect(paidSsrRes?.status).toBe(200);
    const paidHtml = await paidSsrRes!.text();
    const scriptRegex = new RegExp(
      `<script id="${SSR_SEO_DATA_SCRIPT_ID}" type="application/json">([\\s\\S]*?)</script>`
    );
    const paidMatch = scriptRegex.exec(paidHtml);
    expect(paidMatch).toBeTruthy();
    const rawScriptContent = paidMatch![1];
    expect(rawScriptContent).not.toContain('</script>');
    expect(rawScriptContent).not.toContain('RAHASIA-KUNCI-PAID-001');
    expect(rawScriptContent).not.toContain('RAHASIA-PEMBAHASAN-PAID-001');
    expect(rawScriptContent).not.toContain('RAHASIA-TIP-PAID-001');
    expect(rawScriptContent).not.toContain('"score"');
    expect(rawScriptContent).not.toContain('"weight"');

    const paidJson = JSON.parse(rawScriptContent) as {
      kind: string;
      code: string;
      question: {
        stem: string;
        isFreeSample: boolean;
        options: Array<Record<string, unknown>>;
        answerKey?: string;
        explanation?: string;
        tip?: string;
      };
    };
    expect(paidJson.kind).toBe('soal');
    expect(paidJson.code).toBe('UKOM27-CBT-001');
    expect(paidJson.question.isFreeSample).toBe(false);
    expect(paidJson.question.stem).toContain('transfusi darah');
    expect(paidJson.question.answerKey).toBeUndefined();
    expect(paidJson.question.explanation).toBeUndefined();
    expect(paidJson.question.tip).toBeUndefined();
    expect(paidJson.question.options[0]).toEqual({
      id: 'A',
      text: 'Hentikan transfusi segera dan pertahankan akses IV NaCl 0,9%'
    });

    // 4. SSR HTML for free sample UKOM27-CBT-002 includes answerKey, explanation, tip
    const freeSsrRes = await handleSeoEdgeRequest(
      new Request(`${SEO_SITE_ORIGIN}/soal/ukom-nakes/UKOM27-CBT-002`),
      env,
      baseTemplate
    );
    expect(freeSsrRes?.status).toBe(200);
    const freeMatch = scriptRegex.exec(await freeSsrRes!.text());
    expect(freeMatch).toBeTruthy();
    const freeJson = JSON.parse(freeMatch![1]) as {
      question: { isFreeSample: boolean; answerKey?: string; explanation?: string; tip?: string };
    };
    expect(freeJson.question.isFreeSample).toBe(true);
    expect(freeJson.question.answerKey).toBe('A');
    expect(freeJson.question.explanation).toContain('SKP 1');
    expect(freeJson.question.tip).toContain('nomor kamar');

    // 5. /api/public-seo-page returns 200 sanitized payload for live question & 404 + noindex for unknown
    const apiOkRes = await publicSeoPageGet({
      request: new Request(`${SEO_SITE_ORIGIN}/api/public-seo-page?path=/soal/ukom-nakes/UKOM27-CBT-001`),
      env
    });
    expect(apiOkRes.status).toBe(200);
    const apiOkText = await apiOkRes.text();
    expect(apiOkText).toContain('UKOM27-CBT-001');
    expect(apiOkText).not.toContain('RAHASIA-KUNCI-PAID-001');
    expect(apiOkText).not.toContain('RAHASIA-PEMBAHASAN-PAID-001');
    expect(apiOkText).not.toContain('"score"');

    const api404Res = await publicSeoPageGet({
      request: new Request(`${SEO_SITE_ORIGIN}/api/public-seo-page?path=/soal/ukom-nakes/TIDAK-ADA-999`),
      env
    });
    expect(api404Res.status).toBe(404);
    expect(api404Res.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
    const api404Json = (await api404Res.json()) as { kind: string };
    expect(api404Json.kind).toBe('notfound');

    // 6. Direct resolver & builder sanity for hubs
    const resolvedHub = await resolvePublicSeoPageResponse('/kisi-kisi', env);
    expect(resolvedHub.status).toBe(200);
    expect(resolvedHub.payload.kind).toBe('kisiHub');

    const dataset = await loadSeoDataset(env);
    const built404 = buildHydrationPayloadForRoute('/soal/ukom-nakes/KOSONG-000', new URLSearchParams(), dataset);
    expect(built404.status).toBe(404);
    expect(built404.payload.kind).toBe('notfound');
  });

  it('uses lightweight RPCs + Cloudflare caches.default with 0 repeat Supabase calls and keeps HTML no-cache', async () => {
    const mockCacheStore = new Map<string, Response>();
    const fakeCache = {
      async match(req: Request) {
        const hit = mockCacheStore.get(req.url);
        return hit ? hit.clone() : undefined;
      },
      async put(req: Request, res: Response) {
        mockCacheStore.set(req.url, res.clone());
      },
      async delete(req: Request) {
        return mockCacheStore.delete(req.url);
      }
    };
    const prevCaches = (globalThis as { caches?: unknown }).caches;
    (globalThis as { caches?: unknown }).caches = { default: fakeCache };

    const mockSupabaseUrl = 'https://egresscache.supabase.co';
    const calledEndpoints: string[] = [];
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      calledEndpoints.push(url);
      if (url === `${mockSupabaseUrl}/rest/v1/rpc/cat_public_seo_question_by_code`) {
        const body = JSON.parse(String(init?.body || '{}')) as { p_code?: string };
        return new Response(
          JSON.stringify({
            found: true,
            question: {
              code: String(body.p_code || 'UKOM27-CBT-020').toUpperCase(),
              bidang_slug: 'ukom-nakes',
              category: 'KEPERAWATAN',
              topic: 'Asuhan KMB',
              stem: 'Soal berbayar untuk uji cache egress.',
              options: [
                { id: 'A', text: 'Opsi A' },
                { id: 'B', text: 'Opsi B' }
              ],
              answer_key: null,
              explanation: null,
              tip: null,
              is_free_sample: false
            },
            prev: null,
            next: null,
            related: [],
            latest_updated_at: '2026-12-01T00:00:00.000Z'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (url === `${mockSupabaseUrl}/rest/v1/rpc/cat_public_seo_summary`) {
        return new Response(
          JSON.stringify({
            total_questions: 2227,
            counts_by_bidang: {
              'skd-cpns': 800,
              'pppk-guru': 300,
              'cpns-pppk-nakes': 300,
              'pppk-teknis': 300,
              'ukom-nakes': 277,
              'sekolah-kedinasan': 250
            },
            free_samples: [],
            latest_updated_at: '2026-12-01T00:00:00.000Z'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (url === `${mockSupabaseUrl}/rest/v1/rpc/cat_public_seo_sitemap_slice`) {
        return new Response(
          JSON.stringify([
            {
              code: 'UKOM27-CBT-001',
              bidang_slug: 'ukom-nakes',
              category: 'KEPERAWATAN',
              topic: 'Triage',
              is_free_sample: true,
              updated_at: '2026-12-01T00:00:00.000Z'
            }
          ]),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response('unexpected', { status: 404 });
    });

    const env = {
      SITE_URL: SEO_SITE_ORIGIN,
      SUPABASE_URL: mockSupabaseUrl,
      SUPABASE_ANON_KEY: 'mock-anon'
    };
    const baseTemplate = async () =>
      '<!doctype html><html lang="id"><head><title>Base</title></head><body><div id="root"></div></body></html>';

    try {
      // 1. /soal/:bidang/:kode hits cat_public_seo_question_by_code ONCE across 2 requests
      const q1 = await handleSeoEdgeRequest(new Request(`${SEO_SITE_ORIGIN}/soal/ukom-nakes/UKOM27-CBT-020`), env, baseTemplate);
      const q2 = await handleSeoEdgeRequest(new Request(`${SEO_SITE_ORIGIN}/soal/ukom-nakes/UKOM27-CBT-020`), env, baseTemplate);
      expect(q1?.status).toBe(200);
      expect(q2?.status).toBe(200);
      expect(q1?.headers.get('Cache-Control')).toContain('no-store');
      expect(q2?.headers.get('Cache-Control')).toContain('no-cache');
      expect(calledEndpoints.filter(u => u.endsWith('/cat_public_seo_question_by_code')).length).toBe(1);

      // 2. /kisi-kisi, /paket, /soal, /llms.txt share cached cat_public_seo_summary (1 RPC call total!)
      for (const p of ['/kisi-kisi', '/paket', '/soal', '/llms.txt']) {
        const res = await handleSeoEdgeRequest(new Request(`${SEO_SITE_ORIGIN}${p}`), env, baseTemplate);
        expect(res?.status, p).toBe(200);
        if (p === '/llms.txt') {
          expect(res?.headers.get('Cache-Control')).toContain('s-maxage=21600');
        } else {
          expect(res?.headers.get('Cache-Control')).toContain('no-store');
        }
      }
      expect(calledEndpoints.filter(u => u.endsWith('/cat_public_seo_summary')).length).toBe(1);

      // 3. /sitemap-soal-ukom-nakes.xml & /feed-soal.xml hit thin sitemap slice & cache cleanly
      const sm1 = await handleSeoEdgeRequest(new Request(`${SEO_SITE_ORIGIN}/sitemap-soal-ukom-nakes.xml`), env, baseTemplate);
      const sm2 = await handleSeoEdgeRequest(new Request(`${SEO_SITE_ORIGIN}/sitemap-soal-ukom-nakes.xml`), env, baseTemplate);
      const feed1 = await handleSeoEdgeRequest(new Request(`${SEO_SITE_ORIGIN}/feed-soal.xml`), env, baseTemplate);
      expect(sm1?.status).toBe(200);
      expect(sm2?.status).toBe(200);
      expect(feed1?.status).toBe(200);
      expect(sm1?.headers.get('Cache-Control')).toContain('s-maxage=21600');
      expect(feed1?.headers.get('Cache-Control')).toContain('s-maxage=21600');
      expect(calledEndpoints.filter(u => u.endsWith('/cat_public_seo_sitemap_slice')).length).toBe(2);

      // 4. ZERO calls to full-bank cat_public_seo_questions!
      expect(calledEndpoints.filter(u => u.endsWith('/cat_public_seo_questions')).length).toBe(0);
    } finally {
      (globalThis as { caches?: unknown }).caches = prevCaches;
      vi.unstubAllGlobals();
    }
  });

  it('delivers exact-match stem retrieval, non-leak official framework, unified @graph E-E-A-T, self-referencing pagination, upgraded llms.txt, and Bing IndexNow anti-429 wave push', async () => {
    const idx = buildPublicQuestionIndex();
    const baseTemplate = async () =>
      readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
    const env = { SITE_URL: SEO_SITE_ORIGIN };

    // 1. Outdated TIU verbal boilerplate removed
    const skdPillar = SEO_PILLAR_ROUTES.find(p => p.slug === 'skd-cpns')!;
    const kedPillar = SEO_PILLAR_ROUTES.find(p => p.slug === 'sekolah-kedinasan')!;
    expect(JSON.stringify(skdPillar)).not.toContain('verbal (analogi, silogisme, analitis)');
    expect(JSON.stringify(skdPillar)).toContain('silogisme, penalaran induktif, analitis');
    expect(JSON.stringify(skdPillar)).toContain('analogi gambar, serial, penalaran matriks');
    expect(JSON.stringify(kedPillar)).not.toContain('verbal (analogi, silogisme, analitis)');

    // 2. Paid question page: exact-match stem title & description, stem/options first, data-nosnippet on context & paywall, non-leak framework, rich meta + @graph
    const paidQ = idx.byBidang['skd-cpns'].find(q => !q.isFreeSample)!;
    const paidRes = await handleSeoEdgeRequest(
      new Request(`${SEO_SITE_ORIGIN}/soal/skd-cpns/${paidQ.code}`),
      env,
      baseTemplate
    );
    expect(paidRes?.status).toBe(200);
    const paidHtml = await paidRes!.text();
    const stemSnippet = paidQ.stem.replace(/\s+/g, ' ').trim().slice(0, 35);
    expect(paidHtml).toMatch(new RegExp(`<meta name="description" content="[^"]*${stemSnippet.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    expect(paidHtml).toContain('max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    expect(paidHtml).toContain('property="og:site_name"');
    expect(paidHtml).toContain('property="og:locale" content="id_ID"');
    expect(paidHtml).toContain('property="og:image"');
    expect(paidHtml).toContain('/icon-512.png');
    expect(paidHtml).toContain('name="twitter:card"');
    expect(paidHtml).toContain('class="question-stem"');
    expect(paidHtml).toContain('class="official-framework-box"');
    expect(paidHtml).toContain('Rujukan Kisi-Kisi &amp; Kerangka Analisis Resmi');
    expect(paidHtml).toContain('Teraudit 6 Parameter Psikometri');
    expect(paidHtml).toContain('<p data-nosnippet');
    expect(paidHtml).toContain('class="paywall-locked-explanation" data-nosnippet');
    // Stem appears before generic subtest context inside <article>
    expect(paidHtml.indexOf('class="question-stem"')).toBeLessThan(paidHtml.indexOf('<p data-nosnippet'));
    // Unified @graph entity authority & zero paid leak
    expect(paidHtml).toContain('/#organization');
    expect(paidHtml).toContain('Siap ASN — CAT Studihome ID');
    expect(paidHtml).toContain('https://studihome.id');
    expect(paidHtml).toContain('/#website');
    expect(paidHtml).toContain('"LearningResource"');
    expect(paidHtml).toContain('"@type":"Question"');
    expect(paidHtml).toContain('"dateModified"');
    expect(paidHtml).not.toContain('"acceptedAnswer"');
    expect(paidHtml).not.toContain('"answerKey"');

    // 3. Self-referencing canonical on paginated pillar /kisi-kisi/skd-cpns?page=2
    const page2Res = await handleSeoEdgeRequest(
      new Request(`${SEO_SITE_ORIGIN}/kisi-kisi/skd-cpns?page=2`),
      env,
      baseTemplate
    );
    expect(page2Res?.status).toBe(200);
    const page2Html = await page2Res!.text();
    expect(page2Html).toContain(`<link rel="canonical" href="${SEO_SITE_ORIGIN}/kisi-kisi/skd-cpns?page=2"`);
    expect(page2Html).toContain(`<link rel="prev" href="${SEO_SITE_ORIGIN}/kisi-kisi/skd-cpns"`);

    // 4. Upgraded llms.txt & robots.txt AI crawler allowances
    const llms = buildLlmsTxt({
      totalUniqueQuestions: idx.totalUnique,
      countsByBidang: idx.countsByBidang,
      freeSamples: idx.freeSamples
    });
    expect(llms).toContain('674/2026');
    expect(llms).toContain('321/2024');
    expect(llms).toMatch(/166/);
    expect(llms).toMatch(/156/);
    expect(llms).toContain('670');
    expect(llms).toContain('180');
    expect(llms).toMatch(/6 Parameter/i);

    const robots = buildRobotsTxt(SEO_SITE_ORIGIN);
    for (const bot of ['Googlebot', 'Google-Extended', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User', 'Applebot']) {
      expect(robots, bot).toContain(`User-agent: ${bot}`);
    }

    // 5. IndexNow uses Bing as primary, falls back ONCE on 500/network error, NEVER double-fires on 429
    expect(INDEXNOW_ENDPOINT).toBe('https://www.bing.com/indexnow');
    expect(INDEXNOW_FALLBACK_ENDPOINT).toBe('https://api.indexnow.org/indexnow');
    expect(INDEXNOW_WAVE_SIZE).toBe(200);

    const hitUrls500: string[] = [];
    resetAutoIndexMemoryState();
    const res500Fallback = await runAutoIndexPush({
      rawUrls: [`${SEO_SITE_ORIGIN}/soal/skd-cpns/FB-500`],
      trigger: 'Test Fallback 500',
      env: { INDEXNOW_KEY: 'k', SITE_URL: SEO_SITE_ORIGIN },
      publishWebSub: false,
      fetchImpl: async input => {
        const u = String(input);
        hitUrls500.push(u);
        if (u === INDEXNOW_ENDPOINT) return new Response('err', { status: 503 });
        if (u === INDEXNOW_FALLBACK_ENDPOINT) return new Response(null, { status: 202 });
        return new Response('nope', { status: 404 });
      }
    });
    expect(res500Fallback.ok).toBe(true);
    expect(hitUrls500).toEqual([INDEXNOW_ENDPOINT, INDEXNOW_FALLBACK_ENDPOINT]);

    const hitUrls429: string[] = [];
    resetAutoIndexMemoryState();
    const res429Single = await runAutoIndexPush({
      rawUrls: [`${SEO_SITE_ORIGIN}/soal/skd-cpns/NO-RETRY-429`],
      trigger: 'Test No Retry 429',
      env: { INDEXNOW_KEY: 'k', SITE_URL: SEO_SITE_ORIGIN },
      publishWebSub: false,
      fetchImpl: async input => {
        hitUrls429.push(String(input));
        return new Response('rate limited', { status: 429, headers: { 'retry-after': '300' } });
      }
    });
    expect(res429Single.indexNowStatus).toBe(429);
    expect(hitUrls429).toEqual([INDEXNOW_ENDPOINT]);

    // 6. push_all sends max 200 URLs per wave with cursor metadata
    const waveSentSizes: number[] = [];
    vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
      const u = String(input);
      if (u === INDEXNOW_ENDPOINT) {
        const payload = JSON.parse(String(init?.body || '{}')) as { urlList: string[] };
        waveSentSizes.push(payload.urlList.length);
        return new Response(null, { status: 202 });
      }
      if (u === WEBSUB_HUB_URL) {
        return new Response(null, { status: 204 });
      }
      return new Response('unexpected', { status: 404 });
    });
    try {
      const waveRes = await seoAdminPost({
        request: new Request(`${SEO_SITE_ORIGIN}/api/seo-admin`, {
          method: 'POST',
          headers: {
            Origin: SEO_SITE_ORIGIN,
            Host: 'cat.studihome.id',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ action: 'push_all', cursor: 0, batchSize: 500 })
        }),
        env: { SITE_URL: SEO_SITE_ORIGIN, INDEXNOW_KEY: 'mock-key' }
      });
      expect(waveRes.status).toBe(200);
      const waveJson = (await waveRes.json()) as {
        ok: boolean;
        wave: { cursor: number; nextCursor: number; sentInWave: number; totalUrls: number; done: boolean };
      };
      expect(waveJson.ok).toBe(true);
      expect(waveJson.wave.sentInWave).toBe(200);
      expect(waveJson.wave.nextCursor).toBe(200);
      expect(waveJson.wave.done).toBe(false);
      expect(waveSentSizes[0]).toBe(200);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('enforces Tahap 2 canonical Link header, standalone /soal/:bidang hub, chunked YYYY-MM-DD sitemaps, quality gate noindex, FAQPage JSON-LD, ClaudeBot robots, and RPC fallback', async () => {
    const idx = buildPublicQuestionIndex();
    const env = { SITE_URL: SEO_SITE_ORIGIN };
    const baseTemplate = async () =>
      '<!doctype html><html lang="id"><head><title>Base</title><meta name="description" content="Base"><link rel="canonical" href="https://cat.studihome.id/"></head><body><div id="root"></div></body></html>';

    // 1. Canonical Link HTTP header on core, hub, and question routes
    const sampleFree = idx.byBidang['skd-cpns'].find(q => q.isFreeSample)!;
    const samplePaid = idx.byBidang['skd-cpns'].find(q => !q.isFreeSample)!;
    const canonicalChecks: Array<[string, string]> = [
      ['/', SEO_SITE_ORIGIN + '/'],
      ['/kisi-kisi', `${SEO_SITE_ORIGIN}/kisi-kisi`],
      ['/soal/skd-cpns', `${SEO_SITE_ORIGIN}/soal/skd-cpns`],
      [`/soal/skd-cpns/${sampleFree.code}`, `${SEO_SITE_ORIGIN}/soal/skd-cpns/${sampleFree.code}`]
    ];
    for (const [path, expectedCanonical] of canonicalChecks) {
      const res = await handleSeoEdgeRequest(new Request(`${SEO_SITE_ORIGIN}${path}`), env, baseTemplate);
      expect(res?.status, path).toBe(200);
      expect(res?.headers.get('Link'), path).toBe(`<${expectedCanonical}>; rel="canonical"`);
      const body = await res!.text();
      expect(body, path).toContain(`<link rel="canonical" href="${expectedCanonical}" />`);
    }

    // 2. Standalone /soal/skd-cpns hub renders paginated 20-item Hub + ecosystem backlink
    const hubRes = await handleSeoEdgeRequest(new Request(`${SEO_SITE_ORIGIN}/soal/skd-cpns`), env, baseTemplate);
    expect(hubRes?.status).toBe(200);
    const hubHtml = await hubRes!.text();
    expect(hubHtml).toContain('data-ssr-route="soal-bidang"');
    expect(hubHtml).toContain('https://studihome.id');
    expect(hubHtml).toContain('/kisi-kisi/skd-cpns');

    // 3. Chunked sitemap index & YYYY-MM-DD <lastmod> format
    const chunkedIndex = buildSitemapIndexXml('2026-12-28T08:00:00Z', SEO_SITE_ORIGIN, {
      'skd-cpns': 850,
      'pppk-guru': 120
    });
    expect(chunkedIndex).toContain('/sitemap-hub.xml');
    expect(chunkedIndex).toContain('/sitemap-soal-skd-cpns-1.xml');
    expect(chunkedIndex).toContain('/sitemap-soal-skd-cpns-2.xml');
    expect(chunkedIndex).toContain('/sitemap-soal-skd-cpns-3.xml');
    expect(chunkedIndex).toContain('/sitemap-soal-pppk-guru.xml');
    const lastmods = Array.from(chunkedIndex.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)).map(m => m[1]);
    expect(lastmods.length).toBeGreaterThan(0);
    for (const lm of lastmods) {
      expect(lm).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }

    // 4. Question JSON-LD: FAQPage on free sample + BreadcrumbList (Beranda > Soal > ...) + zero paid leak
    const freeRes = await handleSeoEdgeRequest(
      new Request(`${SEO_SITE_ORIGIN}/soal/skd-cpns/${sampleFree.code}`),
      env,
      baseTemplate
    );
    const freeHtml = await freeRes!.text();
    expect(freeHtml).toContain('"@type":"FAQPage"');
    expect(freeHtml).toContain('"@type":"BreadcrumbList"');
    expect(freeHtml).toContain('"name":"Soal"');

    const paidRes = await handleSeoEdgeRequest(
      new Request(`${SEO_SITE_ORIGIN}/soal/skd-cpns/${samplePaid.code}`),
      env,
      baseTemplate
    );
    const paidHtml = await paidRes!.text();
    expect(paidHtml).toContain('"@type":"BreadcrumbList"');
    expect(paidHtml).toContain('"name":"Soal"');
    expect(paidHtml).not.toContain('"acceptedAnswer"');
    expect(paidHtml).not.toContain('"optionScores"');
    expect(paidHtml).toContain('https://studihome.id');

    // 5. Quality Gate: question with explanationLen < 80 gets X-Robots-Tag: noindex, follow and is excluded from sitemap
    const thinCode = sampleFree.code;
    vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
      const u = String(input);
      if (u.includes('cat_public_seo_question_by_code')) {
        return new Response(
          JSON.stringify({
            found: true,
            question: {
              code: thinCode,
              effective_track: 'SKD_CPNS',
              bidang_slug: 'skd-cpns',
              category: 'TWK',
              subTrack: 'TWK',
              topic: 'Tes Kualitas Tipis',
              regulationRef: 'KepmenPANRB 674/2026',
              stem: 'Pertanyaan uji quality gate dengan penjelasan sangat singkat untuk memastikan noindex otomatis.',
              options: [
                { id: 'A', text: 'Opsi A', score: 5 },
                { id: 'B', text: 'Opsi B', score: 0 }
              ],
              answer_key: 'A',
              explanation: 'Singkat.',
              explanation_len: 8,
              tip: '',
              is_free_sample: true,
              updated_at: '2026-12-28T00:00:00Z'
            },
            prev: null,
            next: null,
            related: []
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (u.includes('cat_public_seo_sitemap_slice')) {
        return new Response(
          JSON.stringify([
            {
              code: 'THIN-1',
              effective_track: 'SKD_CPNS',
              bidang_slug: 'skd-cpns',
              category: 'TWK',
              topic: 'Tipis',
              regulationRef: 'KepmenPANRB 674/2026',
              is_free_sample: false,
              explanation_len: 25,
              updated_at: '2026-12-28T00:00:00Z'
            },
            {
              code: 'VALID-1',
              effective_track: 'SKD_CPNS',
              bidang_slug: 'skd-cpns',
              category: 'TWK',
              topic: 'Lengkap',
              regulationRef: 'KepmenPANRB 674/2026',
              is_free_sample: true,
              explanation_len: 180,
              updated_at: '2026-12-28T00:00:00Z'
            }
          ]),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (u.includes('cat_public_seo_summary')) {
        return new Response(
          JSON.stringify({
            total_questions: 2,
            counts_by_bidang: { 'skd-cpns': 2 },
            free_samples: [],
            latest_updated_at: '2026-12-28T00:00:00Z'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response('err', { status: 500 });
    });
    try {
      const thinEnv = {
        SITE_URL: SEO_SITE_ORIGIN,
        SUPABASE_URL: 'https://example.supabase.co',
        SUPABASE_ANON_KEY: 'anon-test'
      };
      const thinRes = await handleSeoEdgeRequest(
        new Request(`${SEO_SITE_ORIGIN}/soal/skd-cpns/${thinCode}`),
        thinEnv,
        baseTemplate
      );
      expect(thinRes?.status).toBe(200);
      expect(thinRes?.headers.get('X-Robots-Tag')).toBe('noindex, follow');
      const thinHtml = await thinRes!.text();
      expect(thinHtml).toContain('content="noindex, follow"');

      const smRes = await handleSeoEdgeRequest(
        new Request(`${SEO_SITE_ORIGIN}/sitemap-soal-skd-cpns.xml`),
        thinEnv,
        baseTemplate
      );
      expect(smRes?.status).toBe(200);
      const smXml = await smRes!.text();
      expect(smXml).toContain('/soal/skd-cpns/VALID-1');
      expect(smXml).not.toContain('/soal/skd-cpns/THIN-1');
    } finally {
      vi.unstubAllGlobals();
    }

    // 6. robots.txt includes ClaudeBot, Allow /soal/ & /kisi-kisi/, Disallow private routes
    const robots = buildRobotsTxt(SEO_SITE_ORIGIN);
    expect(robots).toContain('User-agent: ClaudeBot');
    expect(robots).toContain('Allow: /soal/');
    expect(robots).toContain('Allow: /kisi-kisi/');
    for (const priv of ['/login', '/dashboard', '/tryout', '/pembayaran']) {
      expect(robots).toContain(`Disallow: ${priv}`);
    }

    // 7. Resilient fallback: rejected Supabase RPC never triggers HTTP 500
    vi.stubGlobal('fetch', async () => {
      throw new Error('simulated RPC timeout');
    });
    try {
      const fallbackRes = await handleSeoEdgeRequest(
        new Request(`${SEO_SITE_ORIGIN}/soal/skd-cpns/${sampleFree.code}`),
        {
          SITE_URL: SEO_SITE_ORIGIN,
          SUPABASE_URL: 'https://timeout-test.supabase.co',
          SUPABASE_ANON_KEY: 'anon-test'
        },
        baseTemplate
      );
      expect(fallbackRes?.status).toBe(200);
      expect(fallbackRes?.headers.get('Link')).toContain(`rel="canonical"`);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
