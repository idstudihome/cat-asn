-- ==============================================================================
-- MIGRASI SATU KALI: WHITELIST PAKET DINAMIS (ZERO-TRUST, 100% DARI ADMIN)
-- File: install/sql/12-dynamic-package-entitlements.sql
--
-- Tujuan:
--   Memindahkan whitelist cat_private.is_package_entitled dari hardcode SQL ke
--   tabel Supabase (cat_private.package_entitlements &
--   cat_private.sales_package_configs) agar ke depannya Admin/Owner dapat
--   menambah paket tryout, membuat paket penjualan baru, atau memetakan ulang
--   hak akses 100% lewat Dashboard Admin (melalui Edge Function cat-api)
--   tanpa perlu menjalankan SQL Editor lagi.
--
-- Keamanan:
--   - Kedua tabel berada di skema tertutup `cat_private` dengan RLS aktif.
--   - Role `public`, `anon`, dan `authenticated` TIDAK memiliki akses langsung.
--   - Mutasi hanya melalui RPC `public.cat_entitlements_rpc` (service_role)
--     yang memverifikasi `role in ('owner', 'admin')` & `enabled = true`
--     serta mencatat seluruh perubahan ke `cat_private.audit`.
--   - Idempoten: aman dijalankan berulang kali; tidak menimpa perubahan Admin.
--   - Menggantikan (supersede) hardcode SQL 08, 09, 10, dan 11.
-- ==============================================================================

reset role;

-- 1. Tabel pemetaan dinamis: sales_package_id -> exam_package_id yang diizinkan
create table if not exists cat_private.package_entitlements (
  sales_package_id text not null,
  exam_package_id text not null,
  updated_by uuid,
  updated_at timestamptz not null default clock_timestamp(),
  primary key (sales_package_id, exam_package_id),
  constraint package_entitlements_sales_id_chk
    check (sales_package_id ~ '^[a-z0-9][a-z0-9_-]{1,79}$'),
  constraint package_entitlements_exam_id_chk
    check (exam_package_id ~ '^[a-z0-9][a-z0-9_-]{1,79}$')
);

create index if not exists idx_package_entitlements_exam_id
  on cat_private.package_entitlements (exam_package_id);

-- 2. Tabel metadata paket penjualan / formasi yang dibuat/dikelola Admin
create table if not exists cat_private.sales_package_configs (
  id text primary key,
  title text not null,
  badge text not null default '',
  bank_track_id text not null default 'CPNS_UMUM',
  regulation_label text not null default '',
  is_active boolean not null default true,
  sort_order integer not null default 100,
  updated_by uuid,
  updated_at timestamptz not null default clock_timestamp(),
  constraint sales_package_configs_id_chk
    check (id ~ '^[a-z0-9][a-z0-9_-]{1,79}$'),
  constraint sales_package_configs_track_chk
    check (bank_track_id in ('CPNS_UMUM', 'PPPK_GURU', 'PPPK_NAKES', 'PPPK_NONGURU_TEKNIS'))
);

-- 3. RLS & Zero-Trust Privileges
alter table cat_private.package_entitlements enable row level security;
alter table cat_private.sales_package_configs enable row level security;

revoke all on table cat_private.package_entitlements from public, anon, authenticated;
revoke all on table cat_private.sales_package_configs from public, anon, authenticated;
grant all on table cat_private.package_entitlements to service_role;
grant all on table cat_private.sales_package_configs to service_role;

drop policy if exists package_entitlements_deny_all on cat_private.package_entitlements;
create policy package_entitlements_deny_all
  on cat_private.package_entitlements
  for all
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists sales_package_configs_deny_all on cat_private.sales_package_configs;
create policy sales_package_configs_deny_all
  on cat_private.sales_package_configs
  for all
  to anon, authenticated
  using (false)
  with check (false);

