import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { describe, it, expect, beforeEach } from 'vitest';
import {
  CPNS_FORMATION_RULES,
  PPPK_OFFICIAL_BLUEPRINT,
  buildOfficialPppk145Questions,
  evaluateCpnsPassingGrade,
  getCpnsDurationSeconds,
  getQuestionMaxScore,
  isGraduatedQuestion
} from '../src/engine/bknCompliance2027';
import {
  PPPK_2027_QUESTIONS,
  SKD_CPNS_2027_QUESTIONS
} from '../src/data/bank2027';
import {
  advanceLocalAttemptBlock,
  finalizeLocalAttempt,
  saveLocalAnswer,
  startLocalAttempt
} from '../src/engine/localCatStorage';

const SQL_SCHEMA = readFileSync('install/01-database.sql', 'utf8');
const SQL_SEED = readFileSync('install/02-seed.sql', 'utf8');

function installMockLocalStorage() {
  const store = new Map<string, string>();
  const localStorageMock = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => {
      store.set(k, String(v));
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => {
      store.clear();
    },
    get length() {
      return store.size;
    },
    key: (i: number) => Array.from(store.keys())[i] ?? null
  };
  (globalThis as any).window = { localStorage: localStorageMock };
  (globalThis as any).localStorage = localStorageMock;
}

describe('CAT BKN 2025-2027 Compliance — SKD CPNS 4 Formasi & Disabilitas Netra 130m', () => {
  beforeEach(() => {
    installMockLocalStorage();
  });

  it('enforces exact SKD CPNS 110 soal structure and max score 550', () => {
    expect(SKD_CPNS_2027_QUESTIONS).toHaveLength(110);
    const twk = SKD_CPNS_2027_QUESTIONS.filter(q => q.category === 'TWK');
    const tiu = SKD_CPNS_2027_QUESTIONS.filter(q => q.category === 'TIU');
    const tkp = SKD_CPNS_2027_QUESTIONS.filter(q => q.category === 'TKP');
    expect(twk).toHaveLength(30);
    expect(tiu).toHaveLength(35);
    expect(tkp).toHaveLength(45);
    const totalMax = SKD_CPNS_2027_QUESTIONS.reduce(
      (sum, q) => sum + getQuestionMaxScore(q),
      0
    );
    expect(totalMax).toBe(550);
  });

  it('evaluates all 4 official CPNS formation passing grades with exact boundary checks', () => {
    // 1. UMUM: TWK >= 65, TIU >= 80, TKP >= 166
    expect(evaluateCpnsPassingGrade({ TWK: 65, TIU: 80, TKP: 166 }, 'UMUM').passed).toBe(true);
    expect(evaluateCpnsPassingGrade({ TWK: 60, TIU: 150, TKP: 200 }, 'UMUM').passed).toBe(false);
    expect(evaluateCpnsPassingGrade({ TWK: 100, TIU: 75, TKP: 200 }, 'UMUM').passed).toBe(false);
    expect(evaluateCpnsPassingGrade({ TWK: 100, TIU: 100, TKP: 165 }, 'UMUM').passed).toBe(false);

    // 2. CUMLAUDE_DIASPORA: Kumulatif >= 311 & TIU >= 85 (no individual TWK/TKP cutoff)
    expect(
      evaluateCpnsPassingGrade({ TWK: 55, TIU: 85, TKP: 171 }, 'CUMLAUDE_DIASPORA').passed
    ).toBe(true);
    expect(
      evaluateCpnsPassingGrade({ TWK: 100, TIU: 80, TKP: 170 }, 'CUMLAUDE_DIASPORA').passed
    ).toBe(false);
    expect(
      evaluateCpnsPassingGrade({ TWK: 50, TIU: 90, TKP: 170 }, 'CUMLAUDE_DIASPORA').passed
    ).toBe(false);

    // 3. DISABILITAS_PAPUA: Kumulatif >= 286 & TIU >= 60
    expect(
      evaluateCpnsPassingGrade({ TWK: 50, TIU: 60, TKP: 176 }, 'DISABILITAS_PAPUA').passed
    ).toBe(true);
    expect(
      evaluateCpnsPassingGrade({ TWK: 50, TIU: 55, TKP: 200 }, 'DISABILITAS_PAPUA').passed
    ).toBe(false);
    expect(
      evaluateCpnsPassingGrade({ TWK: 50, TIU: 65, TKP: 170 }, 'DISABILITAS_PAPUA').passed
    ).toBe(false);

    // 4. DISABILITAS_NETRA: 130 minutes (7800s) + Kumulatif >= 286 & TIU >= 60
    expect(CPNS_FORMATION_RULES.DISABILITAS_NETRA.durationSeconds).toBe(7800);
    expect(getCpnsDurationSeconds('DISABILITAS_NETRA', 6000)).toBe(7800);
    expect(getCpnsDurationSeconds('UMUM', 6000)).toBe(6000);
    expect(
      evaluateCpnsPassingGrade({ TWK: 45, TIU: 60, TKP: 181 }, 'DISABILITAS_NETRA').passed
    ).toBe(true);
  });

  it('starts Disabilitas Netra local SKD attempt with 130 minutes (7800s) duration', () => {
    const attempt = startLocalAttempt('simulasi-110', {
      cpnsFormation: 'DISABILITAS_NETRA'
    });
    const durationSec = Math.round(
      (Date.parse(attempt.expires_at) - Date.parse(attempt.started_at)) / 1000
    );
    expect(durationSec).toBe(7800);
    expect(attempt.cpns_formation).toBe('DISABILITAS_NETRA');
  });
});

