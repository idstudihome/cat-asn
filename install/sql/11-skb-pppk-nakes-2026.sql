-- Idempotent migration: Whitelist Tryout SKB CAT / Teknis PPPK Nakes 2026/2027
-- ('skb-nakes-perawat-2027', 'skb-nakes-bidan-2027', 'skb-nakes-radiografer-2027')
-- pada cat_private.is_package_entitled khusus pembeli paket-pppk-nakes (jalur CPNS - PPPK Nakes).
-- Menggantikan (supersede) 08, 09, dan 10. Aman dijalankan berulang kali di SQL Editor Supabase.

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

  for v_sales_id in
    select distinct x.pkg_id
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
    where x.pkg_id is not null
  loop
    if v_sales_id = v_target then
      return true;
    end if;
    if v_sales_id = 'paket-pppk-guru-bidang' and v_target in (
      'pppk-resmi-145',
      'pppk-guru-2027',
      'pppk-guru-paket-2',
      'pppk-guru-paket-b-2027',
      'skb-cpns-guru-paket-a',
      'skb-cpns-guru-paket-b',
      'pppk-ke-pns-2027',
      'pppk-kompetensi-25',
      'tkp-45'
    ) then
      return true;
    end if;
    if v_sales_id = 'paket-pppk-nakes' and v_target in (
      'pppk-resmi-145',
      'pppk-nakes-2027',
      'pppk-nakes-paket-2',
      'skb-nakes-perawat-2027',
      'skb-nakes-bidan-2027',
      'skb-nakes-radiografer-2027',
      'pppk-kompetensi-25',
      'pppk-ke-pns-2027',
      'tkp-45'
    ) then
      return true;
    end if;
    if v_sales_id = 'paket-non-guru' and v_target in (
      'pppk-resmi-145',
      'non-guru-ke-asn-2027',
      'non-guru-asn-2027',
      'teknis-lainnya-2027',
      'simulasi-110',
      'tkp-45'
    ) then
      return true;
    end if;
    if v_sales_id = 'paket-cpns-teknis' and v_target in (
      'simulasi-110',
      'skd-cpns-paket-a',
      'skd-cpns-paket-b',
      'teknis-lainnya-2027',
      'twk-30',
      'tiu-35',
      'tkp-45',
      'latihan-100'
    ) then
      return true;
    end if;
  end loop;

  return false;
end $$;

revoke all on function cat_private.is_package_entitled(uuid, text) from public, anon, authenticated;
grant execute on function cat_private.is_package_entitled(uuid, text) to service_role;
