// @vitest-environment node
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  SEO_PACKAGE_ROUTES,
  SEO_PILLAR_ROUTES,
  SEO_SITE_ORIGIN,
  WEBSUB_HUB_URL,
  buildAtomFeedXml,
  buildDomainQuestionsSitemapXml,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildPagesSitemapXml,
  buildQuestionJsonLd,
  buildRobotsTxt,
  buildSitemapIndexXml,
  sanitizeQuestionForPublicSeo,
  stripTrailingUjiLive
} from '../src/engine/seoCatalog';
import { buildPublicQuestionIndex } from '../src/engine/publicQuestionIndex';
import {
  INDEXNOW_ENDPOINT,
  buildDeltaUrlsForQuestions,
  resetAutoIndexMemoryState,
  runAutoIndexPush,
  validateAllowlistedSeoUrl
} from '../functions/_lib/autoIndexEngine';
import {
  collectAuditPaywallReport,
  handleSeoEdgeRequest,
  loadSeoDataset,
  paginateSupabaseRows,
  renderQuestionSsrBody
} from '../functions/_lib/seoEdge';
import {
  onRequestGet as seoAdminGet,
  onRequestPost as seoAdminPost
} from '../functions/api/seo-admin';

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
    expect(sitemapIndex).toContain('/sitemap-pages.xml');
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
    expect((pagesXml.match(/<loc>/g) || []).length).toBe(
      1 + SEO_PACKAGE_ROUTES.length + SEO_PILLAR_ROUTES.length
    );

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
    expect(body403.message).toContain('owner/admin');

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
});
