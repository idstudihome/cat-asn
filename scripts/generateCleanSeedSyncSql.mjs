#!/usr/bin/env node
/**
 * Generator Migrasi SQL 21: Sinkronisasi Seed Bersih ke Live Supabase (In-Place by Code)
 *
 * Membaca seluruh 19 file seed lokal (1.407 soal unik termasuk EXTRA_ADMIN_DUAL_MODE_BANK),
 * memvalidasi 100% lulus audit mutu 6 parameter KepmenPANRB 674/2026 & 406/2026, lalu
 * menghasilkan file migrasi SQL idempoten: install/sql/21-sync-clean-seed-in-place.sql.
 *
 * Jaminan Mutlak:
 * - ZERO BROKEN SEO URL: TIDAK menghapus baris, TIDAK mengubah primary key `code`.
 * - NON-SEED AMAN 100%: Hanya UPDATE baris yang `code`-nya ada di seed lokal bersih;
 *   833+ soal unggahan .xls (TO3-*, UKOM27-*, KED27-*, dll.) TIDAK pernah disentuh.
 * - METADATA OPERASIONAL AMAN: package_code, package_codes, canonical_code, archived,
 *   stem_hash, dan created_at pada baris yang ada tetap utuh.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_SQL = path.join(ROOT, 'install/sql/21-sync-clean-seed-in-place.sql');

const BANK_SPECS = [
  { file: 'src/data/bank2027.ts', exports: ['PPPK_2027_QUESTIONS'] },
  { file: 'src/data/cat2025_2026_2027Bank.ts', exports: ['CAT_2025_2026_2027_DEEP_BANK'] },
  { file: 'src/data/cpnsKedinasanProvenanceBanks.ts', exports: ['SKD_CPNS_FR_2024_BANK', 'SKD_CPNS_PREDIKSI_2026_2027_BANK', 'KEDINASAN_FR_2024_2025_BANK', 'KEDINASAN_FR_2026_BANK'] },
  { file: 'src/data/frPrediksi2027Bank.ts', exports: ['FR_PREDIKSI_2027_BANK'] },
  { file: 'src/data/frRecallCpns2025Bank.ts', exports: ['FR_RECALL_CPNS_2025_BANK'] },
  { file: 'src/data/frRecallExpansion2027.ts', exports: ['FR_RECALL_EXPANSION_2027'] },
  { file: 'src/data/memberPracticeBanks.ts', exports: ['FR_2024_2025_PRACTICE_BANK'] },
  { file: 'src/data/pppkGuru2027PaketBBank.ts', exports: ['PPPK_GURU_2027_PAKET_B'] },
  { file: 'src/data/pppkKepmen2027Bank.ts', exports: ['PPPK_KEPMEN_2027_BANK'] },
  { file: 'src/data/pppkNakesManSosWaw2026Bank.ts', exports: ['PPPK_NAKES_MANSOSWAW_RS_PUSKESMAS_2026'] },
  { file: 'src/data/pppkUkomProvenanceBanks.ts', exports: ['PPPK_GURU_FR_2024_2026_BANK', 'PPPK_NAKES_FR_2024_2026_BANK', 'PPPK_TEKNIS_FR_2024_2026_BANK', 'UKOM_NAKES_FR_2024_2026_BANK'] },
  { file: 'src/data/skbCpnsGuru2026Bank.ts', exports: ['SKB_CPNS_GURU_2026_PAKET_A', 'SKB_CPNS_GURU_2026_PAKET_B'] },
  { file: 'src/data/skbNakesBidan2026Bank.ts', exports: ['SKB_PPPK_BIDAN_2026'] },
  { file: 'src/data/skbNakesPerawat2026Bank.ts', exports: ['SKB_PPPK_KESEHATAN_UMUM_PERAWAT_2026'] },
  { file: 'src/data/skbNakesRadiografer2026Bank.ts', exports: ['SKB_PPPK_RADIOGRAFER_2026'] },
  { file: 'src/data/skdCpnsKepmen674Bank.ts', exports: ['SKD_CPNS_KEPMEN674_PAKET_A', 'SKD_CPNS_KEPMEN674_PAKET_B'] },
  { file: 'src/data/trialBank2027.ts', exports: ['TRIAL_QUESTIONS_BY_TRACK'] },
  { file: 'src/data/dualModeBanks.ts', exports: ['EXTRA_ADMIN_DUAL_MODE_BANK'] }
];

function loadAuditedCleanSeed() {
  const specsJson = JSON.stringify(BANK_SPECS);
  const runnerScript = `
    import { createRequire } from 'node:module';
    import * as esbuild from 'esbuild';
    import path from 'node:path';
    const req = createRequire(path.join(process.cwd(), 'package.json'));
    const specs = ${specsJson};
    const entry = [
      "import fs from 'node:fs';",
      "import path from 'node:path';",
      "import { auditQuestionBankQuality } from './src/engine/questionQualityAudit';",
      "import { toServerValidatedQuestion } from './src/engine/serverQuestionSync';",
      "const all = [];",
      "const seen = new Set();",
      "const pushUnique = (item) => {",
      "  const code = String(item?.code || '').trim();",
      "  if (!code) return;",
      "  const key = code.toUpperCase();",
      "  if (seen.has(key)) return;",
      "  seen.add(key);",
      "  all.push({ ...item, code });",
      "};",
      ...specs.map((s, i) => \`import * as m\${i} from './\${s.file}';\`),
      ...specs.map((s, i) => \`{ for (const exp of \${JSON.stringify(s.exports)}) { const v = m\${i}[exp]; if (Array.isArray(v)) { for (const x of v) pushUnique(x); } else if (v && typeof v === 'object') { for (const a of Object.values(v)) { if (Array.isArray(a)) for (const x of a) pushUnique(x); } } } }\`),
      "const jsonPath = path.join(process.cwd(), 'install/bank-soal.json');",
      "if (fs.existsSync(jsonPath)) { const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8')); const arr = Array.isArray(parsed) ? parsed : (parsed.questions || []); for (const x of arr) pushUnique(x); }",
      "const audit = auditQuestionBankQuality(all, { checkSkew: true });",
      "const payloadRows = all.map(q => {",
      "  const v = toServerValidatedQuestion(q);",
      "  const cleanOptions = (v.options || []).map(o => {",
      "    const opt = { id: o.id, text: o.text, score: Number(o.score) };",
      "    if (o.reason) opt.reason = o.reason;",
      "    return opt;",
      "  });",
      "  const patch = {",
      "    code: v.code,",
      "    category: v.category,",
      "    subTrack: v.subTrack,",
      "    topic: v.topic || '',",
      "    stem: v.stem,",
      "    options: cleanOptions,",
      "    explanation: v.explanation || '',",
      "    tip: v.tip || ''",
      "  };",
      "  if (v.regulationRef) patch.regulationRef = v.regulationRef;",
      "  if (v.sourceType) patch.sourceType = v.sourceType;",
      "  if (v.visual) patch.visual = v.visual;",
      "  return patch;",
      "});",
      "process.stdout.write(JSON.stringify({ summary: audit.summary, rows: payloadRows }));"
    ].join("\\n");
    const built = await esbuild.build({
      stdin: { contents: entry, resolveDir: process.cwd(), loader: 'ts', sourcefile: '__seed_sql_entry.ts' },
      bundle: true, write: false, platform: 'node', format: 'cjs', define: { 'import.meta.env': '{}' }, logLevel: 'silent'
    });
    const mod = { exports: {} };
    new Function('require', 'module', 'exports', 'process', built.outputFiles[0].text)(req, mod, mod.exports, process);
  `;
  const raw = execFileSync(process.execPath, ['--input-type=module', '-e', runnerScript], {
    cwd: ROOT,
    maxBuffer: 128 * 1024 * 1024,
    encoding: 'utf8'
  });
  return JSON.parse(raw);
}

function sqlLiteralJsonb(obj) {
  const json = JSON.stringify(obj);
  if (!json.includes('$j21$')) {
    return `$j21$${json}$j21$::jsonb`;
  }
  return `'${json.replace(/'/g, "''")}'::jsonb`;
}

function sqlLiteralText(str) {
  return `'${String(str).replace(/'/g, "''")}'`;
}

const { summary, rows } = loadAuditedCleanSeed();

const criticalIssues =
  summary.lengthBiasCount +
  summary.absurdDistractorCount +
  summary.obsoleteRegulationCount +
  summary.obsoleteTopicCount +
  summary.clicheExplanationCount +
  summary.optionLetterRefCount +
  summary.weakTipCount +
  summary.integrityErrorCount +
  summary.duplicateCodeCount +
  (summary.strictLongestKeyPct > 10 ? 1 : 0);

if (criticalIssues > 0) {
  console.error('ABORT: Seed lokal belum bersih 100%! Summary:', JSON.stringify(summary));
  process.exit(1);
}

const BATCH_SIZE = 100;
const insertBlocks = [];
for (let i = 0; i < rows.length; i += BATCH_SIZE) {
  const slice = rows.slice(i, i + BATCH_SIZE);
  const valuesSql = slice
    .map(r => `  (${sqlLiteralText(r.code)}, ${sqlLiteralJsonb(r)})`)
    .join(',\n');
  insertBlocks.push(
    `insert into _cat_clean_seed_21 (code, payload) values\n${valuesSql}\non conflict (code) do nothing;`
  );
}

const sql = `-- ==============================================================================
-- MIGRASI 21: SINKRONISASI SEED BERSIH KE LIVE SUPABASE (IN-PLACE BY CODE)
-- File: install/sql/21-sync-clean-seed-in-place.sql
-- Dibangkitkan otomatis oleh: node scripts/generateCleanSeedSyncSql.mjs
--
-- Statistik Audit Seed Lokal (${rows.length} soal unik, 19 file sumber):
--   Length Bias: ${summary.lengthBiasCount} | Strict Longest Key: ${summary.strictLongestKeyCount} (${summary.strictLongestKeyPct}%)
--   Absurd: ${summary.absurdDistractorCount} | Regulasi Usang: ${summary.obsoleteRegulationCount} | Topik Usang 674/2026: ${summary.obsoleteTopicCount}
--   Klise: ${summary.clicheExplanationCount} | Rujukan Huruf Opsi: ${summary.optionLetterRefCount} | Tip Lemah: ${summary.weakTipCount}
--   Integritas Error: ${summary.integrityErrorCount} | Duplikat Kode: ${summary.duplicateCodeCount}
--   Distribusi Kunci: A:${summary.keyDist.A} B:${summary.keyDist.B} C:${summary.keyDist.C} D:${summary.keyDist.D} E:${summary.keyDist.E}
--
-- JAMINAN MUTLAK:
--   1. ZERO BROKEN SEO URL: TIDAK menghapus baris & TIDAK mengubah primary key \`code\`.
--   2. NON-SEED AMAN 100%: Hanya UPDATE baris \`cat_private.questions\` yang \`code\`-nya
--      ada di seed lokal bersih; seluruh soal unggahan .xls (TO3-*, UKOM27-*, KED27-*, dll.)
--      TIDAK PERNAH tersentuh.
--   3. METADATA OPERASIONAL UTUH: Kolom \`package_code\`, \`package_codes\`, \`canonical_code\`,
--      \`archived\`, \`stem_hash\`, dan \`created_at\` (serta properti operasional di \`payload\`)
--      tetap dipertahankan; hanya isi soal bersih (stem, options, topic, regulationRef,
--      explanation, tip, dan visual bila ada) yang diperbarui.
--   4. IDEMPOTEN: Aman dijalankan ulang; eksekusi ulang menghasilkan updated_rows = 0.
-- ==============================================================================

begin;

reset role;

create temp table if not exists _cat_clean_seed_21 (
  code text primary key,
  payload jsonb not null
) on commit drop;

truncate table _cat_clean_seed_21;

create temp table if not exists _cat_migration_21_stats (
  seed_rows_loaded integer not null default 0,
  updated_rows integer not null default 0
) on commit drop;

truncate table _cat_migration_21_stats;

${insertBlocks.join('\n\n')}

with transformed as (
  select
    q.code,
    q.payload as old_payload,
    (
      q.payload
      || jsonb_build_object(
        'stem', s.payload->'stem',
        'options', s.payload->'options',
        'topic', s.payload->'topic',
        'explanation', s.payload->'explanation',
        'tip', coalesce(nullif(s.payload->>'tip', ''), q.payload->>'tip'),
        'regulationRef', coalesce(nullif(s.payload->>'regulationRef', ''), q.payload->>'regulationRef')
      )
      || case
        when s.payload ? 'visual' then jsonb_build_object('visual', s.payload->'visual')
        else '{}'::jsonb
      end
    ) as new_payload
  from cat_private.questions q
  join _cat_clean_seed_21 s
    on upper(q.code) = upper(s.code)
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
insert into _cat_migration_21_stats (seed_rows_loaded, updated_rows)
select
  (select count(*)::int from _cat_clean_seed_21),
  (select count(*)::int from applied);

select
  coalesce((select seed_rows_loaded from _cat_migration_21_stats limit 1), 0) as seed_rows_loaded,
  coalesce((select updated_rows from _cat_migration_21_stats limit 1), 0) as updated_rows,
  (select count(*)::int
     from cat_private.questions q
     join _cat_clean_seed_21 s on upper(q.code) = upper(s.code)
  ) as matched_seed_rows_in_live,
  (select count(*)::int
     from cat_private.questions q
    where not exists (
      select 1 from _cat_clean_seed_21 s where upper(s.code) = upper(q.code)
    )
  ) as non_seed_untouched_rows,
  (select count(*)::int from cat_private.questions where not coalesce(archived, false)) as active_questions_total;

commit;
`;

fs.writeFileSync(OUT_SQL, sql, 'utf8');
console.log(
  `Berhasil menulis ${path.relative(ROOT, OUT_SQL)} (${rows.length} soal bersih, ${insertBlocks.length} batch, ${(Buffer.byteLength(sql) / 1024).toFixed(1)} KB)`
);
