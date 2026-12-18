-- ==============================================================================
-- CAT SIAP ASN — MODEL HYBRID SINGLE-DEVICE SESSION & 30-DAY SWITCH QUOTA (IDEMPOTEN)
-- Jalankan SEKALI di Supabase SQL Editor setelah 01-database.sql s.d. 06-production-hardening.sql.
-- Aman dijalankan ulang berkali-kali (idempoten) di Supabase Postgres & PGlite test.
-- Aturan:
--   - Role 'participant' (member): maksimal 1 perangkat aktif bersamaan + kuota
--     pindah perangkat 3x per 30 hari bergulir. Login di device_id sama TIDAK mengurangi kuota.
--   - Role 'owner' & 'admin': BEBAS dari batasan 1 perangkat dan kuota pindah perangkat.
-- ==============================================================================
reset role;

-- 1. Tambah kolom pelacakan perangkat pada cat_private.users
alter table cat_private.users
  add column if not exists active_device_id text,
  add column if not exists active_device_label text,
  add column if not exists device_switch_count integer not null default 0,
  add column if not exists device_switch_window_start timestamptz,
  add column if not exists last_device_switch_at timestamptz;

-- 2. Tabel riwayat perangkat per pengguna (terisolasi ketat di cat_private)
create table if not exists cat_private.user_devices (
  user_id uuid not null references cat_private.users(id) on delete cascade,
  device_id text not null,
  device_label text not null default 'Perangkat Web',
  first_seen_at timestamptz not null default clock_timestamp(),
  last_seen_at timestamptz not null default clock_timestamp(),
  revoked_at timestamptz,
  primary key (user_id, device_id)
);

create index if not exists idx_user_devices_user_last_seen
  on cat_private.user_devices(user_id, last_seen_at desc);

alter table cat_private.user_devices enable row level security;
revoke all on table cat_private.user_devices from public, anon, authenticated;
grant all on table cat_private.user_devices to service_role;

-- 3. Validasi sesi perangkat aktif untuk role participant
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
  if p_actor is null then
    raise exception 'AUTH_REQUIRED';
  end if;

  select
    id, role, enabled, active_device_id, active_device_label,
    active_session_token, device_switch_count, device_switch_window_start
  into u
  from cat_private.users
  where id = p_actor;

  if not found then
    return jsonb_build_object('ok', true, 'unlimited', false, 'unregistered', true);
  end if;

  if u.role in ('owner', 'admin') then
    return jsonb_build_object('ok', true, 'unlimited', true, 'role', u.role);
  end if;

  -- Kompatibel mundur: jika akun belum pernah mengikat active_device_id (mis. sesi sebelum migrasi 07),
  -- izinkan sampai login berikutnya mendaftarkan perangkat.
  if nullif(trim(coalesce(u.active_device_id, '')), '') is null then
    return jsonb_build_object(
      'ok', true,
      'unlimited', false,
      'role', u.role,
      'bound', false
    );
  end if;

  v_dev_id := left(nullif(trim(coalesce(p_device_id, '')), ''), 120);
  v_tok := left(nullif(trim(coalesce(p_session_token, '')), ''), 128);

  if v_dev_id is null or v_dev_id <> u.active_device_id then
    raise exception 'SESSION_REVOKED_OTHER_DEVICE';
  end if;

  if nullif(trim(coalesce(u.active_session_token, '')), '') is not null
     and coalesce(v_tok, '') <> u.active_session_token then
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

revoke all on function cat_private.assert_member_device_session(uuid, text, text) from public, anon, authenticated;
grant execute on function cat_private.assert_member_device_session(uuid, text, text) to service_role;

