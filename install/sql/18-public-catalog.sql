-- ==============================================================================
-- MIGRASI 18: KATALOG PUBLIK REALTIME (NAMA PAKET, HARGA, QRIS, MERCHANT, NMID,
--             HERO, KONTEN PUBLIK, TESTIMONI, FAQ & INFO AMBANG BATAS)
-- File: install/sql/18-public-catalog.sql
--
-- Tujuan:
--   Menyimpan snapshot katalog publik lengkap (6+ paket beserta judul, badge,
--   deskripsi, harga coret/promo, gambar QRIS, fitur, merchantName, NMID,
--   nomor WhatsApp Admin, heroSlides, publicContent, testimonials, faqItems,
--   dan passingGradeInfo) di PostgreSQL Supabase agar perubahan dari Dashboard
--   Admin langsung tersinkron ke seluruh perangkat publik (lintas HP/laptop/CDN).
--
-- Keamanan:
--   - Tabel berada di skema tertutup `cat_private` dengan RLS aktif.
--   - Role `public`, `anon`, dan `authenticated` TIDAK memiliki akses langsung.
--   - Akses hanya melalui RPC `public.cat_public_catalog_rpc` (service_role):
--       * `public_get_catalog`        -> baca katalog publik (read-only)
--       * `admin_save_public_catalog` -> khusus role in ('owner','admin') aktif
--   - Validasi harga promo <= harga normal & batas payload 2 MB di sisi SQL.
--   - Idempoten: aman dijalankan berulang kali.
-- ==============================================================================

reset role;

create table if not exists cat_private.public_catalog (
  id text primary key,
  revision bigint not null default 1,
  payload jsonb not null,
  updated_by uuid,
  updated_at timestamptz not null default clock_timestamp(),
  constraint public_catalog_singleton_chk check (id = 'default'),
  constraint public_catalog_payload_obj_chk check (jsonb_typeof(payload) = 'object')
);

alter table cat_private.public_catalog enable row level security;

revoke all on table cat_private.public_catalog from public, anon, authenticated;
grant all on table cat_private.public_catalog to service_role;

drop policy if exists public_catalog_deny_all on cat_private.public_catalog;
create policy public_catalog_deny_all
  on cat_private.public_catalog
  for all
  to anon, authenticated
  using (false)
  with check (false);

