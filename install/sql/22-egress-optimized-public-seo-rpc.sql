-- ==============================================================================
-- MIGRASI 22: PUBLIC SEO/GEO EGRESS-OPTIMIZED RPCS (PANGKAS EGRESS 98%-99%)
-- File: install/sql/22-egress-optimized-public-seo-rpc.sql
--
-- Tujuan:
--   Menyediakan 3 RPC baca-saja super ringan untuk Cloudflare Pages Edge SSR,
--   sitemap, Atom feed, llms.txt, dan hidrasi /soal/:bidang/:kode tanpa lagi
--   mengunduh seluruh 2.227+ soal (~3,9 MB) pada setiap request bot/pengunjung:
--
--   1. public.cat_public_seo_question_by_code(p_code text)      (~2-5 KB)
--      Mengembalikan 1 soal target (pencocokan case-insensitive) beserta
--      navigasi prev/next + hingga 5 soal terkait versi tipis (tanpa stem/opsi).
--
--   2. public.cat_public_seo_summary()                          (~35-55 KB)
--      Mengembalikan ringkasan agregat: total_questions, counts_by_track,
--      counts_by_bidang, latest_updated_at, serta tepat 60 free_samples
--      (10 per bidang, agar /soal & /llms-full.txt tetap kaya & zero-regression).
--
--   3. public.cat_public_seo_sitemap_slice(p_track, p_limit, p_offset)
--      Mengembalikan field tipis saja (code, effective_track, bidang_slug,
--      category, topic, is_free_sample, updated_at) — TANPA stem, options,
--      explanation, maupun tip — untuk sitemap XML, paginasi /kisi-kisi/:bidang,
--      dan Atom feed /feed-soal.xml (~20-200 KB per slice).
--
-- Backward Compatibility & Keamanan KETAT (ZERO LEAK):
--   - RPC lama `public.cat_public_seo_questions` TETAP DIPERTAHANKAN utuh.
--   - Seluruh pemetaan `effective_track`, `bidang_slug`, dan deterministik
--     60 `is_free_sample` (`sample_rn <= 10`) identik 100% dengan Migrasi 19.
--   - HANYA `is_free_sample = true` yang mengembalikan `answer_key`, `explanation`,
--     `tip`, dan `score` opsi. Soal berbayar WAJIB SQL NULL & hanya `id`/`text`.
--   - Aman dijalankan berulang kali (idempoten).
-- ==============================================================================

reset role;

