begin;

-- Pastikan skema auth dan fungsi auth.uid() tersedia (kompatibel penuh dengan Supabase & PGlite test)
do $$
begin
  if not exists (select 1 from pg_namespace where nspname = 'auth') then
    execute 'create schema auth';
  end if;
  if not exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'auth' and p.proname = 'uid'
  ) then
    execute $fn$
      create function auth.uid()
      returns uuid
      language sql
      stable
      set search_path = ''
      as $body$
        select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
      $body$;
    $fn$;
  end if;
end $$;

-- A. PEMISAHAN SKEMA & PROTEKSI AKSES
create schema if not exists cat_private;
revoke all on schema cat_private from public, anon, authenticated;
grant usage on schema cat_private to service_role;

-- Tabel pengguna internal dengan role, hash Kode Masuk 8 Angka, dan token sesi tunggal
create table if not exists cat_private.users(
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'participant' check(role in ('participant','admin','owner')),
  enabled boolean not null default false,
  login_code_hash text,
  active_session_token text,
  created_at timestamptz default now()
);

alter table cat_private.users add column if not exists login_code_hash text;
alter table cat_private.users add column if not exists active_session_token text;
alter table cat_private.users add column if not exists active_device_id text;
alter table cat_private.users add column if not exists active_device_label text;
alter table cat_private.users add column if not exists device_switch_count integer not null default 0;
alter table cat_private.users add column if not exists device_switch_window_start timestamptz;
alter table cat_private.users add column if not exists last_device_switch_at timestamptz;

-- Tabel bank soal & kunci jawaban/pembahasan (terisolasi di cat_private)
create table if not exists cat_private.questions(
  code text primary key,
  version integer not null default 1,
  payload jsonb not null,
  archived boolean default false,
  updated_at timestamptz default now()
);

-- Tabel konfigurasi paket soal
create table if not exists cat_private.packages(
  id text primary key,
  title text not null,
  mode text not null check(mode in ('learn','exam')),
  duration integer not null check(duration between 60 and 14400),
  codes text[] not null,
  published boolean default false,
  official_format boolean default false
);

-- B. STRUKTUR TABEL HEMAT RUANG & INTEGRITAS DATA
-- 1. Tabel public.exam_attempts (ringkas, tanpa salinan teks soal atau gambar base64)
create table if not exists public.exam_attempts(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references cat_private.users(id) on delete cascade,
  package_code text not null,
  status text not null default 'in_progress' check(status in ('in_progress','submitted','expired')),
  attempt_seed text not null default '',
  started_at timestamptz not null default clock_timestamp(),
  expires_at timestamptz not null,
  submitted_at timestamptz,
  score_total smallint,
  score_breakdown jsonb,
  answers_json jsonb not null default '{}'::jsonb,
  integrity_meta jsonb not null default '{"tab_switch_count":0,"blur_count":0,"away_duration_ms":0}'::jsonb,
  idempotency_key text,
  created_at timestamptz not null default clock_timestamp()
);

alter table public.exam_attempts add column if not exists package_code text not null default 'simulasi-110';
alter table public.exam_attempts add column if not exists attempt_seed text not null default '';
alter table public.exam_attempts add column if not exists submitted_at timestamptz;
alter table public.exam_attempts add column if not exists score_total smallint;
alter table public.exam_attempts add column if not exists score_breakdown jsonb;
alter table public.exam_attempts add column if not exists answers_json jsonb not null default '{}'::jsonb;
alter table public.exam_attempts add column if not exists integrity_meta jsonb not null default '{"tab_switch_count":0,"blur_count":0,"away_duration_ms":0}'::jsonb;
alter table public.exam_attempts add column if not exists idempotency_key text;
alter table public.exam_attempts add column if not exists created_at timestamptz not null default clock_timestamp();

-- 2. Tabel cat_private.attempts (kompatibel penuh dengan engine snapshot & kontrak RPC)
create table if not exists cat_private.attempts(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references cat_private.users(id) on delete cascade,
  request_id uuid not null,
  package_id text not null,
  package_code text not null default 'simulasi-110',
  title text not null,
  mode text not null,
  official_format boolean not null,
  formation_category text not null default 'UMUM',
  pppk_teknis_mode text not null default 'BINARY_5_0',
  exam_blocks jsonb,
  active_block_index integer not null default 0,
  attempt_seed text not null default '',
  started_at timestamptz not null default clock_timestamp(),
  expires_at timestamptz not null,
  submitted_at timestamptz,
  status text not null default 'active' check(status in ('active','in_progress','submitted','expired')),
  snapshot jsonb not null,
  answers jsonb not null default '{}'::jsonb,
  answers_json jsonb not null default '{}'::jsonb,
  revision integer not null default 0,
  writer uuid not null,
  score_total smallint,
  score_breakdown jsonb,
  result jsonb,
  idempotency_key text,
  flags jsonb not null default '{}'::jsonb,
  telemetry jsonb not null default '{"tab_switch_count":0,"blur_count":0,"away_duration_ms":0}'::jsonb,
  integrity_meta jsonb not null default '{"tab_switch_count":0,"blur_count":0,"away_duration_ms":0}'::jsonb,
  created_at timestamptz not null default clock_timestamp(),
  unique(user_id,request_id)
);

alter table cat_private.attempts add column if not exists package_code text not null default 'simulasi-110';
alter table cat_private.attempts add column if not exists formation_category text not null default 'UMUM';
alter table cat_private.attempts add column if not exists pppk_teknis_mode text not null default 'BINARY_5_0';
alter table cat_private.attempts add column if not exists exam_blocks jsonb;
alter table cat_private.attempts add column if not exists active_block_index integer not null default 0;
alter table cat_private.attempts add column if not exists attempt_seed text not null default '';
alter table cat_private.attempts add column if not exists submitted_at timestamptz;
alter table cat_private.attempts add column if not exists answers_json jsonb not null default '{}'::jsonb;
alter table cat_private.attempts add column if not exists score_total smallint;
alter table cat_private.attempts add column if not exists score_breakdown jsonb;
alter table cat_private.attempts add column if not exists idempotency_key text;
alter table cat_private.attempts add column if not exists flags jsonb not null default '{}'::jsonb;
alter table cat_private.attempts add column if not exists telemetry jsonb not null default '{"tab_switch_count":0,"blur_count":0,"away_duration_ms":0}'::jsonb;
alter table cat_private.attempts add column if not exists integrity_meta jsonb not null default '{"tab_switch_count":0,"blur_count":0,"away_duration_ms":0}'::jsonb;
alter table cat_private.attempts add column if not exists created_at timestamptz not null default clock_timestamp();

create table if not exists cat_private.receipts(
  attempt_id uuid references cat_private.attempts(id) on delete cascade,
  request_id uuid,
  payload jsonb not null,
  primary key(attempt_id,request_id)
);

create table if not exists cat_private.audit(
  id bigint generated always as identity primary key,
  actor uuid,
  action text,
  detail jsonb,
  created_at timestamptz default now()
);

create table if not exists cat_private.rate_limits(
  actor uuid primary key,
  window_at timestamptz not null,
  hits integer not null
);

-- Tabel Single Active Session Lock (mencegah 1 Kode Masuk 8 Angka dipakai paralel di banyak perangkat)
create table if not exists cat_private.active_sessions(
  user_id uuid primary key references cat_private.users(id) on delete cascade,
  session_token text not null,
  writer uuid not null,
  updated_at timestamptz not null default clock_timestamp()
);

-- Tabel Server-Side Rate Limit & Lockout Login (maks 5 gagal per 15 menit)
create table if not exists cat_private.login_attempts(
  identifier text primary key,
  failed_count integer not null default 0,
  first_failed_at timestamptz not null default clock_timestamp(),
  attempted_at timestamptz not null default clock_timestamp(),
  locked_until timestamptz
);

create table if not exists cat_private.ip_rate_limits(
  bucket_key text primary key,
  window_at timestamptz not null default clock_timestamp(),
  hits integer not null default 1 check(hits >= 0)
);

alter table cat_private.login_attempts add column if not exists attempted_at timestamptz not null default clock_timestamp();

-- C. INDEKS WAJIB UNTUK PERFORMA 2.000+ PENGGUNA
-- 1. Indeks pada kolom foreign key dan kolom klausa RLS (user_id)
create index if not exists idx_exam_attempts_user_id on public.exam_attempts(user_id);
create index if not exists idx_attempts_user_id on cat_private.attempts(user_id);
create index if not exists idx_receipts_attempt_id on cat_private.receipts(attempt_id);
create index if not exists idx_audit_actor on cat_private.audit(actor);

