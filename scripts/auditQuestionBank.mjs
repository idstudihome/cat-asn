#!/usr/bin/env node
/**
 * Psychometric Question Bank Auditor (Shared 6-Parameter Engine)
 * Uses src/engine/questionQualityAudit.ts so CLI and Admin Live Audit stay 100% consistent.
 *
 * Usage:
 *   node scripts/auditQuestionBank.mjs
 *   node scripts/auditQuestionBank.mjs --file=frPrediksi2027Bank.ts
 *   node scripts/auditQuestionBank.mjs --json
 *   node scripts/auditQuestionBank.mjs --no-fail
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const jsonMode = args.includes('--json');
const fileArg = args.find(a => a.startsWith('--file='));
const targetFile = fileArg ? fileArg.slice('--file='.length).trim() : null;
const noFail = args.includes('--no-fail');
const saveBaseline = args.includes('--save-before');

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
  { file: 'src/data/dualModeBanks.ts', exports: ['EXTRA_ADMIN_DUAL_MODE_BANK'] },
  { file: 'install/bank-soal.json', isJson: true }
];

function runSharedAudit() {
  const tsSpecs = BANK_SPECS.filter(s => !s.isJson);
  const specsJson = JSON.stringify(tsSpecs);
  const filterJson = JSON.stringify(targetFile);
  const runnerScript = `
    import { createRequire } from 'node:module';
    import fs from 'node:fs';
    import path from 'node:path';
    import * as esbuild from 'esbuild';
    const req = createRequire(path.join(process.cwd(), 'package.json'));
    const specs = ${specsJson};
    const targetFile = ${filterJson};
    const entry = [
      "import { auditQuestionBankQuality } from './src/engine/questionQualityAudit';",
      "import fs from 'node:fs';",
      "import path from 'node:path';",
      "const entries = [];",
      "const targetFile = ${filterJson};",
      ...specs.map((s, i) => \`import * as m\${i} from './\${s.file}';\`),
      ...specs.map((s, i) => \`{ const q = []; for (const exp of \${JSON.stringify(s.exports)}) { const v = m\${i}[exp]; if (Array.isArray(v)) { for (const x of v) q.push({ ...x }); } else if (v && typeof v === 'object') { for (const a of Object.values(v)) { if (Array.isArray(a)) { for (const x of a) q.push({ ...x }); } } } } entries.push({ file: \${JSON.stringify(s.file)}, questions: q }); }\`),
      "const jsonPath = path.join(process.cwd(), 'install/bank-soal.json');",
      "if (fs.existsSync(jsonPath)) { const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8')); const arr = Array.isArray(parsed) ? parsed : (parsed.questions || []); entries.push({ file: 'install/bank-soal.json', questions: arr }); }",
      "const selected = entries.filter(e => targetFile ? (e.file.endsWith(targetFile) || path.basename(e.file) === targetFile) : true);",
      "const reports = selected.map(e => { const res = auditQuestionBankQuality(e.questions, { sourceHint: e.file, checkSkew: true }); return { file: e.file, ...res }; });",
      "process.stdout.write(JSON.stringify(reports));"
    ].join("\\n");
    const built = await esbuild.build({
      stdin: { contents: entry, resolveDir: process.cwd(), loader: 'ts', sourcefile: '__audit_entry.ts' },
      bundle: true,
      write: false,
      platform: 'node',
      format: 'cjs',
      define: { 'import.meta.env': '{}' },
      logLevel: 'silent'
    });
    const code = built.outputFiles[0].text;
    const fn = new Function('require', 'module', 'exports', 'process', code);
    const mod = { exports: {} };
    fn(req, mod, mod.exports, process);
  `;
  const raw = execFileSync(
    process.execPath,
    ['--input-type=module', '-e', runnerScript],
    {
      cwd: ROOT,
      maxBuffer: 128 * 1024 * 1024,
      encoding: 'utf8'
    }
  );
  return JSON.parse(raw);
}

const fileResults = runSharedAudit();
if (fileResults.length === 0) {
  console.error(`Tidak ada file bank soal yang cocok dengan: ${targetFile}`);
  process.exit(2);
}

const summary = {
  totalFiles: fileResults.length,
  totalQuestions: fileResults.reduce((a, r) => a + r.summary.totalQuestions, 0),
  totalProse: fileResults.reduce((a, r) => a + r.summary.proseQuestions, 0),
  totalStrictLongestKey: fileResults.reduce((a, r) => a + r.summary.strictLongestKeyCount, 0),
  strictLongestKeyPct: 0,
  totalLengthBias: fileResults.reduce((a, r) => a + r.summary.lengthBiasCount, 0),
  totalAbsurd: fileResults.reduce((a, r) => a + r.summary.absurdDistractorCount, 0),
  totalObsoleteReg: fileResults.reduce((a, r) => a + r.summary.obsoleteRegulationCount, 0),
  totalObsoleteTopic: fileResults.reduce((a, r) => a + r.summary.obsoleteTopicCount, 0),
  totalCliche: fileResults.reduce((a, r) => a + r.summary.clicheExplanationCount, 0),
  totalOptionRef: fileResults.reduce((a, r) => a + r.summary.optionLetterRefCount, 0),
  totalWeakTip: fileResults.reduce((a, r) => a + r.summary.weakTipCount, 0),
  totalIntegrity: fileResults.reduce((a, r) => a + r.summary.integrityErrorCount, 0),
  totalDupCodes: fileResults.reduce((a, r) => a + r.summary.duplicateCodeCount, 0),
  totalDupStems: fileResults.reduce((a, r) => a + r.summary.duplicateStemCount, 0),
  keyDist: fileResults.reduce(
    (acc, r) => {
      for (const k of Object.keys(acc)) acc[k] += r.summary.keyDist[k];
      return acc;
    },
    { A: 0, B: 0, C: 0, D: 0, E: 0 }
  )
};
summary.strictLongestKeyPct =
  summary.totalProse > 0
    ? Number(((summary.totalStrictLongestKey / summary.totalProse) * 100).toFixed(1))
    : 0;

if (saveBaseline) {
  fs.writeFileSync(
    path.join(ROOT, 'scripts/audit-baseline-v2-before.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), summary, files: fileResults.map(r => ({ file: r.file, summary: r.summary, problematic: r.reports.filter(x => x.needsReview).map(x => ({ code: x.code, ratio: x.lengthRatio, strictLongest: x.isStrictLongestKey, issues: x.issues.map(i => `${i.code}:${i.message}`) })) })) }, null, 2)
  );
}

if (jsonMode) {
  console.log(JSON.stringify({
    summary,
    files: fileResults.map(r => ({
      file: r.file,
      summary: r.summary,
      sampleIssues: r.reports.filter(x => x.needsReview).slice(0, 10).map(x => ({
        code: x.code,
        ratio: x.lengthRatio,
        bestWords: x.bestWords,
        avgDist: x.avgDistractorWords,
        maxDist: x.maxDistractorWords,
        issues: x.issues.map(i => i.code)
      }))
    }))
  }, null, 2));
} else {
  console.log('=== AUDIT PSIKOMETRI ULTRA-KETAT 6 PARAMETER (CAT BKN 2026/2027) ===');
  console.log(`Total file: ${summary.totalFiles} | Total soal: ${summary.totalQuestions} | Soal kalimat (>=5 kata): ${summary.totalProse}`);
  console.log(`STRICT_LONGEST_KEY (+2 kata): ${summary.strictLongestKeyPct}% (${summary.totalStrictLongestKey}/${summary.totalProse}) [batas <= 10%]`);
  console.log(`Distribusi kunci: ${Object.entries(summary.keyDist).map(([k, v]) => `${k}:${v}`).join(' ')}`);
  console.log(`Pelanggaran -> LB:${summary.totalLengthBias} | Absurd:${summary.totalAbsurd} | RegUsang:${summary.totalObsoleteReg} | TopikUsang:${summary.totalObsoleteTopic} | Klise:${summary.totalCliche} | RefHuruf:${summary.totalOptionRef} | TipLemah:${summary.totalWeakTip} | Int:${summary.totalIntegrity} | DupC:${summary.totalDupCodes} | DupS:${summary.totalDupStems}`);
  console.log('--------------------------------------------------------------------------------------------------------------------------------');
  for (const r of fileResults) {
    const s = r.summary;
    console.log(
      `${r.file.padEnd(40)} | N=${String(s.totalQuestions).padStart(3)} | P=${String(s.proseQuestions).padStart(3)} | SLK=${String(s.strictLongestKeyPct).padStart(4)}% | LB=${String(s.lengthBiasCount).padStart(3)} | Abs=${String(s.absurdDistractorCount).padStart(2)} | Reg=${String(s.obsoleteRegulationCount).padStart(2)} | Top=${String(s.obsoleteTopicCount).padStart(2)} | Kls=${String(s.clicheExplanationCount).padStart(3)} | Ref=${String(s.optionLetterRefCount).padStart(3)} | Tip=${String(s.weakTipCount).padStart(3)} | Int=${String(s.integrityErrorCount).padStart(2)} | DC=${s.duplicateCodeCount} | DS=${s.duplicateStemCount}${s.keySkew.length ? ` | SKEW[${s.keySkew.join(',')}]` : ''}`
    );
  }
  if (targetFile) {
    const probs = fileResults[0].reports.filter(x => x.needsReview);
    console.log(`\nDETAIL MASALAH (${probs.length} soal):`);
    for (const p of probs.slice(0, 60)) {
      console.log(`- ${p.code} (r=${p.lengthRatio}x, ${p.bestWords} vs avg ${p.avgDistractorWords} / max ${p.maxDistractorWords}): ${p.issues.map(i => `${i.code}[${i.message}]`).join(' | ')}`);
    }
  }
}

const criticalFailures =
  summary.totalLengthBias +
  summary.totalAbsurd +
  summary.totalObsoleteReg +
  summary.totalObsoleteTopic +
  summary.totalCliche +
  summary.totalOptionRef +
  summary.totalWeakTip +
  summary.totalIntegrity +
  summary.totalDupCodes +
  (summary.strictLongestKeyPct > 10 ? 1 : 0);

if (!targetFile) {
  fs.writeFileSync(
    path.join(ROOT, 'scripts/audit-progress.json'),
    JSON.stringify({ updatedAt: new Date().toISOString(), summary, allClean: criticalFailures === 0 }, null, 2)
  );
}

if (criticalFailures > 0 && !noFail) {
  process.exit(1);
}
