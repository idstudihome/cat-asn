-- =============================================================================
-- 25-auto-enable-new-google-members.sql
-- Tujuan:
--   1. Member BARU yang masuk via Google OAuth otomatis dibuat dengan:
--      role = 'participant', enabled = true, 0 paket aktif (verified_package_ids = []).
--   2. ANTI-BYPASS BAN (KRITIS):
--      ON CONFLICT (id) DO UPDATE TIDAK PERNAH mengubah kolom `enabled` atau `role`.
--      Akun yang dinonaktifkan manual oleh Owner (enabled = false) tetap diblokir
--      saat login ulang via Google.
--   3. ZERO PRIVILEGE ESCALATION:
--      Auto-provisioning hanya menetapkan role = 'participant'.
--      Tidak pernah menetapkan 'admin' atau 'owner'.
--   4. ZERO PAYWALL LEAK:
--      verified_package_ids hanya terisi dari order berstatus 'approved' atau u.package_id.
--      is_package_entitled tetap memverifikasi BOTH enabled = true AND kepemilikan paket.
--   5. Pembersihan satu kali mojibake label perangkat ('Windows Ã¯Â¿Â½ Chrome' -> 'Windows · Chrome').
--
-- Aman dijalankan berulang kali (100% idempoten).
-- Tidak menyentuh 25-delete-rejected-order.sql, order, paket, atau 2.227 soal live.
-- =============================================================================

-- 1. Pastikan default kolom enabled untuk baris baru adalah true
--    (selaras agar fallback insert di cat_api juga tidak mengunci akun baru secara keliru).
alter table cat_private.users
  alter column enabled set default true;

-- 2. Perbarui cat_private.get_verified_profile agar akun BARU otomatis enabled = true
--    dengan role = 'participant' dan 0 paket aktif, sambil mempertahankan anti-bypass ban.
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

  -- Auto-register peserta BARU dengan role='participant' & enabled=true (0 paket aktif).
  -- KRITIS (Anti-Bypass Ban & Zero Privilege Escalation):
  -- ON CONFLICT TIDAK PERNAH mengubah `enabled` maupun `role`.
  insert into cat_private.users(id, role, enabled, full_name, email, auth_provider)
  values(
    p_actor,
    'participant',
    true,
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

  -- Ambil riwayat order milik akun ini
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

  -- Paywall ketat: verified_package_ids HANYA diisi jika akun aktif (u.enabled = true)
  -- atau Owner/Admin, dan HANYA dari order berstatus 'approved' atau assignment u.package_id.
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

-- 3. Bersihkan mojibake pada label perangkat yang sudah tersimpan di DB
--    (contoh: 'Windows Ã¯Â¿Â½ Chrome' atau 'Windows  Chrome' -> 'Windows · Chrome').
--    TIDAK menyentuh kolom enabled, role, order, atau paket.
update cat_private.users
set active_device_label = trim(
  regexp_replace(
    active_device_label,
    '(\s*(Ã¯Â¿Â½|ï¿½|Â·|' || chr(65533) || ')+\s*)+',
    ' · ',
    'g'
  )
)
where active_device_label is not null
  and active_device_label ~ ('(Ã¯Â¿Â½|ï¿½|Â·|' || chr(65533) || ')');

-- 4. Verifikasi akhir migrasi
select
  exists(
    select 1
    from information_schema.columns
    where table_schema = 'cat_private'
      and table_name = 'users'
      and column_name = 'enabled'
      and column_default like '%true%'
  ) as enabled_default_true,
  (
    select count(*) = 0
    from cat_private.users
    where active_device_label is not null
      and active_device_label ~ ('(Ã¯Â¿Â½|ï¿½|Â·|' || chr(65533) || ')')
  ) as device_labels_clean;