-- 4. Registrasi & penegakan batas pindah perangkat saat login (Hybrid Model)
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
  if p_actor is null then
    raise exception 'AUTH_REQUIRED';
  end if;

  v_dev_id := left(nullif(trim(coalesce(p_device_id, '')), ''), 120);
  v_dev_label := left(coalesce(nullif(trim(coalesce(p_device_label, '')), ''), 'Perangkat Web'), 120);
  v_tok := left(nullif(trim(coalesce(p_session_token, '')), ''), 128);

  if v_dev_id is null or v_tok is null then
    raise exception 'INVALID_REQUEST';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('device:' || p_actor::text, 0));

  insert into cat_private.users(id) values(p_actor) on conflict do nothing;

  select
    id, role, enabled, active_session_token,
    active_device_id, active_device_label,
    device_switch_count, device_switch_window_start, last_device_switch_at
  into u
  from cat_private.users
  where id = p_actor
  for update;

  -- Owner & Admin bebas batas 1 perangkat & bebas kuota pindah perangkat
  if u.role in ('owner', 'admin') then
    insert into cat_private.user_devices(
      user_id, device_id, device_label, first_seen_at, last_seen_at, revoked_at
    ) values (
      p_actor, v_dev_id, v_dev_label, v_now, v_now, null
    )
    on conflict (user_id, device_id) do update
      set device_label = excluded.device_label,
          last_seen_at = v_now,
          revoked_at = null;

    return jsonb_build_object(
      'allowed', true,
      'unlimited', true,
      'role', u.role,
      'switched', false,
      'previous_device_label', null,
      'switch_count', 0,
      'switch_limit', null,
      'remaining_switches', null,
      'window_reset_at', null,
      'device_id', v_dev_id,
      'device_label', v_dev_label
    );
  end if;

  -- Evaluasi jendela 30 hari bergulir
  v_count := coalesce(u.device_switch_count, 0);
  v_win_start := u.device_switch_window_start;
  v_last_switch := u.last_device_switch_at;

  if v_win_start is not null and v_win_start <= v_now - interval '30 days' then
    v_count := 0;
    v_win_start := null;
  end if;

  if nullif(trim(coalesce(u.active_device_id, '')), '') is null then
    -- Perangkat pertama: ikat tanpa mengurangi kuota pindah
    v_switched := false;
  elsif u.active_device_id = v_dev_id then
    -- Login ulang di perangkat yang sama: tidak mengurangi kuota
    v_switched := false;
  else
    -- Pindah ke perangkat berbeda
    if v_count >= 3 then
      raise exception 'DEVICE_LIMIT_REACHED';
    end if;

    v_switched := true;
    v_prev_device_label := coalesce(
      nullif(trim(coalesce(u.active_device_label, '')), ''),
      'Perangkat sebelumnya'
    );
    v_count := v_count + 1;
    if v_win_start is null then
      v_win_start := v_now;
    end if;
    v_last_switch := v_now;

    update cat_private.user_devices
       set revoked_at = v_now
     where user_id = p_actor
       and device_id <> v_dev_id
       and revoked_at is null;

    insert into cat_private.audit(actor, action, detail)
    values (
      p_actor,
      'device_switch',
      jsonb_build_object(
        'previous_device_label', v_prev_device_label,
        'new_device_label', v_dev_label,
        'switch_count', v_count
      )
    );
  end if;

  update cat_private.users
     set active_session_token = v_tok,
         active_device_id = v_dev_id,
         active_device_label = v_dev_label,
         device_switch_count = v_count,
         device_switch_window_start = v_win_start,
         last_device_switch_at = v_last_switch
   where id = p_actor;

  insert into cat_private.user_devices(
    user_id, device_id, device_label, first_seen_at, last_seen_at, revoked_at
  ) values (
    p_actor, v_dev_id, v_dev_label, v_now, v_now, null
  )
  on conflict (user_id, device_id) do update
    set device_label = excluded.device_label,
        last_seen_at = v_now,
        revoked_at = null;

  insert into cat_private.active_sessions(user_id, session_token, writer, updated_at)
  values (p_actor, v_tok, gen_random_uuid(), v_now)
  on conflict (user_id) do update
    set session_token = excluded.session_token,
        updated_at = v_now;

  return jsonb_build_object(
    'allowed', true,
    'unlimited', false,
    'role', u.role,
    'switched', v_switched,
    'previous_device_label', v_prev_device_label,
    'switch_count', v_count,
    'switch_limit', 3,
    'remaining_switches', greatest(0, 3 - v_count),
    'window_start', v_win_start,
    'window_reset_at', case when v_win_start is not null then v_win_start + interval '30 days' else null end,
    'device_id', v_dev_id,
    'device_label', v_dev_label
  );