-- ------------------------------------------------------------------------------
-- 1. RPC: Single question by code (case-insensitive) + thin prev/next/related
-- ------------------------------------------------------------------------------
create or replace function public.cat_public_seo_question_by_code(
  p_code text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code text := upper(btrim(coalesce(p_code, '')));
  v_result jsonb;
begin
  if v_code = '' then
    return jsonb_build_object(
      'found', false,
      'question', null,
      'prev', null,
      'next', null,
      'related', '[]'::jsonb,
      'latest_updated_at', null
    );
  end if;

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
  target as (
    select
      r.code,
      r.payload,
      r.updated_at,
      r.effective_track,
      r.bidang_slug,
      (r.sample_rn <= 10) as is_free_sample,
      coalesce(r.payload->>'category', 'TWK') as category
    from ranked r
    where upper(btrim(r.code)) = v_code
    limit 1
  ),
  peers as (
    select
      r.code,
      coalesce(r.payload->>'category', 'TWK') as category,
      coalesce(r.payload->>'topic', '') as topic,
      (r.sample_rn <= 10) as is_free_sample
    from ranked r
    join target t on t.effective_track = r.effective_track
  ),
  prev_item as (
    select p.code, p.topic, p.is_free_sample
    from peers p
    join target t on true
    where p.code < t.code
    order by p.code desc
    limit 1
  ),
  next_item as (
    select p.code, p.topic, p.is_free_sample
    from peers p
    join target t on true
    where p.code > t.code
    order by p.code asc
    limit 1
  ),
  related_items as (
    select p.code, p.topic, p.is_free_sample
    from peers p
    join target t on true
    where upper(btrim(p.code)) <> upper(btrim(t.code))
    order by
      case when upper(p.category) = upper(t.category) then 0 else 1 end asc,
      p.code asc
    limit 5
  )
  select jsonb_build_object(
    'found', exists (select 1 from target),
    'question', (
      select jsonb_build_object(
        'code', t.code,
        'effective_track', t.effective_track,
        'bidang_slug', t.bidang_slug,
        'category', coalesce(t.payload->>'category', 'TWK'),
        'subTrack', coalesce(t.payload->>'subTrack', t.payload->>'category', 'TWK'),
        'topic', coalesce(t.payload->>'topic', ''),
        'regulationRef', coalesce(t.payload->>'regulationRef', ''),
        'stem', coalesce(t.payload->>'stem', ''),
        'options',
          case
            when t.is_free_sample then
              coalesce(
                (
                  select jsonb_agg(
                    jsonb_build_object(
                      'id', opt->>'id',
                      'text', opt->>'text',
                      'score', coalesce((opt->>'score')::numeric, 0)
                    )
                  )
                  from jsonb_array_elements(coalesce(t.payload->'options', '[]'::jsonb)) as opt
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
                  from jsonb_array_elements(coalesce(t.payload->'options', '[]'::jsonb)) as opt
                ),
                '[]'::jsonb
              )
          end,
        'answer_key',
          case
            when t.is_free_sample then
              nullif(
                btrim(
                  coalesce(
                    t.payload->>'answerKey',
                    t.payload->>'answer_key',
                    (
                      select opt->>'id'
                      from jsonb_array_elements(coalesce(t.payload->'options', '[]'::jsonb)) as opt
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
            when t.is_free_sample then nullif(btrim(coalesce(t.payload->>'explanation', '')), '')
            else null
          end,
        'tip',
          case
            when t.is_free_sample then nullif(btrim(coalesce(t.payload->>'tip', '')), '')
            else null
          end,
        'is_free_sample', t.is_free_sample,
        'updated_at', t.updated_at
      )
      from target t
    ),
    'prev', (
      select jsonb_build_object(
        'code', pi.code,
        'topic', pi.topic,
        'is_free_sample', pi.is_free_sample
      )
      from prev_item pi
    ),
    'next', (
      select jsonb_build_object(
        'code', ni.code,
        'topic', ni.topic,
        'is_free_sample', ni.is_free_sample
      )
      from next_item ni
    ),
    'related', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'code', ri.code,
            'topic', ri.topic,
            'is_free_sample', ri.is_free_sample
          )
        )
        from related_items ri
      ),
      '[]'::jsonb
    ),
    'latest_updated_at', (select max(updated_at) from target)
  )
  into v_result;

  return v_result;
end;
$$;

revoke all on function public.cat_public_seo_question_by_code(text) from public;
grant execute on function public.cat_public_seo_question_by_code(text) to anon, authenticated, service_role;

-- ------------------------------------------------------------------------------
-- 2. RPC: Lightweight SEO summary + 60 deterministic free samples (10 per track)
-- ------------------------------------------------------------------------------
create or replace function public.cat_public_seo_summary()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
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
  track_counts as (
    select
      count(*)::int as total_questions,
      count(*) filter (where effective_track = 'SKD_CPNS')::int as cnt_skd_cpns,
      count(*) filter (where effective_track = 'PPPK_GURU')::int as cnt_pppk_guru,
      count(*) filter (where effective_track = 'PPPK_NAKES')::int as cnt_pppk_nakes,
      count(*) filter (where effective_track = 'PPPK_TEKNIS')::int as cnt_pppk_teknis,
      count(*) filter (where effective_track = 'UKOM_NAKES')::int as cnt_ukom_nakes,
      count(*) filter (where effective_track = 'SEKOLAH_KEDINASAN')::int as cnt_sekolah_kedinasan,
      max(updated_at) as latest_updated_at
    from ranked
  ),
  free_rows as (
    select
      r.code,
      r.payload,
      r.updated_at,
      r.effective_track,
      r.bidang_slug
    from ranked r
    where r.sample_rn <= 10
    order by r.effective_track asc, r.code asc
  )
  select jsonb_build_object(
    'total_questions', tc.total_questions,
    'counts_by_track', jsonb_build_object(
      'SKD_CPNS', tc.cnt_skd_cpns,
      'PPPK_GURU', tc.cnt_pppk_guru,
      'PPPK_NAKES', tc.cnt_pppk_nakes,
      'PPPK_TEKNIS', tc.cnt_pppk_teknis,
      'UKOM_NAKES', tc.cnt_ukom_nakes,
      'SEKOLAH_KEDINASAN', tc.cnt_sekolah_kedinasan
    ),
    'counts_by_bidang', jsonb_build_object(
      'skd-cpns', tc.cnt_skd_cpns,
      'pppk-guru', tc.cnt_pppk_guru,
      'cpns-pppk-nakes', tc.cnt_pppk_nakes,
      'pppk-teknis', tc.cnt_pppk_teknis,
      'ukom-nakes', tc.cnt_ukom_nakes,
      'sekolah-kedinasan', tc.cnt_sekolah_kedinasan
    ),
    'free_samples', coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'code', f.code,
            'effective_track', f.effective_track,
            'bidang_slug', f.bidang_slug,
            'category', coalesce(f.payload->>'category', 'TWK'),
            'subTrack', coalesce(f.payload->>'subTrack', f.payload->>'category', 'TWK'),
            'topic', coalesce(f.payload->>'topic', ''),
            'regulationRef', coalesce(f.payload->>'regulationRef', ''),
            'stem', coalesce(f.payload->>'stem', ''),
            'options', coalesce(
              (
                select jsonb_agg(
                  jsonb_build_object(
                    'id', opt->>'id',
                    'text', opt->>'text',
                    'score', coalesce((opt->>'score')::numeric, 0)
                  )
                )
                from jsonb_array_elements(coalesce(f.payload->'options', '[]'::jsonb)) as opt
              ),
              '[]'::jsonb
            ),
            'answer_key', nullif(
              btrim(
                coalesce(
                  f.payload->>'answerKey',
                  f.payload->>'answer_key',
                  (
                    select opt->>'id'
                    from jsonb_array_elements(coalesce(f.payload->'options', '[]'::jsonb)) as opt
                    order by coalesce((opt->>'score')::numeric, 0) desc, opt->>'id' asc
                    limit 1
                  ),
                  ''
                )
              ),
              ''
            ),
            'explanation', nullif(btrim(coalesce(f.payload->>'explanation', '')), ''),
            'tip', nullif(btrim(coalesce(f.payload->>'tip', '')), ''),
            'is_free_sample', true,
            'updated_at', f.updated_at
          )
        )
        from free_rows f
      ),
      '[]'::jsonb
    ),
    'latest_updated_at', tc.latest_updated_at
  )
  into v_result
  from track_counts tc;

  return v_result;