describe('CAT BKN 2025-2027 Compliance — PPPK 145 Soal, Maks 670, Skala 1–4, 2 Blok Terkunci & Ranking', () => {
  beforeEach(() => {
    installMockLocalStorage();
  });

  it('constructs exact 145-question PPPK blueprint with 670 maximum score and 4-option 1-4 ManSos/Wawancara', () => {
    const qsBinary = buildOfficialPppk145Questions(
      PPPK_2027_QUESTIONS,
      SKD_CPNS_2027_QUESTIONS,
      'BINARY_5_0'
    );
    expect(qsBinary).toHaveLength(PPPK_OFFICIAL_BLUEPRINT.totalQuestions);

    const teknis = qsBinary.filter(q => q.subTrack === 'TEKNIS');
    const manajerial = qsBinary.filter(q => q.subTrack === 'MANAJERIAL');
    const sosiokultural = qsBinary.filter(q => q.subTrack === 'SOSIOKULTURAL');
    const wawancara = qsBinary.filter(q => q.subTrack === 'WAWANCARA');

    expect(teknis).toHaveLength(90);
    expect(manajerial).toHaveLength(25);
    expect(sosiokultural).toHaveLength(20);
    expect(wawancara).toHaveLength(10);

    // Teknis Umum/Nakes/Non-Guru: binary +5/0
    for (const q of teknis) {
      expect(getQuestionMaxScore(q)).toBe(5);
      expect(isGraduatedQuestion(q)).toBe(false);
      const scores = q.options.map(o => o.score);
      expect(scores.filter(s => s === 5)).toHaveLength(1);
      expect(scores.every(s => s === 0 || s === 5)).toBe(true);
    }

    // Manajerial, Sosiokultural, Wawancara: strictly 4 options (A-D) scored 1..4
    for (const q of [...manajerial, ...sosiokultural, ...wawancara]) {
      expect(q.options).toHaveLength(4);
      expect(q.options.map(o => o.id)).toEqual(['A', 'B', 'C', 'D']);
      expect(getQuestionMaxScore(q)).toBe(4);
      expect(isGraduatedQuestion(q)).toBe(true);
      expect([...q.options.map(o => o.score)].sort((a, b) => (a ?? 0) - (b ?? 0))).toEqual([
        1, 2, 3, 4
      ]);
    }

    const totalMax = qsBinary.reduce((sum, q) => sum + getQuestionMaxScore(q), 0);
    expect(totalMax).toBe(670); // 450 + 100 + 80 + 40 = 670
  });

  it('supports Formasi Guru Instansi Daerah SJT graduated 1-5 scoring on Kompetensi Teknis', () => {
    const qsGuru = buildOfficialPppk145Questions(
      PPPK_2027_QUESTIONS,
      SKD_CPNS_2027_QUESTIONS,
      'GURU_SJT_1_5'
    );
    const teknis = qsGuru.filter(q => q.subTrack === 'TEKNIS');
    expect(teknis).toHaveLength(90);
    for (const q of teknis) {
      expect(getQuestionMaxScore(q)).toBe(5);
      expect(isGraduatedQuestion(q)).toBe(true);
      const sorted = [...q.options.map(o => o.score)].sort((a, b) => (a ?? 0) - (b ?? 0));
      expect(sorted).toEqual([1, 2, 3, 4, 5]);
    }
    const totalMax = qsGuru.reduce((sum, q) => sum + getQuestionMaxScore(q), 0);
    expect(totalMax).toBe(670);
  });

  it('enforces 2-stage locked blocks (120m Block 1 -> Lock -> 10m Block 2 Wawancara) and ranking result', () => {
    const started = startLocalAttempt('pppk-resmi-145', {
      pppkTeknisMode: 'BINARY_5_0'
    });
    expect(started.questions).toHaveLength(145);
    expect(started.exam_blocks).toHaveLength(2);
    expect(started.active_block_index).toBe(0);
    expect(started.exam_blocks![0].startIndex).toBe(0);
    expect(started.exam_blocks![0].endIndex).toBe(134);
    expect(started.exam_blocks![0].durationSeconds).toBe(7200);
    expect(started.exam_blocks![1].startIndex).toBe(135);
    expect(started.exam_blocks![1].endIndex).toBe(144);
    expect(started.exam_blocks![1].durationSeconds).toBe(600);

    // Block 1 duration is 120 minutes (7200s)
    const block1Dur = Math.round(
      (Date.parse(started.expires_at) - Date.parse(started.started_at)) / 1000
    );
    expect(block1Dur).toBe(7200);

    // Saving a Block 1 question succeeds
    const qBlock1 = started.questions[0];
    const qBlock2 = started.questions[135];
    const afterSave1 = saveLocalAnswer(started.id, qBlock1.code, 'A');
    expect(afterSave1.answers[qBlock1.code]?.option).toBe('A');

    // Saving a Block 2 (Wawancara) question during Block 1 is rejected
    expect(() => saveLocalAnswer(started.id, qBlock2.code, 'A')).toThrow(/dikunci/i);

    // Transition Block 1 -> Block 2
    const block2Attempt = advanceLocalAttemptBlock(started.id);
    expect(block2Attempt.active_block_index).toBe(1);
    expect(block2Attempt.exam_blocks![0].locked).toBe(true);
    expect(block2Attempt.exam_blocks![1].locked).toBe(false);
    const block2Remaining = Math.round(
      (Date.parse(block2Attempt.expires_at) - Date.parse(block2Attempt.server_now)) / 1000
    );
    expect(block2Remaining).toBeGreaterThanOrEqual(598);
    expect(block2Remaining).toBeLessThanOrEqual(600);

    // Block 1 is permanently locked and cannot be modified anymore!
    expect(() => saveLocalAnswer(started.id, qBlock1.code, 'B')).toThrow(/dikunci/i);

    // Block 2 (Wawancara) answer succeeds
    const afterSave2 = saveLocalAnswer(started.id, qBlock2.code, 'A');
    expect(afterSave2.answers[qBlock2.code]?.option).toBe('A');

    // Finalize and verify 670-max & ranking mode (passed: null, never CPNS PG)
    const finished = finalizeLocalAttempt(started.id);
    expect(finished.status).toBe('submitted');
    expect(finished.result?.maximum).toBe(670);
    expect(finished.result?.subtest_max?.TEKNIS).toBe(450);
    expect(
      (finished.result?.subtest_max?.MANAJERIAL || 0) +
        (finished.result?.subtest_max?.SOSIOKULTURAL || 0)
    ).toBe(180);
    expect(finished.result?.subtest_max?.WAWANCARA).toBe(40);
    expect(finished.result?.ranking_mode).toBe(true);
    expect(finished.result?.passed).toBeNull();
  });

  it('never evaluates official PPPK packages (e.g. pppk-guru-2027) using CPNS passing grade', () => {
    const started = startLocalAttempt('pppk-guru-2027');
    const finished = finalizeLocalAttempt(started.id);
    expect(finished.result?.ranking_mode).toBe(true);
    expect(finished.result?.passed).toBeNull();
  });
});

