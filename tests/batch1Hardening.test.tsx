// @vitest-environment jsdom
import React from 'react';
import { existsSync, readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { cleanup, render, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import MemberAccountView from '../src/components/MemberAccountView';
import {
  DEFAULT_PARTICIPANT_2027,
  DEFAULT_SALES_PACKAGES_2027,
  finalizeLocalAttempt,
  generateEightDigitLoginCode,
  getLocalAttempt,
  getLocalHistory,
  resumeLocalAttemptWithRemainingSeconds,
  saveLocalAnswer,
  startLocalAttempt
} from '../src/engine/localCatStorage';

describe('Batch 1 Hardening — Anti-Tampering, PGlite PPPK 2-Stage SQL & UI Status Compliance', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('generates valid 8-digit login codes via CSPRNG and deletes dead public/offline.html', () => {
    for (let i = 0; i < 20; i += 1) {
      const code = generateEightDigitLoginCode();
      expect(code).toMatch(/^[1-9]\d{7}$/);
    }
    expect(existsSync('public/offline.html')).toBe(false);
    expect(existsSync('public/favicon.ico')).toBe(true);
  });

  it('prevents DevTools timer inflation and recomputes tampered finished scores from canonical bank', () => {
    const started = startLocalAttempt('simulasi-110');
    const storageKey = 'cat_siap_asn_2027_v1';

    // Simulate elapsed time by shifting expires_at to 500s from now
    const stateBefore = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
    const shiftedExpiryMs = Date.now() + 500 * 1000;
    stateBefore.attempts[started.id].expires_at = new Date(shiftedExpiryMs).toISOString();
    window.localStorage.setItem(storageKey, JSON.stringify(stateBefore));

    // Attempt to inflate remaining seconds back to 5999 via DevTools resume payload
    const resumed = resumeLocalAttemptWithRemainingSeconds(started.id, 5999);
    expect(resumed).not.toBeNull();
    const actualRemainingSec = Math.round(
      (Date.parse(resumed!.expires_at) - Date.now()) / 1000
    );
    expect(actualRemainingSec).toBeLessThanOrEqual(502);

    // Answer 1 question and finalize
    saveLocalAnswer(started.id, started.questions[0].code, 'A');
    const finished = finalizeLocalAttempt(started.id);
    const genuineTotal = finished.result!.total;

    // Tamper with localStorage result.total & passed
    const tamperedState = JSON.parse(window.localStorage.getItem(storageKey) || '{}');
    tamperedState.attempts[started.id].result.total = 550;
    tamperedState.attempts[started.id].result.passed = true;
    window.localStorage.setItem(storageKey, JSON.stringify(tamperedState));

    // Both getLocalAttempt and getLocalHistory neutralize the tampering
    const reloaded = getLocalAttempt(started.id);
    expect(reloaded.result?.total).toBe(genuineTotal);
    expect(reloaded.result?.passed).toBe(false);

    const history = getLocalHistory();
    expect(history[0].result?.total).toBe(genuineTotal);
    expect(history[0].result?.passed).toBe(false);
  });

  it('renders Pemeringkatan PPPK badge (never Perlu Evaluasi) and Lanjutkan for active sessions in MemberAccountView', () => {
    render(
      <MemberAccountView
        activeUser={null}
        sessionEmail="guru@siapasn.id"
        isAdmin={false}
        orderedPackage={DEFAULT_SALES_PACKAGES_2027[0]}
        participant={DEFAULT_PARTICIPANT_2027}
        whatsappAdmin="6285111581115"
        examTextScale="md"
        onChangeExamTextScale={() => {}}
        onSaveParticipant={() => {}}
        onOpenAttempt={() => {}}
        onGoLatihan={() => {}}
        onGoSimulasi={() => {}}
        onGoAdmin={() => {}}
        onLogout={() => {}}
        history={[
          {
            id: 'att-pppk-1',
            package_id: 'pppk-resmi-145',
            title: 'Simulasi Resmi PPPK 2027',
            status: 'submitted',
            exam_track: 'PPPK',
            started_at: '2026-12-01T08:00:00.000Z',
            result: {
              TWK: 0,
              TIU: 0,
              TKP: 0,
              TEKNIS: 320,
              MANAJERIAL: 82,
              SOSIOKULTURAL: 68,
              WAWANCARA: 34,
              total: 504,
              maximum: 670,
              answered: 145,
              count: 145,
              passed: null,
              ranking_mode: true,
              exam_track: 'PPPK',
              finished_at: '2026-12-01T10:10:00.000Z'
            }
          },
          {
            id: 'att-active-1',
            package_id: 'simulasi-110',
            title: 'Simulasi Penuh SKD CPNS',
            status: 'active',
            exam_track: 'CPNS',
            started_at: '2026-12-02T08:00:00.000Z',
            result: null
          }
        ]}
      />
    );

    expect(screen.getByText('Pemeringkatan PPPK')).toBeTruthy();
    expect(screen.queryByText('Perlu Evaluasi')).toBeNull();
    expect(screen.getByText('Sedang Berlangsung')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Lanjutkan' })).toBeTruthy();
  });
});

describe('Batch 1 SQL Hardening (PGlite) — PPPK subTrack Scoring & 2-Stage Locked Blocks', () => {
  let db: PGlite;
  let userId: string;

  async function asUser<T>(action: string, payload: Record<string, unknown> = {}): Promise<T> {
    const r = await db.query<{ res: T }>(
      `select public.cat_api($1::uuid, $2::text, $3::jsonb) as res`,
      [userId, action, JSON.stringify(payload)]
    );
    return r.rows[0].res;
  }

  beforeAll(async () => {
    db = new PGlite();
    await db.exec(
      'create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create table auth.users(id uuid primary key,email text);create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting(\'request.jwt.claim.sub\', true), \'\')::uuid $$;'
    );
    await db.exec(readFileSync('install/01-database.sql', 'utf8'));
    await db.exec(readFileSync('install/02-seed.sql', 'utf8'));
    userId = randomUUID();
    await db.query('insert into auth.users values($1,$2)', [
      userId,
      'pppk.tester@example.invalid'
    ]);
    await db.query(
      `insert into cat_private.users(id,role,enabled) values($1,'participant',true)`,
      [userId]
    );
  }, 30000);

  afterAll(async () => {
    await db.close();
  });

  it('builds 2 locked blocks for PPPK exams, enforces BLOCK_LOCKED after advance_block, and scores PPPK ranking_mode accurately', async () => {
    const writer = randomUUID();
    const started = await asUser<any>('start', {
      package_id: 'pppk-kompetensi-25',
      pppk_teknis_mode: 'GURU_SJT_1_5',
      writer,
      request_id: randomUUID()
    });

    expect(started.status).toBe('active');
    expect(started.exam_track).toBe('PPPK');
    expect(started.pppk_teknis_mode).toBe('GURU_SJT_1_5');
    expect(Array.isArray(started.exam_blocks)).toBe(true);
    expect(started.exam_blocks.length).toBe(2);
    expect(started.active_block_index).toBe(0);

    const block1FirstCode = started.questions[0].code;
    const block2StartIdx = started.exam_blocks[1].startIndex;
    const block2FirstCode = started.questions[block2StartIdx].code;

    // Cannot save a Block 2 (Wawancara) question while Block 1 is active
    await expect(
      asUser('save', {
        attempt_id: started.id,
        code: block2FirstCode,
        option: 'A',
        revision: started.revision,
        writer,
        request_id: randomUUID()
      })
    ).rejects.toThrow(/BLOCK_LOCKED/);

    // Advance from Block 1 -> Block 2 (permanently locks Block 1 and merges answers)
    const advanced = await asUser<any>('advance_block', {
      attempt_id: started.id,
      writer,
      answers: {
        [block1FirstCode]: { option: 'A', saved_at: new Date().toISOString() }
      }
    });
    expect(advanced.status).toBe('active');
    expect(advanced.active_block_index).toBe(1);
    expect(advanced.exam_blocks[0].locked).toBe(true);
    expect(advanced.answers[block1FirstCode]?.option).toBe('A');

    // Trying to edit Block 1 question after advancing must reject with BLOCK_LOCKED
    await expect(
      asUser('save', {
        attempt_id: started.id,
        code: block1FirstCode,
        option: 'B',
        revision: advanced.revision,
        writer,
        request_id: randomUUID()
      })
    ).rejects.toThrow(/BLOCK_LOCKED/);

    // Submit Block 2 Wawancara answer via submit_batch and verify PPPK ranking scoring
    const submitted = await asUser<any>('submit_batch', {
      attempt_id: started.id,
      writer,
      idempotency_key: randomUUID(),
      answers: {
        [block2FirstCode]: { option: 'A', saved_at: new Date().toISOString() }
      }
    });
    expect(submitted.status).toBe('submitted');
    expect(submitted.result.exam_track).toBe('PPPK');
    expect(submitted.result.ranking_mode).toBe(true);
    expect(submitted.result.passed).toBeNull();
    expect(submitted.result.pppk_teknis_mode).toBe('GURU_SJT_1_5');
    expect(submitted.result.answered).toBe(2);
    expect(submitted.result.subtest_max).toBeDefined();
    expect(submitted.result.maximum).toBeGreaterThan(0);
  });
});
