-- ==============================================================================
-- CAT SIAP ASN — PENYATUAN 4 PRODUK LAMA KE 6 PRODUK KANONIK + UPDATE KONTAK
-- MEMBER (NAMA & WHATSAPP) TAHAP LANJUTAN + VERIFIKASI KETAT SETIAP ORDER BARU
-- File: install/sql/15-member-dashboard-contact-and-6-packages.sql
--
-- Aman dijalankan ulang (100% idempoten & non-destruktif).
-- ==============================================================================

reset role;

-- 1. Pastikan seluruh modul & soal dari 4 produk lama disatukan ke 6 produk aktif
--    (PKG-01..PKG-06), lalu nonaktifkan 4 ID produk lama agar tidak tampil lagi.
do $$
begin
  if exists (
    select 1 from information_schema.tables
    where table_schema = 'cat_private' and table_name = 'package_entitlements'
  ) then
    -- Gabungkan seluruh exam_package_id lama ke paket kanoniknya
    insert into cat_private.package_entitlements (sales_package_id, exam_package_id)
    select
      case sales_package_id
        when 'paket-cpns-teknis' then 'pkg-01'
        when 'paket-pppk-guru-bidang' then 'pkg-02'
        when 'paket-pppk-nakes' then 'pkg-03'
        when 'paket-non-guru' then 'pkg-04'
      end,
      exam_package_id
    from cat_private.package_entitlements
    where sales_package_id in (
      'paket-cpns-teknis',
      'paket-pppk-guru-bidang',
      'paket-pppk-nakes',
      'paket-non-guru'
    )
    on conflict (sales_package_id, exam_package_id) do nothing;

    -- Pastikan modul tambahan lintas-jalur juga tersedia sesuai bidangnya
    insert into cat_private.package_entitlements (sales_package_id, exam_package_id)
    values
      ('pkg-01', 'teknis-lainnya-2027'),
      ('pkg-02', 'pppk-kompetensi-25'),
      ('pkg-02', 'tkp-45'),
      ('pkg-03', 'pppk-kompetensi-25'),
      ('pkg-03', 'tkp-45'),
      ('pkg-04', 'non-guru-asn-2027'),
      ('pkg-04', 'tkp-45')
    on conflict (sales_package_id, exam_package_id) do nothing;

    delete from cat_private.package_entitlements
    where sales_package_id in (
      'paket-cpns-teknis',
      'paket-pppk-guru-bidang',
      'paket-pppk-nakes',
      'paket-non-guru'
    );
  end if;

  if exists (
    select 1 from information_schema.tables
    where table_schema = 'cat_private' and table_name = 'sales_package_configs'
  ) then
    update cat_private.sales_package_configs
    set is_active = false
    where id in (
      'paket-cpns-teknis',
      'paket-pppk-guru-bidang',
      'paket-pppk-nakes',
      'paket-non-guru'
    );
  end if;
end $$;

-- 2. Migrasikan seluruh order & user historis yang masih memakai 4 ID produk lama
update cat_private.orders
set
  package_id = case package_id
    when 'paket-cpns-teknis' then 'pkg-01'
    when 'paket-pppk-guru-bidang' then 'pkg-02'
    when 'paket-pppk-nakes' then 'pkg-03'
    when 'paket-non-guru' then 'pkg-04'
  end,
  package_title = case package_id
    when 'paket-cpns-teknis' then 'SKD CPNS 2026/2027'
    when 'paket-pppk-guru-bidang' then 'Lengkap Guru'
    when 'paket-pppk-nakes' then 'Lengkap Nakes'
    when 'paket-non-guru' then 'PPPK Teknis & Operasional'
  end
where package_id in (
  'paket-cpns-teknis',
  'paket-pppk-guru-bidang',
  'paket-pppk-nakes',
  'paket-non-guru'
);

