-- ==============================================================================
-- MIGRASI 19: PUBLIC SEO/GEO READ-ONLY QUESTIONS RPC (ZERO PAYWALL LEAK)
-- File: install/sql/19-public-seo-and-auto-index.sql
--
-- Tujuan:
--   Menyediakan RPC baca-saja `public.cat_public_seo_questions` yang mendukung
--   paginasi (p_limit / p_offset) untuk sitemap & SSR seluruh 2.117+ soal
--   (maupun ribuan soal baru di masa depan) TANPA pernah membocorkan kunci
--   jawaban, skor/bobot, alasan opsi, pembahasan, atau trik cepat soal berbayar.
--
-- Keamanan:
--   - Soal non-sampel (berbayar) secara eksplisit hanya mengembalikan:
--     code, bidang_slug, category, sub_track, topic, regulation_ref, stem,
--     options (HANYA id & text), is_free_sample = false, updated_at.
--   - Kolom sensitif (`score`, `reason`, `explanation`, `tip`, `answerKey`)
--     HANYA dikembalikan untuk soal sampel gratis (`isFreeSample = true`).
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
  select coalesce(jsonb_agg(item order by item->>'code'), '[]'::jsonb)
    into v_result
    from (
      select
        case
          when coalesce((q.payload->>'isFreeSample')::boolean, false) then
            jsonb_build_object(
              'code', q.code,
              'bidang_slug',
                case
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-02'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_GURU' then 'pppk-guru'
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-03'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_NAKES' then 'cpns-pppk-nakes'
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-04'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_NONGURU_TEKNIS' then 'pppk-teknis'
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-05'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'UKOM_NAKES' then 'ukom-nakes'
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-06'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'SEKOLAH_KEDINASAN' then 'sekolah-kedinasan'
                  else 'skd-cpns'
                end,
              'category', coalesce(q.payload->>'category', 'TWK'),
              'subTrack', coalesce(q.payload->>'subTrack', q.payload->>'category', 'TWK'),
              'topic', coalesce(q.payload->>'topic', ''),
              'regulationRef', coalesce(q.payload->>'regulationRef', ''),
              'stem', coalesce(q.payload->>'stem', ''),
              'options', coalesce(q.payload->'options', '[]'::jsonb),
              'explanation', coalesce(q.payload->>'explanation', ''),
              'tip', coalesce(q.payload->>'tip', ''),
              'answerKey', coalesce(q.payload->>'answerKey', ''),
              'is_free_sample', true,
              'updated_at', to_char(coalesce(q.updated_at, now()) at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
            )
          else
            -- HARD PAYWALL STRIP: hanya id & text untuk tiap opsi, nol kunci/skor/pembahasan/tip
            jsonb_build_object(
              'code', q.code,
              'bidang_slug',
                case
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-02'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_GURU' then 'pppk-guru'
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-03'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_NAKES' then 'cpns-pppk-nakes'
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-04'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'PPPK_NONGURU_TEKNIS' then 'pppk-teknis'
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-05'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'UKOM_NAKES' then 'ukom-nakes'
                  when upper(coalesce(to_jsonb(q)->>'package_code', q.payload->>'packageCode', '')) = 'PKG-06'
                    or upper(coalesce(q.payload->>'testTrack', '')) = 'SEKOLAH_KEDINASAN' then 'sekolah-kedinasan'
                  else 'skd-cpns'
                end,
              'category', coalesce(q.payload->>'category', 'TWK'),
              'subTrack', coalesce(q.payload->>'subTrack', q.payload->>'category', 'TWK'),
              'topic', coalesce(q.payload->>'topic', ''),
              'regulationRef', coalesce(q.payload->>'regulationRef', ''),
              'stem', coalesce(q.payload->>'stem', ''),
              'options', coalesce(
                (
                  select jsonb_agg(
                    jsonb_build_object(
                      'id', opt->>'id',
                      'text', opt->>'text'
                    )
                  )
                  from jsonb_array_elements(coalesce(q.payload->'options', '[]'::jsonb)) as opt
                ),
                '[]'::jsonb
              ),
              'is_free_sample', false,
              'updated_at', to_char(coalesce(q.updated_at, now()) at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
            )
        end as item
      from cat_private.questions q
      where not coalesce(q.archived, false)
      order by q.code asc
      limit v_limit offset v_offset
    ) sub;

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

