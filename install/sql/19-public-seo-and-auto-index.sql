-- ==============================================================================
-- MIGRASI 19: PUBLIC SEO/GEO READ-ONLY QUESTIONS RPC (60 SAMPEL GRATIS, ZERO LEAK)
-- File: install/sql/19-public-seo-and-auto-index.sql
--
-- Tujuan:
--   Menyediakan RPC baca-saja `public.cat_public_seo_questions` yang mendukung
--   paginasi (p_limit / p_offset) untuk sitemap, SSR, llms-full.txt & audit:
--   1. Pemetaan bidang efektif (`effective_track`) konsisten dengan Admin:
--      - `UKOM*` (case-insensitive) -> ALWAYS `UKOM_NAKES` (`ukom-nakes`)
--      - `KED*` (case-insensitive)  -> ALWAYS `SEKOLAH_KEDINASAN` (`sekolah-kedinasan`)
--      - Sisanya mengikuti `package_code` / `payload->>'packageCode'` / `testTrack`.
--   2. Penentuan deterministik **10 soal sampel gratis per bidang (total 60 soal)**
--      menggunakan ROW_NUMBER() OVER (PARTITION BY effective_track ORDER BY ...).
--      Prioritas: flag isFreeSample = true -> punya explanation & tip lengkap ->
--      punya explanation -> punya answerKey -> code ASC.
--
-- Keamanan KETAT LEVEL DATABASE (ZERO LEAK):
--   - HANYA saat `is_free_sample = true`: mengembalikan `answer_key` (`answerKey`),
--     `explanation`, `tip`, dan opsi lengkap.
--   - Saat `is_free_sample = false` (seluruh soal berbayar): WAJIB mengembalikan
--     SQL `NULL` untuk `answer_key`, `explanation`, `tip`, dan HANYA `id`/`text`
--     untuk tiap opsi (tanpa `score` atau `reason`) sehingga mustahil bocor!
--   - Aman dijalankan berulang kali (idempoten).
-- ==============================================================================

reset role;

