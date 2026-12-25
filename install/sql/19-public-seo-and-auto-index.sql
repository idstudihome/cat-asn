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
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-02' then 'pppk-guru'
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-03' then 'cpns-pppk-nakes'
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-04' then 'pppk-teknis'
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-05' then 'ukom-nakes'
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-06' then 'sekolah-kedinasan'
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
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-02' then 'pppk-guru'
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-03' then 'cpns-pppk-nakes'
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-04' then 'pppk-teknis'
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-05' then 'ukom-nakes'
                  when upper(coalesce(q.package_code, q.payload->>'packageCode', '')) = 'PKG-06' then 'sekolah-kedinasan'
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
