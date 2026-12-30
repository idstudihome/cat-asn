-- ==============================================================================
-- MIGRASI 26: UNIVERSAL RICH QUESTION, FIGURAL 3x3 & STRUCTURED CONTENT (IDEMPOTEN)
-- File: install/sql/26-rich-question-content.sql
--
-- 100% kompatibel mundur dengan 2.227 soal live:
--   - Kolom `rich_content jsonb default null` (0 byte overhead untuk soal teks lama)
--   - Batas ketat <= 24 KB (24576 bytes) per baris & anti-Base64 gambar raksasa
--   - Trigger sinkron otomatis dari `payload->'richContent'` saat admin_import
--   - Update RPC `public.cat_public_seo_question_by_code(text)` dengan ZERO LEAK:
--     * Soal berbayar (is_free_sample = false): answer_key, explanation, tip,
--       dan option.score TETAP SQL NULL / tidak pernah dikirim.
--     * Tetap mempertahankan `explanation_len` dari Migrasi 23.
-- ==============================================================================

reset role;

-- ------------------------------------------------------------------------------
-- 1. Tambah kolom opsional `rich_content` + constraint ukuran <= 24 KB
-- ------------------------------------------------------------------------------
alter table cat_private.questions
  add column if not exists rich_content jsonb default null;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'questions_rich_content_size_check'
      and conrelid = 'cat_private.questions'::regclass
  ) then
    alter table cat_private.questions
      add constraint questions_rich_content_size_check
      check (
        rich_content is null
        or octet_length(rich_content::text) <= 24576
      );
  end if;
end $$;

-- ------------------------------------------------------------------------------
-- 2. Trigger sinkron otomatis payload->'richContent' -> rich_content
--    + guard anti-Base64 gambar (> 16 KB) agar egress Supabase tetap 0 KB
-- ------------------------------------------------------------------------------
create or replace function cat_private.sync_question_rich_content()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_rc jsonb;
  v_rc_text text;
begin
  v_rc := coalesce(new.rich_content, new.payload->'richContent');
  if v_rc is not null and jsonb_typeof(v_rc) = 'object' then
    v_rc_text := v_rc::text;
    if octet_length(v_rc_text) > 24576 then
      raise exception 'RICH_CONTENT_TOO_LARGE: max 24576 bytes';
    end if;
    if v_rc_text ~* 'data:image\/' then
      raise exception 'RICH_CONTENT_BASE64_BLOCKED: gunakan path lokal /figural/*.webp|svg|png';
    end if;
    -- Bersihkan potensi kunci sensitif di dalam rich_content jika ada
    new.rich_content := v_rc - 'answer_key' - 'answerKey' - 'explanation' - 'tip' - 'option_scores' - 'optionScores';
  else
    new.rich_content := null;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_sync_question_rich_content on cat_private.questions;
create trigger trg_sync_question_rich_content
  before insert or update on cat_private.questions
  for each row
  execute function cat_private.sync_question_rich_content();

-- ------------------------------------------------------------------------------
-- 3. Update RPC single question SEO/GEO agar meneruskan `rich_content` & visual
--    (ZERO PAYWALL LEAK untuk soal berbayar; mempertahankan `explanation_len`)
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
      q.rich_content,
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
      c.rich_content,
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
      coalesce(r.rich_content, r.payload->'richContent') as effective_rich_content,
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
      select jsonb_strip_nulls(jsonb_build_object(
        'code', t.code,
        'effective_track', t.effective_track,
        'bidang_slug', t.bidang_slug,
        'category', coalesce(t.payload->>'category', 'TWK'),
        'subTrack', coalesce(t.payload->>'subTrack', t.payload->>'category', 'TWK'),
        'topic', coalesce(t.payload->>'topic', ''),
        'regulationRef', coalesce(t.payload->>'regulationRef', ''),
        'stem', coalesce(t.payload->>'stem', ''),
        'rich_content',
          case
            when t.effective_rich_content is not null and jsonb_typeof(t.effective_rich_content) = 'object'
            then (t.effective_rich_content - 'answer_key' - 'answerKey' - 'explanation' - 'tip' - 'option_scores' - 'optionScores')
            else null
          end,
        'visual', t.payload->'visual',
        'image_url', nullif(btrim(coalesce(t.payload->>'imageUrl', '')), ''),
        'image_alt', nullif(btrim(coalesce(t.payload->>'imageAlt', '')), ''),
        'options',
          case
            when t.is_free_sample then
              coalesce(
                (
                  select jsonb_agg(
                    jsonb_strip_nulls(jsonb_build_object(
                      'id', opt->>'id',
                      'text', opt->>'text',
                      'score', coalesce((opt->>'score')::numeric, 0),
                      'visual', opt->'visual',
                      'visualTile', opt->'visualTile'
                    ))
                  )
                  from jsonb_array_elements(coalesce(t.payload->'options', '[]'::jsonb)) as opt
                ),
                '[]'::jsonb
              )
            else
              coalesce(
                (
                  select jsonb_agg(
                    jsonb_strip_nulls(jsonb_build_object(
                      'id', opt->>'id',
                      'text', opt->>'text',
                      'visual', opt->'visual',
                      'visualTile', opt->'visualTile'
                    ))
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
      ))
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

notify pgrst, 'reload schema';
