-- ==============================================================================
-- MIGRASI 20: PEMBERSIHAN REGULASI USANG & KLISE PEMBAHASAN (IN-PLACE BY CODE)
-- File: install/sql/20-clean-legacy-regulations-and-quality.sql
--
-- Jaminan Mutlak:
--   - ZERO BROKEN SEO URL: TIDAK menghapus baris & TIDAK mengubah primary key `code`.
--   - Hanya menyentuh kolom asli cat_private.questions (code, version, payload, archived, updated_at).
--   - Aman dijalankan berulang kali (idempoten).
--   - Pembaruan:
--     1. KepmenPANRB No. 321/2024 / 321 Tahun 2024 -> KepmenPANRB No. 674/2026 (SKD CPNS)
--     2. KepmenPANRB No. 344/2024 / 344 Tahun 2024 -> KepmenPANRB No. 406/2026 (Sekolah Kedinasan)
--     3. Membersihkan frasa klise pembuka umum pada explanation tanpa merusak isi klinis/matematis.
-- ==============================================================================

reset role;

create temp table if not exists _cat_migration_20_stats (
  updated_rows integer not null default 0
) on commit drop;

truncate table _cat_migration_20_stats;

with target_updates as (
  select
    q.code,
    q.payload
  from cat_private.questions q
  where not coalesce(q.archived, false)
    and (
      coalesce(q.payload->>'regulationRef', '') ~* '(321|344)\s*(/|tahun\s*)2024'
      or coalesce(q.payload->>'topic', '') ~* '(321|344)\s*(/|tahun\s*)2024'
      or coalesce(q.payload->>'explanation', '') ~* '(321|344)\s*(/|tahun\s*)2024'
      or coalesce(q.payload->>'tip', '') ~* '(321|344)\s*(/|tahun\s*)2024'
      or coalesce(q.payload->>'explanation', '') ~* '^(berdasarkan soal di atas|dari uraian tersebut|dari pernyataan di atas|berdasarkan uraian di atas|mari kita analisis satu per satu|maka jawaban yang paling tepat adalah)'
    )
),
transformed as (
  select
    t.code,
    jsonb_set(
      jsonb_set(
        jsonb_set(
          jsonb_set(
            t.payload,
            '{regulationRef}',
            to_jsonb(
              regexp_replace(
                regexp_replace(
                  regexp_replace(
                    coalesce(t.payload->>'regulationRef', ''),
                    '(?:Kepmen\s*PANRB|KepmenPAN[-\s]*RB|Kemen\s*PANRB)?\s*(?:No\.?\s*)?321\s*(?:/|\s+Tahun\s+)2024',
                    'KepmenPANRB No. 674/2026',
                    'gi'
                  ),
                  '(?:Kepmen\s*PANRB|KepmenPAN[-\s]*RB|Kemen\s*PANRB)?\s*(?:No\.?\s*)?344\s*(?:/|\s+Tahun\s+)2024',
                  'KepmenPANRB No. 406/2026',
                  'gi'
                ),
                '\s{2,}',
                ' ',
                'g'
              )
            ),
            true
          ),
          '{topic}',
          to_jsonb(
            regexp_replace(
              regexp_replace(
                coalesce(t.payload->>'topic', ''),
                '(?:Kepmen\s*PANRB|KepmenPAN[-\s]*RB|Kemen\s*PANRB)?\s*(?:No\.?\s*)?321\s*(?:/|\s+Tahun\s+)2024',
                'KepmenPANRB No. 674/2026',
                'gi'
              ),
              '(?:Kepmen\s*PANRB|KepmenPAN[-\s]*RB|Kemen\s*PANRB)?\s*(?:No\.?\s*)?344\s*(?:/|\s+Tahun\s+)2024',
              'KepmenPANRB No. 406/2026',
              'gi'
            )
          ),
          true
        ),
        '{explanation}',
        to_jsonb(
          btrim(
            regexp_replace(
              regexp_replace(
                regexp_replace(
                  coalesce(t.payload->>'explanation', ''),
                  '(?:Kepmen\s*PANRB|KepmenPAN[-\s]*RB|Kemen\s*PANRB)?\s*(?:No\.?\s*)?321\s*(?:/|\s+Tahun\s+)2024',
                  'KepmenPANRB No. 674/2026',
                  'gi'
                ),
                '(?:Kepmen\s*PANRB|KepmenPAN[-\s]*RB|Kemen\s*PANRB)?\s*(?:No\.?\s*)?344\s*(?:/|\s+Tahun\s+)2024',
                'KepmenPANRB No. 406/2026',
                'gi'
              ),
              '^(?:berdasarkan soal di atas|dari uraian tersebut|dari pernyataan di atas|berdasarkan uraian di atas|mari kita analisis satu per satu|maka jawaban yang paling tepat adalah)[,.;:\s-]*',
              '',
              'i'
            )
          )
        ),
        true
      ),
      '{tip}',
      to_jsonb(
        regexp_replace(
          regexp_replace(
            coalesce(t.payload->>'tip', ''),
            '(?:Kepmen\s*PANRB|KepmenPAN[-\s]*RB|Kemen\s*PANRB)?\s*(?:No\.?\s*)?321\s*(?:/|\s+Tahun\s+)2024',
            'KepmenPANRB No. 674/2026',
            'gi'
          ),
          '(?:Kepmen\s*PANRB|KepmenPAN[-\s]*RB|Kemen\s*PANRB)?\s*(?:No\.?\s*)?344\s*(?:/|\s+Tahun\s+)2024',
          'KepmenPANRB No. 406/2026',
          'gi'
        )
      ),
      true
    ) as new_payload,
    t.payload as old_payload
  from target_updates t
),
applied as (
  update cat_private.questions q
     set payload = tr.new_payload,
         version = q.version + 1,
         updated_at = clock_timestamp()
    from transformed tr
   where q.code = tr.code
     and tr.new_payload is distinct from tr.old_payload
  returning q.code
)
insert into _cat_migration_20_stats (updated_rows)
select count(*)::int from applied;

select
  coalesce((select updated_rows from _cat_migration_20_stats limit 1), 0) as updated_rows,
  (select count(*)::int from cat_private.questions where not coalesce(archived, false)) as active_questions_total,
  (select count(*)::int from cat_private.questions
     where not coalesce(archived, false)
       and (
         coalesce(payload->>'regulationRef', '') ~* '(321|344)\s*(/|tahun\s*)2024'
         or coalesce(payload->>'topic', '') ~* '(321|344)\s*(/|tahun\s*)2024'
         or coalesce(payload->>'explanation', '') ~* '(321|344)\s*(/|tahun\s*)2024'
         or coalesce(payload->>'tip', '') ~* '(321|344)\s*(/|tahun\s*)2024'
       )
  ) as remaining_legacy_regulation_rows;