-- 2. Indeks komposit (user_id, created_at DESC) untuk riwayat peserta dan pagination admin
create index if not exists idx_exam_attempts_user_created on public.exam_attempts(user_id, created_at desc);
create index if not exists idx_attempts_user_created on cat_private.attempts(user_id, created_at desc);
create index if not exists cat_attempt_user on cat_private.attempts(user_id, started_at desc);

-- 3. Partial unique index (user_id, package_code) WHERE status = 'in_progress' (dan guard sesi aktif)
create unique index if not exists idx_exam_attempts_one_in_progress on public.exam_attempts(user_id, package_code) where status = 'in_progress';
create unique index if not exists idx_attempts_one_in_progress on cat_private.attempts(user_id, package_code) where status = 'in_progress';
create unique index if not exists cat_one_active on cat_private.attempts(user_id) where status = 'active';

-- 4. Unique index pada idempotency_key (WHERE idempotency_key IS NOT NULL) untuk mencegah double-submit
create unique index if not exists idx_exam_attempts_idempotency_key on public.exam_attempts(idempotency_key) where idempotency_key is not null;
create unique index if not exists idx_attempts_idempotency_key on cat_private.attempts(idempotency_key) where idempotency_key is not null;

-- 5. Indeks (identifier, attempted_at DESC) pada cat_private.login_attempts untuk pengecekan lockout cepat
create index if not exists idx_login_attempts_identifier_attempted on cat_private.login_attempts(identifier, attempted_at desc);

-- Tabel riwayat perangkat per pengguna (Model Hybrid: 1 perangkat aktif + 3x/30 hari)
create table if not exists cat_private.user_devices(
  user_id uuid not null references cat_private.users(id) on delete cascade,
  device_id text not null,
  device_label text not null default 'Perangkat Web',
  first_seen_at timestamptz not null default clock_timestamp(),
  last_seen_at timestamptz not null default clock_timestamp(),
  revoked_at timestamptz,
  primary key(user_id, device_id)
);

create index if not exists idx_user_devices_user_last_seen on cat_private.user_devices(user_id, last_seen_at desc);

-- D. KEBIJAKAN ROW LEVEL SECURITY (RLS) KETAT & TEROPTIMASI
alter table public.exam_attempts enable row level security;
alter table cat_private.users enable row level security;
alter table cat_private.user_devices enable row level security;
alter table cat_private.questions enable row level security;
alter table cat_private.packages enable row level security;
alter table cat_private.attempts enable row level security;
alter table cat_private.receipts enable row level security;
alter table cat_private.audit enable row level security;
alter table cat_private.rate_limits enable row level security;
alter table cat_private.active_sessions enable row level security;
alter table cat_private.login_attempts enable row level security;
alter table cat_private.ip_rate_limits enable row level security;

revoke all on table cat_private.user_devices from public, anon, authenticated;
grant all on table cat_private.user_devices to service_role;

-- Tolak INSERT, UPDATE, DELETE langsung dari browser pada public.exam_attempts
revoke all on table public.exam_attempts from public, anon, authenticated;
grant select on table public.exam_attempts to authenticated;
grant all on table public.exam_attempts to service_role;

-- Fungsi helper cat_private.is_owner() bertipe STABLE SECURITY DEFINER SET search_path = ''
create or replace function cat_private.is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists(
    select 1
    from cat_private.users
    where id = (select auth.uid())
      and enabled = true
      and role in ('owner', 'admin')
  );
$$;

