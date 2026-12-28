-- ==============================================================================
-- MIGRASI 23: SEO QUALITY GATE & BLUE TEAM ANTI-SCRAPE HARDENING (IDEMPOTEN)
-- File: install/sql/23-seo-quality-gate-and-anti-scrape.sql
--
-- Jalankan MANUAL di Supabase SQL Editor bila ingin mengaktifkan penguatan
-- database berikut (seluruh kode Edge/SPA tetap berjalan aman baik sebelum
-- maupun sesudah migrasi ini dijalankan):
--
--   1. Tutup akses `anon`/`authenticated` ke RPC dump massal lama
--      `public.cat_public_seo_questions(integer, integer)` (tetap aktif untuk
--      `service_role` guna audit/admin panel).
--   2. Perketat RLS `public.cat_seo_auto_index_logs` agar hanya `role = 'owner'`
--      (selaras dengan `functions/api/seo-admin.ts`).
--   3. Tambah `explanation_len` pada `cat_public_seo_question_by_code` dan
--      `cat_public_seo_sitemap_slice` tanpa membocorkan isi pembahasan berbayar
--      (Zero Leak: answer_key, explanation, tip, dan score opsi tetap SQL NULL).
--   4. Batasi `p_limit` pada `cat_public_seo_sitemap_slice` maksimal 500 baris
--      per request dan saring default `explanation_len >= 80` (parameter ke-4
--      opsional `p_include_short boolean default false` agar pemanggil 3-arg
--      lama tetap kompatibel penuh).
-- ==============================================================================

reset role;

-- ------------------------------------------------------------------------------
-- 1. Anti-Scrape: Cabut EXECUTE anon/authenticated pada legacy bulk dump RPC
-- ------------------------------------------------------------------------------
do $$
begin
  if exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname = 'cat_public_seo_questions'
      and pg_get_function_identity_arguments(p.oid) = 'integer, integer'
  ) then
    revoke execute on function public.cat_public_seo_questions(integer, integer) from public, anon, authenticated;
    grant execute on function public.cat_public_seo_questions(integer, integer) to service_role;
  end if;
end $$;

-- ------------------------------------------------------------------------------
-- 2. RBAC RLS: Batasi log auto-index hanya untuk OWNER aktif
-- ------------------------------------------------------------------------------
do $$
declare
  v_pol record;
begin
  if exists (
    select 1
    from information_schema.tables
    where table_schema = 'public'
      and table_name = 'cat_seo_auto_index_logs'
  ) then
    alter table public.cat_seo_auto_index_logs enable row level security;
    for v_pol in
      select policyname
      from pg_policies
      where schemaname = 'public'
        and tablename = 'cat_seo_auto_index_logs'
    loop
      execute format('drop policy if exists %I on public.cat_seo_auto_index_logs', v_pol.policyname);
    end loop;

    create policy "seo_auto_index_logs_owner_select"
      on public.cat_seo_auto_index_logs
      for select
      to authenticated
      using (
        exists (
          select 1
          from cat_private.users u
          where u.id = auth.uid()
            and coalesce(u.enabled, false) = true
            and lower(coalesce(u.role, '')) = 'owner'
        )
      );

    create policy "seo_auto_index_logs_owner_insert"
      on public.cat_seo_auto_index_logs
      for insert
      to authenticated
      with check (
        exists (
          select 1
          from cat_private.users u
          where u.id = auth.uid()
            and coalesce(u.enabled, false) = true
            and lower(coalesce(u.role, '')) = 'owner'
        )
      );
  end if;
end $$;

-- ------------------------------------------------------------------------------
-- 3. RPC Single Question: tambah `explanation_len` (nol bocor isi berbayar)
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
      length(btrim(coalesce(r.payload->>'explanation', '')))::int as explanation_len,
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
        'explanation_len', t.explanation_len,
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
-- 4. RPC Sitemap Slice: cap `p_limit` maks 500 + filter quality gate >= 80 char
--    (hapus signature 3-arg lama dulu bila berbeda agar tidak ambigu di PostgREST)
-- ------------------------------------------------------------------------------
drop function if exists public.cat_public_seo_sitemap_slice(text, integer, integer);

create or replace function public.cat_public_seo_sitemap_slice(
  p_track text default null,
  p_limit integer default 400,
  p_offset integer default 0,
  p_include_short boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_limit integer := least(greatest(coalesce(p_limit, 400), 1), 500);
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
      length(btrim(coalesce(q.payload->>'explanation', '')))::int as explanation_len,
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
      c.explanation_len,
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
      r.explanation_len,
      r.updated_at
    from ranked r
    where (v_track is null or r.effective_track = v_track)
      and (coalesce(p_include_short, false) or r.explanation_len >= 80)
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
        'explanation_len', f.explanation_len,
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

revoke all on function public.cat_public_seo_sitemap_slice(text, integer, integer, boolean) from public;
grant execute on function public.cat_public_seo_sitemap_slice(text, integer, integer, boolean) to anon, authenticated, service_role;

notify pgrst, 'reload schema';