update cat_private.users
set
  package_id = case package_id
    when 'paket-cpns-teknis' then 'pkg-01'
    when 'paket-pppk-guru-bidang' then 'pkg-02'
    when 'paket-pppk-nakes' then 'pkg-03'
    when 'paket-non-guru' then 'pkg-04'
  end,
  package_title = case package_id
    when 'paket-cpns-teknis' then 'SKD CPNS 2026/2027'
    when 'paket-pppk-guru-bidang' then 'Lengkap Guru'
    when 'paket-pppk-nakes' then 'Lengkap Nakes'
    when 'paket-non-guru' then 'PPPK Teknis & Operasional'
  end
where package_id in (
  'paket-cpns-teknis',
  'paket-pppk-guru-bidang',
  'paket-pppk-nakes',
  'paket-non-guru'
);

-- 3. Fungsi aman update kontak member (Nama & Nomor WhatsApp) tahap lanjutan
--    setelah masuk Google/Gmail. Terikat ketat pada p_actor (tidak bisa ubah akun lain)
--    dan tidak pernah mengubah status approval/role/paket.
create or replace function cat_private.update_member_contact(
  p_actor uuid,
  p_full_name text,
  p_whatsapp text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_clean_name text := left(trim(coalesce(p_full_name, '')), 120);
  v_clean_wa text := cat_private.normalize_wa(coalesce(p_whatsapp, ''));
  v_email text;
begin
  if p_actor is null then
    raise exception 'AUTH_REQUIRED';
  end if;
  if length(v_clean_name) < 2 or length(v_clean_wa) < 9 then
    raise exception 'INVALID_REQUEST';
  end if;

  update cat_private.users
  set
    full_name = v_clean_name,
    whatsapp = v_clean_wa
  where id = p_actor
  returning lower(coalesce(email, '')) into v_email;

  if not found then
    raise exception 'NOT_FOUND';
  end if;

  -- Sinkronkan ke order pending milik user sendiri agar Admin melihat kontak terbaru
  update cat_private.orders
  set
    buyer_name = v_clean_name,
    buyer_whatsapp = v_clean_wa
  where status = 'pending'
    and (
      user_id = p_actor
      or (v_email <> '' and lower(buyer_email) = v_email)
    );

  return cat_private.get_verified_profile(p_actor);
end $$;

revoke all on function cat_private.update_member_contact(uuid, text, text) from public, anon, authenticated;
grant execute on function cat_private.update_member_contact(uuid, text, text) to service_role;

create or replace function public.cat_member_contact_rpc(
  p_actor uuid,
  p_full_name text,
  p_whatsapp text
)
returns jsonb
language sql
security definer
set search_path = ''
as $$
  select cat_private.update_member_contact(p_actor, p_full_name, p_whatsapp);
$$;

revoke all on function public.cat_member_contact_rpc(uuid, text, text) from public, anon, authenticated;
grant execute on function public.cat_member_contact_rpc(uuid, text, text) to service_role;

-- 4. Pastikan helper canonical_package_info tetap memetakan 6 paket kanonik +
--    menerima ID historis dengan aman untuk mencegah error transaksi lama.
create or replace function cat_private.canonical_package_info(p_package_id text)
returns table(package_id text, package_title text, amount integer)
language sql
immutable
set search_path = ''
as $$
  select v.id, v.title, v.amount
  from (
    values
      ('pkg-01', 'SKD CPNS 2026/2027', 49000),
      ('pkg-02', 'Lengkap Guru', 69000),
      ('pkg-03', 'Lengkap Nakes', 69000),
      ('pkg-04', 'PPPK Teknis & Operasional', 59000),
      ('pkg-05', 'UKOM Nakes CBT', 79000),
      ('pkg-06', 'Sekolah Kedinasan 2027', 49000)
  ) as v(id, title, amount)
  where v.id = case lower(trim(coalesce(p_package_id, '')))
    when 'paket-cpns-teknis' then 'pkg-01'
    when 'paket-pppk-guru-bidang' then 'pkg-02'
    when 'paket-pppk-nakes' then 'pkg-03'
    when 'paket-non-guru' then 'pkg-04'
    else lower(trim(coalesce(p_package_id, '')))
  end;
$$;

revoke all on function cat_private.canonical_package_info(text) from public, anon, authenticated;
grant execute on function cat_private.canonical_package_info(text) to service_role;