create or replace function cat_private.is_owner_or_admin(p_uid uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists(
    select 1
    from cat_private.users
    where id = p_uid
      and enabled = true
      and role in ('owner', 'admin')
  );
$$;

create or replace function cat_private.is_package_entitled(p_actor uuid, p_exam_package_id text)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  u record;
  v_email text;
  v_target text := trim(coalesce(p_exam_package_id, ''));
  v_sales_id text;
  v_user_pkg text := '';
begin
  if p_actor is null or v_target = '' then
    return false;
  end if;
  select role, enabled into u from cat_private.users where id = p_actor;
  if not found or not coalesce(u.enabled, false) then
    return false;
  end if;
  if u.role in ('owner', 'admin') then
    return true;
  end if;
  if to_regclass('cat_private.orders') is null then
    return true;
  end if;
  execute 'select coalesce(package_id, '''') from cat_private.users where id = $1' into v_user_pkg using p_actor;
  select au.email into v_email from auth.users au where au.id = p_actor;
  for v_sales_id in
    select distinct x.pkg_id
    from (
      select nullif(trim(v_user_pkg), '') as pkg_id
      union all
      select nullif(trim(o.package_id), '') as pkg_id
      from cat_private.orders o
      where o.status = 'approved'
        and (o.user_id = p_actor or (v_email is not null and lower(o.buyer_email) = lower(v_email)))
    ) x
    where x.pkg_id is not null
  loop
    if v_sales_id = v_target then return true; end if;
    if v_sales_id = 'paket-pppk-guru-bidang' and v_target in ('pppk-resmi-145','pppk-guru-2027','pppk-guru-paket-2','pppk-guru-paket-b-2027','skb-cpns-guru-paket-a','skb-cpns-guru-paket-b','pppk-ke-pns-2027','pppk-kompetensi-25','tkp-45') then return true; end if;
    if v_sales_id = 'paket-pppk-nakes' and v_target in ('pppk-resmi-145','pppk-nakes-2027','pppk-nakes-paket-2','skb-nakes-perawat-2027','skb-nakes-bidan-2027','skb-nakes-radiografer-2027','pppk-nakes-mansoswaw-2027','pppk-kompetensi-25','pppk-ke-pns-2027','tkp-45') then return true; end if;
    if v_sales_id = 'paket-non-guru' and v_target in ('pppk-resmi-145','non-guru-ke-asn-2027','non-guru-asn-2027','teknis-lainnya-2027','simulasi-110','tkp-45') then return true; end if;
    if v_sales_id = 'paket-cpns-teknis' and v_target in ('simulasi-110','skd-cpns-paket-a','skd-cpns-paket-b','teknis-lainnya-2027','twk-30','tiu-35','tkp-45','latihan-100') then return true; end if;
  end loop;
  return false;
end $$;

-- Policy pada public.exam_attempts: peserta HANYA boleh SELECT baris miliknya sendiri (initPlan auth.uid())
drop policy if exists exam_attempts_select_own on public.exam_attempts;
create policy exam_attempts_select_own on public.exam_attempts
  for select
  to authenticated
  using (user_id = (select auth.uid()) or cat_private.is_owner());

-- Policy pada cat_private.users
drop policy if exists users_self_or_owner on cat_private.users;
drop policy if exists users_select_own_or_owner on cat_private.users;
create policy users_select_own_or_owner on cat_private.users
  for select
  to authenticated
  using (id = (select auth.uid()) or cat_private.is_owner());

drop policy if exists users_owner_manage on cat_private.users;
create policy users_owner_manage on cat_private.users
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

-- Policy pada cat_private.attempts: peserta HANYA boleh SELECT baris miliknya sendiri
drop policy if exists attempts_self_or_owner on cat_private.attempts;
drop policy if exists attempts_select_own on cat_private.attempts;
create policy attempts_select_own on cat_private.attempts
  for select
  to authenticated
  using (user_id = (select auth.uid()) or cat_private.is_owner());

drop policy if exists attempts_owner_manage on cat_private.attempts;
create policy attempts_owner_manage on cat_private.attempts
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

-- Policy pada cat_private.active_sessions
drop policy if exists active_sessions_self_or_owner on cat_private.active_sessions;
drop policy if exists active_sessions_select_own_or_owner on cat_private.active_sessions;
create policy active_sessions_select_own_or_owner on cat_private.active_sessions
  for select
  to authenticated
  using (user_id = (select auth.uid()) or cat_private.is_owner());

drop policy if exists active_sessions_owner_manage on cat_private.active_sessions;
create policy active_sessions_owner_manage on cat_private.active_sessions
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

-- Policy pada cat_private.questions (khusus owner/admin)
drop policy if exists questions_owner_only on cat_private.questions;
create policy questions_owner_only on cat_private.questions
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

-- Policy pada cat_private.packages
drop policy if exists packages_published_or_owner on cat_private.packages;
drop policy if exists packages_select_published_or_owner on cat_private.packages;
create policy packages_select_published_or_owner on cat_private.packages
  for select
  to authenticated
  using (published = true or cat_private.is_owner());

drop policy if exists packages_owner_manage on cat_private.packages;
create policy packages_owner_manage on cat_private.packages
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

-- Policy pada cat_private.receipts, audit, rate_limits, dan login_attempts (khusus owner/admin)
drop policy if exists receipts_owner_only on cat_private.receipts;
create policy receipts_owner_only on cat_private.receipts
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

drop policy if exists audit_owner_only on cat_private.audit;
create policy audit_owner_only on cat_private.audit
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

drop policy if exists rate_limits_owner_only on cat_private.rate_limits;
create policy rate_limits_owner_only on cat_private.rate_limits
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

drop policy if exists login_attempts_owner_only on cat_private.login_attempts;
create policy login_attempts_owner_only on cat_private.login_attempts
  for all
  to authenticated
  using (cat_private.is_owner())
  with check (cat_private.is_owner());

grant all on all tables in schema cat_private to service_role;
grant usage, select on all sequences in schema cat_private to service_role;

create or replace function cat_private.validate_question(q jsonb) returns boolean language plpgsql immutable set search_path='' as $$
declare
  o jsonb;
  s integer;
  total integer := 0;
  best integer := 0;
  opt_len integer;
  cat text := coalesce(q->>'category', '');
  seen text[] := '{}';
  max_opt integer := 5;
begin
  if cat not in ('TWK','TIU','TKP','TEKNIS','MANAJERIAL','SOSIOKULTURAL','WAWANCARA')
     or coalesce(length(q->>'stem'),0) not between 10 and 6000
     or coalesce(length(q->>'explanation'),0) < 10
     or coalesce(jsonb_typeof(q->'options'),'') <> 'array' then
    return false;
  end if;

  opt_len := jsonb_array_length(q->'options');
  if cat in ('MANAJERIAL','SOSIOKULTURAL','WAWANCARA') then
    if opt_len not in (4, 5) then return false; end if;
    max_opt := opt_len;
  else
    if opt_len <> 5 then return false; end if;
    max_opt := 5;
  end if;

  for o in select value from jsonb_array_elements(q->'options') loop
    if coalesce(length(o->>'text'),0) not between 1 and 2000
       or (max_opt = 4 and o->>'id' not in ('A','B','C','D'))
       or (max_opt = 5 and o->>'id' not in ('A','B','C','D','E'))
       or (o->>'id') = any(seen) then
      return false;
    end if;
    seen := array_append(seen, o->>'id');
    s := (o->>'score')::integer;
    if s is null then return false; end if;

    if cat in ('TWK','TIU') then
      if s not in (0, 5) then return false; end if;
      if s = 5 then best := best + 1; end if;
    elsif cat = 'TKP' then
      if s not between 1 and 5 then return false; end if;
      if s = 5 then best := best + 1; end if;
    elsif cat = 'TEKNIS' then
      -- Mendukung Teknis umum (+5/0) maupun SJT Guru instansi daerah (skala 1-5)
      if s not between 0 and 5 then return false; end if;
      if s = 5 then best := best + 1; end if;
    else
      -- MANAJERIAL / SOSIOKULTURAL / WAWANCARA: resmi BKN 4 opsi skala 1-4 (atau kompatibel 5 opsi skala 1-5)
      if s not between 1 and max_opt then return false; end if;
      if s = max_opt then best := best + 1; end if;
    end if;
    total := total + s;
  end loop;

  if (select count(distinct trim(value->>'text')) from jsonb_array_elements(q->'options')) <> opt_len then
    return false;
  end if;

  if cat in ('TWK','TIU') then
    return best = 1 and total = 5;
  elsif cat = 'TEKNIS' then
    -- Biner (+5/0 -> total=5) atau berjenjang SJT (1..5 -> minimal 5 poin total dan tepat satu nilai 5)
    return best = 1 and (total = 5 or total >= 10);
  end if;
  return best = 1;
exception when others then return false;
end $$;

-- Pengacakan deterministik berbasis seed attempt_id/request_id
create or replace function cat_private.shuffle_snapshot(p_qs jsonb, p_seed text) returns jsonb language sql immutable set search_path='' as $$
  select coalesce(
    jsonb_agg(q order by md5(coalesce(p_seed,'') || ':' || coalesce(q->>'code', pos::text)), pos),
    '[]'::jsonb
  )
  from jsonb_array_elements(p_qs) with ordinality as x(q, pos);
$$;

-- Server-side login rate limit & 15-minute lockout (maks 5 gagal per 15 menit)
create or replace function cat_private.check_login_lockout(p_identifier text, p_record_failure boolean default false, p_reset boolean default false)
returns jsonb language plpgsql set search_path='' as $$
declare
  v_key text := lower(trim(coalesce(p_identifier, '')));
  v_row cat_private.login_attempts;
  v_now timestamptz := clock_timestamp();
begin
  if v_key = '' then
    raise exception 'INVALID_REQUEST';
  end if;

  select identifier, failed_count, first_failed_at, attempted_at, locked_until
    into v_row
    from cat_private.login_attempts
   where identifier = v_key
   for update;

  if found and v_row.locked_until is not null and v_row.locked_until > v_now then
    raise exception 'LOGIN_LOCKED';
  end if;

  if p_reset then
    delete from cat_private.login_attempts where identifier = v_key;
    return jsonb_build_object('locked', false, 'failed_count', 0);
  end if;

  if p_record_failure then
    if not found or v_row.first_failed_at < v_now - interval '15 minutes' then
      insert into cat_private.login_attempts(identifier, failed_count, first_failed_at, attempted_at, locked_until)
      values (v_key, 1, v_now, v_now, null)
      on conflict (identifier) do update
        set failed_count = 1,
            first_failed_at = v_now,
            attempted_at = v_now,
            locked_until = null
      returning identifier, failed_count, first_failed_at, attempted_at, locked_until into v_row;
    else
      update cat_private.login_attempts
         set failed_count = v_row.failed_count + 1,
             attempted_at = v_now,
             locked_until = case when v_row.failed_count + 1 >= 5 then v_now + interval '15 minutes' else null end
       where identifier = v_key
      returning identifier, failed_count, first_failed_at, attempted_at, locked_until into v_row;
    end if;
  end if;

  return jsonb_build_object(
    'locked', (v_row.locked_until is not null and v_row.locked_until > v_now),
    'failed_count', coalesce(v_row.failed_count, 0)
  );
end $$;

create or replace function cat_private.effective_subtest(q jsonb) returns text language sql immutable set search_path='' as $$
  select case
    when q->>'subTrack' in ('TEKNIS','MANAJERIAL','SOSIOKULTURAL','WAWANCARA') then q->>'subTrack'
    when q->>'subTrack' in ('PPPK_KE_ASN','NON_GURU_ASN') then 'TEKNIS'
    else coalesce(q->>'category', 'TKP')
  end;
$$;

create or replace function cat_private.build_pppk_blocks(p_qs jsonb, p_started timestamptz, p_total_duration integer)
returns jsonb language plpgsql immutable set search_path='' as $$
declare
  v_len integer := coalesce(jsonb_array_length(p_qs), 0);
  v_first_waw integer;
  v_b1_dur integer;
  v_b2_dur integer := 600;
begin
  if v_len <= 1 then return null; end if;
  select min(pos - 1)::integer
    into v_first_waw
    from jsonb_array_elements(p_qs) with ordinality as x(q, pos)
   where cat_private.effective_subtest(q) = 'WAWANCARA';
  if v_first_waw is null or v_first_waw <= 0 or v_first_waw >= v_len then
    return null;
  end if;
  v_b1_dur := case
    when p_total_duration = 7800 then 7200
    else greatest(600, p_total_duration - v_b2_dur)
  end;
  return jsonb_build_array(
    jsonb_build_object(
      'id', 'kompetensi',
      'label', 'Blok 1 · Seleksi Kompetensi (Teknis · Manajerial · Sosiokultural)',
      'startIndex', 0,
      'endIndex', v_first_waw - 1,
      'durationSeconds', v_b1_dur,
      'locked', false,
      'startedAt', p_started,
      'expiresAt', p_started + make_interval(secs => v_b1_dur)
    ),
    jsonb_build_object(
      'id', 'wawancara',
      'label', 'Blok 2 · Wawancara Berbasis Komputer (Terpisah)',
      'startIndex', v_first_waw,
      'endIndex', v_len - 1,
      'durationSeconds', v_b2_dur,
      'locked', false
    )
  );
end $$;

create or replace function cat_private.question_in_active_block(p_attempt cat_private.attempts, p_qcode text)
returns boolean language plpgsql immutable set search_path='' as $$
declare
  v_block jsonb;
  v_idx integer;
  v_start integer;
  v_end integer;
begin
  if p_attempt.exam_blocks is null or jsonb_typeof(p_attempt.exam_blocks) <> 'array' or jsonb_array_length(p_attempt.exam_blocks) = 0 then
    return true;
  end if;
  v_block := p_attempt.exam_blocks -> coalesce(p_attempt.active_block_index, 0);
  if v_block is null then return true; end if;
  select (pos - 1)::integer
    into v_idx
    from jsonb_array_elements(p_attempt.snapshot) with ordinality as x(q, pos)
   where q->>'code' = p_qcode
   limit 1;
  if v_idx is null then return false; end if;
  v_start := coalesce((v_block->>'startIndex')::integer, 0);
  v_end := coalesce((v_block->>'endIndex')::integer, 999999);
  return v_idx >= v_start and v_idx <= v_end;
end $$;

create or replace function cat_private.advance_block(aid uuid, p_now timestamptz default clock_timestamp())
returns boolean language plpgsql set search_path='' as $$
declare
  a cat_private.attempts;
  v_cur integer;
  v_next integer;
  v_len integer;
  v_new_blocks jsonb := '[]'::jsonb;
  v_b jsonb;
  v_i integer := 0;
  v_next_dur integer;
  v_next_exp timestamptz;
begin
  select * into a from cat_private.attempts where id = aid for update;
  if not found or a.status <> 'active' then return false; end if;
  if a.exam_blocks is null or jsonb_typeof(a.exam_blocks) <> 'array' then return false; end if;
  v_len := jsonb_array_length(a.exam_blocks);
  v_cur := coalesce(a.active_block_index, 0);
  if v_cur >= v_len - 1 then return false; end if;
  v_next := v_cur + 1;

  for v_b in select value from jsonb_array_elements(a.exam_blocks) loop
    if v_i <= v_cur then
      v_b := v_b || jsonb_build_object('locked', true);
    elsif v_i = v_next then
      v_next_dur := coalesce((v_b->>'durationSeconds')::integer, 600);
      v_next_exp := p_now + make_interval(secs => v_next_dur);
      v_b := v_b || jsonb_build_object('locked', false, 'startedAt', p_now, 'expiresAt', v_next_exp);
    end if;
    v_new_blocks := v_new_blocks || jsonb_build_array(v_b);
    v_i := v_i + 1;
  end loop;

  update cat_private.attempts
     set exam_blocks = v_new_blocks,
         active_block_index = v_next,
         expires_at = v_next_exp
   where id = aid;
  update public.exam_attempts
     set expires_at = v_next_exp
   where id = aid;
  return true;
end $$;

create or replace function cat_private.finish(aid uuid, finish_status text) returns void language plpgsql set search_path='' as $$
declare
  a cat_private.attempts;
  q jsonb;
  o jsonb;
  pts integer;
  q_max integer;
  v_max integer := 0;
  twk integer := 0;
  tiu integer := 0;
  tkp integer := 0;
  teknis integer := 0;
  manajerial integer := 0;
  sosiokultural integer := 0;
  wawancara integer := 0;
  n integer := 0;
  v_cat text;
  v_is_pppk boolean := false;
  v_formation text := 'UMUM';
  v_total integer := 0;
  counts jsonb := '{"TWK":0,"TIU":0,"TKP":0}';
  subtest_max jsonb := '{"TWK":0,"TIU":0,"TKP":0,"TEKNIS":0,"MANAJERIAL":0,"SOSIOKULTURAL":0,"WAWANCARA":0}';
  v_result jsonb;
  v_now timestamptz := clock_timestamp();
begin
 select * into a from cat_private.attempts where id=aid for update;
 if a.status<>'active' then return; end if;
 v_formation := coalesce(a.formation_category, 'UMUM');
 for q in select value from jsonb_array_elements(a.snapshot) loop
  pts := 0;
  q_max := 0;
  if a.answers ? (q->>'code') then n := n + 1; end if;
  for o in select value from jsonb_array_elements(q->'options') loop
   if (o->>'score')::integer > q_max then q_max := (o->>'score')::integer; end if;
   if o->>'id' = a.answers->(q->>'code')->>'option' then pts := (o->>'score')::integer; end if;
  end loop;
  v_cat := cat_private.effective_subtest(q);
  if q_max <= 0 then
    q_max := case when v_cat in ('MANAJERIAL','SOSIOKULTURAL','WAWANCARA') and jsonb_array_length(q->'options') <= 4 then 4 else 5 end;
  end if;
  v_max := v_max + q_max;
  counts := jsonb_set(counts, array[v_cat], to_jsonb(coalesce((counts->>v_cat)::int, 0) + 1), true);
  subtest_max := jsonb_set(subtest_max, array[v_cat], to_jsonb(coalesce((subtest_max->>v_cat)::int, 0) + q_max), true);
  case v_cat
    when 'TWK' then twk := twk + pts;
    when 'TIU' then tiu := tiu + pts;
    when 'TKP' then tkp := tkp + pts;
    when 'TEKNIS' then teknis := teknis + pts; v_is_pppk := true;
    when 'MANAJERIAL' then manajerial := manajerial + pts; v_is_pppk := true;
    when 'SOSIOKULTURAL' then sosiokultural := sosiokultural + pts; v_is_pppk := true;
    when 'WAWANCARA' then wawancara := wawancara + pts; v_is_pppk := true;
    else tkp := tkp + pts;
  end case;
 end loop;
 v_total := twk + tiu + tkp + teknis + manajerial + sosiokultural + wawancara;
 v_result := jsonb_build_object(
   'TWK', twk,
   'TIU', tiu,
   'TKP', tkp,
   'TEKNIS', teknis,
   'MANAJERIAL', manajerial,
   'SOSIOKULTURAL', sosiokultural,
   'WAWANCARA', wawancara,
   'exam_track', case when v_is_pppk then 'PPPK' else 'CPNS' end,
   'cpns_formation', case when v_is_pppk then null else v_formation end,
   'pppk_teknis_mode', case when v_is_pppk then coalesce(a.pppk_teknis_mode, 'BINARY_5_0') else null end,
   'ranking_mode', v_is_pppk,
   'subtest_max', subtest_max,
   'total', v_total,
   'maximum', v_max,
   'answered', n,
   'count', jsonb_array_length(a.snapshot),
   'counts', counts,
   'finished_at', v_now,
   'passed', case
     when v_is_pppk then null
     when a.official_format and v_formation = 'CUMLAUDE_DIASPORA' then v_total >= 311 and tiu >= 85
     when a.official_format and v_formation in ('DISABILITAS_PAPUA','DISABILITAS_NETRA') then v_total >= 286 and tiu >= 60
     when a.official_format then twk >= 65 and tiu >= 80 and tkp >= 166
     else null
   end
 );
 update cat_private.attempts
    set status = finish_status,
        submitted_at = v_now,
        score_total = v_total::smallint,
        score_breakdown = v_result,
        answers_json = a.answers,
        integrity_meta = a.telemetry,
        result = v_result
  where id = aid;

 update public.exam_attempts
    set status = case when finish_status = 'active' then 'in_progress' else finish_status end,
        submitted_at = v_now,
        score_total = v_total::smallint,
        score_breakdown = v_result,
        answers_json = a.answers,
        integrity_meta = a.telemetry,
        idempotency_key = a.idempotency_key
  where id = aid;
end $$;

create or replace function cat_private.attempt_view(aid uuid) returns jsonb language plpgsql set search_path='' as $$
declare a cat_private.attempts; qs jsonb; v_bank_ver integer; v_track text;
begin
 select * into a from cat_private.attempts where id=aid;
 select coalesce(sum(version)::int, 1) into v_bank_ver from cat_private.questions where not archived;
 select case when exists(select 1 from jsonb_array_elements(a.snapshot) x where cat_private.effective_subtest(x) in ('TEKNIS','MANAJERIAL','SOSIOKULTURAL','WAWANCARA')) then 'PPPK' else 'CPNS' end into v_track;
 select jsonb_agg(case when a.status<>'active' or (a.mode='learn' and a.answers ? (q->>'code')) then q else (q-'explanation'-'tip'-'steps') || jsonb_build_object('options',(select jsonb_agg(o-'score'-'reason') from jsonb_array_elements(q->'options') o)) end order by pos) into qs from jsonb_array_elements(a.snapshot) with ordinality x(q,pos);
 return jsonb_build_object('id',a.id,'package_id',a.package_id,'title',a.title,'mode',a.mode,'status',a.status,'exam_track',v_track,'cpns_formation',case when v_track='PPPK' then null else a.formation_category end,'pppk_teknis_mode',case when v_track='PPPK' then coalesce(a.pppk_teknis_mode,'BINARY_5_0') else null end,'exam_blocks',a.exam_blocks,'active_block_index',case when a.exam_blocks is not null then a.active_block_index else null end,'started_at',a.started_at,'expires_at',a.expires_at,'server_now',clock_timestamp(),'revision',a.revision,'questions',qs,'answers',a.answers,'flags',a.flags,'telemetry',a.telemetry,'idempotency_key',a.idempotency_key,'bank_version',v_bank_ver,'result',a.result,'official_format',a.official_format);
end $$;

create or replace function cat_private.assert_member_device_session(
  p_actor uuid,
  p_device_id text,
  p_session_token text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  u record;
  v_dev_id text;
  v_tok text;
  v_now timestamptz := clock_timestamp();
  v_count integer := 0;
  v_win_start timestamptz;
begin
  if p_actor is null then raise exception 'AUTH_REQUIRED'; end if;
  select id, role, enabled, active_device_id, active_device_label, active_session_token, device_switch_count, device_switch_window_start
    into u from cat_private.users where id = p_actor;
  if not found then
    return jsonb_build_object('ok', true, 'unlimited', false, 'unregistered', true);
  end if;
  if u.role in ('owner', 'admin') then
    return jsonb_build_object('ok', true, 'unlimited', true, 'role', u.role);
  end if;
  if nullif(trim(coalesce(u.active_device_id, '')), '') is null then
    return jsonb_build_object('ok', true, 'unlimited', false, 'role', u.role, 'bound', false);
  end if;
  v_dev_id := left(nullif(trim(coalesce(p_device_id, '')), ''), 120);
  v_tok := left(nullif(trim(coalesce(p_session_token, '')), ''), 128);
  if v_dev_id is null or v_dev_id <> u.active_device_id then
    raise exception 'SESSION_REVOKED_OTHER_DEVICE';
  end if;
  if nullif(trim(coalesce(u.active_session_token, '')), '') is not null and coalesce(v_tok, '') <> u.active_session_token then
    raise exception 'SESSION_REVOKED_OTHER_DEVICE';
  end if;
  v_count := coalesce(u.device_switch_count, 0);
  v_win_start := u.device_switch_window_start;
  if v_win_start is not null and v_win_start <= v_now - interval '30 days' then
    v_count := 0;
    v_win_start := null;
  end if;
  return jsonb_build_object(
    'ok', true,
    'unlimited', false,
    'role', u.role,
    'bound', true,
    'device_id', u.active_device_id,
    'device_label', coalesce(u.active_device_label, 'Perangkat Web'),
    'switch_count', v_count,
    'switch_limit', 3,
    'remaining_switches', greatest(0, 3 - v_count),
    'window_reset_at', case when v_win_start is not null then v_win_start + interval '30 days' else null end
  );
end $$;

create or replace function cat_private.register_device_login(
  p_actor uuid,
  p_device_id text,
  p_device_label text,
  p_session_token text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  u record;
  v_dev_id text;
  v_dev_label text;
  v_tok text;
  v_now timestamptz := clock_timestamp();
  v_count integer := 0;
  v_win_start timestamptz;
  v_last_switch timestamptz;
  v_switched boolean := false;
  v_prev_device_label text := null;
begin
  if p_actor is null then raise exception 'AUTH_REQUIRED'; end if;
  v_dev_id := left(nullif(trim(coalesce(p_device_id, '')), ''), 120);
  v_dev_label := left(coalesce(nullif(trim(coalesce(p_device_label, '')), ''), 'Perangkat Web'), 120);
  v_tok := left(nullif(trim(coalesce(p_session_token, '')), ''), 128);
  if v_dev_id is null or v_tok is null then raise exception 'INVALID_REQUEST'; end if;

  perform pg_advisory_xact_lock(hashtextextended('device:' || p_actor::text, 0));
  insert into cat_private.users(id) values(p_actor) on conflict do nothing;
  select id, role, enabled, active_session_token, active_device_id, active_device_label, device_switch_count, device_switch_window_start, last_device_switch_at
    into u from cat_private.users where id = p_actor for update;

  if u.role in ('owner', 'admin') then
    insert into cat_private.user_devices(user_id, device_id, device_label, first_seen_at, last_seen_at, revoked_at)
    values (p_actor, v_dev_id, v_dev_label, v_now, v_now, null)
    on conflict (user_id, device_id) do update
      set device_label = excluded.device_label, last_seen_at = v_now, revoked_at = null;
    return jsonb_build_object(
      'allowed', true, 'unlimited', true, 'role', u.role, 'switched', false,
      'previous_device_label', null, 'switch_count', 0, 'switch_limit', null,
      'remaining_switches', null, 'window_reset_at', null,
      'device_id', v_dev_id, 'device_label', v_dev_label
    );
  end if;

  v_count := coalesce(u.device_switch_count, 0);
  v_win_start := u.device_switch_window_start;
  v_last_switch := u.last_device_switch_at;
  if v_win_start is not null and v_win_start <= v_now - interval '30 days' then
    v_count := 0;
    v_win_start := null;
  end if;

  if nullif(trim(coalesce(u.active_device_id, '')), '') is null then
    v_switched := false;
  elsif u.active_device_id = v_dev_id then
    v_switched := false;
  else
    if v_count >= 3 then raise exception 'DEVICE_LIMIT_REACHED'; end if;
    v_switched := true;
    v_prev_device_label := coalesce(nullif(trim(coalesce(u.active_device_label, '')), ''), 'Perangkat sebelumnya');
    v_count := v_count + 1;
    if v_win_start is null then v_win_start := v_now; end if;
    v_last_switch := v_now;
    update cat_private.user_devices set revoked_at = v_now
     where user_id = p_actor and device_id <> v_dev_id and revoked_at is null;
    insert into cat_private.audit(actor, action, detail)
    values (p_actor, 'device_switch', jsonb_build_object('previous_device_label', v_prev_device_label, 'new_device_label', v_dev_label, 'switch_count', v_count));
  end if;

  update cat_private.users
     set active_session_token = v_tok,
         active_device_id = v_dev_id,
         active_device_label = v_dev_label,
         device_switch_count = v_count,
         device_switch_window_start = v_win_start,
         last_device_switch_at = v_last_switch
   where id = p_actor;

  insert into cat_private.user_devices(user_id, device_id, device_label, first_seen_at, last_seen_at, revoked_at)
  values (p_actor, v_dev_id, v_dev_label, v_now, v_now, null)
  on conflict (user_id, device_id) do update
    set device_label = excluded.device_label, last_seen_at = v_now, revoked_at = null;

  insert into cat_private.active_sessions(user_id, session_token, writer, updated_at)
  values (p_actor, v_tok, gen_random_uuid(), v_now)
  on conflict (user_id) do update set session_token = excluded.session_token, updated_at = v_now;

  return jsonb_build_object(
    'allowed', true, 'unlimited', false, 'role', u.role, 'switched', v_switched,
    'previous_device_label', v_prev_device_label, 'switch_count', v_count, 'switch_limit', 3,
    'remaining_switches', greatest(0, 3 - v_count), 'window_start', v_win_start,
    'window_reset_at', case when v_win_start is not null then v_win_start + interval '30 days' else null end,
    'device_id', v_dev_id, 'device_label', v_dev_label
  );
end $$;

create or replace function public.cat_api(p_actor uuid,p_action text,p_data jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare
  u record;
  a cat_private.attempts;
  p cat_private.packages;
  aid uuid;
  q jsonb;
  qs jsonb;
  prev jsonb;
  hits integer;
  qcode text;
  opt text;
  req uuid;
  expected integer;
  v_writer uuid;
  ids text[];
  target uuid;
  v_target_role text;
  v_idem text;
  v_batch_answers jsonb;
  v_new_answers jsonb;
  v_limit integer;
  v_offset integer;
  v_started timestamptz;
  v_expires timestamptz;
  v_formation text;
  v_pppk_mode text;
  v_duration integer;
  v_is_pppk_pkg boolean;
  v_blocks jsonb;
  v_session_tok text;
  v_rate_key text;
  v_rate_limit integer;
  v_rate_window integer;
begin
 if p_action='ip_rate_check' then
  v_rate_key := left(trim(coalesce(p_data->>'key', '')), 180);
  if v_rate_key = '' then raise exception 'INVALID_REQUEST'; end if;
  v_rate_limit := least(greatest(coalesce((p_data->>'limit')::integer, 20), 1), 500);
  v_rate_window := least(greatest(coalesce((p_data->>'window_seconds')::integer, 600), 10), 86400);
  insert into cat_private.ip_rate_limits(bucket_key, window_at, hits)
  values (v_rate_key, clock_timestamp(), 1)
  on conflict (bucket_key) do update
    set hits = case
          when cat_private.ip_rate_limits.window_at < clock_timestamp() - make_interval(secs => v_rate_window)
          then 1
          else cat_private.ip_rate_limits.hits + 1
        end,
        window_at = case
          when cat_private.ip_rate_limits.window_at < clock_timestamp() - make_interval(secs => v_rate_window)
          then clock_timestamp()
          else cat_private.ip_rate_limits.window_at
        end
  returning cat_private.ip_rate_limits.hits into hits;
  if hits > v_rate_limit then raise exception 'RATE_LIMIT'; end if;
  return jsonb_build_object('allowed', true, 'hits', hits);
 end if;

 if p_action='login_guard' then
  return cat_private.check_login_lockout(
    p_data->>'identifier',
    coalesce((p_data->>'record_failure')::boolean, false),
    case when p_actor is not null then coalesce((p_data->>'reset')::boolean, false) else false end
  );
 end if;

 if p_actor is null then raise exception 'AUTH_REQUIRED'; end if;
 insert into cat_private.users(id) values(p_actor) on conflict do nothing;
 select id, role, enabled, login_code_hash, active_session_token, active_device_id, active_device_label, device_switch_count, device_switch_window_start, created_at into u from cat_private.users where id=p_actor;
 if p_action='register_device_login' then
  return cat_private.register_device_login(p_actor, p_data->>'device_id', p_data->>'device_label', p_data->>'session_token');
 end if;
 if p_action='check_device_session' then
  return cat_private.assert_member_device_session(p_actor, p_data->>'device_id', p_data->>'session_token');
 end if;
 if p_action='profile' then
  perform cat_private.assert_member_device_session(p_actor, p_data->>'device_id', p_data->>'session_token');
  return jsonb_build_object('role',u.role,'enabled',u.enabled);
 end if;
 if not u.enabled then raise exception 'ACCESS_PENDING'; end if;

 insert into cat_private.rate_limits values(p_actor,clock_timestamp(),1)
   on conflict(actor) do update
   set hits=case when cat_private.rate_limits.window_at<clock_timestamp()-interval '1 minute' then 1 else cat_private.rate_limits.hits+1 end,
       window_at=case when cat_private.rate_limits.window_at<clock_timestamp()-interval '1 minute' then clock_timestamp() else cat_private.rate_limits.window_at end
   returning rate_limits.hits into hits;
 if hits>180 then raise exception 'RATE_LIMIT'; end if;

 if p_action in ('packages','package_manifest','history','start','submit_batch','get','save','finalize','takeover','advance_block','sync_draft') then
  perform cat_private.assert_member_device_session(p_actor, p_data->>'device_id', p_data->>'session_token');
 end if;

 if p_action='packages' then
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id',id,'title',title,'mode',mode,'duration',duration,'count',cardinality(codes),'official_format',official_format
    ))
    from cat_private.packages where published and cat_private.is_package_entitled(p_actor, id)
  ),'[]');
 end if;

 if p_action='package_manifest' then
  return jsonb_build_object(
    'bank_version', coalesce((select sum(version)::int from cat_private.questions where not archived), 1),
    'packages', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id',id,'title',title,'mode',mode,'duration',duration,'count',cardinality(codes),'official_format',official_format
      ))
      from cat_private.packages where published and cat_private.is_package_entitled(p_actor, id)
    ),'[]')
  );
 end if;

 if p_action='history' then
  for aid in select id from cat_private.attempts where user_id=p_actor and status='active' and expires_at<=clock_timestamp() loop
    perform cat_private.finish(aid,'expired');
  end loop;
  return coalesce((
    select jsonb_agg(t) from (
      select id,package_id,title,mode,status,started_at,expires_at,result
      from cat_private.attempts
      where user_id=p_actor
      order by created_at desc
      limit 50
    ) t
  ),'[]');
 end if;

 if p_action='start' then
  perform pg_advisory_xact_lock(hashtextextended(p_actor::text,0));
  req:=(p_data->>'request_id')::uuid; v_writer:=(p_data->>'writer')::uuid;
  if req is null or v_writer is null then raise exception 'INVALID_REQUEST'; end if;
  if not cat_private.is_package_entitled(p_actor, p_data->>'package_id') then
    raise exception 'FORBIDDEN';
  end if;

  v_session_tok := coalesce(nullif(trim(coalesce(p_data->>'session_token','')), ''), v_writer::text);
  if nullif(trim(coalesce(u.active_device_id, '')), '') is null then
    -- Catat Single Active Session Lock pada tabel active_sessions & kolom users.active_session_token
    update cat_private.users
       set active_session_token = v_session_tok
     where id = p_actor;
  end if;

  insert into cat_private.active_sessions(user_id, session_token, writer, updated_at)
  values (p_actor, v_session_tok, v_writer, clock_timestamp())
  on conflict (user_id) do update
    set session_token = excluded.session_token,
        writer = excluded.writer,
        updated_at = clock_timestamp();

  select * into a from cat_private.attempts where user_id=p_actor and request_id=req;
  if found then
   if a.package_id<>p_data->>'package_id' then raise exception 'REQUEST_CONFLICT'; end if;
   if a.status='active' and a.expires_at<=clock_timestamp() then perform cat_private.finish(a.id,'expired'); end if;
   return cat_private.attempt_view(a.id);
  end if;

  for aid in select id from cat_private.attempts where user_id=p_actor and status='active' and expires_at<=clock_timestamp() loop
    perform cat_private.finish(aid,'expired');
  end loop;
  if exists(select 1 from cat_private.attempts where user_id=p_actor and status='active') then raise exception 'ACTIVE_EXISTS'; end if;
  select id, title, mode, duration, codes, published, official_format into p from cat_private.packages where id=p_data->>'package_id' and published;
  if not found then raise exception 'PACKAGE_UNAVAILABLE'; end if;
  select jsonb_agg(z.payload || jsonb_build_object('code',z.code,'version',z.version) order by k.pos) into qs
    from unnest(p.codes) with ordinality k(code,pos)
    join cat_private.questions z on z.code=k.code and not z.archived;
  if coalesce(jsonb_array_length(qs),0)<>cardinality(p.codes) then raise exception 'PACKAGE_INCOMPLETE'; end if;

  if coalesce((p_data->>'shuffle')::boolean, false) then
    qs := cat_private.shuffle_snapshot(qs, req::text);
  end if;

  v_formation := case
    when p_data->>'formation_category' in ('UMUM','CUMLAUDE_DIASPORA','DISABILITAS_PAPUA','DISABILITAS_NETRA')
    then p_data->>'formation_category'
    else 'UMUM'
  end;
  v_pppk_mode := case
    when p_data->>'pppk_teknis_mode' in ('BINARY_5_0','GURU_SJT_1_5')
    then p_data->>'pppk_teknis_mode'
    else 'BINARY_5_0'
  end;
  select exists(
    select 1 from jsonb_array_elements(qs) x
    where cat_private.effective_subtest(x) in ('TEKNIS','MANAJERIAL','SOSIOKULTURAL','WAWANCARA')
  ) into v_is_pppk_pkg;
  v_duration := case
    when (not v_is_pppk_pkg) and p.official_format and v_formation = 'DISABILITAS_NETRA' then 7800
    else p.duration
  end;

  v_started := clock_timestamp();
  v_blocks := case
    when v_is_pppk_pkg and p.mode = 'exam' then cat_private.build_pppk_blocks(qs, v_started, v_duration)
    else null
  end;
  v_expires := case
    when v_blocks is not null then (v_blocks->0->>'expiresAt')::timestamptz
    else v_started + make_interval(secs => v_duration)
  end;

  insert into cat_private.attempts(
    user_id, request_id, package_id, package_code, title, mode, official_format, formation_category,
    pppk_teknis_mode, exam_blocks, active_block_index,
    attempt_seed, started_at, expires_at, snapshot, writer, created_at
  )
  values(
    p_actor, req, p.id, p.id, p.title, p.mode, p.official_format, v_formation,
    v_pppk_mode, v_blocks, 0,
    req::text, v_started, v_expires, qs, v_writer, v_started
  )
  returning id into aid;

  insert into public.exam_attempts(
    id, user_id, package_code, status, attempt_seed, started_at, expires_at,
    answers_json, integrity_meta, created_at
  )
  values(
    aid, p_actor, p.id, 'in_progress', req::text, v_started, v_expires,
    '{}'::jsonb, '{"tab_switch_count":0,"blur_count":0,"away_duration_ms":0}'::jsonb, v_started
  )
  on conflict (id) do nothing;

  return cat_private.attempt_view(aid);
 end if;

 -- SUBMIT EXAM (2-Request Batch Sync dengan Idempotency Key & 60s Server Grace Period)
 if p_action='submit_batch' then
  select * into a from cat_private.attempts where id=(p_data->>'attempt_id')::uuid and user_id=p_actor for update;
  if not found then raise exception 'NOT_FOUND'; end if;

  v_idem := nullif(trim(coalesce(p_data->>'idempotency_key', '')), '');
  if v_idem is null then raise exception 'INVALID_REQUEST'; end if;

  -- Idempotent retry: bila sudah submitted dengan idempotency_key yang sama, kembalikan hasil
  if a.status='submitted' then
    if a.idempotency_key = v_idem then
      return cat_private.attempt_view(a.id);
    end if;
    raise exception 'REQUEST_CONFLICT';
  end if;

  if a.status<>'active' then
    return cat_private.attempt_view(a.id);
  end if;

  v_writer:=(p_data->>'writer')::uuid;
  if v_writer is null then raise exception 'INVALID_WRITER'; end if;
  if v_writer<>a.writer then raise exception 'WRITER_CONFLICT'; end if;

  v_session_tok := nullif(trim(coalesce(p_data->>'session_token','')), '');
  if v_session_tok is not null and u.active_session_token is not null and u.active_session_token <> '' and v_session_tok <> u.active_session_token then
    raise exception 'WRITER_CONFLICT';
  end if;

  -- Server-Authoritative Timer: tolak jika melewati expires_at + 60 detik grace period jaringan
  if clock_timestamp() > a.expires_at + interval '60 seconds' then
    perform cat_private.finish(a.id, 'expired');
    raise exception 'EXAM_TIME_EXCEEDED';
  end if;

  v_batch_answers := coalesce(p_data->'answers', '{}'::jsonb);
  if jsonb_typeof(v_batch_answers) <> 'object' then
    raise exception 'INVALID_REQUEST';
  end if;

  v_new_answers := a.answers;
  for qcode, opt in select key, case when jsonb_typeof(value)='object' then value->>'option' else value #>> '{}' end from jsonb_each(v_batch_answers) loop
    select value into q from jsonb_array_elements(a.snapshot) where value->>'code'=qcode;
    if q is null or not exists(select 1 from jsonb_array_elements(q->'options') o where o->>'id'=opt) then
      raise exception 'INVALID_OPTION';
    end if;
    v_new_answers := jsonb_set(
      v_new_answers,
      array[qcode],
      jsonb_build_object('option', opt, 'saved_at', clock_timestamp())
    );
  end loop;

  update cat_private.attempts
     set answers = v_new_answers,
         answers_json = v_new_answers,
         flags = coalesce(p_data->'flags', a.flags),
         telemetry = coalesce(p_data->'telemetry', a.telemetry),
         integrity_meta = coalesce(p_data->'telemetry', a.telemetry),
         idempotency_key = v_idem,
         revision = a.revision + 1
   where id = a.id;

  perform cat_private.finish(a.id, 'submitted');
  return cat_private.attempt_view(a.id);
 end if;

 if p_action in ('get','save','finalize','takeover','advance_block','sync_draft') then
  select * into a from cat_private.attempts where id=(p_data->>'attempt_id')::uuid and user_id=p_actor for update;
  if not found then raise exception 'NOT_FOUND'; end if;

  if a.status='active' and p_action in ('get','sync_draft') and jsonb_typeof(p_data->'answers') = 'object' and clock_timestamp() <= a.expires_at + interval '60 seconds' then
    v_writer := nullif(trim(coalesce(p_data->>'writer','')), '')::uuid;
    if v_writer is not null and v_writer = a.writer then
      v_new_answers := a.answers;
      for qcode, opt in select key, case when jsonb_typeof(value)='object' then value->>'option' else value #>> '{}' end from jsonb_each(p_data->'answers') loop
        if cat_private.question_in_active_block(a, qcode) then
          select value into q from jsonb_array_elements(a.snapshot) where value->>'code'=qcode;
          if q is not null and exists(select 1 from jsonb_array_elements(q->'options') o where o->>'id'=opt) then
            v_new_answers := jsonb_set(v_new_answers, array[qcode], jsonb_build_object('option', opt, 'saved_at', clock_timestamp()));
          end if;
        end if;
      end loop;
      update cat_private.attempts
         set answers = v_new_answers,
             answers_json = v_new_answers,
             flags = coalesce(p_data->'flags', a.flags),
             telemetry = coalesce(p_data->'telemetry', a.telemetry),
             integrity_meta = coalesce(p_data->'telemetry', a.telemetry)
       where id = a.id;
      select * into a from cat_private.attempts where id = a.id;
    end if;
  end if;

  if a.status='active' and a.expires_at<=clock_timestamp() then
    if cat_private.advance_block(a.id, clock_timestamp()) then
      select * into a from cat_private.attempts where id = a.id;
    else
      perform cat_private.finish(a.id,'expired');
      return cat_private.attempt_view(a.id);
    end if;
  end if;
  if a.status<>'active' or p_action='get' then return cat_private.attempt_view(a.id); end if;
  v_writer:=(p_data->>'writer')::uuid;
  if v_writer is null then raise exception 'INVALID_WRITER'; end if;
  if p_action='takeover' then
    v_session_tok := coalesce(nullif(trim(coalesce(p_data->>'session_token','')), ''), v_writer::text);
    update cat_private.attempts set writer=v_writer where id=a.id;
    if nullif(trim(coalesce(u.active_device_id, '')), '') is null then
      update cat_private.users set active_session_token=v_session_tok where id=p_actor;
    end if;
    insert into cat_private.active_sessions(user_id, session_token, writer, updated_at)
    values (p_actor, v_session_tok, v_writer, clock_timestamp())
    on conflict (user_id) do update set session_token=excluded.session_token, writer=excluded.writer, updated_at=clock_timestamp();
    return cat_private.attempt_view(a.id);
  end if;
  if v_writer<>a.writer then raise exception 'WRITER_CONFLICT'; end if;
  v_session_tok := nullif(trim(coalesce(p_data->>'session_token','')), '');
  if v_session_tok is not null and u.active_session_token is not null and u.active_session_token <> '' and v_session_tok <> u.active_session_token then
    raise exception 'WRITER_CONFLICT';
  end if;
  if p_action='sync_draft' then
    return jsonb_build_object('ok', true, 'revision', a.revision, 'server_now', clock_timestamp());
  end if;
  if p_action='advance_block' then
    -- Simpan jawaban blok aktif (jika dikirim bersama perpindahan blok) sebelum mengunci blok
    v_batch_answers := coalesce(p_data->'answers', '{}'::jsonb);
    if jsonb_typeof(v_batch_answers) = 'object' then
      v_new_answers := a.answers;
      for qcode, opt in select key, case when jsonb_typeof(value)='object' then value->>'option' else value #>> '{}' end from jsonb_each(v_batch_answers) loop
        if cat_private.question_in_active_block(a, qcode) then
          select value into q from jsonb_array_elements(a.snapshot) where value->>'code'=qcode;
          if q is not null and exists(select 1 from jsonb_array_elements(q->'options') o where o->>'id'=opt) then
            v_new_answers := jsonb_set(v_new_answers, array[qcode], jsonb_build_object('option', opt, 'saved_at', clock_timestamp()));
          end if;
        end if;
      end loop;
      update cat_private.attempts
         set answers = v_new_answers,
             answers_json = v_new_answers,
             flags = coalesce(p_data->'flags', a.flags),
             telemetry = coalesce(p_data->'telemetry', a.telemetry),
             integrity_meta = coalesce(p_data->'telemetry', a.telemetry),
             revision = a.revision + 1
       where id = a.id;
    end if;
    if not cat_private.advance_block(a.id, clock_timestamp()) then
      perform cat_private.finish(a.id, 'submitted');
    end if;
    return cat_private.attempt_view(a.id);
  end if;
  if p_action='finalize' then perform cat_private.finish(a.id,'submitted'); return cat_private.attempt_view(a.id); end if;
  req:=(p_data->>'request_id')::uuid; if req is null then raise exception 'INVALID_REQUEST'; end if;
  select payload into prev from cat_private.receipts where attempt_id=a.id and request_id=req;
  if found then if prev<>p_data then raise exception 'REQUEST_CONFLICT'; end if; return cat_private.attempt_view(a.id); end if;
  expected:=(p_data->>'revision')::int;
  if expected is null or expected<>a.revision then raise exception 'REVISION_CONFLICT'; end if;
  qcode:=p_data->>'code'; opt:=p_data->>'option';
  if not cat_private.question_in_active_block(a, qcode) then raise exception 'BLOCK_LOCKED'; end if;
  select value into q from jsonb_array_elements(a.snapshot) where value->>'code'=qcode;
  if q is null or not exists(select 1 from jsonb_array_elements(q->'options') o where o->>'id'=opt) then raise exception 'INVALID_OPTION'; end if;
  if a.mode='learn' and a.answers ? qcode then raise exception 'ANSWER_LOCKED'; end if;
  v_new_answers := jsonb_set(a.answers, array[qcode], jsonb_build_object('option', opt, 'saved_at', clock_timestamp()));
  update cat_private.attempts
     set answers = v_new_answers,
         answers_json = v_new_answers,
         revision = revision + 1
   where id = a.id;
  update public.exam_attempts
     set answers_json = v_new_answers
   where id = a.id;
  insert into cat_private.receipts values(a.id,req,p_data);
  return cat_private.attempt_view(a.id);
 end if;

 if u.role not in ('admin','owner') then raise exception 'FORBIDDEN'; end if;

 v_limit := least(greatest(coalesce((p_data->>'limit')::int, 1000), 1), 1000);
 v_offset := greatest(coalesce((p_data->>'offset')::int, 0), 0);

 if p_action='admin_questions' then
  return coalesce((
    select jsonb_agg(t) from (
      select code,version,payload,archived
      from cat_private.questions
      order by code
      limit least(greatest(coalesce((p_data->>'limit')::int, 5000), 1), 5000) offset v_offset
    ) t
  ),'[]');
 end if;
 if p_action='admin_packages' then
  return coalesce((
    select jsonb_agg(t) from (
      select id,title,mode,duration,codes,published,official_format
      from cat_private.packages
      order by id
    ) t
  ),'[]');
 end if;
 if p_action='admin_users' then
  return coalesce((
    select jsonb_agg(t) from (
      select c.id,c.role,c.enabled,c.created_at,a.email
      from cat_private.users c
      join auth.users a on a.id=c.id
      order by c.created_at desc
      limit least(v_limit, 200) offset v_offset
    ) t
  ),'[]');
 end if;
 if p_action='admin_results' then
  return coalesce((
    select jsonb_agg(t) from (
      select id,user_id,title,status,started_at,result,telemetry,score_total,score_breakdown
      from cat_private.attempts
      order by created_at desc
      limit least(v_limit, 200) offset v_offset
    ) t
  ),'[]');
 end if;
 if p_action='admin_import' then
  if jsonb_typeof(p_data->'questions')<>'array' or jsonb_array_length(p_data->'questions') not between 1 and 200 then raise exception 'INVALID_BATCH'; end if;
  if (select count(distinct value->>'code') from jsonb_array_elements(p_data->'questions'))<>jsonb_array_length(p_data->'questions') then raise exception 'DUPLICATE_CODES'; end if;
  for q in select value from jsonb_array_elements(p_data->'questions') loop
   if not cat_private.validate_question(q) or coalesce(q->>'code','') !~ '^[A-Za-z0-9_-]{1,40}$' then raise exception 'INVALID_QUESTION: %',q->>'code'; end if;
   insert into cat_private.questions(code,payload) values(q->>'code',q) on conflict(code) do update set payload=excluded.payload,version=cat_private.questions.version+1,updated_at=clock_timestamp();
  end loop;
  insert into cat_private.audit(actor,action,detail) values(p_actor,p_action,jsonb_build_object('count',jsonb_array_length(p_data->'questions')));
  return jsonb_build_object('ok',true);
 end if;
 if p_action='admin_archive' then
  insert into cat_private.audit(actor,action,detail) values(p_actor,p_action,jsonb_build_object('code',p_data->>'code','archived',p_data->'archived'));
  update cat_private.questions set archived=coalesce((p_data->>'archived')::boolean,true) where code=p_data->>'code';
  return jsonb_build_object('ok',true);
 end if;
 if p_action='admin_package' then
  ids:=array(select jsonb_array_elements_text(p_data->'codes'));
  if cardinality(ids) not between 1 and 200 or cardinality(ids)<>(select count(distinct x) from unnest(ids)x) then raise exception 'INVALID_CODES'; end if;
  if (select count(*) from cat_private.questions where code=any(ids) and not archived)<>cardinality(ids) then raise exception 'PACKAGE_INCOMPLETE'; end if;
  if coalesce((p_data->>'official_format')::bool,false) then
   if not (
     (cardinality(ids)=110 and (p_data->>'duration')::int in (6000,7800) and p_data->>'mode'='exam'
      and (select count(*) from cat_private.questions where code=any(ids) and payload->>'category'='TWK')=30
      and (select count(*) from cat_private.questions where code=any(ids) and payload->>'category'='TIU')=35
      and (select count(*) from cat_private.questions where code=any(ids) and payload->>'category'='TKP')=45)
     or
     (cardinality(ids) between 20 and 200 and (p_data->>'duration')::int between 600 and 10800 and p_data->>'mode'='exam'
      and (select count(*) from cat_private.questions where code=any(ids) and payload->>'category' in ('TEKNIS','MANAJERIAL','SOSIOKULTURAL','WAWANCARA'))=cardinality(ids))
   ) then
     raise exception 'INVALID_OFFICIAL_FORMAT';
   end if;
  end if;
  if coalesce(length(p_data->>'title'),0) not between 3 and 160 or coalesce(p_data->>'id','') !~ '^[a-z0-9_-]{1,60}$' then raise exception 'INVALID_PACKAGE'; end if;
  insert into cat_private.packages values(p_data->>'id',p_data->>'title',p_data->>'mode',(p_data->>'duration')::int,ids,coalesce((p_data->>'published')::bool,false),coalesce((p_data->>'official_format')::bool,false)) on conflict(id) do update set title=excluded.title,mode=excluded.mode,duration=excluded.duration,codes=excluded.codes,published=excluded.published,official_format=excluded.official_format;
  insert into cat_private.audit(actor,action,detail) values(p_actor,p_action,jsonb_build_object('id',p_data->>'id'));
  return jsonb_build_object('ok',true);
 end if;
 if p_action='admin_access' then
  target:=(p_data->>'user_id')::uuid;
  if target=p_actor or exists(select 1 from cat_private.users where id=target and role<>'participant') then raise exception 'PROTECTED_USER'; end if;
  update cat_private.users set enabled=(p_data->>'enabled')::bool where id=target;
  insert into cat_private.audit(actor,action,detail) values(p_actor,p_action,jsonb_build_object('target',target,'enabled',p_data->'enabled'));
  return jsonb_build_object('ok',true);
 end if;
 if p_action='admin_reset_device' then
  target := nullif(trim(coalesce(p_data->>'user_id', '')), '')::uuid;
  if target is null then raise exception 'INVALID_REQUEST'; end if;
  select role into v_target_role from cat_private.users where id = target;
  if not found then raise exception 'NOT_FOUND'; end if;
  if target = p_actor or v_target_role <> 'participant' then raise exception 'PROTECTED_USER'; end if;
  update cat_private.users
     set active_device_id = null,
         active_device_label = null,
         device_switch_count = 0,
         device_switch_window_start = null,
         last_device_switch_at = null,
         active_session_token = null
   where id = target;
  delete from cat_private.user_devices where user_id = target;
  delete from cat_private.active_sessions where user_id = target;
  insert into cat_private.audit(actor,action,detail) values(p_actor,p_action,jsonb_build_object('target',target,'reset',true));
  return jsonb_build_object('ok',true,'user_id',target,'reset',true);
 end if;
 raise exception 'UNKNOWN_ACTION';
end $$;

revoke all on all functions in schema cat_private from public,anon,authenticated;
grant execute on all functions in schema cat_private to service_role;
grant execute on function cat_private.is_owner() to authenticated, service_role;
grant execute on function cat_private.is_owner_or_admin(uuid) to authenticated, service_role;
revoke all on function public.cat_api(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.cat_api(uuid,text,jsonb) to service_role;
commit;
