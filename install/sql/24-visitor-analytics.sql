-- ==============================================================================
-- MIGRASI 24: VISITOR INTELLIGENCE & REALTIME TRAFFIC ANALYTICS (UU PDP / FREE)
-- File: install/sql/24-visitor-analytics.sql
--
-- Karakteristik Utama:
--   - Skema privat `cat_private.page_visits` dengan RLS aktif (0 akses publik).
--   - Privacy-First (UU PDP): 0 penyimpanan IP mentah (hanya `visitor_hash`
--     SHA-256 anonim harian 16-hex).
--   - Hemat Kuota & Egress Free Plan:
--       1. `public.cat_log_page_visit(...)`         -> write-only (void / 0 egress)
--       2. `public.cat_update_visit_engagement(...)`-> write-only (void / 0 egress)
--       3. `public.cat_owner_traffic_stats(...)`    -> agregasi owner-only (~12-18 KB)
--   - Auto-retention ringan (~1% insert menghapus baris > 30 hari).
--   - Aman dijalankan berulang kali (idempoten).
-- ==============================================================================

reset role;

create schema if not exists cat_private;

-- ------------------------------------------------------------------------------
-- 1. Tabel Privat `cat_private.page_visits`
-- ------------------------------------------------------------------------------
create table if not exists cat_private.page_visits (
  id bigserial primary key,
  visit_key text unique not null,
  visited_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  visitor_hash text not null,
  session_id text not null,
  is_returning boolean not null default false,
  is_pwa boolean not null default false,
  path text not null,
  page_type text not null,
  track_slug text,
  referrer_host text,
  source_channel text not null,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  country text,
  region text,
  city text,
  timezone text,
  isp text,
  device_type text not null,
  os text,
  browser text,
  viewport text,
  connection_type text,
  dwell_seconds int not null default 0,
  max_scroll_pct int not null default 0,
  intent_events text[] not null default '{}'
);

-- Pastikan constraint nilai tetap rapi jika tabel baru dibuat
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'page_visits_page_type_check'
      and conrelid = 'cat_private.page_visits'::regclass
  ) then
    alter table cat_private.page_visits
      add constraint page_visits_page_type_check
      check (page_type in ('beranda', 'modul', 'uji-coba', 'kisi-kisi', 'paket', 'soal', 'lainnya'));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'page_visits_track_slug_check'
      and conrelid = 'cat_private.page_visits'::regclass
  ) then
    alter table cat_private.page_visits
      add constraint page_visits_track_slug_check
      check (
        track_slug is null or track_slug in (
          'skd-cpns', 'pppk-guru', 'pppk-nakes', 'pppk-teknis', 'ukom-nakes', 'sekolah-kedinasan'
        )
      );
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'page_visits_device_type_check'
      and conrelid = 'cat_private.page_visits'::regclass
  ) then
    alter table cat_private.page_visits
      add constraint page_visits_device_type_check
      check (device_type in ('Mobile', 'Tablet', 'Desktop'));
  end if;
end $$;

create index if not exists idx_page_visits_visited_at
  on cat_private.page_visits (visited_at desc);

create index if not exists idx_page_visits_last_seen_at
  on cat_private.page_visits (last_seen_at desc);

create index if not exists idx_page_visits_visited_visitor
  on cat_private.page_visits (visited_at desc, visitor_hash);

create index if not exists idx_page_visits_session_visited
  on cat_private.page_visits (session_id, visited_at desc);

alter table cat_private.page_visits enable row level security;
revoke all on table cat_private.page_visits from public, anon, authenticated;