create or replace function public.cat_public_catalog_rpc(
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
  v_row cat_private.public_catalog%rowtype;
  v_prev_payload jsonb := '{}'::jsonb;
  v_payload jsonb;
  v_packages jsonb;
  v_pkg jsonb;
  v_orig_price numeric;
  v_disc_price numeric;
  v_promo jsonb;
  v_public_content jsonb;
  v_hero_slides jsonb;
  v_testimonials jsonb;
  v_faq_items jsonb;
  v_pg_info jsonb;
  v_next_rev bigint;
  v_updated_at timestamptz;
begin
  -- 1. Pembacaan publik (tanpa autentikasi, read-only)
  if p_action = 'public_get_catalog' then
    select * into v_row
      from cat_private.public_catalog
     where id = 'default';

    if not found then
      return jsonb_build_object('catalog', null);
    end if;

    return jsonb_build_object(
      'catalog',
      jsonb_strip_nulls(
        jsonb_build_object(
          'version', 1,
          'revision', v_row.revision,
          'updatedAt', to_char(v_row.updated_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
          'salesPackages', coalesce(v_row.payload->'salesPackages', '[]'::jsonb),
          'promoConfig', coalesce(v_row.payload->'promoConfig', '{}'::jsonb),
          'publicContent', v_row.payload->'publicContent',
          'heroSlides', v_row.payload->'heroSlides',
          'testimonials', v_row.payload->'testimonials',
          'faqItems', v_row.payload->'faqItems',
          'passingGradeInfo', v_row.payload->'passingGradeInfo'
        )
      )
    );
  end if;

  -- 2. Penyimpanan katalog publik (KHUSUS Admin/Owner aktif)
  if p_action = 'admin_save_public_catalog' then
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

    v_packages := p_data->'salesPackages';
    if jsonb_typeof(v_packages) <> 'array' or jsonb_array_length(v_packages) not between 1 and 40 then
      raise exception 'INVALID_CATALOG_PAYLOAD';
    end if;

    -- Validasi harga promo <= harga normal & tolak skema URL berbahaya
    for v_pkg in select value from jsonb_array_elements(v_packages)
    loop
      if jsonb_typeof(v_pkg) <> 'object' then
        raise exception 'INVALID_CATALOG_PAYLOAD';
      end if;
      v_orig_price := coalesce(nullif(v_pkg->>'originalPrice', '')::numeric, 0);
      v_disc_price := coalesce(nullif(v_pkg->>'discountPrice', '')::numeric, 0);
      if v_orig_price < 1000 or v_disc_price < 1000 or v_disc_price > v_orig_price then
        raise exception 'INVALID_PRICE_RANGE';
      end if;
      if coalesce(v_pkg->>'qrisImageUrl', '') ~* '^(javascript:|data:text/html|data:image/svg\+xml)' then
        raise exception 'INVALID_CATALOG_PAYLOAD';
      end if;
    end loop;

    select payload into v_prev_payload
      from cat_private.public_catalog
     where id = 'default';
    v_prev_payload := coalesce(v_prev_payload, '{}'::jsonb);

    v_promo := case
      when jsonb_typeof(p_data->'promoConfig') = 'object' then p_data->'promoConfig'
      else coalesce(v_prev_payload->'promoConfig', '{}'::jsonb)
    end;

    -- Pertahankan field konten opsional sebelumnya jika permintaan hanya memperbarui sebagian
    v_public_content := case
      when jsonb_typeof(p_data->'publicContent') = 'object' then p_data->'publicContent'
      else v_prev_payload->'publicContent'
    end;
    v_hero_slides := case
      when jsonb_typeof(p_data->'heroSlides') = 'array' then p_data->'heroSlides'
      else v_prev_payload->'heroSlides'
    end;
    v_testimonials := case
      when jsonb_typeof(p_data->'testimonials') = 'array' then p_data->'testimonials'
      else v_prev_payload->'testimonials'
    end;
    v_faq_items := case
      when jsonb_typeof(p_data->'faqItems') = 'array' then p_data->'faqItems'
      else v_prev_payload->'faqItems'
    end;
    v_pg_info := case
      when jsonb_typeof(p_data->'passingGradeInfo') = 'array' then p_data->'passingGradeInfo'
      else v_prev_payload->'passingGradeInfo'
    end;

    -- Batasi ukuran total JSON selaras dengan Edge Function & proxy (2 MB)
    v_payload := jsonb_strip_nulls(
      jsonb_build_object(
        'salesPackages', v_packages,
        'promoConfig', v_promo,
        'publicContent', v_public_content,
        'heroSlides', v_hero_slides,
        'testimonials', v_testimonials,
        'faqItems', v_faq_items,
        'passingGradeInfo', v_pg_info
      )
    );
    if octet_length(v_payload::text) > 2000000 then
      raise exception 'PAYLOAD_TOO_LARGE';
    end if;

    insert into cat_private.public_catalog (id, revision, payload, updated_by, updated_at)
    values ('default', 1, v_payload, p_actor, clock_timestamp())
    on conflict (id) do update set
      revision = cat_private.public_catalog.revision + 1,
      payload = excluded.payload,
      updated_by = excluded.updated_by,
      updated_at = clock_timestamp()
    returning revision, updated_at into v_next_rev, v_updated_at;

    if to_regclass('cat_private.audit') is not null then
      insert into cat_private.audit (actor, action, detail)
      values (
        p_actor,
        p_action,
        jsonb_build_object(
          'revision', v_next_rev,
          'package_count', jsonb_array_length(v_packages)
        )
      );
    end if;

    return jsonb_build_object(
      'ok', true,
      'catalog',
      jsonb_strip_nulls(
        jsonb_build_object(
          'version', 1,
          'revision', v_next_rev,
          'updatedAt', to_char(v_updated_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
          'salesPackages', v_packages,
          'promoConfig', v_promo,
          'publicContent', v_public_content,
          'heroSlides', v_hero_slides,
          'testimonials', v_testimonials,
          'faqItems', v_faq_items,
          'passingGradeInfo', v_pg_info
        )
      )
    );
  end if;

  raise exception 'UNKNOWN_ACTION';
end $$;

revoke all on function public.cat_public_catalog_rpc(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.cat_public_catalog_rpc(uuid, text, jsonb) to service_role;

-- Verifikasi kesiapan migrasi 18
select
  exists(
    select 1 from pg_tables
     where schemaname = 'cat_private'
       and tablename = 'public_catalog'
       and rowsecurity = true
  ) as public_catalog_table_ready,
  exists(
    select 1 from pg_proc p
      join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public'
       and p.proname = 'cat_public_catalog_rpc'
  ) as public_catalog_rpc_ready;
