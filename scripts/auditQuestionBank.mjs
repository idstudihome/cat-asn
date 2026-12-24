#!/usr/bin/env node
/**
 * Psychometric Question Bank Auditor (CAT BKN FR 2024–2026 & KepmenPANRB 674/2026)
 * Usage:
 *   node scripts/auditQuestionBank.mjs
 *   node scripts/auditQuestionBank.mjs --file=frPrediksi2027Bank.ts
 *   node scripts/auditQuestionBank.mjs --json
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
const strictMode = args.includes('--strict');

const CLICHE_PATTERNS = [
  /berdasarkan soal di atas/i,
  /dari uraian tersebut/i,
  /maka jawaban yang paling tepat adalah/i,
  /oleh karena itu,\s*dapat disimpulkan/i,
  /sebagai seorang asn yang profesional kita harus/i,
  /mari kita analisis satu per satu/i,
  /dari pernyataan di atas/i,
  /berdasarkan uraian di atas/i,
  /sebagai asn yang profesional,\s*kita/i,
  /dengan demikian,\s*jawaban yang (paling )?tepat adalah/i,
  /jadi,\s*jawaban yang (paling )?tepat adalah/i,
  /dapat disimpulkan bahwa jawaban/i
];

const OBSOLETE_FIGURAL_PATTERNS = [
  {
    label: 'ketidaksamaan_gambar_usang',
    re: /\bketidaksamaan\s*(gambar|pola|figural)?\b|\bfigural\s+ketidaksamaan\b|\bgambar\s+yang\s+berbeda\b|\bodd[\s-]one[\s-]out\b|\btidak\s+sama\s+dengan\s+keempat\s+gambar\b|\b4\s+rotasi\s+identik\b/i
  }
];

const OBSOLETE_VERBAL_ANALOGY_RE = /\banalogi\b|\bpadanan\s+kata\b|\bhubungan\s+kata\b|\bhubungan\s+makna\s+yang\s+paling\s+setara\b|\bhubungan\s+objek\s+pada\s+kalimat\b|\bantonim\b|\bsinonim\b|\blawan\s+kata\b|\bmakna\s+kontekstual\b|\b[A-Z]{3,}\s*:\s*[A-Z]{3,}\s*(=|:)\s*[A-Z]{3,}/i;
const FIGURAL_INDICATOR_RE = /\bfigural\b|\bmatriks\b|\bserial\b|\brotasi\b|\bpencerminan\b|\bgeometri\b|\bgambar\b/i;

const FALSE_CLAIM_PATTERNS = [
  /\b(soal asli verbatim|verbatim resmi bkn|naskah asli rahasia bkn|100%\s*soal asli bkn|bocoran resmi bkn)\b/i,
  /\bfr\s+skd\s+cpns\s+2026\s+(yang\s+)?(sudah\s+keluar|telah\s+terbit|resmi\s+terkini|bocor)\b/i
];

const VALID_SOURCE_TYPES = new Set([
  'VERIFIED_FR_IMPORT',
  'FR_PATTERN_RECONSTRUCTION',
  'OFFICIAL_BLUEPRINT_2026_2027'
]);
const VALID_EXAM_YEARS = new Set(['2024', '2025', '2026', '2026/2027']);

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
  { file: 'install/bank-soal.json', isJson: true }
];

function loadAllBanks() {
  const tsSpecs = BANK_SPECS.filter(s => !s.isJson);
  const specsJson = JSON.stringify(tsSpecs);
  const runnerScript = `
    import { createRequire } from 'node:module';
    import path from 'node:path';
    import * as esbuild from 'esbuild';
    const req = createRequire(path.join(process.cwd(), 'package.json'));
    const specs = ${specsJson};
    const entry = [
      "const out = [];",
      ...specs.map((s, i) => \`import * as m\${i} from './\${s.file}';\`),
      ...specs.map((s, i) => \`{ const q = []; for (const exp of \${JSON.stringify(s.exports)}) { const v = m\${i}[exp]; if (Array.isArray(v)) { for (const x of v) q.push({ ...x, __export: exp }); } else if (v && typeof v === 'object') { for (const [k, a] of Object.entries(v)) { if (Array.isArray(a)) { for (const x of a) q.push({ ...x, __export: exp + '.' + k }); } } } } out.push({ file: \${JSON.stringify(s.file)}, questions: q }); }\`),
      "process.stdout.write(JSON.stringify(out));"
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
  const loaded = JSON.parse(raw);
  for (const s of BANK_SPECS.filter(x => x.isJson)) {
    const jsonPath = path.join(ROOT, s.file);
    if (fs.existsSync(jsonPath)) {
      const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      const arr = Array.isArray(parsed) ? parsed : (parsed.questions || []);
      loaded.push({
        file: s.file,
        questions: arr.map(x => ({ ...x, __export: 'default' }))
      });
    }
  }
  return loaded;
}

function countWords(text) {
  const clean = String(text || '').trim();
  if (!clean) return 0;
  return clean.split(/\s+/).filter(Boolean).length;
}

function isProseQuestion(q) {
  if (!Array.isArray(q.options) || q.options.length === 0) return false;
  const wordCounts = q.options.map(o => countWords(o.text));
  const avgWords = wordCounts.reduce((a, b) => a + b, 0) / wordCounts.length;
  // Numeric / short formula / single-word figure tokens are NOT prose sentence options
  if (avgWords < 3.5) return false;
  return true;
}

function isSkdCpnsOrKedinasan(q) {
  const code = String(q.code || '').toUpperCase();
  const cat = String(q.category || '').toUpperCase();
  const sub = String(q.subTrack || '').toUpperCase();
  const exp = String(q.__export || '').toUpperCase();
  const isSkdCat = cat === 'TWK' || cat === 'TIU' || cat === 'TKP';
  return (
    isSkdCat ||
    sub.includes('TWK') ||
    sub.includes('TIU') ||
    sub.includes('TKP') ||
    exp.includes('SKD') ||
    exp.includes('CPNS') ||
    exp.includes('KEDINASAN') ||
    code.startsWith('SKD') ||
    code.startsWith('TWK') ||
    code.startsWith('TIU') ||
    code.startsWith('TKP')
  );
}

function auditFile(entry) {
  const { file, questions } = entry;
  const issues = {
    lengthBias: [],
    cliche: [],
    obsolete: [],
    integrity: [],
    duplicateCodes: [],
    duplicateStems: []
  };
  const keyDist = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let proseCount = 0;
  let longestKeyCount = 0;
  const seenCodes = new Map();
  const seenStems = new Map();

  for (const q of questions) {
    const id = q.code || q.id || '(no-code)';
    const opts = Array.isArray(q.options) ? q.options : [];
    const stemNorm = String(q.stem || '').trim().replace(/\s+/g, ' ').toLowerCase();

    // 1. Integrity checks
    if (!q.stem || stemNorm.length < 10) {
      issues.integrity.push({ id, reason: 'stem_too_short_or_missing' });
    }
    if (opts.length < 4 || opts.length > 5) {
      issues.integrity.push({ id, reason: `invalid_option_count:${opts.length}` });
    }
    const scores = opts.map(o => Number(o.score ?? 0));
    const maxScore = scores.length > 0 ? Math.max(...scores) : 0;
    const minScore = scores.length > 0 ? Math.min(...scores) : 0;
    if (maxScore <= 0) {
      issues.integrity.push({ id, reason: 'no_positive_score_key' });
    }

    const cat = String(q.category || '').toUpperCase();
    const sub = String(q.subTrack || '').toUpperCase();
    const examTrack = String(q.examTrack || '').toUpperCase();
    const uniqueScores = new Set(scores);
    const isPppkTrack =
      examTrack === 'PPPK' ||
      examTrack === 'NON_GURU_ASN' ||
      ['MANAJERIAL', 'SOSIOKULTURAL', 'WAWANCARA', 'TEKNIS', 'PPPK_KE_ASN', 'NON_GURU_ASN'].includes(sub) ||
      String(q.testTrack || '').toUpperCase().startsWith('PPPK') ||
      String(q.code || '').toUpperCase().includes('PPPK');
    const isPppkGraded4 =
      isPppkTrack && opts.length === 4 && uniqueScores.size === 4 && maxScore === 4 && minScore === 1;
    const isGraded5 =
      !isPppkGraded4 && (opts.length === 5 && uniqueScores.size === 5 && maxScore === 5 && minScore === 1);
    const isSkdTkp = cat === 'TKP' && !isPppkTrack;
    if (isSkdTkp && (opts.length !== 5 || uniqueScores.size !== 5 || maxScore !== 5 || minScore !== 1)) {
      issues.integrity.push({ id, reason: `tkp_weights_invalid:${scores.join(',')}` });
    }
    if (isPppkTrack && cat === 'TKP' && !isPppkGraded4 && !isGraded5) {
      issues.integrity.push({ id, reason: `pppk_graded_weights_invalid:${scores.join(',')}` });
    }
    if (!isGraded5 && !isPppkGraded4 && maxScore === 5 && scores.filter(s => s === 5).length > 1) {
      issues.integrity.push({ id, reason: `multiple_top_keys:${scores.join(',')}` });
    }

    // Key letter distribution
    const bestIdx = scores.findIndex(s => s === maxScore);
    const bestOpt = opts[bestIdx];
    const letter = bestOpt?.id && keyDist[bestOpt.id] !== undefined
      ? bestOpt.id
      : ['A', 'B', 'C', 'D', 'E'][bestIdx];
    if (letter && keyDist[letter] !== undefined) keyDist[letter] += 1;

    // Duplicate detection
    if (seenCodes.has(id)) {
      issues.duplicateCodes.push({ id, firstExport: seenCodes.get(id), dupExport: q.__export });
    } else {
      seenCodes.set(id, q.__export);
    }
    if (stemNorm.length >= 20) {
      if (seenStems.has(stemNorm)) {
        issues.duplicateStems.push({ id, matches: seenStems.get(stemNorm) });
      } else {
        seenStems.set(stemNorm, id);
      }
    }

    // 2. Length bias (word count ratio of highest-scoring option vs avg distractors)
    if (isProseQuestion(q) && opts.length >= 4 && bestIdx >= 0) {
      proseCount += 1;
      const wordCounts = opts.map(o => countWords(o.text));
      const bestWords = wordCounts[bestIdx];
      const distractors = wordCounts.filter((_, i) => i !== bestIdx);
      const avgDist = distractors.reduce((a, b) => a + b, 0) / distractors.length;
      const maxOther = Math.max(...distractors);
      if (bestWords > maxOther) longestKeyCount += 1;

      const ratio = avgDist > 0 ? bestWords / avgDist : 1;
      const maxR = strictMode ? 1.15 : 1.18;
      const minR = strictMode ? 0.85 : 0.82;
      if (ratio > maxR || ratio < minR) {
        issues.lengthBias.push({
          id,
          bestWords,
          avgDist: Number(avgDist.toFixed(1)),
          ratio: Number(ratio.toFixed(2)),
          bestIsLongest: bestWords > maxOther
        });
      }
    }

    // 3. Cliché explanations
    const expText = String(q.explanation || '');
    const matchedCliches = CLICHE_PATTERNS.filter(re => re.test(expText)).map(re => re.source);
    if (matchedCliches.length > 0) {
      issues.cliche.push({ id, count: matchedCliches.length, first: matchedCliches[0] });
    }

    // 4. Obsolete KepmenPANRB 674/2026 topics in CPNS/Kedinasan TIU
    if (isSkdCpnsOrKedinasan(q) && cat === 'TIU') {
      const topicBlob = `${q.topic || ''} ${q.subtopic || ''} ${q.regulationRef || ''}`;
      const stemBlob = `${q.stem || ''}`;
      const isFigural = FIGURAL_INDICATOR_RE.test(topicBlob) || Boolean(q.visual);
      if (isFigural) {
        for (const pat of OBSOLETE_FIGURAL_PATTERNS) {
          if (pat.re.test(`${topicBlob} ${stemBlob}`)) {
            issues.obsolete.push({ id, label: pat.label, subtopic: q.topic || q.subtopic || '' });
          }
        }
      } else {
        if (OBSOLETE_VERBAL_ANALOGY_RE.test(`${topicBlob} ${stemBlob}`)) {
          issues.obsolete.push({ id, label: 'analogi_verbal_usang', subtopic: q.topic || q.subtopic || '' });
        }
      }
    }

    // 5. Anti-hallucination & provenance metadata checks
    const claimBlob = `${q.topic || ''} ${q.regulationRef || ''} ${q.stem || ''} ${q.explanation || ''} ${q.verifiedSourceNote || ''}`;
    if (FALSE_CLAIM_PATTERNS.some(re => re.test(claimBlob))) {
      issues.integrity.push({ id, reason: 'false_claim_detected' });
    }
    if (q.sourceType !== undefined && !VALID_SOURCE_TYPES.has(String(q.sourceType))) {
      issues.integrity.push({ id, reason: `invalid_sourceType:${q.sourceType}` });
    }
    if (q.examYear !== undefined && !VALID_EXAM_YEARS.has(String(q.examYear))) {
      issues.integrity.push({ id, reason: `invalid_examYear:${q.examYear}` });
    }
    if (q.sourceType === 'VERIFIED_FR_IMPORT' && !String(q.verifiedSourceNote || '').trim()) {
      issues.integrity.push({ id, reason: 'verified_fr_missing_source_note' });
    }
  }

  const longestPct = proseCount > 0 ? Number(((longestKeyCount / proseCount) * 100).toFixed(1)) : 0;
  const keyTotal = Object.values(keyDist).reduce((a, b) => a + b, 0);
  const keySkew = Object.entries(keyDist)
    .filter(([, v]) => keyTotal >= 20 && (v / keyTotal) * 100 > 30)
    .map(([k, v]) => `${k}:${((v / keyTotal) * 100).toFixed(1)}%`);

  return {
    file,
    total: questions.length,
    proseCount,
    longestKeyCount,
    longestKeyPct: longestPct,
    keyDist,
    keySkew,
    counts: {
      lengthBias: issues.lengthBias.length,
      cliche: issues.cliche.length,
      obsolete: issues.obsolete.length,
      integrity: issues.integrity.length,
      duplicateCodes: issues.duplicateCodes.length,
      duplicateStems: issues.duplicateStems.length
    },
    issues
  };
}

const allEntries = loadAllBanks().filter(e =>
  targetFile ? e.file.endsWith(targetFile) || path.basename(e.file) === targetFile : true
);

if (allEntries.length === 0) {
  console.error(`Tidak ada file bank soal yang cocok dengan: ${targetFile}`);
  process.exit(2);
}

const reports = allEntries.map(auditFile);

const summary = {
  totalFiles: reports.length,
  totalQuestions: reports.reduce((a, r) => a + r.total, 0),
  totalProse: reports.reduce((a, r) => a + r.proseCount, 0),
  totalLongestKey: reports.reduce((a, r) => a + r.longestKeyCount, 0),
  aggregateLongestKeyPct: 0,
  totalLengthBias: reports.reduce((a, r) => a + r.counts.lengthBias, 0),
  totalCliche: reports.reduce((a, r) => a + r.counts.cliche, 0),
  totalObsolete: reports.reduce((a, r) => a + r.counts.obsolete, 0),
  totalIntegrity: reports.reduce((a, r) => a + r.counts.integrity, 0),
  totalDupCodes: reports.reduce((a, r) => a + r.counts.duplicateCodes, 0),
  totalDupStems: reports.reduce((a, r) => a + r.counts.duplicateStems, 0),
  keyDist: reports.reduce(
    (acc, r) => {
      for (const k of Object.keys(acc)) acc[k] += r.keyDist[k];
      return acc;
    },
    { A: 0, B: 0, C: 0, D: 0, E: 0 }
  )
};
summary.aggregateLongestKeyPct =
  summary.totalProse > 0
    ? Number(((summary.totalLongestKey / summary.totalProse) * 100).toFixed(1))
    : 0;

if (jsonMode) {
  fs.writeFileSync(
    path.join(ROOT, 'scripts/audit-baseline.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), summary, reports }, null, 2)
  );
  console.log(JSON.stringify({ summary, files: reports.map(r => ({ file: r.file, total: r.total, prose: r.proseCount, longestPct: r.longestKeyPct, counts: r.counts, keySkew: r.keySkew })) }, null, 2));
} else {
  console.log('=== AUDIT BANK SOAL CAT BKN ===');
  console.log(`Total file: ${summary.totalFiles} | Total soal: ${summary.totalQuestions} | Soal kalimat: ${summary.totalProse}`);
  console.log(`Kunci = opsi terpanjang: ${summary.aggregateLongestKeyPct}% (${summary.totalLongestKey}/${summary.totalProse}) [batas <= 25%]`);
  console.log(`Distribusi kunci: ${Object.entries(summary.keyDist).map(([k, v]) => `${k}:${v}`).join(' ')}`);
  console.log(`Pelanggaran -> LengthBias:${summary.totalLengthBias} | Klise:${summary.totalCliche} | Usang:${summary.totalObsolete} | Integritas:${summary.totalIntegrity} | DupKode:${summary.totalDupCodes} | DupStem:${summary.totalDupStems}`);
  console.log('------------------------------------------------------------------------------------------------');
  for (const r of reports) {
    console.log(
      `${r.file.padEnd(42)} | N=${String(r.total).padStart(4)} | Prose=${String(r.proseCount).padStart(4)} | LongKey=${String(r.longestKeyPct).padStart(5)}% | LB=${String(r.counts.lengthBias).padStart(4)} | Klise=${String(r.counts.cliche).padStart(3)} | Usang=${String(r.counts.obsolete).padStart(2)} | Int=${String(r.counts.integrity).padStart(2)} | DupC=${String(r.counts.duplicateCodes).padStart(2)} | DupS=${String(r.counts.duplicateStems).padStart(2)}${r.keySkew.length ? ` | SKEW[${r.keySkew.join(',')}]` : ''}`
    );
  }
  if (targetFile) {
    const r = reports[0];
    if (r.issues.obsolete.length) console.log('\nUSANG:', JSON.stringify(r.issues.obsolete.slice(0, 30)));
    if (r.issues.cliche.length) console.log('\nKLISE:', JSON.stringify(r.issues.cliche.slice(0, 30)));
    if (r.issues.integrity.length) console.log('\nINTEGRITAS:', JSON.stringify(r.issues.integrity.slice(0, 30)));
    if (r.issues.lengthBias.length) console.log('\nLENGTH BIAS (top 30):', JSON.stringify(r.issues.lengthBias.slice(0, 30)));
  }
}

const criticalFailures =
  summary.totalLengthBias +
  summary.totalCliche +
  summary.totalObsolete +
  summary.totalIntegrity +
  summary.totalDupCodes +
  (summary.aggregateLongestKeyPct > 25 ? 1 : 0);

if (!targetFile) {
  fs.writeFileSync(
    path.join(ROOT, 'scripts/audit-progress.json'),
    JSON.stringify(
      {
        updatedAt: new Date().toISOString(),
        summary,
        allClean: criticalFailures === 0
      },
      null,
      2
    )
  );
}

if (criticalFailures > 0 && !args.includes('--no-fail')) {
  process.exit(1);
}