describe('Supabase SQL CAT BKN 2025-2027 Server Rules (PGlite)', () => {
  it('enforces 7800s duration for DISABILITAS_NETRA and formation-aware PG in cat_private.finish()', async () => {
    delete (globalThis as any).window;
    const db = new PGlite();
    await db.exec(
      'create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create table auth.users(id uuid primary key,email text);grant usage on schema auth to service_role;grant select on auth.users to service_role;'
    );
    await db.exec(SQL_SCHEMA);
    await db.exec(SQL_SEED);

    const actor = '00000000-0000-4000-8000-000000000199';
    const writer = '00000000-0000-4000-8000-000000000299';
    await db.query(`insert into auth.users(id, email) values($1, $2)`, [
      actor,
      'cumlaude@example.invalid'
    ]);
    await db.query(
      `insert into cat_private.users(id, role, enabled) values($1, 'participant', true)`,
      [actor]
    );

    // 1. Start simulasi-110 as DISABILITAS_NETRA -> must allocate 7800s (130 minutes)
    const reqNetra = '00000000-0000-4000-8000-000000000301';
    const startNetra = await db.query<{ r: any }>(
      `select public.cat_api($1::uuid, 'start', $2::jsonb) as r`,
      [
        actor,
        JSON.stringify({
          package_id: 'simulasi-110',
          formation_category: 'DISABILITAS_NETRA',
          request_id: reqNetra,
          writer
        })
      ]
    );
    const attemptNetra = startNetra.rows[0].r;
    expect(attemptNetra.cpns_formation).toBe('DISABILITAS_NETRA');
    const durNetra = Math.round(
      (Date.parse(attemptNetra.expires_at) - Date.parse(attemptNetra.started_at)) / 1000
    );
    expect(durNetra).toBe(7800);

    // Finalize Netra attempt so we can start Cumlaude attempt
    await db.query(`select public.cat_api($1::uuid, 'finalize', $2::jsonb)`, [
      actor,
      JSON.stringify({ attempt_id: attemptNetra.id, writer })
    ]);

    // 2. Start simulasi-110 as CUMLAUDE_DIASPORA and score TWK=55 (<65), TIU=90 (>=85), TKP=170 -> Total=315 (>=311) -> MUST PASS!
    const reqCumlaude = '00000000-0000-4000-8000-000000000302';
    const startCumlaude = await db.query<{ r: any }>(
      `select public.cat_api($1::uuid, 'start', $2::jsonb) as r`,
      [
        actor,
        JSON.stringify({
          package_id: 'simulasi-110',
          formation_category: 'CUMLAUDE_DIASPORA',
          request_id: reqCumlaude,
          writer
        })
      ]
    );
    const attemptCumlaude = startCumlaude.rows[0].r;

    const snapRow = await db.query<{ snapshot: any[] }>(
      `select snapshot from cat_private.attempts where id = $1`,
      [attemptCumlaude.id]
    );
    const snap = snapRow.rows[0].snapshot;
    const answers: Record<string, { option: string; saved_at: string }> = {};
    let twkPicked = 0;
    let tiuPicked = 0;
    let tkpPicked = 0;

    for (const q of snap) {
      const bestOpt = q.options.find((o: any) => o.score === 5);
      if (!bestOpt) continue;
      if (q.category === 'TWK' && twkPicked < 11) {
        answers[q.code] = { option: bestOpt.id, saved_at: new Date().toISOString() };
        twkPicked++;
      } else if (q.category === 'TIU' && tiuPicked < 18) {
        answers[q.code] = { option: bestOpt.id, saved_at: new Date().toISOString() };
        tiuPicked++;
      } else if (q.category === 'TKP' && tkpPicked < 34) {
        answers[q.code] = { option: bestOpt.id, saved_at: new Date().toISOString() };
        tkpPicked++;
      }
    }

    const submitCumlaude = await db.query<{ r: any }>(
      `select public.cat_api($1::uuid, 'submit_batch', $2::jsonb) as r`,
      [
        actor,
        JSON.stringify({
          attempt_id: attemptCumlaude.id,
          writer,
          idempotency_key: 'idem-cumlaude-test',
          answers,
          flags: {},
          telemetry: { tab_switch_count: 0, blur_count: 0, away_duration_ms: 0 }
        })
      ]
    );
    const res = submitCumlaude.rows[0].r.result;
    expect(res.TWK).toBe(55);
    expect(res.TIU).toBe(90);
    expect(res.TKP).toBe(170);
    expect(res.total).toBe(315);
    expect(res.cpns_formation).toBe('CUMLAUDE_DIASPORA');
    expect(res.passed).toBe(true);
    await db.close();
  }, 30000);
});
