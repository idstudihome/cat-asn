// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Admin from '../src/Admin';
import {
  AdminTrafficWorkspace,
  buildTrafficCsvContent,
  type OwnerTrafficStats
} from '../src/components/admin/AdminTrafficWorkspace';
import {
  resetTrackerForTesting,
  setTrackerSuppressed,
  trackPublicPageview
} from '../src/services/visitTracker';
import {
  classifySourceChannel,
  hashVisitorAnon,
  isBotUserAgent
} from '../functions/_lib/trafficHelpers';
import { handleTrackVisitRequest } from '../functions/api/track-visit';
import { handleAdminAnalyticsGet } from '../functions/api/admin-analytics';

const MOCK_STATS: OwnerTrafficStats = {
  generated_at: new Date().toISOString(),
  range: '24h',
  online_now: 3,
  active_pages_now: [
    { path: '/soal/skd-cpns/CAT001', page_type: 'soal', online_visitors: 2 },
    { path: '/uji-coba', page_type: 'uji-coba', online_visitors: 1 }
  ],
  summary: {
    visits_today: 42,
    unique_today: 28,
    visits_range: 42,
    unique_range: 28,
    prev_visits_range: 30,
    prev_unique_range: 20,
    sessions_range: 31,
    bounce_rate_pct: 22.5,
    avg_dwell_seconds: 94,
    avg_scroll_pct: 71,
    returning_pct: 32.1,
    pwa_pct: 14.3,
    high_intent_visitors: 9
  },
  time_series: Array.from({ length: 24 }, (_, idx) => ({
    label: `${String(idx).padStart(2, '0')}:00`,
    bucket_key: `2026-12-28T${String(idx).padStart(2, '0')}:00:00`,
    visits: idx === 19 ? 11 : idx % 3 === 0 ? 3 : 1,
    unique_visitors: idx === 19 ? 8 : idx % 3 === 0 ? 2 : 1,
    high_intent: idx === 19 ? 4 : idx % 5 === 0 ? 1 : 0
  })),
  funnel: {
    total_unique: 28,
    content_readers: 21,
    trial_players: 12,
    package_or_qris_intent: 6
  },
  track_interest: [
    { track_slug: 'skd-cpns', label: 'SKD CPNS', visits: 18, unique_visitors: 12 },
    { track_slug: 'pppk-guru', label: 'PPPK Guru', visits: 8, unique_visitors: 6 },
    { track_slug: 'pppk-nakes', label: 'PPPK Nakes', visits: 6, unique_visitors: 4 },
    { track_slug: 'pppk-teknis', label: 'PPPK Teknis', visits: 4, unique_visitors: 3 },
    { track_slug: 'ukom-nakes', label: 'UKOM Nakes', visits: 4, unique_visitors: 2 },
    { track_slug: 'sekolah-kedinasan', label: 'Sekolah Kedinasan', visits: 2, unique_visitors: 1 }
  ],
  top_locations: [
    { city: 'Surabaya', region: 'Jawa Timur', country: 'ID', visits: 14, unique_visitors: 9, avg_dwell_seconds: 112 },
    { city: 'Bandung', region: 'Jawa Barat', country: 'ID', visits: 9, unique_visitors: 6, avg_dwell_seconds: 86 }
  ],
  top_isps: [
    { isp: 'Telkomsel', visits: 16, unique_visitors: 11 },
    { isp: 'IndiHome', visits: 12, unique_visitors: 8 }
  ],
  top_pages: [
    { path: '/soal/skd-cpns/CAT001', page_type: 'soal', visits: 15, unique_visitors: 11, avg_dwell_seconds: 108, avg_scroll_pct: 78 },
    { path: '/uji-coba', page_type: 'uji-coba', visits: 12, unique_visitors: 9, avg_dwell_seconds: 140, avg_scroll_pct: 84 }
  ],
  top_sources: {
    channels: [
      { channel: 'Google', visits: 18, unique_visitors: 12 },
      { channel: 'AI Search', visits: 7, unique_visitors: 5 },
      { channel: 'WhatsApp', visits: 6, unique_visitors: 5 },
      { channel: 'Langsung', visits: 11, unique_visitors: 6 }
    ],
    referrers: [
      { host: 'chatgpt.com', visits: 5 },
      { host: 'perplexity.ai', visits: 2 }
    ],
    campaigns: [{ campaign: 'batch-cpns-2027', source: 'wa', visits: 4 }]
  },
  tech_breakdown: {
    devices: [
      { label: 'Mobile', visits: 29 },
      { label: 'Desktop', visits: 11 },
      { label: 'Tablet', visits: 2 }
    ],
    oses: [
      { label: 'Android', visits: 24 },
      { label: 'Windows', visits: 9 },
      { label: 'iOS', visits: 7 }
    ],
    browsers: [
      { label: 'Chrome', visits: 30 },
      { label: 'Safari', visits: 7 }
    ],
    connections: [
      { label: '4g', visits: 27 },
      { label: 'wifi', visits: 12 }
    ]
  },
  recent_visits: [
    {
      visit_key: 'vk-1',
      visited_at: new Date().toISOString(),
      last_seen_at: new Date().toISOString(),
      path: '/soal/skd-cpns/CAT001',
      page_type: 'soal',
      track_slug: 'skd-cpns',
      city: 'Surabaya',
      region: 'Jawa Timur',
      country: 'ID',
      isp: 'Telkomsel',
      source_channel: 'AI Search',
      referrer_host: 'chatgpt.com',
      utm_campaign: null,
      device_type: 'Mobile',
      os: 'Android',
      browser: 'Chrome',
      viewport: '390x844',
      connection_type: '4g',
      is_returning: true,
      is_pwa: false,
      dwell_seconds: 125,
      max_scroll_pct: 82,
      intent_events: ['trial_start', 'qris_open']
    },
    {
      visit_key: 'vk-2',
      visited_at: new Date(Date.now() - 20 * 60_000).toISOString(),
      last_seen_at: new Date(Date.now() - 20 * 60_000).toISOString(),
      path: '/paket/pppk-guru',
      page_type: 'paket',
      track_slug: 'pppk-guru',
      city: 'Bandung',
      region: 'Jawa Barat',
      country: 'ID',
      isp: 'IndiHome',
      source_channel: 'Google',
      referrer_host: 'google.com',
      utm_campaign: '=cmd|test',
      device_type: 'Desktop',
      os: 'Windows',
      browser: 'Chrome',
      viewport: '1440x900',
      connection_type: 'wifi',
      is_returning: false,
      is_pwa: true,
      dwell_seconds: 48,
      max_scroll_pct: 60,
      intent_events: ['package_view']
    }
  ]
};