-- 4. Seed awal 4 paket utama & pemetaan modul (idempoten, tidak menimpa edit Admin)
insert into cat_private.sales_package_configs (id, title, badge, bank_track_id, regulation_label, is_active, sort_order)
values
  (
    'paket-pppk-guru-bidang',
    'Paket PPPK Guru & Bidang Lainnya',
    'PPPK Guru',
    'PPPK_GURU',
    'Seleksi Kompetensi PPPK Guru · 145 Soal (120m+10m) · SJT 1–5',
    true,
    10
  ),
  (
    'paket-pppk-nakes',
    'Paket PPPK-PNS Tenaga Kesehatan',
    'PPPK & PNS Nakes',
    'PPPK_NAKES',
    'Seleksi Kompetensi PPPK Tenaga Kesehatan · 145 Soal (120m+10m) · Teknis +5/0',
    true,
    20
  ),
  (
    'paket-non-guru',
    'Paket Non-Guru',
    'PPPK Non-Guru',
    'PPPK_NONGURU_TEKNIS',
    'Seleksi Kompetensi PPPK Non-Guru & Teknis · 145 Soal (120m+10m) · Teknis +5/0',
    true,
    30
  ),
  (
    'paket-cpns-teknis',
    'Paket CPNS & Bidang Teknis Lainnya',
    'CPNS & Teknis',
    'CPNS_UMUM',
    'SKD CPNS Kepmen 674 · 110 Soal (100m) · TWK/TIU/TKP',
    true,
    40
  )
on conflict (id) do nothing;

insert into cat_private.package_entitlements (sales_package_id, exam_package_id)
values
  -- Paket PPPK Guru & SKB Guru
  ('paket-pppk-guru-bidang', 'pppk-resmi-145'),
  ('paket-pppk-guru-bidang', 'pppk-guru-2027'),
  ('paket-pppk-guru-bidang', 'pppk-guru-paket-2'),
  ('paket-pppk-guru-bidang', 'pppk-guru-paket-b-2027'),
  ('paket-pppk-guru-bidang', 'skb-cpns-guru-paket-a'),
  ('paket-pppk-guru-bidang', 'skb-cpns-guru-paket-b'),
  ('paket-pppk-guru-bidang', 'pppk-ke-pns-2027'),
  ('paket-pppk-guru-bidang', 'pppk-kompetensi-25'),
  ('paket-pppk-guru-bidang', 'tkp-45'),

  -- Paket PPPK & SKB Tenaga Kesehatan
  ('paket-pppk-nakes', 'pppk-resmi-145'),
  ('paket-pppk-nakes', 'pppk-nakes-2027'),
  ('paket-pppk-nakes', 'pppk-nakes-paket-2'),
  ('paket-pppk-nakes', 'skb-nakes-perawat-2027'),
  ('paket-pppk-nakes', 'skb-nakes-bidan-2027'),
  ('paket-pppk-nakes', 'skb-nakes-radiografer-2027'),
  ('paket-pppk-nakes', 'pppk-nakes-mansoswaw-2027'),
  ('paket-pppk-nakes', 'pppk-kompetensi-25'),
  ('paket-pppk-nakes', 'pppk-ke-pns-2027'),
  ('paket-pppk-nakes', 'tkp-45'),

  -- Paket Non-Guru / Teknis Operasional
  ('paket-non-guru', 'pppk-resmi-145'),
  ('paket-non-guru', 'non-guru-ke-asn-2027'),
  ('paket-non-guru', 'non-guru-asn-2027'),
  ('paket-non-guru', 'teknis-lainnya-2027'),
  ('paket-non-guru', 'simulasi-110'),
  ('paket-non-guru', 'tkp-45'),

  -- Paket CPNS & Bidang Teknis Lainnya
  ('paket-cpns-teknis', 'simulasi-110'),
  ('paket-cpns-teknis', 'skd-cpns-paket-a'),
  ('paket-cpns-teknis', 'skd-cpns-paket-b'),
  ('paket-cpns-teknis', 'teknis-lainnya-2027'),
  ('paket-cpns-teknis', 'twk-30'),
  ('paket-cpns-teknis', 'tiu-35'),
  ('paket-cpns-teknis', 'tkp-45'),
  ('paket-cpns-teknis', 'latihan-100')
on conflict (sales_package_id, exam_package_id) do nothing;

-- 5. Ganti cat_private.is_package_entitled menjadi 100% lookup tabel dinamis (nol hardcode)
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
  v_target text := lower(trim(coalesce(p_exam_package_id, '')));
  v_sales_ids text[];
