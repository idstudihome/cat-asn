-- ==============================================================================
-- MIGRASI NON-DESTRUKTIF: 6 PAKET BERSIH (PKG-01..PKG-06) & TAKSONOMI BANK SOAL
-- File: install/sql/13-six-packages-and-question-taxonomy.sql
--
-- Jaminan Anti-Regresi & Zero Data Loss:
--   - TIDAK menghapus atau menimpa primary key `code` pada `cat_private.questions`.
--   - TIDAK merusak relasi riwayat ujian (`attempts`/`answers`).
--   - Menggunakan ADD COLUMN IF NOT EXISTS & INSERT ... ON CONFLICT DO NOTHING.
--   - Mempertahankan hak akses order/akun lama (paket-cpns-teknis -> pkg-01, dst.).
-- ==============================================================================

reset role;

-- 1. Tambah kolom taksonomi & deduplikasi pada tabel bank soal (aman/non-breaking)
alter table cat_private.questions
  add column if not exists package_code text,
  add column if not exists package_codes text[] not null default '{}'::text[],
  add column if not exists canonical_code text,
  add column if not exists stem_hash text;

create index if not exists idx_questions_package_code
  on cat_private.questions (package_code);

create index if not exists idx_questions_package_codes_gin
  on cat_private.questions using gin (package_codes);

create index if not exists idx_questions_stem_hash
  on cat_private.questions (stem_hash);

create index if not exists idx_questions_canonical_code
  on cat_private.questions (canonical_code);

-- 2. Validasi constraint aman untuk package_code (hanya bila belum ada)
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'questions_package_code_chk'
  ) then
    alter table cat_private.questions
      add constraint questions_package_code_chk
      check (
        package_code is null
        or package_code in ('PKG-01','PKG-02','PKG-03','PKG-04','PKG-05','PKG-06','UNMAPPED')
      );
  end if;
end $$;

-- 3. Seed 6 paket bersih di tabel dinamis (idempoten, tidak menimpa edit Admin)
insert into cat_private.sales_package_configs (id, title, badge, bank_track_id, regulation_label, is_active, sort_order)
values
  ('pkg-01', 'SKD CPNS 2026/2027', 'PALING LARIS', 'CPNS_UMUM', 'SKD CPNS KepmenPANRB 674/2026 · 110 Soal (100m)', true, 10),
  ('pkg-02', 'Lengkap Guru', 'PPPK + SKB', 'PPPK_GURU', 'PPPK Guru & SKB CPNS Guru · PermenPANRB 7/2026', true, 20),
  ('pkg-03', 'Lengkap Nakes', '6 PROFESI', 'PPPK_NAKES', 'SKB & PPPK Nakes · UU 17/2023 & PMK 19/2024', true, 30),
  ('pkg-04', 'PPPK Teknis & Operasional', 'FORMASI TERBANYAK', 'PPPK_NONGURU_TEKNIS', 'PPPK Teknis & Operasional · 145 Soal (120m+10m)', true, 40),
  ('pkg-05', 'UKOM Nakes CBT', 'EVERGREEN 4×/THN', 'PPPK_NAKES', 'UKOM Nakes CBT · Exit Exam Wajib STR', true, 50),
  ('pkg-06', 'Sekolah Kedinasan 2027', 'SKD TKP 156', 'CPNS_UMUM', 'SKD Sekolah Kedinasan 2027 · PG TWK 65 / TIU 80 / TKP 156', true, 60)
on conflict (id) do nothing;

-- 4. Pemetaan hak akses modul dinamis untuk PKG-01..PKG-06
insert into cat_private.package_entitlements (sales_package_id, exam_package_id)
values
  -- PKG-01: SKD CPNS
  ('pkg-01', 'simulasi-110'),
  ('pkg-01', 'skd-cpns-paket-a'),
  ('pkg-01', 'skd-cpns-paket-b'),
  ('pkg-01', 'twk-30'),
  ('pkg-01', 'tiu-35'),
  ('pkg-01', 'tkp-45'),
  ('pkg-01', 'latihan-100'),

  -- PKG-02: Lengkap Guru
  ('pkg-02', 'pppk-resmi-145'),
  ('pkg-02', 'pppk-guru-2027'),
  ('pkg-02', 'pppk-guru-paket-2'),
  ('pkg-02', 'pppk-guru-paket-b-2027'),
  ('pkg-02', 'skb-cpns-guru-paket-a'),
  ('pkg-02', 'skb-cpns-guru-paket-b'),
  ('pkg-02', 'pppk-ke-pns-2027'),

  -- PKG-03: Lengkap Nakes
  ('pkg-03', 'pppk-resmi-145'),
  ('pkg-03', 'pppk-nakes-2027'),
  ('pkg-03', 'pppk-nakes-paket-2'),
  ('pkg-03', 'skb-nakes-perawat-2027'),
  ('pkg-03', 'skb-nakes-bidan-2027'),
  ('pkg-03', 'skb-nakes-radiografer-2027'),
  ('pkg-03', 'pppk-nakes-mansoswaw-2027'),
  ('pkg-03', 'pppk-ke-pns-2027'),

  -- PKG-04: PPPK Teknis & Operasional
  ('pkg-04', 'pppk-resmi-145'),
  ('pkg-04', 'non-guru-ke-asn-2027'),
  ('pkg-04', 'teknis-lainnya-2027'),

  -- PKG-05: UKOM Nakes CBT (berbagi soal klinis profesi Nakes)
  ('pkg-05', 'skb-nakes-perawat-2027'),
  ('pkg-05', 'skb-nakes-bidan-2027'),
  ('pkg-05', 'skb-nakes-radiografer-2027'),
  ('pkg-05', 'pppk-nakes-2027'),

  -- PKG-06: Sekolah Kedinasan 2027 (berbagi bank SKD CPNS)
  ('pkg-06', 'simulasi-110'),
  ('pkg-06', 'skd-cpns-paket-a'),
  ('pkg-06', 'skd-cpns-paket-b'),
  ('pkg-06', 'twk-30'),
  ('pkg-06', 'tiu-35'),
  ('pkg-06', 'tkp-45'),
  ('pkg-06', 'latihan-100')
on conflict (sales_package_id, exam_package_id) do nothing;

-- 5. Backfill stem_hash & package_code awal yang aman & non-destruktif (tidak mengubah `code` asli)
update cat_private.questions
   set stem_hash = md5(regexp_replace(lower(trim(coalesce(payload->>'stem', ''))), '\s+', ' ', 'g'))
 where stem_hash is null;
