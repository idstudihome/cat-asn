-- ==============================================================================
-- CAT SIAP ASN — UPGRADE REALTIME ORDER & VERIFIKASI PRODUK PESERTA (IDEMPOTEN)
-- Jalankan SEKALI di Supabase SQL Editor (aman dijalankan ulang berkali-kali).
-- ==============================================================================
reset role;

-- 1. Lengkapi kolom profil & paket terverifikasi pada cat_private.users
alter table cat_private.users add column if not exists full_name text;
alter table cat_private.users add column if not exists email text;
alter table cat_private.users add column if not exists whatsapp text;
alter table cat_private.users add column if not exists package_id text;
alter table cat_private.users add column if not exists package_title text;
alter table cat_private.users add column if not exists login_code text;
alter table cat_private.users add column if not exists approved_at timestamptz;

-- 2. Tabel orderan pengguna realtime (terisolasi ketat di cat_private, hanya service_role)
create table if not exists cat_private.orders (
  id text primary key,
  buyer_name text not null,
  buyer_email text not null,
  buyer_whatsapp text not null,
  package_id text not null,
  package_title text not null,
  amount integer not null check (amount >= 0),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  login_code text not null default '',
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default clock_timestamp(),
  approved_at timestamptz
);

create index if not exists idx_orders_created_at
  on cat_private.orders (created_at desc);
create index if not exists idx_orders_status_created
  on cat_private.orders (status, created_at desc);
create index if not exists idx_orders_buyer_email_lower
  on cat_private.orders (lower(buyer_email));

alter table cat_private.orders enable row level security;
revoke all on table cat_private.orders from public, anon, authenticated;
grant all on table cat_private.orders to service_role;

-- 3. Pastikan fungsi helper pembersih nomor WA tersedia
create or replace function cat_private.normalize_wa(p_raw text)
returns text
language sql
immutable
as $$
  select case
    when regexp_replace(coalesce(p_raw, ''), '\D', '', 'g') like '0%'
      then '62' || substr(regexp_replace(coalesce(p_raw, ''), '\D', '', 'g'), 2)
    when regexp_replace(coalesce(p_raw, ''), '\D', '', 'g') like '8%'
      then '62' || regexp_replace(coalesce(p_raw, ''), '\D', '', 'g')
    else regexp_replace(coalesce(p_raw, ''), '\D', '', 'g')
  end;
$$;

revoke all on function cat_private.normalize_wa(text) from public, anon, authenticated;
grant execute on function cat_private.normalize_wa(text) to service_role;

-- 4. Fungsi helper mengambil profil + daftar paket terverifikasi milik peserta
create or replace function cat_private.get_verified_profile(p_actor uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  u record;
  v_email text;
  v_verified_ids text[];
  v_primary_pkg_id text;
  v_primary_pkg_title text;
begin
  insert into cat_private.users(id) values(p_actor) on conflict do nothing;

  select au.email into v_email from auth.users au where au.id = p_actor;

  select
    id, role, enabled, full_name, coalesce(email, v_email) as email,
    whatsapp, package_id, package_title, login_code, approved_at
  into u
  from cat_private.users
  where id = p_actor;

  -- Kumpulkan semua package_id dari order berstatus 'approved' milik akun ini
  select coalesce(array_agg(distinct o.package_id), '{}'::text[])
  into v_verified_ids
  from cat_private.orders o
  where o.status = 'approved'
    and (
      o.user_id = p_actor
      or (v_email is not null and lower(o.buyer_email) = lower(v_email))
    );

  if u.package_id is not null and u.package_id <> '' and u.enabled then
    if not (u.package_id = any(v_verified_ids)) then
      v_verified_ids := array_append(v_verified_ids, u.package_id);
    end if;
  end if;

  if u.package_id is not null and u.package_id <> '' then
    v_primary_pkg_id := u.package_id;
    v_primary_pkg_title := u.package_title;
  elsif cardinality(v_verified_ids) > 0 then
    select o.package_id, o.package_title
    into v_primary_pkg_id, v_primary_pkg_title
    from cat_private.orders o
    where o.status = 'approved'
      and (
        o.user_id = p_actor
        or (v_email is not null and lower(o.buyer_email) = lower(v_email))
      )
    order by coalesce(o.approved_at, o.created_at) desc
    limit 1;
  end if;

  return jsonb_build_object(
    'role', u.role,
    'enabled', u.enabled,
    'full_name', coalesce(u.full_name, ''),
    'email', coalesce(u.email, ''),
    'whatsapp', coalesce(u.whatsapp, ''),
    'package_id', coalesce(v_primary_pkg_id, ''),
    'package_title', coalesce(v_primary_pkg_title, ''),
    'login_code', coalesce(u.login_code, ''),
    'approved_at', u.approved_at,
    'verified_package_ids', to_jsonb(coalesce(v_verified_ids, '{}'::text[]))
  );
end $$;

revoke all on function cat_private.get_verified_profile(uuid) from public, anon, authenticated;
grant execute on function cat_private.get_verified_profile(uuid) to service_role;

-- 5. Verifikasi siap pakai
select
  exists(select 1 from pg_tables where schemaname = 'cat_private' and tablename = 'orders' and rowsecurity = true) as orders_table_ready,
  exists(select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'cat_private' and p.proname = 'get_verified_profile') as verified_profile_fn_ready;
