-- ==============================================================================
-- CAT SIAP ASN — GOOGLE OAUTH (GMAIL-ONLY LOGIN), 6 PAKET KANONIK & PERBAIKAN
-- LOGIC PERSETUJUAN ORDER ADMIN (IDEMPOTEN & NON-DESTRUKTIF)
-- File: install/sql/14-google-oauth-and-order-approval.sql
--
-- Cara jalankan:
--   1. Buka Supabase Dashboard -> SQL Editor -> New Query.
--   2. Salin & jalankan seluruh isi file ini (aman dijalankan ulang berkali-kali).
--   3. Setelah Anda login pertama kali dengan Google (idstudihome@gmail.com),
--      jalankan perintah promosi Owner di bagian bawah file ini (langkah manual).
-- ==============================================================================

reset role;

-- 1. Tambah kolom pendukung autentikasi Google (non-breaking)
alter table cat_private.users
  add column if not exists auth_provider text not null default 'google';

-- 2. Pemetaan harga & judul kanonik untuk 6 paket aktif (PKG-01..PKG-06)
--    + tetap kompatibel dengan 4 ID paket lama agar order historis tidak rusak.
create or replace function cat_private.canonical_package_info(p_package_id text)
returns table(package_id text, package_title text, amount integer)
language sql
immutable
set search_path = ''
as $$
  select v.id, v.title, v.amount
  from (
    values
      -- 6 Paket Aktif Utama (PKG-01 s.d. PKG-06)
      ('pkg-01', 'SKD CPNS 2026/2027', 49000),
      ('pkg-02', 'Lengkap Guru', 69000),
      ('pkg-03', 'Lengkap Nakes', 69000),
      ('pkg-04', 'PPPK Teknis & Operasional', 59000),
      ('pkg-05', 'UKOM Nakes CBT', 79000),
      ('pkg-06', 'Sekolah Kedinasan 2027', 49000),
      -- Kompatibilitas 4 ID Paket Lama
      ('paket-pppk-guru-bidang', 'Paket PPPK Guru & Bidang Lainnya', 149000),
      ('paket-pppk-nakes', 'Paket PPPK-PNS Tenaga Kesehatan', 149000),
      ('paket-non-guru', 'Paket Non-Guru', 139000),
      ('paket-cpns-teknis', 'Paket CPNS & Bidang Teknis Lainnya', 149000)
  ) as v(id, title, amount)
  where v.id = lower(trim(coalesce(p_package_id, '')));
$$;

revoke all on function cat_private.canonical_package_info(text) from public, anon, authenticated;
grant execute on function cat_private.canonical_package_info(text) to service_role;

