import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import {
  ADMIN_DUAL_MODE_QUESTIONS,
  enrichQuestionMetadata
} from '../src/data/dualModeBanks';
import {
  isAllowedCatProxyOrigin,
  isAllowedSupabaseFunctionUrl,
  normalizeSupabaseFunctionUrl,
  resolveConfiguredCatFunctionUrl
} from '../src/engine/catProxyHelpers';
import {
  chunkQuestionsForImport,
  mergeRemoteAndCuratedAdminRows,
  normalizeQuestionFromServer,
  toServerValidatedQuestion
} from '../src/engine/serverQuestionSync';
import { onRequestOptions, onRequestPost } from '../functions/api/cat-api';

describe('CAT Proxy CORS Hardening & Server Bank Soal Sync', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('validates and normalizes Supabase Edge Function URLs strictly (anti-SSRF)', () => {
    expect(
      normalizeSupabaseFunctionUrl('https://abc12345demo.supabase.co/')
    ).toBe('https://abc12345demo.supabase.co/functions/v1/cat-api');
    expect(
      isAllowedSupabaseFunctionUrl(
        'https://abc12345demo.supabase.co/functions/v1/cat-api'
      )
    ).toBe(true);

    // Reject SSRF / metadata / spoofed domains
    expect(
      isAllowedSupabaseFunctionUrl('http://169.254.169.254/latest/meta-data')
    ).toBe(false);
    expect(
      isAllowedSupabaseFunctionUrl(
        'https://abc12345demo.supabase.co.evil.com/functions/v1/cat-api'
      )
    ).toBe(false);
    expect(
      isAllowedSupabaseFunctionUrl('http://abc12345demo.supabase.co/functions/v1/cat-api')
    ).toBe(false);

    expect(
      resolveConfiguredCatFunctionUrl({
        envSupabaseUrl: 'https://abc12345demo.supabase.co/',
        headerFunctionUrl: 'https://evil.example/functions/v1/cat-api'
      })
    ).toBe('https://abc12345demo.supabase.co/functions/v1/cat-api');

    expect(
      resolveConfiguredCatFunctionUrl({
        headerFunctionUrl: 'https://evil.example/functions/v1/cat-api'
      })
    ).toBe('');
  });

  it('enforces wildcard and preview origin checks on proxy and Pages /api/cat-api', async () => {
    expect(
      isAllowedCatProxyOrigin({
        origin: 'https://ais-dev-sahmqicp2223k4scnxe2uo-422773258405.asia-southeast1.run.app',
        host: 'localhost:3000'
      })
    ).toBe(true);
    expect(
      isAllowedCatProxyOrigin({
        origin: 'https://preview-abc.pages.dev',
        host: 'cat.studihome.id'
      })
    ).toBe(true);
    expect(
      isAllowedCatProxyOrigin({
        origin: 'https://evil.example',
        host: 'cat.studihome.id',
        allowedOriginsEnv: 'https://cat.studihome.id'
      })
    ).toBe(false);

    // Disallowed origin -> 403 ORIGIN_NOT_ALLOWED on Pages /api/cat-api
    const badOpt = await onRequestOptions({
      request: new Request('https://cat.studihome.id/api/cat-api', {
        method: 'OPTIONS',
        headers: {
          Origin: 'https://evil.example',
          Host: 'cat.studihome.id'
        }
      }),
      env: { ALLOWED_ORIGINS: 'https://cat.studihome.id' }
    });
    expect(badOpt.status).toBe(403);

    // Bad target URL -> 400 INVALID_REQUEST
    const badTarget = await onRequestPost({
      request: new Request(
        'https://ais-dev-sahmqicp2223k4scnxe2uo-422773258405.asia-southeast1.run.app/api/cat-api',
        {
          method: 'POST',
          headers: {
            Origin:
              'https://ais-dev-sahmqicp2223k4scnxe2uo-422773258405.asia-southeast1.run.app',
            Host: 'ais-dev-sahmqicp2223k4scnxe2uo-422773258405.asia-southeast1.run.app',
            'x-cat-function-url': 'https://evil.example/functions/v1/cat-api',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ action: 'profile', data: {} })
        }
      ),
      env: {}
    });
    expect(badTarget.status).toBe(400);

    // Valid Cloud Run preview origin forwards server-to-server cleanly
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ data: { role: 'owner', enabled: true } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );
    const okProxy = await onRequestPost({
      request: new Request(
        'https://ais-dev-sahmqicp2223k4scnxe2uo-422773258405.asia-southeast1.run.app/api/cat-api',
        {
          method: 'POST',
          headers: {
            Origin:
              'https://ais-dev-sahmqicp2223k4scnxe2uo-422773258405.asia-southeast1.run.app',
            Host: 'ais-dev-sahmqicp2223k4scnxe2uo-422773258405.asia-southeast1.run.app',
            'x-cat-function-url':
              'https://abc12345demo.supabase.co/functions/v1/cat-api',
            Authorization: 'Bearer jwt-token',
            apikey: 'anon-key',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ action: 'profile', data: {} })
        }
      ),
      env: {}
    });
    expect(okProxy.status).toBe(200);
    const okJson = (await okProxy.json()) as { data?: { role?: string } };
    expect(okJson.data?.role).toBe('owner');

    const edgeFnSrc = readFileSync('install/functions/index.ts', 'utf8');
    expect(edgeFnSrc).toContain('isOriginAllowed');
    expect(edgeFnSrc).toContain('ORIGIN_NOT_ALLOWED');
  });

  it('merges remote Supabase rows with all 366 curated questions without hiding new Recall/FR 2025 & Prediksi 2027 items', () => {
    const curatedRows = ADMIN_DUAL_MODE_QUESTIONS.map(q => ({
      code: q.code,
      version: 1,
      payload: enrichQuestionMetadata(q),
      archived: false
    }));

    // Simulate legacy Supabase state holding only 10 old rows + a 4-option PPPK row stored with SQL category MANAJERIAL
    const samplePppk4 = ADMIN_DUAL_MODE_QUESTIONS.find(
      q => q.options.length === 4 && q.subTrack === 'MANAJERIAL'
    )!;
    const remoteRows = [
      ...curatedRows.slice(0, 9).map(r => ({
        ...r,
        version: 3,
        payload: { ...r.payload, stem: `[SERVER V3] ${r.payload.stem}` }
      })),
      {
        code: samplePppk4.code,
        version: 2,
        archived: false,
        payload: toServerValidatedQuestion(samplePppk4)
      }
    ];

    const merged = mergeRemoteAndCuratedAdminRows(remoteRows, curatedRows);
    expect(merged.rows.length).toBe(ADMIN_DUAL_MODE_QUESTIONS.length);
    expect(merged.remoteCount).toBe(10);
    expect(merged.pendingServerSyncQuestions.length).toBe(
      ADMIN_DUAL_MODE_QUESTIONS.length - 10
    );

    // Server version & stem edits remain authoritative
    const editedRow = merged.rows.find(r => r.code === curatedRows[0].code);
    expect(editedRow?.version).toBe(3);
    expect(editedRow?.payload.stem).toContain('[SERVER V3]');

    // Normalized server 4-option MANAJERIAL row maps cleanly back to UI category TKP + subTrack MANAJERIAL
    const normalizedPppk4 = normalizeQuestionFromServer(
      toServerValidatedQuestion(samplePppk4),
      samplePppk4
    );
    expect(normalizedPppk4.category).toBe('TKP');
    expect(normalizedPppk4.subTrack).toBe('MANAJERIAL');

    // New Recall FR 2025 questions appear in Admin Bank Soal & queued for server sync
    expect(merged.rows.some(r => r.code === 'FR25-CPNS-TWK01')).toBe(true);
    expect(
      merged.pendingServerSyncQuestions.some(q => q.code === 'FR25-CPNS-TWK01')
    ).toBe(true);
  });

  it('passes real Postgres cat_private.validate_question and admin_import for ALL 366 curated questions', async () => {
    const db = new PGlite();
    try {
      await db.exec(
        'create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key, email text);'
      );
      await db.exec(readFileSync('install/01-database.sql', 'utf8'));
      const owner = randomUUID();
      await db.query('insert into auth.users values($1,$2)', [
        owner,
        'idstudihome@gmail.com'
      ]);
      await db.exec(
        readFileSync('install/03-owner.sql', 'utf8').replaceAll('OWNER_UUID', owner)
      );

      const serverReady = ADMIN_DUAL_MODE_QUESTIONS.map(toServerValidatedQuestion);
      const chunks = chunkQuestionsForImport(serverReady, 50);

      for (const batch of chunks) {
        const res = await db.query<{ d: { ok?: boolean } }>(
          'select public.cat_api($1, $2, $3::jsonb) as d',
          [owner, 'admin_import', JSON.stringify({ questions: batch })]
        );
        expect(res.rows[0].d.ok).toBe(true);
      }

      const listed = await db.query<{ d: Array<{ code: string }> }>(
        'select public.cat_api($1, $2, $3::jsonb) as d',
        [owner, 'admin_questions', '{}']
      );
      expect(listed.rows[0].d.length).toBe(ADMIN_DUAL_MODE_QUESTIONS.length);
    } finally {
      await db.close();
    }
  }, 30000);
});