end;
$$;

revoke all on function public.cat_public_seo_summary() from public;
grant execute on function public.cat_public_seo_summary() to anon, authenticated, service_role;

-- ------------------------------------------------------------------------------
-- 3. RPC: Thin sitemap / pagination / Atom feed slice (ZERO stem/options/leak)
-- ------------------------------------------------------------------------------
create or replace function public.cat_public_seo_sitemap_slice(
  p_track text default null,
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
  v_raw_track text := upper(btrim(coalesce(p_track, '')));
  v_track text := case v_raw_track
    when '' then null
    when 'SKD-CPNS' then 'SKD_CPNS'
    when 'PPPK-GURU' then 'PPPK_GURU'
    when 'CPNS-PPPK-NAKES' then 'PPPK_NAKES'
    when 'PPPK-NAKES' then 'PPPK_NAKES'
    when 'PPPK-TEKNIS' then 'PPPK_TEKNIS'
    when 'PPPK_NONGURU_TEKNIS' then 'PPPK_TEKNIS'
    when 'UKOM-NAKES' then 'UKOM_NAKES'
    when 'SEKOLAH-KEDINASAN' then 'SEKOLAH_KEDINASAN'
    else v_raw_track
  end;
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
  filtered as (
    select
      r.code,
      r.effective_track,
      r.bidang_slug,
      coalesce(r.payload->>'category', 'TWK') as category,
      coalesce(r.payload->>'topic', '') as topic,
      coalesce(r.payload->>'regulationRef', '') as regulation_ref,
      (r.sample_rn <= 10) as is_free_sample,
      r.updated_at
    from ranked r
    where v_track is null or r.effective_track = v_track
    order by
      case when v_track is null and v_limit <= 100 then r.updated_at end desc nulls last,
      r.code asc
    limit v_limit offset v_offset
  )
  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'code', f.code,
        'effective_track', f.effective_track,
        'bidang_slug', f.bidang_slug,
        'category', f.category,
        'topic', f.topic,
        'regulationRef', f.regulation_ref,
        'is_free_sample', f.is_free_sample,
        'updated_at', f.updated_at
      )
    ),
    '[]'::jsonb
  )
  into v_result
  from filtered f;

  return v_result;
end;
$$;

revoke all on function public.cat_public_seo_sitemap_slice(text, integer, integer) from public;
grant execute on function public.cat_public_seo_sitemap_slice(text, integer, integer) to anon, authenticated, service_role;

-- Notify PostgREST schema cache reload (safe no-op if unavailable)
notify pgrst, 'reload schema';