-- 3. Profil terverifikasi untuk Google OAuth & kontrol ketat Persetujuan Admin:
--    - User baru otomatis dibuat dengan role = 'participant' & enabled = false.
--    - Order matching email HANYA dihitung sebagai akses aktif JIKA u.enabled = true
--      (atau role owner/admin), sehingga peserta yang belum disetujui / dinonaktifkan
--      Admin TIDAK pernah bisa mengakses paket berbayar.
--    - Mengembalikan daftar order (pending/approved/rejected) milik user agar layar
--      "Menunggu Persetujuan Admin" menampilkan rincian paket yang akurat.
create or replace function cat_private.get_verified_profile(p_actor uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  u record;
  v_auth_json jsonb := '{}'::jsonb;
  v_email text;
  v_meta_name text;
  v_provider text := 'email';
  v_email_verified boolean := false;
  v_verified_ids text[] := '{}'::text[];
  v_owned_orders jsonb := '[]'::jsonb;
  v_primary_pkg_id text;
  v_primary_pkg_title text;
  v_now timestamptz := clock_timestamp();
  v_switch_count integer := 0;
  v_win_start timestamptz;
  v_unlimited boolean := false;
begin
  select to_jsonb(au) into v_auth_json
  from auth.users au
  where au.id = p_actor;

  v_email := lower(nullif(trim(coalesce(v_auth_json->>'email', '')), ''));
  v_meta_name := left(
    coalesce(
      nullif(trim(coalesce(v_auth_json->'raw_user_meta_data'->>'full_name', '')), ''),
      nullif(trim(coalesce(v_auth_json->'raw_user_meta_data'->>'name', '')), ''),
      ''
    ),
    120
  );
  v_provider := lower(
    coalesce(
      nullif(trim(coalesce(v_auth_json->'raw_app_meta_data'->>'provider', '')), ''),
      case
        when jsonb_typeof(v_auth_json->'raw_app_meta_data'->'providers') = 'array'
          and (v_auth_json->'raw_app_meta_data'->'providers') ? 'google'
        then 'google'
        else 'email'
      end
    )
  );
  v_email_verified := (
    v_provider = 'google'
    or nullif(trim(coalesce(v_auth_json->>'email_confirmed_at', '')), '') is not null
  );

  -- Auto-register peserta baru dalam status MENUNGGU PERSETUJUAN (enabled = false)
  insert into cat_private.users(id, role, enabled, full_name, email, auth_provider)
  values(
    p_actor,
    'participant',
    false,
    nullif(v_meta_name, ''),
    v_email,
    v_provider
  )
  on conflict (id) do update set
    email = coalesce(nullif(cat_private.users.email, ''), excluded.email),
    full_name = coalesce(nullif(cat_private.users.full_name, ''), excluded.full_name),
    auth_provider = case
      when excluded.auth_provider = 'google' then 'google'
      else coalesce(nullif(cat_private.users.auth_provider, ''), excluded.auth_provider)
    end;

  select
    id, role, enabled, full_name, coalesce(nullif(email, ''), v_email) as email,
    whatsapp, package_id, package_title, login_code, approved_at,
    auth_provider,
    active_device_label, device_switch_count, device_switch_window_start
  into u
  from cat_private.users
  where id = p_actor;

  -- Tautkan order dengan email Gmail terverifikasi yang belum punya user_id
  if v_email is not null and v_email_verified then
    update cat_private.orders
    set user_id = p_actor
    where user_id is null
      and lower(buyer_email) = v_email;
  end if;

  v_unlimited := (u.role in ('owner', 'admin'));
  if not v_unlimited then
    v_switch_count := coalesce(u.device_switch_count, 0);
    v_win_start := u.device_switch_window_start;
    if v_win_start is not null and v_win_start <= v_now - interval '30 days' then
      v_switch_count := 0;
      v_win_start := null;
    end if;
  end if;

  -- Ambil riwayat order milik akun ini (untuk layar Menunggu Persetujuan / Status Paket)
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', o.id,
    'package_id', o.package_id,
    'package_title', o.package_title,
    'amount', o.amount,
    'status', o.status,
    'created_at', o.created_at,
    'approved_at', o.approved_at
  ) order by o.created_at desc), '[]'::jsonb)
  into v_owned_orders
  from (
    select *
    from cat_private.orders o
    where o.user_id = p_actor
       or (v_email is not null and v_email_verified and lower(o.buyer_email) = v_email)
    order by o.created_at desc
    limit 20
  ) o;

  -- Hanya isi verified_package_ids JIKA akun SUDAH aktif (enabled = true) atau Owner/Admin
  if u.enabled or v_unlimited then
    select coalesce(array_agg(distinct o.package_id), '{}'::text[])
    into v_verified_ids
    from cat_private.orders o
    where o.status = 'approved'
      and (
        o.user_id = p_actor
        or (v_email is not null and v_email_verified and lower(o.buyer_email) = v_email)
      );

    if u.package_id is not null and u.package_id <> '' then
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
          or (v_email is not null and v_email_verified and lower(o.buyer_email) = v_email)
        )
      order by coalesce(o.approved_at, o.created_at) desc
      limit 1;
    end if;
  end if;

  return jsonb_build_object(
    'role', u.role,
    'enabled', u.enabled,
    'full_name', coalesce(u.full_name, ''),
    'email', coalesce(u.email, ''),
    'whatsapp', coalesce(u.whatsapp, ''),
    'auth_provider', coalesce(nullif(u.auth_provider, ''), v_provider),
    'email_verified', v_email_verified,
    'package_id', coalesce(v_primary_pkg_id, ''),
    'package_title', coalesce(v_primary_pkg_title, ''),
    'approved_at', u.approved_at,
    'verified_package_ids', to_jsonb(coalesce(v_verified_ids, '{}'::text[])),
    'pending_orders', v_owned_orders,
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

-- 4. Perbarui public.cat_orders_rpc:
--    - Deduplikasi order pending identik (email + package_id)
--    - Dukung persetujuan akun Google OAuth tanpa menimpa password/hash kode
--    - Perbaiki admin_reject_order agar menolak order ke-2 TIDAK mencabut paket order ke-1
--      yang sudah disetujui!
--    - admin_orders_sync menyertakan ownedPackageIds & authProvider per member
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
  v_existing_ord record;
  v_next_approved record;
  v_target record;
  v_pkg record;
  v_email text;
  v_wa text;
  v_order_id text;
  v_code text;
  v_code_hash text;
  v_target_uid uuid;
  v_buyer_uid uuid;
  v_now timestamptz := clock_timestamp();
  v_preserved_role text;
  v_orders jsonb;
  v_users jsonb;
begin
  -- A. Simpan order publik baru (status pending, harga kanonik server, anti-duplikat pending)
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

    if nullif(trim(coalesce(p_data->>'user_id', '')), '') is not null then
      begin
        v_buyer_uid := (p_data->>'user_id')::uuid;
      exception when others then
        v_buyer_uid := null;
      end;
    end if;

    -- Deduplikasi: bila sudah ada order pending untuk email & paket yang sama,
    -- perbarui detail kontak/nominal kanoniknya tanpa menggandakan antrean Admin.
    select * into v_existing_ord
    from cat_private.orders
    where lower(buyer_email) = v_email
      and package_id = v_pkg.package_id
      and status = 'pending'
    order by created_at desc
    limit 1;

    if v_existing_ord.id is not null then
      update cat_private.orders
      set
        buyer_name = left(trim(p_data->>'buyerName'), 120),
        buyer_whatsapp = v_wa,
        package_title = v_pkg.package_title,
        amount = v_pkg.amount,
        user_id = coalesce(cat_private.orders.user_id, v_buyer_uid)
      where id = v_existing_ord.id
      returning * into v_ord;
    else
      v_order_id := nullif(trim(coalesce(p_data->>'id', '')), '');
      if v_order_id is null or v_order_id !~ '^ORD-[A-Za-z0-9_-]{4,40}$' then
        v_order_id := 'ORD-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
      end if;

      insert into cat_private.orders (
        id, buyer_name, buyer_email, buyer_whatsapp,
        package_id, package_title, amount, status, login_code, user_id, created_at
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
        v_buyer_uid,
        v_now
      )
      on conflict (id) do nothing
      returning * into v_ord;
    end if;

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

  -- B. Cari email akun aktif dari nomor WhatsApp (kompatibilitas mundur)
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
      'authProvider', coalesce(
        nullif(u.auth_provider, ''),
        nullif(to_jsonb(au)->'raw_app_meta_data'->>'provider', ''),
        'email'
      ),
      'packageId', coalesce(u.package_id, ''),
      'packageTitle', coalesce(
        nullif(u.package_title, ''),
        case when u.role in ('owner', 'admin') then 'Akses Penuh Administrator' else 'Menunggu Persetujuan' end
      ),
      'ownedPackageIds', coalesce((
        select jsonb_agg(distinct pkg_id)
        from (
          select o2.package_id as pkg_id
          from cat_private.orders o2
          where o2.status = 'approved'
            and (
              o2.user_id = u.id
              or lower(o2.buyer_email) = lower(coalesce(nullif(u.email, ''), au.email, ''))
            )
          union
          select u.package_id as pkg_id
          where u.package_id is not null and u.package_id <> ''
        ) pkgs
        where pkgs.pkg_id is not null and pkgs.pkg_id <> ''
      ), '[]'::jsonb),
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

  -- D2. Ambil 1 order sebelum provisioning / approval
  if p_action = 'admin_get_order' then
    select * into v_ord
    from cat_private.orders
    where id = trim(coalesce(p_data->>'order_id', ''));
    if v_ord.id is null then
      raise exception 'NOT_FOUND';
    end if;
    return to_jsonb(v_ord);
  end if;

  -- D3. Finalisasi persetujuan order (mendukung Google OAuth & akun legacy)
  if p_action = 'admin_finalize_approve_order' then
    select * into v_ord
    from cat_private.orders
    where id = trim(coalesce(p_data->>'order_id', ''));
    if v_ord.id is null then
      raise exception 'NOT_FOUND';
    end if;

    v_target_uid := (p_data->>'user_id')::uuid;
    v_code := trim(coalesce(p_data->>'login_code', ''));
    if v_code <> '' then
      v_code_hash := encode(sha256(convert_to(v_code, 'UTF8')), 'hex');
    else
      v_code_hash := null;
    end if;

    update cat_private.orders
    set
      status = 'approved',
      login_code = '',
      approved_at = coalesce(approved_at, v_now),
      user_id = v_target_uid
    where id = v_ord.id;

    -- Tautkan order lain dengan email yang sama bila belum bertaut
    update cat_private.orders
    set user_id = v_target_uid
    where user_id is null
      and lower(buyer_email) = lower(v_ord.buyer_email);

    select role into v_preserved_role
    from cat_private.users
    where id = v_target_uid;

    if v_preserved_role not in ('owner', 'admin') or v_preserved_role is null then
      v_preserved_role := 'participant';
    end if;

    insert into cat_private.users (
      id, role, enabled, full_name, email, whatsapp,
      package_id, package_title, login_code, login_code_hash,
      auth_provider, approved_at
    ) values (
      v_target_uid,
      v_preserved_role,
      true,
      v_ord.buyer_name,
      lower(v_ord.buyer_email),
      cat_private.normalize_wa(v_ord.buyer_whatsapp),
      v_ord.package_id,
      v_ord.package_title,
      '',
      v_code_hash,
      coalesce(nullif(trim(coalesce(p_data->>'auth_provider', '')), ''), 'google'),
      v_now
    )
    on conflict (id) do update set
      role = case when cat_private.users.role in ('owner', 'admin') then cat_private.users.role else 'participant' end,
      enabled = true,
      full_name = coalesce(nullif(excluded.full_name, ''), cat_private.users.full_name),
      email = coalesce(nullif(excluded.email, ''), cat_private.users.email),
      whatsapp = coalesce(nullif(excluded.whatsapp, ''), cat_private.users.whatsapp),
      package_id = excluded.package_id,
      package_title = excluded.package_title,
      login_code = '',
      login_code_hash = coalesce(excluded.login_code_hash, cat_private.users.login_code_hash),
      auth_provider = coalesce(nullif(excluded.auth_provider, ''), cat_private.users.auth_provider),
      approved_at = coalesce(cat_private.users.approved_at, excluded.approved_at);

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

  -- D4. Tolak order: jika user masih memiliki order 'approved' lain,
  --     PERTAHANKAN akses aktifnya dan alihkan paket utama ke order approved terbaru!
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

    select o2.package_id, o2.package_title
    into v_next_approved
    from cat_private.orders o2
    where o2.status = 'approved'
      and o2.id <> v_ord.id
      and (
        (v_ord.user_id is not null and o2.user_id = v_ord.user_id)
        or lower(o2.buyer_email) = lower(v_ord.buyer_email)
      )
    order by coalesce(o2.approved_at, o2.created_at) desc
    limit 1;

    if v_next_approved.package_id is not null then
      update cat_private.users
      set
        package_id = v_next_approved.package_id,
        package_title = v_next_approved.package_title
      where (
          (v_ord.user_id is not null and id = v_ord.user_id)
          or lower(coalesce(email, '')) = lower(v_ord.buyer_email)
        )
        and role = 'participant';
    else
      update cat_private.users
      set enabled = false, login_code = ''
      where (
          (v_ord.user_id is not null and id = v_ord.user_id)
          or lower(coalesce(email, '')) = lower(v_ord.buyer_email)
        )
        and role = 'participant';
    end if;

    return jsonb_build_object(
      'ok', true,
      'kept_active', (v_next_approved.package_id is not null)
    );
  end if;

  -- D5. Finalisasi tambah/aktivasi member manual oleh Admin (mendukung PKG-01..PKG-06)
  if p_action = 'admin_finalize_create_member' then
    v_wa := cat_private.normalize_wa(coalesce(p_data->>'buyerWhatsapp', ''));
    v_email := lower(trim(coalesce(p_data->>'buyerEmail', '')));
    v_code := trim(coalesce(p_data->>'login_code', ''));
    if v_code <> '' then
      v_code_hash := encode(sha256(convert_to(v_code, 'UTF8')), 'hex');
    else
      v_code_hash := null;
    end if;

    select package_id, package_title, amount
      into v_pkg
      from cat_private.canonical_package_info(p_data->>'packageId');
    if not found then
      raise exception 'INVALID_PACKAGE';
    end if;

    v_target_uid := (p_data->>'user_id')::uuid;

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
      v_target_uid,
      v_now,
      v_now
    );

    insert into cat_private.users (
      id, role, enabled, full_name, email, whatsapp,
      package_id, package_title, login_code, login_code_hash,
      auth_provider, approved_at
    ) values (
      v_target_uid,
      'participant',
      true,
      left(trim(coalesce(p_data->>'buyerName', '')), 120),
      left(v_email, 160),
      v_wa,
      v_pkg.package_id,
      v_pkg.package_title,
      '',
      v_code_hash,
      coalesce(nullif(trim(coalesce(p_data->>'auth_provider', '')), ''), 'google'),
      v_now
    )
    on conflict (id) do update set
      role = case when cat_private.users.role in ('owner', 'admin') then cat_private.users.role else 'participant' end,
      enabled = true,
      full_name = coalesce(nullif(excluded.full_name, ''), cat_private.users.full_name),
      email = coalesce(nullif(excluded.email, ''), cat_private.users.email),
      whatsapp = coalesce(nullif(excluded.whatsapp, ''), cat_private.users.whatsapp),
      package_id = excluded.package_id,
      package_title = excluded.package_title,
      login_code = '',
      login_code_hash = coalesce(excluded.login_code_hash, cat_private.users.login_code_hash),
      auth_provider = coalesce(nullif(excluded.auth_provider, ''), cat_private.users.auth_provider),
      approved_at = coalesce(cat_private.users.approved_at, excluded.approved_at);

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

  -- D7. Simpan hash kode 8 angka baru untuk peserta legacy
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

-- 5. Langkah Manual Promosi Akun Owner Utama (AMAN: hanya berlaku jika akun Gmail
--    sudah pernah login lewat Google OAuth ke aplikasi Anda).
--    Ganti email bila berbeda:
do $$
declare
  v_owner_uid uuid;
begin
  select id into v_owner_uid
  from auth.users
  where lower(email) = 'idstudihome@gmail.com'
  limit 1;

  if v_owner_uid is not null then
    insert into cat_private.users (id, role, enabled, full_name, email, auth_provider, approved_at)
    values (v_owner_uid, 'owner', true, 'Administrator CAT', 'idstudihome@gmail.com', 'google', clock_timestamp())
    on conflict (id) do update set
      role = 'owner',
      enabled = true,
      email = 'idstudihome@gmail.com',
      auth_provider = 'google',
      approved_at = coalesce(cat_private.users.approved_at, clock_timestamp());
  end if;
end $$;

-- 6. Verifikasi migrasi
select
  (select count(*) from cat_private.canonical_package_info('pkg-01')) = 1 as pkg01_ready,
  (select count(*) from cat_private.canonical_package_info('pkg-06')) = 1 as pkg06_ready,
  exists(select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname = 'cat_orders_rpc') as orders_rpc_ready;
