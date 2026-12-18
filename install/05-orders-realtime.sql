-- ==============================================================================
-- CAT SIAP ASN — UPGRADE REALTIME ORDER & VERIFIKASI PRODUK PESERTA (IDEMPOTEN)
-- Jalankan SEKALI di Supabase SQL Editor (aman dijalankan ulang berkali-kali).
-- Tidak perlu mengekspos schema cat_private di Data API (tetap terkunci penuh).
-- ==============================================================================
reset role;

-- 1. Lengkapi kolom profil & paket terverifikasi pada cat_private.users
alter table cat_private.users add column if not exists full_name text;
alter table cat_private.users add column if not exists email text;
alter table cat_private.users add column if not exists whatsapp text;
alter table cat_private.users add column if not exists package_id text;
alter table cat_private.users add column if not exists package_title text;
alter table cat_private.users add column if not exists login_code text;
alter table cat_private.users add column if not exists login_code_hash text;
alter table cat_private.users add column if not exists approved_at timestamptz;
alter table cat_private.users add column if not exists active_device_id text;
alter table cat_private.users add column if not exists active_device_label text;
alter table cat_private.users add column if not exists device_switch_count integer not null default 0;
alter table cat_private.users add column if not exists device_switch_window_start timestamptz;
alter table cat_private.users add column if not exists last_device_switch_at timestamptz;

create table if not exists cat_private.user_devices (
  user_id uuid not null references cat_private.users(id) on delete cascade,
  device_id text not null,
  device_label text not null default 'Perangkat Web',
  first_seen_at timestamptz not null default clock_timestamp(),
  last_seen_at timestamptz not null default clock_timestamp(),
  revoked_at timestamptz,
  primary key (user_id, device_id)
);

alter table cat_private.user_devices enable row level security;
revoke all on table cat_private.user_devices from public, anon, authenticated;
grant all on table cat_private.user_devices to service_role;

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

-- 3. Fungsi helper pembersih nomor WA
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
  v_now timestamptz := clock_timestamp();
  v_switch_count integer := 0;
  v_win_start timestamptz;
  v_unlimited boolean := false;
begin
  insert into cat_private.users(id) values(p_actor) on conflict do nothing;

  select au.email into v_email from auth.users au where au.id = p_actor;

  select
    id, role, enabled, full_name, coalesce(email, v_email) as email,
    whatsapp, package_id, package_title, login_code, approved_at,
    active_device_label, device_switch_count, device_switch_window_start
  into u
  from cat_private.users
  where id = p_actor;

  v_unlimited := (u.role in ('owner', 'admin'));
  if not v_unlimited then
    v_switch_count := coalesce(u.device_switch_count, 0);
    v_win_start := u.device_switch_window_start;
    if v_win_start is not null and v_win_start <= v_now - interval '30 days' then
      v_switch_count := 0;
      v_win_start := null;
    end if;
  end if;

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
    'approved_at', u.approved_at,
    'verified_package_ids', to_jsonb(coalesce(v_verified_ids, '{}'::text[])),
    'active_device_label', case when v_unlimited then '' else coalesce(u.active_device_label, '') end,
    'device_switch_count', v_switch_count,
    'device_switch_limit', case when v_unlimited then null else 3 end,
    'device_switch_remaining', case when v_unlimited then null else greatest(0, 3 - v_switch_count) end,
    'device_window_reset_at', case when v_unlimited or v_win_start is null then null else v_win_start + interval '30 days' end,
    'device_unlimited', v_unlimited
  );
end $$;

revoke all on function cat_private.get_verified_profile(uuid) from public, anon, authenticated;
grant execute on function cat_private.get_verified_profile(uuid) to service_role;

