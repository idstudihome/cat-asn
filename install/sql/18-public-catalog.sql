-- ==============================================================================
-- MIGRASI 18: KATALOG PUBLIK REALTIME (NAMA PAKET, HARGA, QRIS, MERCHANT & NMID)
-- File: install/sql/18-public-catalog.sql
--
-- Tujuan:
--   Menyimpan snapshot katalog publik lengkap (6+ paket beserta judul, badge,
--   deskripsi, harga coret/promo, gambar QRIS, fitur, merchantName, NMID, dan
--   nomor WhatsApp Admin) di PostgreSQL Supabase agar perubahan dari Dashboard
--   Admin langsung tersinkron ke seluruh perangkat publik (lintas HP/laptop/CDN).
--
-- Keamanan:
--   - Tabel berada di skema tertutup `cat_private` dengan RLS aktif.
--   - Role `public`, `anon`, dan `authenticated` TIDAK memiliki akses langsung.
--   - Akses hanya melalui RPC `public.cat_public_catalog_rpc` (service_role):
--       * `public_get_catalog`        -> baca katalog publik (read-only)
--       * `admin_save_public_catalog` -> khusus role in ('owner','admin') aktif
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
  v_payload jsonb;
  v_packages jsonb;
  v_promo jsonb;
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
      jsonb_build_object(
        'version', 1,
        'revision', v_row.revision,
        'updatedAt', to_char(v_row.updated_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
        'salesPackages', coalesce(v_row.payload->'salesPackages', '[]'::jsonb),
        'promoConfig', coalesce(v_row.payload->'promoConfig', '{}'::jsonb)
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
      raise exception 'INVALID_REQUEST';
    end if;

    v_promo := case
      when jsonb_typeof(p_data->'promoConfig') = 'object' then p_data->'promoConfig'
      else '{}'::jsonb
    end;

    -- Batasi ukuran total JSON agar aman bagi Edge Function & CDN
    v_payload := jsonb_build_object(
      'salesPackages', v_packages,
      'promoConfig', v_promo
    );
    if octet_length(v_payload::text) > 1500000 then
      raise exception 'INVALID_BATCH';
    end if;

    insert into cat_private.public_catalog (id, revision, payload, updated_by, updated_at)
    values ('default', 1, v_payload, p_actor, clock_timestamp())
    on conflict (id) do update set
      revision = cat_private.public_catalog.revision + 1,
      payload = excluded.payload,
      updated_by = excluded.updated_by,
      updated_at = clock_timestamp()
    returning revision, updated_at into v_next_rev, v_updated_at;

    insert into cat_private.audit (actor, action, detail)
    values (
      p_actor,
      p_action,
      jsonb_build_object(
        'revision', v_next_rev,
        'package_count', jsonb_array_length(v_packages)
      )
    );

    return jsonb_build_object(
      'ok', true,
      'catalog', jsonb_build_object(
        'version', 1,
        'revision', v_next_rev,
        'updatedAt', to_char(v_updated_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
        'salesPackages', v_packages,
        'promoConfig', v_promo
      )
    );
  end if;

  raise exception 'UNKNOWN_ACTION';
end $$;

revoke all on function public.cat_public_catalog_rpc(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.cat_public_catalog_rpc(uuid, text, jsonb) to service_role;