-- ------------------------------------------------------------------------------
-- 2. RPC Write-Only 1: `public.cat_log_page_visit`
-- ------------------------------------------------------------------------------
create or replace function public.cat_log_page_visit(
  p_visit_key text,
  p_visitor_hash text,
  p_session_id text,
  p_is_returning boolean default false,
  p_is_pwa boolean default false,
  p_path text default '/',
  p_page_type text default 'lainnya',
  p_track_slug text default null,
  p_referrer_host text default null,
  p_source_channel text default 'Langsung',
  p_utm_source text default null,
  p_utm_medium text default null,
  p_utm_campaign text default null,
  p_country text default null,
  p_region text default null,
  p_city text default null,
  p_timezone text default null,
  p_isp text default null,
  p_device_type text default 'Desktop',
  p_os text default null,
  p_browser text default null,
  p_viewport text default null,
  p_connection_type text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_visit_key text := left(btrim(coalesce(p_visit_key, '')), 64);
  v_visitor_hash text := left(lower(btrim(coalesce(p_visitor_hash, ''))), 32);
  v_session_id text := left(btrim(coalesce(p_session_id, '')), 64);
  v_path text := left(btrim(coalesce(p_path, '')), 200);
  v_page_type text := lower(btrim(coalesce(p_page_type, 'lainnya')));
  v_track_slug text := nullif(lower(btrim(coalesce(p_track_slug, ''))), '');
  v_source_channel text := btrim(coalesce(p_source_channel, 'Langsung'));
  v_device_type text := initcap(lower(btrim(coalesce(p_device_type, 'Desktop'))));
begin
  -- Tolak payload kosong / path privat admin
  if v_visit_key = '' or v_visitor_hash = '' or v_session_id = '' or v_path = '' then
    return;
  end if;
  if left(v_path, 1) <> '/' then
    v_path := '/' || v_path;
  end if;
  if lower(v_path) like '/admin%' then
    return;
  end if;

  -- Normalisasi whitelist enum
  if v_page_type not in ('beranda', 'modul', 'uji-coba', 'kisi-kisi', 'paket', 'soal', 'lainnya') then
    v_page_type := 'lainnya';
  end if;

  if v_track_slug is not null and v_track_slug not in (
    'skd-cpns', 'pppk-guru', 'pppk-nakes', 'pppk-teknis', 'ukom-nakes', 'sekolah-kedinasan'
  ) then
    v_track_slug := null;
  end if;

  if v_source_channel not in (
    'Google', 'Bing', 'AI Search', 'WhatsApp', 'Media Sosial', 'Studihome', 'UTM Kampanye', 'Langsung', 'Lainnya'
  ) then
    v_source_channel := 'Lainnya';
  end if;

  if v_device_type not in ('Mobile', 'Tablet', 'Desktop') then
    v_device_type := 'Desktop';
  end if;

  insert into cat_private.page_visits (
    visit_key,
    visited_at,
    last_seen_at,
    visitor_hash,
    session_id,
    is_returning,
    is_pwa,
    path,
    page_type,
    track_slug,
    referrer_host,
    source_channel,
    utm_source,
    utm_medium,
    utm_campaign,
    country,
    region,
    city,
    timezone,
    isp,
    device_type,
    os,
    browser,
    viewport,
    connection_type
  ) values (
    v_visit_key,
    now(),
    now(),
    v_visitor_hash,
    v_session_id,
    coalesce(p_is_returning, false),
    coalesce(p_is_pwa, false),
    v_path,
    v_page_type,
    v_track_slug,
    nullif(left(lower(btrim(coalesce(p_referrer_host, ''))), 120), ''),
    v_source_channel,
    nullif(left(btrim(coalesce(p_utm_source, '')), 64), ''),
    nullif(left(btrim(coalesce(p_utm_medium, '')), 64), ''),
    nullif(left(btrim(coalesce(p_utm_campaign, '')), 80), ''),
    nullif(left(upper(btrim(coalesce(p_country, ''))), 8), ''),
    nullif(left(btrim(coalesce(p_region, '')), 80), ''),
    nullif(left(btrim(coalesce(p_city, '')), 80), ''),
    nullif(left(btrim(coalesce(p_timezone, '')), 64), ''),
    nullif(left(btrim(coalesce(p_isp, '')), 100), ''),
    v_device_type,
    nullif(left(btrim(coalesce(p_os, '')), 40), ''),
    nullif(left(btrim(coalesce(p_browser, '')), 40), ''),
    nullif(left(btrim(coalesce(p_viewport, '')), 24), ''),
    nullif(left(btrim(coalesce(p_connection_type, '')), 24), '')
  )
  on conflict (visit_key) do nothing;

  -- Auto-retention ringan (~1% insert): hapus log lebih tua dari 30 hari
  if random() < 0.01 then
    delete from cat_private.page_visits
    where visited_at < now() - interval '30 days';
  end if;
end;
$$;

revoke all on function public.cat_log_page_visit(
  text, text, text, boolean, boolean, text, text, text, text, text,
  text, text, text, text, text, text, text, text, text, text, text, text, text
) from public;
grant execute on function public.cat_log_page_visit(
  text, text, text, boolean, boolean, text, text, text, text, text,
  text, text, text, text, text, text, text, text, text, text, text, text, text
) to anon, authenticated, service_role;

-- ------------------------------------------------------------------------------
-- 3. RPC Write-Only 2: `public.cat_update_visit_engagement`
-- ------------------------------------------------------------------------------
create or replace function public.cat_update_visit_engagement(
  p_visit_key text,
  p_dwell_seconds int default 0,
  p_max_scroll_pct int default 0,
  p_intent_events text[] default '{}'
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_visit_key text := left(btrim(coalesce(p_visit_key, '')), 64);
  v_dwell int := least(greatest(coalesce(p_dwell_seconds, 0), 0), 3600);
  v_scroll int := least(greatest(coalesce(p_max_scroll_pct, 0), 0), 100);
  v_clean_intents text[];
begin
  if v_visit_key = '' then
    return;
  end if;

  select coalesce(array_agg(distinct ev), '{}')
  into v_clean_intents
  from (
    select lower(btrim(e)) as ev
    from unnest(coalesce(p_intent_events, '{}'::text[])) as e
    where lower(btrim(e)) in (
      'trial_start', 'audio_play', 'package_view', 'buy_click', 'qris_open', 'login_open'
    )
    limit 6
  ) s;

  update cat_private.page_visits pv
  set
    dwell_seconds = greatest(pv.dwell_seconds, v_dwell),
    max_scroll_pct = greatest(pv.max_scroll_pct, v_scroll),
    intent_events = coalesce(
      (
        select array_agg(x order by x)
        from (
          select distinct ev as x
          from unnest(pv.intent_events || coalesce(v_clean_intents, '{}'::text[])) as ev
          where ev in (
            'trial_start', 'audio_play', 'package_view', 'buy_click', 'qris_open', 'login_open'
          )
          order by ev
          limit 6
        ) merged
      ),
      '{}'::text[]
    ),
    last_seen_at = now()
  where pv.visit_key = v_visit_key
    and pv.visited_at >= now() - interval '6 hours';
end;
$$;

revoke all on function public.cat_update_visit_engagement(text, int, int, text[]) from public;
grant execute on function public.cat_update_visit_engagement(text, int, int, text[]) to anon, authenticated, service_role;

-- ------------------------------------------------------------------------------
-- 4. RPC Read Agregasi Khusus Owner: `public.cat_owner_traffic_stats`
-- ------------------------------------------------------------------------------
create or replace function public.cat_owner_traffic_stats(
  p_range text default '24h',
  p_recent_limit int default 40
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_is_owner boolean := false;
  v_range text := lower(btrim(coalesce(p_range, '24h')));
  v_limit int := least(greatest(coalesce(p_recent_limit, 40), 1), 50);
  v_now timestamptz := now();
  v_now_wib timestamp := v_now at time zone 'Asia/Jakarta';
  v_today_start timestamptz := (date_trunc('day', v_now at time zone 'Asia/Jakarta') at time zone 'Asia/Jakarta');
  v_range_start timestamptz;
  v_prev_start timestamptz;
  v_prev_end timestamptz;
  v_result jsonb;
begin
  -- Verifikasi ketat Owner aktif di level SQL (tolak admin/participant/anon)
  if v_uid is null then
    raise exception 'FORBIDDEN_OWNER_ONLY' using errcode = '42501';
  end if;

  select exists (
    select 1
    from cat_private.users u
    where u.id = v_uid
      and lower(coalesce(u.role, '')) = 'owner'
      and coalesce(u.enabled, false) = true
  ) into v_is_owner;

  if not v_is_owner then
    raise exception 'FORBIDDEN_OWNER_ONLY' using errcode = '42501';
  end if;

  if v_range not in ('24h', '7d', '30d') then
    v_range := '24h';
  end if;

  if v_range = '24h' then
    v_range_start := v_now - interval '24 hours';
    v_prev_start := v_now - interval '48 hours';
    v_prev_end := v_range_start;
  elsif v_range = '7d' then
    v_range_start := (date_trunc('day', v_now_wib) - interval '6 days') at time zone 'Asia/Jakarta';
    v_prev_start := v_range_start - interval '7 days';
    v_prev_end := v_range_start;
  else
    v_range_start := (date_trunc('day', v_now_wib) - interval '29 days') at time zone 'Asia/Jakarta';
    v_prev_start := v_range_start - interval '30 days';
    v_prev_end := v_range_start;
  end if;

  with range_rows as (
    select *
    from cat_private.page_visits pv
    where pv.visited_at >= v_range_start
      and pv.visited_at <= v_now
  ),
  prev_rows as (
    select pv.visitor_hash
    from cat_private.page_visits pv
    where pv.visited_at >= v_prev_start
      and pv.visited_at < v_prev_end
  ),
  today_rows as (
    select pv.visitor_hash
    from cat_private.page_visits pv
    where pv.visited_at >= v_today_start
      and pv.visited_at <= v_now
  ),
  online_rows as (
    select pv.visitor_hash, pv.path, pv.page_type
    from cat_private.page_visits pv
    where pv.last_seen_at >= v_now - interval '5 minutes'
  ),
  session_stats as (
    select
      r.session_id,
      count(*)::int as pv_count,
      max(r.dwell_seconds)::int as max_dwell
    from range_rows r
    group by r.session_id
  ),
  summary_agg as (
    select
      (select count(*)::int from today_rows) as visits_today,
      (select count(distinct visitor_hash)::int from today_rows) as unique_today,
      count(*)::int as visits_range,
      count(distinct r.visitor_hash)::int as unique_range,
      (select count(*)::int from prev_rows) as prev_visits_range,
      (select count(distinct visitor_hash)::int from prev_rows) as prev_unique_range,
      (select count(*)::int from session_stats) as sessions_range,
      coalesce(
        round(
          (select count(*) filter (where pv_count = 1 and max_dwell < 15)::numeric from session_stats)
          * 100.0
          / nullif((select count(*)::numeric from session_stats), 0),
          1
        ),
        0
      ) as bounce_rate_pct,
      coalesce(round(avg(r.dwell_seconds)::numeric), 0)::int as avg_dwell_seconds,
      coalesce(round(avg(r.max_scroll_pct)::numeric), 0)::int as avg_scroll_pct,
      coalesce(
        round(
          count(*) filter (where r.is_returning)::numeric * 100.0 / nullif(count(*)::numeric, 0),
          1
        ),
        0
      ) as returning_pct,
      coalesce(
        round(
          count(*) filter (where r.is_pwa)::numeric * 100.0 / nullif(count(*)::numeric, 0),
          1
        ),
        0
      ) as pwa_pct,
      count(distinct r.visitor_hash) filter (
        where r.intent_events && array['buy_click', 'qris_open', 'package_view', 'trial_start']::text[]
      )::int as high_intent_visitors
    from range_rows r
  ),
  buckets as (
    select
      case
        when v_range = '24h' then
          date_trunc('hour', v_now_wib) - make_interval(hours => g.i)
        else
          date_trunc('day', v_now_wib) - make_interval(days => g.i)
      end as bucket_wib
    from generate_series(
      case when v_range = '24h' then 23 when v_range = '7d' then 6 else 29 end,
      0,
      -1
    ) as g(i)
  ),
  bucket_counts as (
    select
      case
        when v_range = '24h' then date_trunc('hour', r.visited_at at time zone 'Asia/Jakarta')
        else date_trunc('day', r.visited_at at time zone 'Asia/Jakarta')
      end as bucket_wib,
      count(*)::int as visits,
      count(distinct r.visitor_hash)::int as unique_visitors,
      count(distinct r.visitor_hash) filter (
        where r.intent_events && array['buy_click', 'qris_open', 'package_view', 'trial_start']::text[]
      )::int as high_intent
    from range_rows r
    group by 1
  ),
  series_rows as (
    select
      case
        when v_range = '24h' then to_char(b.bucket_wib, 'HH24:00')
        else to_char(b.bucket_wib, 'DD/MM')
      end as label,
      to_char(b.bucket_wib, 'YYYY-MM-DD"T"HH24:00:00') as bucket_key,
      coalesce(bc.visits, 0)::int as visits,
      coalesce(bc.unique_visitors, 0)::int as unique_visitors,
      coalesce(bc.high_intent, 0)::int as high_intent
    from buckets b
    left join bucket_counts bc on bc.bucket_wib = b.bucket_wib
    order by b.bucket_wib asc
  ),
  funnel_agg as (
    select
      count(distinct r.visitor_hash)::int as total_unique,
      count(distinct r.visitor_hash) filter (
        where r.page_type in ('modul', 'kisi-kisi', 'soal', 'paket', 'uji-coba')
           or r.dwell_seconds >= 10
           or r.max_scroll_pct >= 25
      )::int as content_readers,
      count(distinct r.visitor_hash) filter (
        where r.page_type = 'uji-coba'
           or r.intent_events && array['trial_start', 'audio_play']::text[]
      )::int as trial_players,
      count(distinct r.visitor_hash) filter (
        where r.page_type = 'paket'
           or r.intent_events && array['package_view', 'buy_click', 'qris_open']::text[]
      )::int as package_or_qris_intent
    from range_rows r
  ),
  all_tracks(slug, label) as (
    values
      ('skd-cpns', 'SKD CPNS'),
      ('pppk-guru', 'PPPK Guru'),
      ('pppk-nakes', 'PPPK Nakes'),
      ('pppk-teknis', 'PPPK Teknis'),
      ('ukom-nakes', 'UKOM Nakes'),
      ('sekolah-kedinasan', 'Sekolah Kedinasan')
  ),
  track_rows as (
    select
      t.slug as track_slug,
      t.label,
      count(r.id)::int as visits,
      count(distinct r.visitor_hash)::int as unique_visitors
    from all_tracks t
    left join range_rows r on r.track_slug = t.slug
    group by t.slug, t.label
    order by visits desc, unique_visitors desc, t.slug asc
  ),
  location_rows as (
    select
      coalesce(nullif(r.city, ''), 'Tidak diketahui') as city,
      coalesce(nullif(r.region, ''), '') as region,
      coalesce(nullif(r.country, ''), 'ID') as country,
      count(*)::int as visits,
      count(distinct r.visitor_hash)::int as unique_visitors,
      coalesce(round(avg(r.dwell_seconds)::numeric), 0)::int as avg_dwell_seconds
    from range_rows r
    group by 1, 2, 3
    order by visits desc, unique_visitors desc
    limit 12
  ),
  isp_rows as (
    select
      coalesce(nullif(r.isp, ''), 'Tidak diketahui') as isp,
      count(*)::int as visits,
      count(distinct r.visitor_hash)::int as unique_visitors
    from range_rows r
    group by 1
    order by visits desc
    limit 6
  ),
  page_rows as (
    select
      r.path,
      max(r.page_type) as page_type,
      count(*)::int as visits,
      count(distinct r.visitor_hash)::int as unique_visitors,
      coalesce(round(avg(r.dwell_seconds)::numeric), 0)::int as avg_dwell_seconds,
      coalesce(round(avg(r.max_scroll_pct)::numeric), 0)::int as avg_scroll_pct
    from range_rows r
    group by r.path
    order by visits desc, unique_visitors desc
    limit 12
  ),
  source_channels as (
    select
      r.source_channel as channel,
      count(*)::int as visits,
      count(distinct r.visitor_hash)::int as unique_visitors
    from range_rows r
    group by r.source_channel
    order by visits desc
  ),
  referrer_hosts as (
    select
      r.referrer_host as host,
      count(*)::int as visits
    from range_rows r
    where r.referrer_host is not null and r.referrer_host <> ''
    group by r.referrer_host
    order by visits desc
    limit 6
  ),
  utm_campaigns as (
    select
      r.utm_campaign as campaign,
      max(coalesce(r.utm_source, '')) as source,
      count(*)::int as visits
    from range_rows r
    where r.utm_campaign is not null and r.utm_campaign <> ''
    group by r.utm_campaign
    order by visits desc
    limit 6
  ),
  device_rows as (
    select r.device_type as label, count(*)::int as visits
    from range_rows r
    group by r.device_type
    order by visits desc
  ),
  os_rows as (
    select coalesce(nullif(r.os, ''), 'Lainnya') as label, count(*)::int as visits
    from range_rows r
    group by 1
    order by visits desc
    limit 5
  ),
  browser_rows as (
    select coalesce(nullif(r.browser, ''), 'Lainnya') as label, count(*)::int as visits
    from range_rows r
    group by 1
    order by visits desc
    limit 5
  ),
  connection_rows as (
    select coalesce(nullif(r.connection_type, ''), 'Tidak diketahui') as label, count(*)::int as visits
    from range_rows r
    group by 1
    order by visits desc
    limit 4
  ),
  active_pages as (
    select
      o.path,
      max(o.page_type) as page_type,
      count(distinct o.visitor_hash)::int as online_visitors
    from online_rows o
    group by o.path
    order by online_visitors desc, o.path asc
    limit 5
  ),
  recent_rows as (
    select
      r.visit_key,
      r.visited_at,
      r.last_seen_at,
      r.path,
      r.page_type,
      r.track_slug,
      r.city,
      r.region,
      r.country,
      r.isp,
      r.source_channel,
      r.referrer_host,
      r.utm_campaign,
      r.device_type,
      r.os,
      r.browser,
      r.viewport,
      r.connection_type,
      r.is_returning,
      r.is_pwa,
      r.dwell_seconds,
      r.max_scroll_pct,
      r.intent_events
    from range_rows r
    order by r.visited_at desc
    limit v_limit
  )
  select jsonb_build_object(
    'generated_at', v_now,
    'range', v_range,
    'online_now', (select count(distinct visitor_hash)::int from online_rows),
    'active_pages_now', coalesce((select jsonb_agg(to_jsonb(ap)) from active_pages ap), '[]'::jsonb),
    'summary', (select to_jsonb(sa) from summary_agg sa),
    'time_series', coalesce((select jsonb_agg(to_jsonb(sr)) from series_rows sr), '[]'::jsonb),
    'funnel', (select to_jsonb(fa) from funnel_agg fa),
    'track_interest', coalesce((select jsonb_agg(to_jsonb(tr)) from track_rows tr), '[]'::jsonb),
    'top_locations', coalesce((select jsonb_agg(to_jsonb(lr)) from location_rows lr), '[]'::jsonb),
    'top_isps', coalesce((select jsonb_agg(to_jsonb(ir)) from isp_rows ir), '[]'::jsonb),
    'top_pages', coalesce((select jsonb_agg(to_jsonb(pr)) from page_rows pr), '[]'::jsonb),
    'top_sources', jsonb_build_object(
      'channels', coalesce((select jsonb_agg(to_jsonb(sc)) from source_channels sc), '[]'::jsonb),
      'referrers', coalesce((select jsonb_agg(to_jsonb(rh)) from referrer_hosts rh), '[]'::jsonb),
      'campaigns', coalesce((select jsonb_agg(to_jsonb(uc)) from utm_campaigns uc), '[]'::jsonb)
    ),
    'tech_breakdown', jsonb_build_object(
      'devices', coalesce((select jsonb_agg(to_jsonb(dr)) from device_rows dr), '[]'::jsonb),
      'oses', coalesce((select jsonb_agg(to_jsonb(orw)) from os_rows orw), '[]'::jsonb),
      'browsers', coalesce((select jsonb_agg(to_jsonb(br)) from browser_rows br), '[]'::jsonb),
      'connections', coalesce((select jsonb_agg(to_jsonb(cr)) from connection_rows cr), '[]'::jsonb)
    ),
    'recent_visits', coalesce((select jsonb_agg(to_jsonb(rr)) from recent_rows rr), '[]'::jsonb)
  )
  into v_result;

  return v_result;
end;
$$;

revoke all on function public.cat_owner_traffic_stats(text, int) from public, anon;
grant execute on function public.cat_owner_traffic_stats(text, int) to authenticated, service_role;

notify pgrst, 'reload schema';