end $$;

revoke all on function cat_private.register_device_login(uuid, text, text, text) from public, anon, authenticated;
grant execute on function cat_private.register_device_login(uuid, text, text, text) to service_role;

-- 5. Perbarui cat_private.get_verified_profile agar menyertakan status perangkat & kuota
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
    whatsapp, package_id, package_title, approved_at,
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

-- 6. Perbarui public.cat_orders_rpc agar admin_orders_sync menampilkan status perangkat & kuota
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

  -- D1. Sinkronisasi daftar order & akun member + status perangkat realtime ke Dashboard Admin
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
    if length(v_code) < 6 then
      raise exception 'INVALID_REQUEST';
    end if;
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
    if length(v_code) < 6 then
      raise exception 'INVALID_REQUEST';
    end if;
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
    if length(v_code) < 6 then
      raise exception 'INVALID_REQUEST';
    end if;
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

-- 7. Perbarui public.cat_api untuk mendukung Single-Device Lock + Quota 3x/30 Hari + Admin Reset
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
 select
   id, role, enabled, login_code_hash, active_session_token,
   active_device_id, active_device_label, device_switch_count, device_switch_window_start, created_at
 into u
 from cat_private.users
 where id = p_actor;

 if p_action='register_device_login' then
  return cat_private.register_device_login(
    p_actor,
    p_data->>'device_id',
    p_data->>'device_label',
    p_data->>'session_token'
  );
 end if;

 if p_action='check_device_session' then
  return cat_private.assert_member_device_session(
    p_actor,
    p_data->>'device_id',
    p_data->>'session_token'
  );
 end if;

 if p_action='profile' then
  perform cat_private.assert_member_device_session(
    p_actor,
    p_data->>'device_id',
    p_data->>'session_token'
  );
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
  perform cat_private.assert_member_device_session(
    p_actor,
    p_data->>'device_id',
    p_data->>'session_token'
  );
 end if;

 if p_action='packages' then
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id',id,'title',title,'mode',mode,'duration',duration,'count',cardinality(codes),'official_format',official_format
    ))
    from cat_private.packages
    where published and cat_private.is_package_entitled(p_actor, id)
  ),'[]');
 end if;

 if p_action='package_manifest' then
  return jsonb_build_object(
    'bank_version', coalesce((select sum(version)::int from cat_private.questions where not archived), 1),
    'packages', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id',id,'title',title,'mode',mode,'duration',duration,'count',cardinality(codes),'official_format',official_format
      ))
      from cat_private.packages
      where published and cat_private.is_package_entitled(p_actor, id)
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

 if p_action='submit_batch' then
  select * into a from cat_private.attempts where id=(p_data->>'attempt_id')::uuid and user_id=p_actor for update;
  if not found then raise exception 'NOT_FOUND'; end if;

  v_idem := nullif(trim(coalesce(p_data->>'idempotency_key', '')), '');
  if v_idem is null then raise exception 'INVALID_REQUEST'; end if;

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
      limit v_limit offset v_offset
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
      select c.id,c.role,c.enabled,c.created_at,a.email,
             c.active_device_label,c.device_switch_count,c.device_switch_window_start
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

  insert into cat_private.audit(actor, action, detail)
  values (p_actor, p_action, jsonb_build_object('target', target, 'reset', true));

  return jsonb_build_object('ok', true, 'user_id', target, 'reset', true);
 end if;

 raise exception 'UNKNOWN_ACTION';
end $$;

revoke all on function public.cat_api(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.cat_api(uuid,text,jsonb) to service_role;

-- Verifikasi kesiapan migrasi Single-Device Hybrid
select
  exists(select 1 from pg_tables where schemaname = 'cat_private' and tablename = 'user_devices' and rowsecurity = true) as user_devices_ready,
  exists(select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'cat_private' and p.proname = 'register_device_login') as register_device_login_ready,
  exists(select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'cat_private' and p.proname = 'assert_member_device_session') as assert_device_session_ready;