create or replace function cat_private.canonical_package_info(p_package_id text)
returns table(package_id text, package_title text, amount integer)
language sql
immutable
set search_path = ''
as $$
  select v.id, v.title, v.amount
  from (
    values
      ('paket-pppk-guru-bidang', 'Paket PPPK Guru & Bidang Lainnya', 149000),
      ('paket-pppk-nakes', 'Paket PPPK-PNS Tenaga Kesehatan', 149000),
      ('paket-non-guru', 'Paket Non-Guru', 139000),
      ('paket-cpns-teknis', 'Paket CPNS & Bidang Teknis Lainnya', 149000)
  ) as v(id, title, amount)
  where v.id = trim(coalesce(p_package_id, ''));
$$;

revoke all on function cat_private.canonical_package_info(text) from public, anon, authenticated;
grant execute on function cat_private.canonical_package_info(text) to service_role;

-- 5. RPC terpusat di schema public (hanya service_role) agar Edge Function tidak perlu ekspos cat_private
create or replace function public.cat_orders_rpc(
  p_actor uuid,
  p_action text,
  p_data jsonb default '{}'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor record;
  v_ord record;
  v_target record;
  v_pkg record;
  v_email text;
  v_wa text;
  v_order_id text;
  v_code text;
  v_code_hash text;
  v_now timestamptz := clock_timestamp();
  v_preserved_role text;
  v_orders jsonb;
  v_users jsonb;
  v_has_other boolean;
begin
  -- A. Simpan order publik baru (status pending, harga kanonik server, anti-overwrite)
  if p_action = 'public_order' then
    v_wa := cat_private.normalize_wa(coalesce(p_data->>'buyerWhatsapp', ''));
    v_email := lower(trim(coalesce(p_data->>'buyerEmail', '')));
    if length(trim(coalesce(p_data->>'buyerName', ''))) < 2
      or v_email = ''
      or length(v_wa) < 9
      or trim(coalesce(p_data->>'packageId', '')) = '' then
      raise exception 'INVALID_REQUEST';
    end if;

    select package_id, package_title, amount
      into v_pkg
      from cat_private.canonical_package_info(p_data->>'packageId');
    if not found then
      raise exception 'INVALID_PACKAGE';
    end if;

    v_order_id := nullif(trim(coalesce(p_data->>'id', '')), '');
    if v_order_id is null or v_order_id !~ '^ORD-[A-Za-z0-9_-]{4,40}$' then
      v_order_id := 'ORD-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
    end if;

    insert into cat_private.orders (
      id, buyer_name, buyer_email, buyer_whatsapp,
      package_id, package_title, amount, status, login_code, created_at
    ) values (
      v_order_id,
      left(trim(p_data->>'buyerName'), 120),
      left(v_email, 160),
      v_wa,
      v_pkg.package_id,
      v_pkg.package_title,
      v_pkg.amount,
      'pending',
      '',
      v_now
    )
    on conflict (id) do nothing
    returning * into v_ord;

    if v_ord.id is null then
      raise exception 'REQUEST_CONFLICT';
    end if;

    return jsonb_build_object(
      'id', v_ord.id,
      'buyerName', v_ord.buyer_name,
      'buyerEmail', v_ord.buyer_email,
      'buyerWhatsapp', v_ord.buyer_whatsapp,
      'packageId', v_ord.package_id,
      'packageTitle', v_ord.package_title,
      'amount', v_ord.amount,
      'status', v_ord.status,
      'loginCode', '',
      'createdAt', v_ord.created_at,
      'approvedAt', v_ord.approved_at
    );
  end if;

  -- B. Cari email akun aktif dari nomor WhatsApp (untuk login pakai nomor WA)
  if p_action = 'resolve_wa_email' then
    v_wa := cat_private.normalize_wa(coalesce(p_data->>'whatsapp', ''));
    if length(v_wa) < 9 then
      return jsonb_build_object('email', null);
    end if;

    select lower(o.buyer_email) into v_email
    from cat_private.orders o
    where o.status = 'approved'
      and cat_private.normalize_wa(o.buyer_whatsapp) = v_wa
    order by coalesce(o.approved_at, o.created_at) desc
    limit 1;

    if v_email is null then
      select lower(coalesce(u.email, au.email)) into v_email
      from cat_private.users u
      left join auth.users au on au.id = u.id
      where u.enabled = true
        and cat_private.normalize_wa(u.whatsapp) = v_wa
      limit 1;
    end if;

    return jsonb_build_object('email', v_email);
  end if;

  -- C. Profil terverifikasi milik pengguna yang sedang login
  if p_action = 'get_verified_profile' then
    if p_actor is null then
      raise exception 'AUTH_REQUIRED';
    end if;
    return cat_private.get_verified_profile(p_actor);
  end if;

  -- D. Seluruh aksi di bawah wajib akun Owner / Admin aktif
  if p_actor is null then
    raise exception 'AUTH_REQUIRED';
  end if;

  select role, enabled into v_actor
  from cat_private.users
  where id = p_actor;

  if v_actor.role is null or not v_actor.enabled or v_actor.role not in ('owner', 'admin') then
    raise exception 'FORBIDDEN';
  end if;

  -- D1. Sinkronisasi daftar order & akun member realtime ke Dashboard Admin
  if p_action = 'admin_orders_sync' then
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', o.id,
      'buyerName', o.buyer_name,
      'buyerEmail', o.buyer_email,
      'buyerWhatsapp', o.buyer_whatsapp,
      'packageId', o.package_id,
      'packageTitle', o.package_title,
      'amount', o.amount,
      'status', o.status,
      'loginCode', '',
      'createdAt', o.created_at,
      'approvedAt', o.approved_at
    ) order by o.created_at desc), '[]'::jsonb)
    into v_orders
    from (
      select * from cat_private.orders order by created_at desc limit 300
    ) o;

    select coalesce(jsonb_agg(jsonb_build_object(
      'id', u.id,
      'name', coalesce(nullif(u.full_name, ''), u.email, au.email, 'Peserta ASN'),
      'email', coalesce(nullif(u.email, ''), au.email, ''),
      'whatsapp', coalesce(u.whatsapp, ''),
      'role', case when u.role in ('owner', 'admin') then 'admin' else 'participant' end,
      'packageId', coalesce(u.package_id, ''),
      'packageTitle', coalesce(
        nullif(u.package_title, ''),
        case when u.role in ('owner', 'admin') then 'Akses Penuh Administrator' else 'Belum diverifikasi' end
      ),
      'loginCode', '',
      'enabled', u.enabled,
      'approvedAt', coalesce(u.approved_at::text, ''),
      'activeDeviceLabel', case when u.role in ('owner', 'admin') then '' else coalesce(u.active_device_label, '') end,
      'deviceSwitchCount', case
        when u.role in ('owner', 'admin') then 0
        when u.device_switch_window_start is not null and u.device_switch_window_start <= v_now - interval '30 days' then 0
        else coalesce(u.device_switch_count, 0)
      end,
      'deviceSwitchLimit', case when u.role in ('owner', 'admin') then null else 3 end,
      'deviceSwitchWindowStart', case
        when u.role in ('owner', 'admin') or u.device_switch_window_start is null or u.device_switch_window_start <= v_now - interval '30 days' then null
        else u.device_switch_window_start
      end,
      'lastDeviceSwitchAt', u.last_device_switch_at,
      'deviceUnlimited', (u.role in ('owner', 'admin')),
      'registeredDeviceCount', coalesce((select count(*)::int from cat_private.user_devices ud where ud.user_id = u.id), 0)
    ) order by u.created_at desc), '[]'::jsonb)
    into v_users
    from (
      select * from cat_private.users order by created_at desc limit 300
    ) u
    left join auth.users au on au.id = u.id;

    return jsonb_build_object('orders', v_orders, 'users', v_users);
  end if;

  -- D2. Ambil 1 order sebelum provisioning Auth
  if p_action = 'admin_get_order' then
    select * into v_ord
    from cat_private.orders
    where id = trim(coalesce(p_data->>'order_id', ''));
    if v_ord.id is null then
      raise exception 'NOT_FOUND';
    end if;
    return to_jsonb(v_ord);
  end if;

  -- D3. Finalisasi persetujuan order & aktifkan akun peserta (hash SHA-256)
  if p_action = 'admin_finalize_approve_order' then
    select * into v_ord
    from cat_private.orders
    where id = trim(coalesce(p_data->>'order_id', ''));
    if v_ord.id is null then
      raise exception 'NOT_FOUND';
    end if;

    v_code := trim(coalesce(p_data->>'login_code', ''));
    v_code_hash := encode(sha256(convert_to(v_code, 'UTF8')), 'hex');

    update cat_private.orders
    set
      status = 'approved',
      login_code = '',
      approved_at = v_now,
      user_id = (p_data->>'user_id')::uuid
    where id = v_ord.id;

    select role into v_preserved_role
    from cat_private.users
    where id = (p_data->>'user_id')::uuid;

    if v_preserved_role not in ('owner', 'admin') or v_preserved_role is null then
      v_preserved_role := 'participant';
    end if;

    insert into cat_private.users (
      id, role, enabled, full_name, email, whatsapp,
      package_id, package_title, login_code, login_code_hash, approved_at
    ) values (
      (p_data->>'user_id')::uuid,
      v_preserved_role,
      true,
      v_ord.buyer_name,
      lower(v_ord.buyer_email),
      cat_private.normalize_wa(v_ord.buyer_whatsapp),
      v_ord.package_id,
      v_ord.package_title,
      '',
      v_code_hash,
      v_now
    )
    on conflict (id) do update set
      role = case when cat_private.users.role in ('owner', 'admin') then cat_private.users.role else 'participant' end,
      enabled = true,
      full_name = excluded.full_name,
      email = excluded.email,
      whatsapp = excluded.whatsapp,
      package_id = excluded.package_id,
      package_title = excluded.package_title,
      login_code = '',
      login_code_hash = excluded.login_code_hash,
      approved_at = excluded.approved_at;

    return jsonb_build_object(
      'order', jsonb_build_object(
        'id', v_ord.id,
        'buyerName', v_ord.buyer_name,
        'buyerEmail', v_ord.buyer_email,
        'buyerWhatsapp', v_ord.buyer_whatsapp,
        'packageId', v_ord.package_id,
        'packageTitle', v_ord.package_title,
        'amount', v_ord.amount,
        'status', 'approved',
        'loginCode', v_code,
        'createdAt', v_ord.created_at,
        'approvedAt', v_now
      )
    );
  end if;

  -- D4. Tolak order & cabut akses bila tidak ada order disetujui lainnya
  if p_action = 'admin_reject_order' then
    select * into v_ord
    from cat_private.orders
    where id = trim(coalesce(p_data->>'order_id', ''));
    if v_ord.id is null then
      raise exception 'NOT_FOUND';
    end if;

    update cat_private.orders
    set status = 'rejected', login_code = ''
    where id = v_ord.id;

    if v_ord.user_id is not null then
      select exists(
        select 1 from cat_private.orders
        where user_id = v_ord.user_id and status = 'approved'
      ) into v_has_other;

      if not v_has_other then
        update cat_private.users
        set enabled = false, login_code = ''
        where id = v_ord.user_id and role = 'participant';
      end if;
    end if;

    return jsonb_build_object('ok', true);
  end if;

  -- D5. Finalisasi tambah member manual oleh Admin
  if p_action = 'admin_finalize_create_member' then
    v_wa := cat_private.normalize_wa(coalesce(p_data->>'buyerWhatsapp', ''));
    v_email := lower(trim(coalesce(p_data->>'buyerEmail', '')));
    v_code := trim(coalesce(p_data->>'login_code', ''));
    v_code_hash := encode(sha256(convert_to(v_code, 'UTF8')), 'hex');

    select package_id, package_title, amount
      into v_pkg
      from cat_private.canonical_package_info(p_data->>'packageId');
    if not found then
      raise exception 'INVALID_PACKAGE';
    end if;

    insert into cat_private.orders (
      id, buyer_name, buyer_email, buyer_whatsapp,
      package_id, package_title, amount, status, login_code,
      user_id, created_at, approved_at
    ) values (
      trim(coalesce(p_data->>'order_id', '')),
      left(trim(coalesce(p_data->>'buyerName', '')), 120),
      left(v_email, 160),
      v_wa,
      v_pkg.package_id,
      v_pkg.package_title,
      v_pkg.amount,
      'approved',
      '',
      (p_data->>'user_id')::uuid,
      v_now,
      v_now
    );

    insert into cat_private.users (
      id, role, enabled, full_name, email, whatsapp,
      package_id, package_title, login_code, login_code_hash, approved_at
    ) values (
      (p_data->>'user_id')::uuid,
      'participant',
      true,
      left(trim(coalesce(p_data->>'buyerName', '')), 120),
      left(v_email, 160),
      v_wa,
      v_pkg.package_id,
      v_pkg.package_title,
      '',
      v_code_hash,
      v_now
    )
    on conflict (id) do update set
      role = case when cat_private.users.role in ('owner', 'admin') then cat_private.users.role else 'participant' end,
      enabled = true,
      full_name = excluded.full_name,
      email = excluded.email,
      whatsapp = excluded.whatsapp,
      package_id = excluded.package_id,
      package_title = excluded.package_title,
      login_code = '',
      login_code_hash = excluded.login_code_hash,
      approved_at = excluded.approved_at;

    return jsonb_build_object(
      'order', jsonb_build_object(
        'id', trim(coalesce(p_data->>'order_id', '')),
        'buyerName', left(trim(coalesce(p_data->>'buyerName', '')), 120),
        'buyerEmail', left(v_email, 160),
        'buyerWhatsapp', v_wa,
        'packageId', v_pkg.package_id,
        'packageTitle', v_pkg.package_title,
        'amount', v_pkg.amount,
        'status', 'approved',
        'loginCode', v_code,
        'createdAt', v_now,
        'approvedAt', v_now
      )
    );
  end if;

  -- D6. Cek target user sebelum terbitkan kode baru
  if p_action = 'admin_check_participant' then
    select id, role, full_name, email into v_target
    from cat_private.users
    where id = (p_data->>'user_id')::uuid;

    if v_target.id is null or v_target.role <> 'participant' then
      raise exception 'PROTECTED_USER';
    end if;
    return jsonb_build_object('ok', true, 'id', v_target.id);
  end if;

  -- D7. Simpan hash kode 8 angka baru untuk peserta
  if p_action = 'admin_finalize_regenerate_code' then
    v_code := trim(coalesce(p_data->>'login_code', ''));
    v_code_hash := encode(sha256(convert_to(v_code, 'UTF8')), 'hex');

    update cat_private.users
    set login_code = '', login_code_hash = v_code_hash, enabled = true
    where id = (p_data->>'user_id')::uuid and role = 'participant';

    update cat_private.orders
    set login_code = ''
    where user_id = (p_data->>'user_id')::uuid and status = 'approved';

    return jsonb_build_object('loginCode', v_code);
  end if;

  raise exception 'UNKNOWN_ACTION';
end $$;

revoke all on function public.cat_orders_rpc(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.cat_orders_rpc(uuid, text, jsonb) to service_role;

-- 6. Verifikasi siap pakai
select
  exists(select 1 from pg_tables where schemaname = 'cat_private' and tablename = 'orders' and rowsecurity = true) as orders_table_ready,
  exists(select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname = 'cat_orders_rpc') as orders_rpc_ready;