begin
  if p_actor is null or v_target = '' then
    return false;
  end if;

  select role, enabled, package_id
    into u
    from cat_private.users
   where id = p_actor;

  if not found or not coalesce(u.enabled, false) then
    return false;
  end if;

  if u.role in ('owner', 'admin') then
    return true;
  end if;

  select au.email into v_email from auth.users au where au.id = p_actor;

  select array_agg(distinct lower(x.pkg_id))
    into v_sales_ids
    from (
      select nullif(trim(u.package_id), '') as pkg_id
      union all
      select nullif(trim(o.package_id), '') as pkg_id
      from cat_private.orders o
      where o.status = 'approved'
        and (
          o.user_id = p_actor
          or (v_email is not null and lower(o.buyer_email) = lower(v_email))
        )
    ) x
   where x.pkg_id is not null;

  if v_sales_ids is null or cardinality(v_sales_ids) = 0 then
    return false;
  end if;

  -- Akses langsung bila ID paket penjualan sama dengan ID modul ujian
  if v_target = any(v_sales_ids) then
    return true;
  end if;

  -- Cek pemetaan dinamis di cat_private.package_entitlements (dikelola Admin lewat cat-api)
  return exists (
    select 1
    from cat_private.package_entitlements pe
    where lower(pe.sales_package_id) = any(v_sales_ids)
      and lower(pe.exam_package_id) = v_target
  );
end $$;

revoke all on function cat_private.is_package_entitled(uuid, text) from public, anon, authenticated;
grant execute on function cat_private.is_package_entitled(uuid, text) to service_role;