describe('Visitor Intelligence & Realtime Traffic Analytics (Owner-Only)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    resetTrackerForTesting();
  });

  it('executes install/sql/24-visitor-analytics.sql in PostgreSQL (PGlite) with idempotent logging, engagement clamping, and owner-only 42501 RBAC', async () => {
    const db = new PGlite();
    const sqlPath = path.resolve(process.cwd(), 'install/sql/24-visitor-analytics.sql');
    const migrationSql = readFileSync(sqlPath, 'utf8');

    const ownerUid = '11111111-1111-1111-1111-111111111111';
    const adminUid = '22222222-2222-2222-2222-222222222222';
    const participantUid = '33333333-3333-3333-3333-333333333333';
    const disabledOwnerUid = '44444444-4444-4444-4444-444444444444';

    await db.exec(`
      do $$ begin
        if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon nologin; end if;
        if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated nologin; end if;
        if not exists (select 1 from pg_roles where rolname = 'service_role') then create role service_role nologin; end if;
      end $$;
      create schema if not exists auth;
      create schema if not exists cat_private;
      create table if not exists cat_private.users (
        id uuid primary key,
        role text not null,
        enabled boolean not null default true
      );
      create or replace function auth.uid() returns uuid language sql stable as $$
        select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
      $$;
      insert into cat_private.users (id, role, enabled) values
        ('${ownerUid}', 'owner', true),
        ('${adminUid}', 'admin', true),
        ('${participantUid}', 'participant', true),
        ('${disabledOwnerUid}', 'owner', false);
    `);

    await db.exec(migrationSql);
    // Idempotency check: re-run cleanly
    await db.exec(migrationSql);

    // Log visit (duplicate visit_key stays 1 row, /admin is ignored)
    await db.exec(`
      select public.cat_log_page_visit(
        'vk-pg-1', '0123456789abcdef', 'sess-1', true, false,
        '/soal/skd-cpns/CAT001', 'soal', 'skd-cpns', 'chatgpt.com', 'AI Search',
        'chatgpt', 'referral', 'geo-2027', 'ID', 'Jawa Timur', 'Surabaya',
        'Asia/Jakarta', 'Telkomsel', 'Mobile', 'Android', 'Chrome', '390x844', '4g'
      );
      select public.cat_log_page_visit(
        'vk-pg-1', '0123456789abcdef', 'sess-1', false, true,
        '/paket/skd-cpns-2027', 'paket', 'skd-cpns', null, 'Langsung',
        null, null, null, 'ID', 'Jawa Barat', 'Bandung',
        'Asia/Jakarta', 'IndiHome', 'Desktop', 'Windows', 'Chrome', '1440x900', 'wifi'
      );
      select public.cat_log_page_visit(
        'vk-admin', 'fedcba9876543210', 'sess-admin', false, false,
        '/admin/orders', 'lainnya', null, null, 'Langsung',
        null, null, null, 'ID', 'Jakarta', 'Jakarta',
        'Asia/Jakarta', 'ISP', 'Desktop', 'macOS', 'Safari', '1440x900', 'wifi'
      );
    `);

    const countRes = await db.query<{ cnt: string }>(
      'select count(*)::text as cnt from cat_private.page_visits'
    );
    expect(Number(countRes.rows[0].cnt)).toBe(1);

    // Engagement updates keep GREATEST dwell/scroll and filter intent whitelist
    await db.exec(`
      select public.cat_update_visit_engagement('vk-pg-1', 120, 85, array['trial_start', 'evil_hack', 'qris_open']);
      select public.cat_update_visit_engagement('vk-pg-1', 40, 30, array['audio_play']);
    `);
    const rowRes = await db.query<{
      dwell_seconds: number;
      max_scroll_pct: number;
      intent_events: string[];
    }>(
      `select dwell_seconds, max_scroll_pct, intent_events from cat_private.page_visits where visit_key = 'vk-pg-1'`
    );
    expect(rowRes.rows[0].dwell_seconds).toBe(120);
    expect(rowRes.rows[0].max_scroll_pct).toBe(85);
    expect(rowRes.rows[0].intent_events).toEqual(['audio_play', 'qris_open', 'trial_start']);

    // Enforce 42501 for admin, participant, disabled owner, and null uid
    for (const badUid of ['', adminUid, participantUid, disabledOwnerUid]) {
      await db.exec(`select set_config('request.jwt.claim.sub', '${badUid}', false);`);
      await expect(
        db.query(`select public.cat_owner_traffic_stats('24h', 40) as stats`)
      ).rejects.toThrow(/FORBIDDEN_OWNER_ONLY/);
    }

    // Active owner gets complete aggregated stats
    await db.exec(`select set_config('request.jwt.claim.sub', '${ownerUid}', false);`);
    const statsRes = await db.query<{ stats: OwnerTrafficStats }>(
      `select public.cat_owner_traffic_stats('24h', 40) as stats`
    );
    const stats = statsRes.rows[0].stats;
    expect(stats.online_now).toBe(1);
    expect(stats.summary.visits_range).toBe(1);
    expect(stats.summary.unique_range).toBe(1);
    expect(stats.summary.high_intent_visitors).toBe(1);
    expect(stats.funnel.total_unique).toBe(1);
    expect(stats.funnel.trial_players).toBe(1);
    expect(stats.funnel.package_or_qris_intent).toBe(1);
    expect(stats.track_interest).toHaveLength(6);
    expect(stats.top_locations[0].city).toBe('Surabaya');
    expect(stats.top_sources.channels[0].channel).toBe('AI Search');
    expect(stats.recent_visits).toHaveLength(1);
    expect(stats.recent_visits[0].intent_events).toEqual([
      'audio_play',
      'qris_open',
      'trial_start'
    ]);
  }, 20_000);

  it('tracks visits with Cloudflare request.cf GeoIP, anonymous SHA-256 hash (0 raw IP), AI Search attribution, and silently skips bots & /admin', async () => {
    const rpcCalls: Array<{ url: string; body: Record<string, unknown> }> = [];
    const pending: Array<Promise<unknown>> = [];
    const fakeFetch: typeof fetch = async (input, init) => {
      rpcCalls.push({
        url: String(input),
        body: JSON.parse(String(init?.body || '{}')) as Record<string, unknown>
      });
      return new Response(null, { status: 204 });
    };

    const env = {
      CF_PAGES: '1',
      ALLOWED_ORIGINS: 'https://cat.studihome.id',
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_ANON_KEY: 'anon-key'
    };

    // Valid visit from ChatGPT on Mobile Android
    const req = new Request('https://cat.studihome.id/api/track-visit', {
      method: 'POST',
      headers: {
        Origin: 'https://cat.studihome.id',
        Host: 'cat.studihome.id',
        'Content-Type': 'application/json',
        'CF-Connecting-IP': '203.0.113.42',
        'User-Agent': 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'
      },
      body: JSON.stringify({
        kind: 'pageview',
        visitKey: 'vk-edge-1',
        sessionId: 'sess-edge-1',
        isReturning: true,
        isPwa: false,
        path: '/soal/skd-cpns/CAT001',
        referrer: 'https://chatgpt.com/c/abc',
        viewport: '390x844',
        connectionType: '4g'
      })
    });
    Object.defineProperty(req, 'cf', {
      value: {
        country: 'ID',
        region: 'Jawa Timur',
        city: 'Surabaya',
        timezone: 'Asia/Jakarta',
        asOrganization: 'Telkomsel'
      }
    });

    const res = await handleTrackVisitRequest(req, env, {
      waitUntil: p => pending.push(p),
      fetchImpl: fakeFetch
    });
    await Promise.all(pending);

    expect(res.status).toBe(204);
    expect(rpcCalls).toHaveLength(1);
    expect(rpcCalls[0].url).toContain('cat_log_page_visit');
    expect(rpcCalls[0].body.p_city).toBe('Surabaya');
    expect(rpcCalls[0].body.p_region).toBe('Jawa Timur');
    expect(rpcCalls[0].body.p_isp).toBe('Telkomsel');
    expect(rpcCalls[0].body.p_source_channel).toBe('AI Search');
    expect(rpcCalls[0].body.p_track_slug).toBe('skd-cpns');
    expect(rpcCalls[0].body.p_visitor_hash).toMatch(/^[a-f0-9]{16}$/);
    expect(JSON.stringify(rpcCalls[0].body)).not.toContain('203.0.113.42');

    // Hash matches deterministic SHA-256 helper
    expect(rpcCalls[0].body.p_visitor_hash).toBe(
      await hashVisitorAnon(
        '203.0.113.42',
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'
      )
    );

    // Bot & /admin must be silently dropped
    expect(isBotUserAgent('Googlebot/2.1')).toBe(true);
    expect(isBotUserAgent('GPTBot/1.0')).toBe(true);
    expect(classifySourceChannel({ referrerHost: 'perplexity.ai' })).toBe('AI Search');
    const botRes = await handleTrackVisitRequest(
      new Request('https://cat.studihome.id/api/track-visit', {
        method: 'POST',
        headers: {
          Origin: 'https://cat.studihome.id',
          Host: 'cat.studihome.id',
          'User-Agent': 'GPTBot/1.0'
        },
        body: JSON.stringify({ kind: 'pageview', visitKey: 'bot', sessionId: 'b', path: '/' })
      }),
      env,
      { waitUntil: p => pending.push(p), fetchImpl: fakeFetch }
    );
    expect(botRes.status).toBe(204);
    expect(rpcCalls).toHaveLength(1);

    const adminPathRes = await handleTrackVisitRequest(
      new Request('https://cat.studihome.id/api/track-visit', {
        method: 'POST',
        headers: {
          Origin: 'https://cat.studihome.id',
          Host: 'cat.studihome.id',
          'User-Agent': 'Mozilla/5.0 Chrome/131.0'
        },
        body: JSON.stringify({ kind: 'pageview', visitKey: 'adm', sessionId: 'a', path: '/admin' })
      }),
      env,
      { waitUntil: p => pending.push(p), fetchImpl: fakeFetch }
    );
    expect(adminPathRes.status).toBe(204);
    expect(rpcCalls).toHaveLength(1);

    // Engagement clamps bounds & filters intents
    const engRes = await handleTrackVisitRequest(
      new Request('https://cat.studihome.id/api/track-visit', {
        method: 'POST',
        headers: {
          Origin: 'https://cat.studihome.id',
          Host: 'cat.studihome.id',
          'User-Agent': 'Mozilla/5.0 Chrome/131.0'
        },
        body: JSON.stringify({
          kind: 'engagement',
          visitKey: 'vk-edge-1',
          dwellSeconds: 99999,
          maxScrollPct: 140,
          intentEvents: ['buy_click', 'fake_event', 'qris_open']
        })
      }),
      env,
      { waitUntil: p => pending.push(p), fetchImpl: fakeFetch }
    );
    await Promise.all(pending);
    expect(engRes.status).toBe(204);
    expect(rpcCalls[1].body.p_dwell_seconds).toBe(3600);
    expect(rpcCalls[1].body.p_max_scroll_pct).toBe(100);
    expect(rpcCalls[1].body.p_intent_events).toEqual(['buy_click', 'qris_open']);
  });

  it('locks GET /api/admin-analytics strictly to active owner (403 for admin/participant/disabled, 401 without token)', async () => {
    const env = {
      CF_PAGES: '1',
      ALLOWED_ORIGINS: 'https://cat.studihome.id',
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_ANON_KEY: 'anon-key'
    };

    const makeAuthFetch = (role: string, enabled: boolean, rpcStatus = 200, rpcBody = JSON.stringify(MOCK_STATS)): typeof fetch =>
      async input => {
        const u = String(input);
        if (u.endsWith('/auth/v1/user')) {
          return new Response(JSON.stringify({ id: 'u-1', email: 'u@example.com' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }
        if (u.includes('cat-api')) {
          return new Response(JSON.stringify({ data: { role, enabled, email: 'u@example.com' } }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }
        if (u.includes('cat_owner_traffic_stats')) {
          return new Response(rpcBody, {
            status: rpcStatus,
            headers: { 'Content-Type': 'application/json' }
          });
        }
        return new Response('not found', { status: 404 });
      };

    const mkReq = (token?: string) =>
      new Request('https://cat.studihome.id/api/admin-analytics?range=24h', {
        method: 'GET',
        headers: {
          Origin: 'https://cat.studihome.id',
          Host: 'cat.studihome.id',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
      });

    expect((await handleAdminAnalyticsGet(mkReq(), env, makeAuthFetch('owner', true))).status).toBe(401);
    expect((await handleAdminAnalyticsGet(mkReq('t-admin'), env, makeAuthFetch('admin', true))).status).toBe(403);
    expect((await handleAdminAnalyticsGet(mkReq('t-part'), env, makeAuthFetch('participant', true))).status).toBe(403);
    expect((await handleAdminAnalyticsGet(mkReq('t-dis'), env, makeAuthFetch('owner', false))).status).toBe(403);

    const okRes = await handleAdminAnalyticsGet(mkReq('t-owner'), env, makeAuthFetch('owner', true));
    expect(okRes.status).toBe(200);
    const okJson = (await okRes.json()) as { ok: boolean; stats: OwnerTrafficStats };
    expect(okJson.ok).toBe(true);
    expect(okJson.stats.online_now).toBe(3);

    const migRes = await handleAdminAnalyticsGet(
      mkReq('t-owner'),
      env,
      makeAuthFetch('owner', true, 404, '{"code":"PGRST202","message":"Could not find the function"}')
    );
    expect(migRes.status).toBe(200);
    const migJson = (await migRes.json()) as { ok: boolean; migrationRequired: boolean };
    expect(migJson.ok).toBe(false);
    expect(migJson.migrationRequired).toBe(true);
  });

  it('hides Trafik tab completely from role=admin and renders full AdminTrafficWorkspace for owner with CSV formula guard', async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      if (String(input).includes('/api/admin-analytics')) {
        return new Response(JSON.stringify({ ok: true, stats: MOCK_STATS }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      return new Response('{}', { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);

    // 1. Role `admin` (Order-only): NO Trafik tab & 0 analytics fetch
    const { unmount } = render(<Admin actorRole="admin" onError={() => undefined} />);
    expect(screen.queryByRole('tab', { name: /trafik/i })).toBeNull();
    expect(screen.queryByTestId('admin-traffic-workspace')).toBeNull();
    expect(fetchMock.mock.calls.some(c => String(c[0]).includes('/api/admin-analytics'))).toBe(false);
    unmount();

    // 2. Role `owner`: renders Trafik tab & opens AdminTrafficWorkspace
    render(<Admin actorRole="owner" onError={() => undefined} />);
    const trafficTab = screen.getByRole('tab', { name: /trafik/i });
    fireEvent.click(trafficTab);
    await waitFor(() => {
      expect(screen.getByTestId('admin-traffic-workspace')).toBeTruthy();
    });
    expect(await screen.findByText('Smart Insights')).toBeTruthy();
    expect(screen.getAllByText('Surabaya').length).toBeGreaterThan(0);
    expect(screen.getAllByText('AI Search').length).toBeGreaterThan(0);
    expect(screen.getByRole('img', { name: /grafik tren kunjungan/i })).toBeTruthy();

    // 3. CSV export neutralizes formula injection (=cmd|test -> '=cmd|test)
    const csv = buildTrafficCsvContent(MOCK_STATS.recent_visits);
    expect(csv).toContain("'=cmd|test");
    expect(csv).toContain('Surabaya');

    // 4. Headless tracker suppresses when admin is active
    const beaconSpy = vi.fn(() => true);
    Object.defineProperty(navigator, 'sendBeacon', {
      value: beaconSpy,
      configurable: true
    });
    setTrackerSuppressed(true);
    trackPublicPageview('/soal/skd-cpns/CAT001', '');
    expect(beaconSpy).not.toHaveBeenCalled();

    // Direct standalone render check (filter reset interaction)
    render(<AdminTrafficWorkspace useRemoteAdminApi={false} />);
    await waitFor(() => {
      expect(screen.getAllByText('Bandung').length).toBeGreaterThan(0);
    });
  });
});
