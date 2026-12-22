-- ============================================================================
-- MIGRATION 17: Ensure Canonical 2027 Tryout Packages Are Published & Entitled
-- Idempotent & Safe: aligns cat_private.sales_package_entitlements for pkg-01..pkg-06
-- and marks existing canonical tryout modules published = true so entitled members
-- never hit PACKAGE_UNAVAILABLE when starting a tryout.
-- ============================================================================

do $$
begin
  if to_regclass('cat_private.packages') is not null then
    update cat_private.packages
       set published = true
     where id in (
       'simulasi-110',
       'skd-cpns-paket-a',
       'skd-cpns-paket-b',
       'twk-30',
       'tiu-35',
       'tkp-45',
       'latihan-100',
       'pppk-resmi-145',
       'pppk-kompetensi-25',
       'pppk-guru-2027',
       'pppk-guru-paket-2',
       'pppk-guru-paket-b-2027',
       'skb-cpns-guru-paket-a',
       'skb-cpns-guru-paket-b',
       'pppk-nakes-2027',
       'pppk-nakes-paket-2',
       'skb-nakes-perawat-2027',
       'skb-nakes-bidan-2027',
       'skb-nakes-radiografer-2027',
       'pppk-nakes-mansoswaw-2027',
       'non-guru-ke-asn-2027',
       'non-guru-asn-2027',
       'teknis-lainnya-2027',
       'pppk-ke-pns-2027'
     )
     and cardinality(coalesce(codes, '{}'::text[])) > 0
     and not published;
  end if;

  if to_regclass('cat_private.sales_package_entitlements') is not null then
    insert into cat_private.sales_package_entitlements (sales_package_id, exam_package_id)
    values
      ('pkg-01', 'simulasi-110'),
      ('pkg-01', 'skd-cpns-paket-a'),
      ('pkg-01', 'skd-cpns-paket-b'),
      ('pkg-01', 'twk-30'),
      ('pkg-01', 'tiu-35'),
      ('pkg-01', 'tkp-45'),
      ('pkg-01', 'latihan-100'),
      ('pkg-01', 'teknis-lainnya-2027'),
      ('pkg-02', 'pppk-resmi-145'),
      ('pkg-02', 'pppk-guru-2027'),
      ('pkg-02', 'pppk-guru-paket-2'),
      ('pkg-02', 'pppk-guru-paket-b-2027'),
      ('pkg-02', 'skb-cpns-guru-paket-a'),
      ('pkg-02', 'skb-cpns-guru-paket-b'),
      ('pkg-02', 'pppk-kompetensi-25'),
      ('pkg-02', 'pppk-ke-pns-2027'),
      ('pkg-02', 'tkp-45'),
      ('pkg-03', 'pppk-resmi-145'),
      ('pkg-03', 'pppk-nakes-2027'),
      ('pkg-03', 'pppk-nakes-paket-2'),
      ('pkg-03', 'skb-nakes-perawat-2027'),
      ('pkg-03', 'skb-nakes-bidan-2027'),
      ('pkg-03', 'skb-nakes-radiografer-2027'),
      ('pkg-03', 'pppk-nakes-mansoswaw-2027'),
      ('pkg-03', 'pppk-kompetensi-25'),
      ('pkg-03', 'pppk-ke-pns-2027'),
      ('pkg-03', 'tkp-45'),
      ('pkg-04', 'pppk-resmi-145'),
      ('pkg-04', 'non-guru-ke-asn-2027'),
      ('pkg-04', 'non-guru-asn-2027'),
      ('pkg-04', 'teknis-lainnya-2027'),
      ('pkg-04', 'simulasi-110'),
      ('pkg-04', 'tkp-45'),
      ('pkg-05', 'pppk-nakes-2027'),
      ('pkg-05', 'pppk-nakes-paket-2'),
      ('pkg-05', 'skb-nakes-perawat-2027'),
      ('pkg-05', 'skb-nakes-bidan-2027'),
      ('pkg-05', 'skb-nakes-radiografer-2027'),
      ('pkg-06', 'simulasi-110'),
      ('pkg-06', 'skd-cpns-paket-a'),
      ('pkg-06', 'skd-cpns-paket-b'),
      ('pkg-06', 'twk-30'),
      ('pkg-06', 'tiu-35'),
      ('pkg-06', 'tkp-45'),
      ('pkg-06', 'latihan-100')
    on conflict do nothing;
  end if;
end $$;