-- 6. RPC Khusus Admin/Owner untuk membaca, menyimpan & menghapus pemetaan paket lewat cat-api
create or replace function public.cat_entitlements_rpc(
  p_actor uuid,
  p_action text,
  p_data jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  u record;
  v_pkg_id text;
  v_title text;
  v_badge text;
  v_track text;
  v_reg text;
  v_active boolean;
  v_sort int;
  v_exam_ids text[];
  v_exam_id text;
  v_items jsonb;
  v_item jsonb;
  v_saved_count int := 0;
begin
  if p_actor is null then
    raise exception 'AUTH_REQUIRED';
  end if;

  select role, enabled into u from cat_private.users where id = p_actor;
  if not found or not coalesce(u.enabled, false) then
    raise exception 'FORBIDDEN';
  end if;
  if u.role not in ('owner', 'admin') then
    raise exception 'FORBIDDEN';
  end if;

  -- 6A. List seluruh konfigurasi paket penjualan & modul yang diizinkan
  if p_action = 'admin_list_package_entitlements' then
    return jsonb_build_object(
      'packages',
      coalesce(
        (
          select jsonb_agg(row_obj order by sort_order, id)
          from (
            select
              c.id,
              c.title,
              c.badge,
              c.bank_track_id,
              c.regulation_label,
              c.is_active,
              c.sort_order,
              c.updated_at,
              coalesce(
                (
                  select jsonb_agg(pe.exam_package_id order by pe.exam_package_id)
                  from cat_private.package_entitlements pe
                  where pe.sales_package_id = c.id
                ),
                '[]'::jsonb
              ) as exam_package_ids
            from cat_private.sales_package_configs c
            union all
            select
              orphan.sales_package_id as id,
              orphan.sales_package_id as title,
              '' as badge,
              'CPNS_UMUM' as bank_track_id,
              '' as regulation_label,
              true as is_active,
              999 as sort_order,
              max(orphan.updated_at) as updated_at,
              jsonb_agg(orphan.exam_package_id order by orphan.exam_package_id) as exam_package_ids
            from cat_private.package_entitlements orphan
            where not exists (
              select 1 from cat_private.sales_package_configs c2 where c2.id = orphan.sales_package_id
            )
            group by orphan.sales_package_id
          ) as row_obj
        ),
        '[]'::jsonb
      )
    );
  end if;

  -- 6B. Simpan satu atau banyak paket penjualan beserta daftar modul ujiannya (atomik)
  if p_action = 'admin_save_package_entitlements' then
    if jsonb_typeof(p_data->'packages') = 'array' then
      v_items := p_data->'packages';
    elsif jsonb_typeof(p_data->'package') = 'object' then
      v_items := jsonb_build_array(p_data->'package');
    elsif p_data ? 'sales_package_id' or p_data ? 'id' then
      v_items := jsonb_build_array(p_data);
    else
      raise exception 'INVALID_REQUEST';
    end if;

    if jsonb_array_length(v_items) not between 1 and 50 then
      raise exception 'INVALID_BATCH';
    end if;

    for v_item in select value from jsonb_array_elements(v_items)
    loop
      v_pkg_id := lower(trim(coalesce(v_item->>'id', v_item->>'sales_package_id', '')));
      if v_pkg_id !~ '^[a-z0-9][a-z0-9_-]{1,79}$' then
        raise exception 'INVALID_PACKAGE: %', v_pkg_id;
      end if;

      v_title := left(trim(coalesce(v_item->>'title', v_pkg_id)), 160);
      if length(v_title) < 2 then
        raise exception 'INVALID_PACKAGE';
      end if;

      v_badge := left(trim(coalesce(v_item->>'badge', '')), 60);
      v_track := upper(trim(coalesce(v_item->>'bank_track_id', v_item->>'bankTrackId', 'CPNS_UMUM')));
      if v_track not in ('CPNS_UMUM', 'PPPK_GURU', 'PPPK_NAKES', 'PPPK_NONGURU_TEKNIS') then
        v_track := 'CPNS_UMUM';
      end if;
      v_reg := left(trim(coalesce(v_item->>'regulation_label', v_item->>'regulationLabel', '')), 200);
      v_active := coalesce((v_item->>'is_active')::boolean, true);
      v_sort := least(greatest(coalesce((v_item->>'sort_order')::int, 100), 0), 9999);

      if jsonb_typeof(coalesce(v_item->'exam_package_ids', v_item->'examPackageIds')) <> 'array' then
        raise exception 'INVALID_CODES';
      end if;

      select coalesce(array_agg(distinct lower(trim(val))), array[]::text[])
        into v_exam_ids
        from jsonb_array_elements_text(coalesce(v_item->'exam_package_ids', v_item->'examPackageIds')) as val
       where trim(val) <> '';

      if cardinality(v_exam_ids) > 100 then
        raise exception 'INVALID_CODES';
      end if;

      foreach v_exam_id in array v_exam_ids
      loop
        if v_exam_id !~ '^[a-z0-9][a-z0-9_-]{1,79}$' then
          raise exception 'INVALID_CODES: %', v_exam_id;
        end if;
      end loop;

      insert into cat_private.sales_package_configs (
        id, title, badge, bank_track_id, regulation_label, is_active, sort_order, updated_by, updated_at
      )
      values (
        v_pkg_id, v_title, v_badge, v_track, v_reg, v_active, v_sort, p_actor, clock_timestamp()
      )
      on conflict (id) do update set
        title = excluded.title,
        badge = excluded.badge,
        bank_track_id = excluded.bank_track_id,
        regulation_label = excluded.regulation_label,
        is_active = excluded.is_active,
        sort_order = excluded.sort_order,
        updated_by = excluded.updated_by,
        updated_at = clock_timestamp();

      -- Ganti daftar entitlement paket ini secara atomik
      delete from cat_private.package_entitlements
       where sales_package_id = v_pkg_id;

      if cardinality(v_exam_ids) > 0 then
        insert into cat_private.package_entitlements (sales_package_id, exam_package_id, updated_by, updated_at)
        select v_pkg_id, eid, p_actor, clock_timestamp()
        from unnest(v_exam_ids) as eid
        on conflict (sales_package_id, exam_package_id) do nothing;
      end if;

      v_saved_count := v_saved_count + 1;
    end loop;

    insert into cat_private.audit (actor, action, detail)
    values (
      p_actor,
      p_action,
      jsonb_build_object('saved_count', v_saved_count)
    );

    return jsonb_build_object('ok', true, 'saved_count', v_saved_count);
  end if;

  -- 6C. Hapus paket penjualan kustom beserta seluruh pemetaannya
  if p_action = 'admin_delete_package_entitlements' then
    v_pkg_id := lower(trim(coalesce(p_data->>'id', p_data->>'sales_package_id', '')));
    if v_pkg_id !~ '^[a-z0-9][a-z0-9_-]{1,79}$' then
      raise exception 'INVALID_PACKAGE';
    end if;

    delete from cat_private.package_entitlements where sales_package_id = v_pkg_id;
    delete from cat_private.sales_package_configs where id = v_pkg_id;

    insert into cat_private.audit (actor, action, detail)
    values (p_actor, p_action, jsonb_build_object('id', v_pkg_id));

    return jsonb_build_object('ok', true, 'deleted_id', v_pkg_id);
  end if;

  raise exception 'UNKNOWN_ACTION';
end $$;

revoke all on function public.cat_entitlements_rpc(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.cat_entitlements_rpc(uuid, text, jsonb) to service_role;
