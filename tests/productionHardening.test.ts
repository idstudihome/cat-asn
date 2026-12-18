import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import { onRequestPost as catApiPost } from '../functions/api/cat-api';
import { onRequestPost as ttsPost } from '../functions/api/tts';
import { isAllowedCatProxyOrigin, resolveConfiguredCatFunctionUrl } from '../src/engine/catProxyHelpers';

describe('Production Hardening (P0 & P1 Security + Integrity Verification)', () => {
  let db: PGlite;
  const owner = randomUUID();
  const nonGuruMember = randomUUID();
  const writer1 = randomUUID();
  const writer2 = randomUUID();

  const callApi = async (
    action: string,
    data: unknown = {},
    actor: string | null = nonGuruMember
  ) =>
    (
      await db.query<{ data: any }>(
        'select public.cat_api($1::uuid,$2,$3::jsonb) as data',
        [actor, action, JSON.stringify(data)]
      )
    ).rows[0].data;

  const callOrders = async (
    action: string,
    data: unknown = {},
    actor: string | null = owner
  ) =>
    (
      await db.query<{ data: any }>(
        'select public.cat_orders_rpc($1::uuid,$2,$3::jsonb) as data',
        [actor, action, JSON.stringify(data)]
      )
    ).rows[0].data;

  beforeAll(async () => {
    db = new PGlite();
    await db.exec(
      'create role anon;create role authenticated;create role service_role bypassrls;' +
        'create schema auth;create table auth.users(id uuid primary key,email text);' +
        'grant usage on schema auth to service_role;grant select on auth.users to service_role;'
    );
    await db.exec(readFileSync('install/01-database.sql', 'utf8'));
    await db.exec(readFileSync('install/02-seed.sql', 'utf8'));
    await db.exec(readFileSync('install/05-orders-realtime.sql', 'utf8'));

    // Simulasikan data legacy dengan plaintext login_code sebelum migrasi hardening
    const legacyId = randomUUID();
    await db.query('insert into auth.users values($1,$2)', [
      owner,
      'owner.hardening@test.id'
    ]);
    await db.query('insert into auth.users values($1,$2)', [
      nonGuruMember,
      'nonguru.hardening@test.id'
    ]);
    await db.query('insert into auth.users values($1,$2)', [
      legacyId,
      'legacy.hardening@test.id'
    ]);
    await db.query(
      "insert into cat_private.users(id, role, enabled) values($1, 'owner', true)",
      [owner]
    );
    await db.query(
      "insert into cat_private.users(id, role, enabled, login_code) values($1, 'participant', true, '12345678')",
      [legacyId]
    );

    const sql06 = readFileSync('install/sql/06-production-hardening.sql', 'utf8');
    // Harus 100% idempoten (aman dijalankan ulang)
    await db.exec(sql06);
    await db.exec(sql06);

    const migrated = await db.query<{ login_code: string; login_code_hash: string | null }>(
      'select login_code, login_code_hash from cat_private.users where id = $1',
      [legacyId]
    );
    expect(migrated.rows[0].login_code).toBe('');
    expect(migrated.rows[0].login_code_hash).toMatch(/^[a-f0-9]{64}$/);
  }, 30000);

  afterEach(() => {
    vi.restoreAllMocks();
  });

  afterAll(async () => {
    await db.close();
  });

  it('enforces canonical server pricing, rejects unknown packageId, and blocks duplicate order overwrite', async () => {
    // Tolak packageId tidak dikenal
    await expect(
      callOrders(
        'public_order',
        {
          id: 'ORD-UNKNOWN-01',
          buyerName: 'Tester Curang',
          buyerEmail: 'curang@test.id',
          buyerWhatsapp: '081234567890',
          packageId: 'paket-gratisan',
          packageTitle: 'Paket Palsu',
          amount: 1
        },
        null
      )
    ).rejects.toThrow(/INVALID_PACKAGE/);

    // Override amount & title yang dimanipulasi klien ke nilai kanonik server
    const created = await callOrders(
      'public_order',
      {
        id: 'ORD-HARDEN-001',
        buyerName: 'Sari Dewi',
        buyerEmail: 'nonguru.hardening@test.id',
        buyerWhatsapp: '081299001122',
        packageId: 'paket-non-guru',
        packageTitle: 'Judul Manipulasi',
        amount: 1
      },
      null
    );
    expect(created.amount).toBe(139000);
    expect(created.packageTitle).toBe('Paket Non-Guru');
    expect(created.status).toBe('pending');

    // Blokir overwrite order dengan ID sama
    await expect(
      callOrders(
        'public_order',
        {
          id: 'ORD-HARDEN-001',
          buyerName: 'Pembajak Order',
          buyerEmail: 'hacker@test.id',
          buyerWhatsapp: '081999999999',
          packageId: 'paket-cpns-teknis',
          packageTitle: 'Paket CPNS',
          amount: 149000
        },
        null
      )
    ).rejects.toThrow(/REQUEST_CONFLICT/);
  });

  it('stores only SHA-256 hash of login codes, omits plaintext on sync/profile, and enforces strict package entitlement', async () => {
    const approved = await callOrders('admin_finalize_approve_order', {
      order_id: 'ORD-HARDEN-001',
      user_id: nonGuruMember,
      login_code: '44556677'
    });
    expect(approved.order.loginCode).toBe('44556677');

    // Sync Admin & Profile TIDAK BOLEH membocorkan plaintext loginCode
    const syncData = await callOrders('admin_orders_sync', {});
    const ordRow = syncData.orders.find((o: any) => o.id === 'ORD-HARDEN-001');
    const usrRow = syncData.users.find((u: any) => u.id === nonGuruMember);
    expect(ordRow.loginCode).toBe('');
    expect(usrRow.loginCode).toBe('');

    const prof = await callOrders('get_verified_profile', {}, nonGuruMember);
    expect(prof.login_code).toBeUndefined();
    expect(prof.verified_package_ids).toEqual(['paket-non-guru']);

    // Participant paket-non-guru tidak boleh mengakses twk-30 (paket-cpns-teknis), hanya paket miliknya
    const pkgs = await callApi('packages', {}, nonGuruMember);
    const pkgIds = pkgs.map((p: any) => p.id);
    expect(pkgIds).toContain('simulasi-110');
    expect(pkgIds).not.toContain('twk-30');

    await expect(
      callApi('start', {
        package_id: 'twk-30',
        request_id: randomUUID(),
        writer: writer1,
        session_token: 'sess-a'
      })
    ).rejects.toThrow(/FORBIDDEN/);

    // Regenerate kode mengembalikan kode baru 1x dan menjaga hash di DB
    const regen = await callOrders('admin_finalize_regenerate_code', {
      user_id: nonGuruMember,
      login_code: '99887766'
    });
    expect(regen.loginCode).toBe('99887766');
    const dbUser = await db.query<{ login_code: string; login_code_hash: string }>(
      'select login_code, login_code_hash from cat_private.users where id = $1',
      [nonGuruMember]
    );
    expect(dbUser.rows[0].login_code).toBe('');
    expect(dbUser.rows[0].login_code_hash).toMatch(/^[a-f0-9]{64}$/);
  });

  it('enforces single active session_token conflict, draft salvage on get, and persistent ip_rate_check', async () => {
    const started = await callApi('start', {
      package_id: 'simulasi-110',
      request_id: randomUUID(),
      writer: writer1,
      session_token: 'sess-device-1'
    });
    expect(started.status).toBe('active');

    // Device 2 yang mencoba submit/save dengan session_token lama/berbeda harus ditolak WRITER_CONFLICT
    await callApi('takeover', {
      attempt_id: started.id,
      writer: writer2,
      session_token: 'sess-device-2'
    });
    await expect(
      callApi('save', {
        attempt_id: started.id,
        code: started.questions[0].code,
        option: 'A',
        revision: started.revision,
        writer: writer1,
        session_token: 'sess-device-1',
        request_id: randomUUID()
      })
    ).rejects.toThrow(/WRITER_CONFLICT/);

    // sync_draft menyimpan draf sebelum expired
    const qCode = started.questions[0].code;
    const synced = await callApi('sync_draft', {
      attempt_id: started.id,
      writer: writer2,
      session_token: 'sess-device-2',
      answers: { [qCode]: { option: 'B', saved_at: new Date().toISOString() } }
    });
    expect(synced.ok).toBe(true);

    // Simulasi expired masih dalam grace period 60s sambil membawa jawaban baru di 'get' -> terselamatkan
    const qCode2 = started.questions[1].code;
    await db.query(
      "update cat_private.attempts set expires_at = clock_timestamp() - interval '10 seconds' where id = $1",
      [started.id]
    );
    const recovered = await callApi('get', {
      attempt_id: started.id,
      writer: writer2,
      answers: { [qCode2]: { option: 'C', saved_at: new Date().toISOString() } }
    });
    expect(recovered.status).toBe('expired');
    expect(recovered.answers[qCode]?.option).toBe('B');
    expect(recovered.answers[qCode2]?.option).toBe('C');

    // Persistent ip_rate_check menolak setelah melewati limit
    const rateKey = `auth_login:test-ip-${Date.now()}`;
    await expect(
      callApi('ip_rate_check', { key: rateKey, limit: 2, window_seconds: 600 }, null)
    ).resolves.toMatchObject({ allowed: true, hits: 1 });
    await expect(
      callApi('ip_rate_check', { key: rateKey, limit: 2, window_seconds: 600 }, null)
    ).resolves.toMatchObject({ allowed: true, hits: 2 });
    await expect(
      callApi('ip_rate_check', { key: rateKey, limit: 2, window_seconds: 600 }, null)
    ).rejects.toThrow(/RATE_LIMIT/);
  });

  it('enforces fail-closed auth on /api/tts and strict CF_PAGES origin/header locks on /api/cat-api', async () => {
    // /api/tts harus 401 AUTH_REQUIRED saat konfigurasi Supabase belum disetel (fail-closed)
    const ttsRes = await ttsPost({
      request: new Request('https://cat.studihome.id/api/tts', {
        method: 'POST',
        headers: {
          Origin: 'https://cat.studihome.id',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: 'Pembahasan soal ASN 2027' })
      }),
      env: {}
    });
    expect(ttsRes.status).toBe(401);

    // Dalam mode strict Cloudflare Pages (CF_PAGES: '1'), domain *.pages.dev milik pihak ketiga ditolak
    expect(
      isAllowedCatProxyOrigin({
        origin: 'https://attacker-clone.pages.dev',
        host: 'cat.studihome.id',
        cfPagesUrl: 'https://cat-siap-asn.pages.dev',
        strictOrigin: true
      })
    ).toBe(false);

    // Dalam mode strict, header x-cat-function-url diabaikan dan tidak boleh dipakai SSRF
    expect(
      resolveConfiguredCatFunctionUrl({
        headerFunctionUrl: 'https://evil-project.supabase.co/functions/v1/cat-api',
        allowHeaderOverride: false
      })
    ).toBe('');

    const proxyBlocked = await catApiPost({
      request: new Request('https://cat.studihome.id/api/cat-api', {
        method: 'POST',
        headers: {
          Origin: 'https://attacker-clone.pages.dev',
          Host: 'cat.studihome.id',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ action: 'packages', data: {} })
      }),
      env: {
        CF_PAGES: '1',
        CF_PAGES_URL: 'https://cat-siap-asn.pages.dev',
        SUPABASE_URL: 'https://abc12345demo.supabase.co'
      }
    });
    expect(proxyBlocked.status).toBe(403);
  });

  it('verifies security headers, clean service worker precache, and unified auth_login routing', () => {
    const headersFile = readFileSync('public/_headers', 'utf8');
    expect(headersFile).toContain('Content-Security-Policy:');
    expect(headersFile).toContain('Strict-Transport-Security:');
    expect(headersFile).toContain('Cross-Origin-Opener-Policy: same-origin');

    const swFile = readFileSync('public/sw.js', 'utf8');
    expect(swFile).not.toContain("const STATIC_PRECACHE = ['/'");
    expect(swFile).toContain("type === 'SKIP_WAITING'");

    const apiSrc = readFileSync('src/api.ts', 'utf8');
    expect(apiSrc).not.toContain('supabase.auth.signInWithPassword');
  });
});
