-- Pemeriksaan cepat setelah 01-database.sql, 02-seed.sql, dan 03-owner.sql.
-- Catatan skema: kategori soal tersimpan di dalam kolom payload (payload->>'category'),
-- bukan sebagai kolom terpisah. Kolom daftar soal pada paket bernama codes (text[]).
-- Hasil yang diharapkan: 110 soal total (TWK 30, TIU 35, TKP 45).
select count(*) as total_questions from cat_private.questions;

select payload->>'category' as category, count(*) as jumlah
from cat_private.questions
group by 1
order by 1;

select id, title, cardinality(codes) as question_count
from cat_private.packages
order by id;

select id, role, enabled from cat_private.users order by created_at;

-- 5. Verifikasi otomatis keamanan RLS, indeks wajib 2.000+ peserta, isolasi cat_private, dan validitas owner
select
  (
    select count(*)::int
    from pg_tables
    where schemaname = 'cat_private'
      and tablename in ('users','questions','packages','attempts','receipts','audit','rate_limits','active_sessions','login_attempts')
      and rowsecurity = true
  ) as rls_tables_count,
  (
    not exists(
      select 1
      from pg_tables
      where schemaname in ('public', 'cat_private')
        and tablename in ('exam_attempts','users','questions','packages','attempts','receipts','audit','rate_limits','active_sessions','login_attempts')
        and rowsecurity = false
    )
  ) as all_tables_rls_enabled,
  (
    select count(*)::int = 7
    from pg_indexes
    where (schemaname = 'public' and indexname in (
      'idx_exam_attempts_user_id',
      'idx_exam_attempts_user_created',
      'idx_exam_attempts_one_in_progress',
      'idx_exam_attempts_idempotency_key'
    ))
    or (schemaname = 'cat_private' and indexname in (
      'idx_attempts_user_created',
      'idx_attempts_idempotency_key',
      'idx_login_attempts_identifier_attempted'
    ))
  ) as required_indexes_ready,
  (
    not has_schema_privilege('anon', 'cat_private', 'USAGE')
    and not has_schema_privilege('authenticated', 'cat_private', 'USAGE')
    and not has_table_privilege('authenticated', 'public.exam_attempts', 'INSERT')
    and not has_table_privilege('authenticated', 'public.exam_attempts', 'UPDATE')
    and not has_table_privilege('authenticated', 'public.exam_attempts', 'DELETE')
  ) as cat_private_isolated,
  exists(
    select 1
    from cat_private.users
    where role = 'owner' and enabled = true
  ) as owner_account_valid,
  exists(
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'cat_private'
      and p.proname = 'is_owner'
      and p.prosecdef = true
      and p.provolatile = 's'
  ) as is_owner_fn_secure,
  exists(
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'cat_private' and p.proname = 'shuffle_snapshot'
  ) as has_shuffle_fn,
  exists(
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'cat_private' and p.proname = 'check_login_lockout'
  ) as has_lockout_fn;