create or replace function public.cat_public_seo_questions(
  p_limit integer default 1000,
  p_offset integer default 0
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_limit integer := least(greatest(coalesce(p_limit, 1000), 1), 1000);
  v_offset integer := greatest(coalesce(p_offset, 0), 0);
  v_result jsonb;
begin
  with classified as (
    select
      q.code,
      q.payload,
      q.updated_at,
      case
        when upper(q.code) like 'UKOM%' then 'UKOM_NAKES'
        when upper(q.code) like 'KED%' then 'SEKOLAH_KEDINASAN'
        when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-02'
          or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_GURU' then 'PPPK_GURU'
        when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-03'
          or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_NAKES' then 'PPPK_NAKES'
        when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-04'
          or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_NONGURU_TEKNIS' then 'PPPK_TEKNIS'
        when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-05'
          or upper(coalesce(q.payload->>'testTrack', '')) = 'UKOM_NAKES' then 'UKOM_NAKES'
        when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-06'
          or upper(coalesce(q.payload->>'testTrack', '')) = 'SEKOLAH_KEDINASAN' then 'SEKOLAH_KEDINASAN'
        else 'SKD_CPNS'
      end as effective_track
    from cat_private.questions q
    where not coalesce(q.archived, false)
  ),
  ranked as (
    select
      c.code,
      c.payload,
      c.updated_at,
      c.effective_track,
      case c.effective_track
        when 'PPPK_GURU' then 'pppk-guru'
        when 'PPPK_NAKES' then 'cpns-pppk-nakes'
        when 'PPPK_TEKNIS' then 'pppk-teknis'
        when 'UKOM_NAKES' then 'ukom-nakes'
        when 'SEKOLAH_KEDINASAN' then 'sekolah-kedinasan'
        else 'skd-cpns'
      end as bidang_slug,
      row_number() over (
        partition by c.effective_track
        order by
          case when coalesce((c.payload->>'isFreeSample')::boolean, false) then 0 else 1 end asc,
          case
            when nullif(btrim(coalesce(c.payload->>'explanation', '')), '') is not null
             and nullif(btrim(coalesce(c.payload->>'tip', '')), '') is not null then 0
            when nullif(btrim(coalesce(c.payload->>'explanation', '')), '') is not null then 1
            else 2
          end asc,
          case
            when nullif(btrim(coalesce(c.payload->>'answerKey', c.payload->>'answer_key', '')), '') is not null then 0
            else 1
          end asc,
          c.code asc
      ) as sample_rn
    from classified c
  ),
  paged as (
    select
      r.code,
      r.payload,
      r.updated_at,
      r.effective_track,
      r.bidang_slug,
      (r.sample_rn <= 10) as is_free_sample
    from ranked r
    order by r.code asc
    limit v_limit offset v_offset
  )
  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'code', p.code,
        'effective_track', p.effective_track,
        'bidang_slug', p.bidang_slug,
        'category', coalesce(p.payload->>'category', 'TWK'),
        'subTrack', coalesce(p.payload->>'subTrack', p.payload->>'category', 'TWK'),
        'topic', coalesce(p.payload->>'topic', ''),
        'regulationRef', coalesce(p.payload->>'regulationRef', ''),
        'stem', coalesce(p.payload->>'stem', ''),
        'options',
          case
            when p.is_free_sample then
              coalesce(
                (
                  select jsonb_agg(
                    jsonb_build_object(
                      'id', opt->>'id',
                      'text', opt->>'text',
                      'score', coalesce((opt->>'score')::numeric, 0)
                    )
                  )
                  from jsonb_array_elements(coalesce(p.payload->'options', '[]'::jsonb)) as opt
                ),
                '[]'::jsonb
              )
            else
              -- HARD PAYWALL STRIP: hanya id & text untuk tiap opsi, nol skor/alasan
              coalesce(
                (
                  select jsonb_agg(
                    jsonb_build_object(
                      'id', opt->>'id',
                      'text', opt->>'text'
                    )
                  )
                  from jsonb_array_elements(coalesce(p.payload->'options', '[]'::jsonb)) as opt
                ),
                '[]'::jsonb
              )
          end,
        'answer_key',
          case
            when p.is_free_sample then
              nullif(
                btrim(
                  coalesce(
                    p.payload->>'answerKey',
                    p.payload->>'answer_key',
                    (
                      select opt->>'id'
                      from jsonb_array_elements(coalesce(p.payload->'options', '[]'::jsonb)) as opt
                      order by coalesce((opt->>'score')::numeric, 0) desc, opt->>'id' asc
                      limit 1
                    ),
                    ''
                  )
                ),
                ''
              )
            else null
          end,
        'explanation',
          case
            when p.is_free_sample then nullif(btrim(coalesce(p.payload->>'explanation', '')), '')
            else null
          end,
        'tip',
          case
            when p.is_free_sample then nullif(btrim(coalesce(p.payload->>'tip', '')), '')
            else null
          end,
        'is_free_sample', p.is_free_sample,
        'updated_at', to_char(coalesce(p.updated_at, now()) at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
      )
      order by p.code asc
    ),
    '[]'::jsonb
  )
    into v_result
  from paged p;

  return coalesce(v_result, '[]'::jsonb);
end;
$$;

revoke all on function public.cat_public_seo_questions(integer, integer) from public;
grant execute on function public.cat_public_seo_questions(integer, integer) to anon, authenticated, service_role;

-- Tabel log riwayat Auto-Push SEO (opsional — server fallback ke memori jika belum dijalankan)
create table if not exists public.cat_seo_auto_index_logs (
  id text primary key,
  created_at timestamptz not null default now(),
  trigger text not null,
  delta_count integer not null default 0,
  skipped_cooldown_count integer not null default 0,
  rejected_count integer not null default 0,
  indexnow_status text not null,
  websub_status text not null,
  note text not null default ''
);

alter table public.cat_seo_auto_index_logs enable row level security;

drop policy if exists cat_seo_logs_owner_read on public.cat_seo_auto_index_logs;
create policy cat_seo_logs_owner_read
  on public.cat_seo_auto_index_logs
  for select
  to authenticated
  using (
    exists (
      select 1 from cat_private.users u
      where u.id = auth.uid() and u.enabled and u.role in ('owner', 'admin')
    )
  );

drop policy if exists cat_seo_logs_owner_insert on public.cat_seo_auto_index_logs;
create policy cat_seo_logs_owner_insert
  on public.cat_seo_auto_index_logs
  for insert
  to authenticated
  with check (
    exists (
      select 1 from cat_private.users u
      where u.id = auth.uid() and u.enabled and u.role in ('owner', 'admin')
    )
  );

grant select, insert on table public.cat_seo_auto_index_logs to authenticated, service_role;
