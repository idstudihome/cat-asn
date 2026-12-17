// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  isAuthRequiredError,
  resolveApiFunctionUrl,
  setProdModeForTesting
} from '../src/api';
import {
  createDraftFromAttempt,
  persistExamDraftSync,
  recoverExamDraftSync
} from '../src/engine/catExamEngine';
import {
  approveOrder,
  authenticateLocalUser,
  buildAdminConfirmPackageWaUrl,
  createOrder,
  finalizeLocalAttempt,
  getActiveManagedUser,
  getLocalVipRole,
  isValidLoginIdentifier,
  loadLocalCatState,
  rejectOrder,
  resumeLocalAttemptWithRemainingSeconds,
  saveLocalAnswer,
  setLocalVipRole,
  startLocalAttempt
} from '../src/engine/localCatStorage';
import { onRequestOptions, onRequestPost } from '../functions/api/tts';

describe('Batch 1 Security Hardening — Credentials, Draft Secrets & /api/tts Guards', () => {
  beforeEach(() => {
    window.localStorage.clear();
    setProdModeForTesting(null);
  });

  afterEach(() => {
    setProdModeForTesting(null);
    vi.restoreAllMocks();
  });

  it('blocks local credential authentication and VIP role elevation when running in production mode', () => {
    setProdModeForTesting(true);
    expect(authenticateLocalUser('admin.demo@siapasn.local', 'DEV-ADMIN-2027')).toBeNull();
    setLocalVipRole('admin');
    expect(getLocalVipRole()).toBeNull();
    expect(loadLocalCatState().managedUsers).toEqual([]);
  });

  it('enforces email/phone + admin-activated code login (blocks names, pending orders, wrong codes, and unauthenticated VIP elevation) and builds package-specific Admin WA URLs', () => {
    // 1. Plain display name is rejected even if code matches
    expect(isValidLoginIdentifier('Rina Kartika, S.Pd.')).toBe(false);
    expect(authenticateLocalUser('Rina Kartika, S.Pd.', 'DEV-GURU-01')).toBeNull();

    // 2. Unauthenticated caller cannot elevate to participant VIP without code
    setLocalVipRole('participant', 'paket-pppk-guru-bidang');
    expect(getLocalVipRole()).toBeNull();

    // 3. Fresh pending order cannot log in until Admin approves & activates it
    const order = createOrder({
      buyerName: 'Siti Aminah',
      buyerEmail: 'siti.aminah@peserta.id',
      buyerWhatsapp: '081355667788',
      packageId: 'paket-pppk-nakes',
      packageTitle: 'Paket PPPK-PNS Tenaga Kesehatan',
      amount: 149000
    });
    expect(authenticateLocalUser('siti.aminah@peserta.id', '12345678')).toBeNull();
    expect(authenticateLocalUser('081355667788', '12345678')).toBeNull();

    // 4. After Admin approves order, user can log in via Email OR Nomor HP with the exact generated 8-digit code
    const approved = approveOrder(order.id);
    expect(approved.order.loginCode).toMatch(/^\d{8}$/);
    expect(authenticateLocalUser('siti.aminah@peserta.id', '00000000')).toBeNull();
    const byEmail = authenticateLocalUser('siti.aminah@peserta.id', approved.order.loginCode);
    expect(byEmail?.email).toBe('siti.aminah@peserta.id');
    const byPhone = authenticateLocalUser('081355667788', approved.order.loginCode);
    expect(byPhone?.email).toBe('siti.aminah@peserta.id');

    // 5. Rejecting an order immediately blocks subsequent login attempts
    rejectOrder(order.id);
    expect(authenticateLocalUser('siti.aminah@peserta.id', approved.order.loginCode)).toBeNull();

    // 6. Konfirmasi Admin WA link accurately embeds the selected package & promo amount
    const waUrl = buildAdminConfirmPackageWaUrl({
      packageTitle: 'Paket PPPK-PNS Tenaga Kesehatan',
      amount: 149000,
      buyerName: 'Siti Aminah',
      buyerEmail: 'siti.aminah@peserta.id',
      buyerWhatsapp: '081355667788'
    });
    expect(waUrl).toMatch(/^https:\/\/wa\.me\/62\d+\?text=/);
    const decoded = decodeURIComponent(waUrl);
    expect(decoded).toContain('Paket PPPK-PNS Tenaga Kesehatan');
    expect(decoded).toContain('Rp149.000');
  });

  it('recovers stale pre-v11 Admin & active member localStorage records while keeping pending accounts locked and detects AUTH_REQUIRED errors', () => {
    window.localStorage.setItem(
      'cat_siap_asn_2027_v1',
      JSON.stringify({
        schemaVersion: 8,
        managedUsers: [
          {
            id: 'usr-admin-1',
            name: 'Administrator Sandbox',
            email: 'admin.demo@siapasn.local',
            whatsapp: '6281200000000',
            role: 'admin',
            packageId: 'paket-pppk-guru-bidang',
            packageTitle: 'Akses Penuh Administrator',
            loginCode: '',
            enabled: false,
            approvedAt: ''
          },
          {
            id: 'usr-legacy-active',
            name: 'Peserta Legacy',
            email: 'legacy.active@peserta.id',
            whatsapp: '081299887766',
            role: 'participant',
            packageId: 'paket-cpns-teknis',
            packageTitle: 'Paket CPNS & Bidang Teknis Lainnya',
            loginCode: '77889900',
            enabled: true,
            approvedAt: ''
          },
          {
            id: 'usr-legacy-pending',
            name: 'Peserta Pending',
            email: 'legacy.pending@peserta.id',
            whatsapp: '081299887700',
            role: 'participant',
            packageId: 'paket-cpns-teknis',
            packageTitle: 'Paket CPNS & Bidang Teknis Lainnya',
            loginCode: '',
            enabled: false,
            approvedAt: ''
          }
        ],
        orders: []
      })
    );

    const adminAuth = authenticateLocalUser(
      'admin.demo@siapasn.local',
      'DEV-ADMIN-2027'
    );
    expect(adminAuth?.role).toBe('admin');
    expect(getActiveManagedUser()?.email).toBe('admin.demo@siapasn.local');
    expect(getLocalVipRole()).toBe('admin');

    const adminByPhone = authenticateLocalUser('081200000000', 'DEV-ADMIN-2027');
    expect(adminByPhone?.role).toBe('admin');

    const legacyMember = authenticateLocalUser(
      'legacy.active@peserta.id',
      '77889900'
    );
    expect(legacyMember?.email).toBe('legacy.active@peserta.id');

    expect(
      authenticateLocalUser('legacy.pending@peserta.id', '77889900')
    ).toBeNull();

    expect(isAuthRequiredError(new Error('Sesi login berakhir. Silakan masuk kembali.'))).toBe(true);
    expect(isAuthRequiredError(new Error('AUTH_REQUIRED'))).toBe(true);
    expect(isAuthRequiredError(new Error('Koneksi sempat terputus.'))).toBe(false);

    // Self-heals bare Supabase root URLs or trailing slashes in VITE_API_FUNCTION_URL
    expect(
      resolveApiFunctionUrl(
        'https://demo-project.supabase.co/',
        'https://demo-project.supabase.co/'
      )
    ).toBe('https://demo-project.supabase.co/functions/v1/cat-api');
    expect(
      resolveApiFunctionUrl(
        'https://demo-project.supabase.co/',
        'https://demo-project.supabase.co/functions/v1/'
      )
    ).toBe('https://demo-project.supabase.co/functions/v1/cat-api');
    expect(
      resolveApiFunctionUrl('https://demo-project.supabase.co/', '')
    ).toBe('https://demo-project.supabase.co/functions/v1/cat-api');
    expect(
      resolveApiFunctionUrl(
        'https://demo-project.supabase.co',
        'https://demo-project.supabase.co/functions/v1/custom-cat/'
      )
    ).toBe('https://demo-project.supabase.co/functions/v1/custom-cat');
  });

  it('strips answer keys (score, explanation, reason, tip) from active local exams and persisted drafts, then hydrates on finish', () => {
    const started = startLocalAttempt('simulasi-110');
    expect(started.status).toBe('active');
    expect(started.questions.length).toBe(110);
    expect(started.questions[0].explanation).toBeUndefined();
    expect(started.questions[0].tip).toBeUndefined();
    expect(started.questions[0].options[0].score).toBeUndefined();
    expect(started.questions[0].options[0].reason).toBeUndefined();

    // Verify localStorage does not hold answer secrets during active exam
    const rawStorage = window.localStorage.getItem('cat_siap_asn_2027_v1') || '';
    expect(rawStorage).not.toContain('"score":5');
    expect(rawStorage).not.toContain('"explanation":"Kunci');

    // Verify draft also strips secrets even if caller passes unstripped questions
    const draft = createDraftFromAttempt({
      ...started,
      questions: [
        {
          code: 'TEST1',
          category: 'TWK',
          topic: 'Uji',
          stem: 'Contoh soal uji keamanan draf.',
          options: [
            { id: 'A', text: 'Benar', score: 5, reason: 'Rahasia' },
            { id: 'B', text: 'Salah', score: 0, reason: 'Salah' }
          ],
          explanation: 'Pembahasan rahasia yang tidak boleh bocor saat ujian aktif.',
          tip: 'Tip rahasia'
        }
      ]
    });
    persistExamDraftSync(draft);
    const recovered = recoverExamDraftSync(started.id);
    expect(recovered?.questions[0].explanation).toBeUndefined();
    expect(recovered?.questions[0].tip).toBeUndefined();
    expect(recovered?.questions[0].options[0].score).toBeUndefined();
    expect(recovered?.questions[0].options[0].reason).toBeUndefined();

    // Clamping prevents extending attempt duration beyond package maximum (6000s)
    const resumed = resumeLocalAttemptWithRemainingSeconds(started.id, 999999);
    const remainingSec = Math.round(
      (Date.parse(resumed!.expires_at) - Date.now()) / 1000
    );
    expect(remainingSec).toBeLessThanOrEqual(6002);

    // Finalizing hydrates authoritative questions & calculates real score
    saveLocalAnswer(started.id, started.questions[0].code, 'B');
    const finished = finalizeLocalAttempt(started.id);
    expect(finished.status).toBe('submitted');
    expect(finished.questions[0].explanation).toBeTruthy();
    expect(typeof finished.questions[0].options[0].score).toBe('number');
    expect(finished.result?.answered).toBe(1);
  });

  it('rejects disallowed Origin and missing Supabase Bearer token on Cloudflare Pages /api/tts', async () => {
    // 1. Cross-origin request from unknown site -> 403 ORIGIN_NOT_ALLOWED
    const badOriginReq = new Request('https://cat.studihome.id/api/tts', {
      method: 'POST',
      headers: {
        Origin: 'https://evil.example.com',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text: 'Halo dunia tes tts.' })
    });
    const badOriginRes = await onRequestPost({
      request: badOriginReq,
      env: { ALLOWED_ORIGINS: 'https://cat.studihome.id' }
    });
    expect(badOriginRes.status).toBe(403);
    const badOriginJson = (await badOriginRes.json()) as { code?: string };
    expect(badOriginJson.code).toBe('ORIGIN_NOT_ALLOWED');

    // 2. Disallowed Origin on OPTIONS preflight -> 403
    const badOptRes = await onRequestOptions({
      request: new Request('https://cat.studihome.id/api/tts', {
        method: 'OPTIONS',
        headers: { Origin: 'https://evil.example.com' }
      }),
      env: { ALLOWED_ORIGINS: 'https://cat.studihome.id' }
    });
    expect(badOptRes.status).toBe(403);

    // 3. Allowed Origin without Bearer token when Supabase env is configured -> 401 AUTH_REQUIRED
    const unauthReq = new Request('https://cat.studihome.id/api/tts', {
      method: 'POST',
      headers: {
        Origin: 'https://cat.studihome.id',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text: 'Pembahasan soal TIU silogisme.' })
    });
    const unauthRes = await onRequestPost({
      request: unauthReq,
      env: {
        ALLOWED_ORIGINS: 'https://cat.studihome.id',
        SUPABASE_URL: 'https://demo.supabase.co',
        SUPABASE_ANON_KEY: 'anon-key'
      }
    });
    expect(unauthRes.status).toBe(401);
    const unauthJson = (await unauthRes.json()) as { code?: string };
    expect(unauthJson.code).toBe('AUTH_REQUIRED');

    // 4. Valid Supabase Bearer token passes auth check cleanly
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ id: 'user-uuid-123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );
    const authedReq = new Request('https://cat.studihome.id/api/tts', {
      method: 'POST',
      headers: {
        Origin: 'https://cat.studihome.id',
        Authorization: 'Bearer valid-jwt-token',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text: 'Pembahasan soal TIU silogisme cepat.' })
    });
    const authedRes = await onRequestPost({
      request: authedReq,
      env: {
        ALLOWED_ORIGINS: 'https://cat.studihome.id',
        SUPABASE_URL: 'https://demo.supabase.co',
        SUPABASE_ANON_KEY: 'anon-key'
      }
    });
    // Missing GEMINI_API_KEY gracefully falls back to browser speech after auth passes
    expect(authedRes.status).toBe(200);
    const authedJson = (await authedRes.json()) as { code?: string; fallback?: string };
    expect(authedJson.code).toBe('MISSING_API_KEY');
    expect(authedJson.fallback).toBe('browser_speech');
  });

  it('deduplicates legacy and pre-duplicated sandbox managedUsers IDs on migration so React never sees duplicate keys', () => {
    window.localStorage.setItem(
      'cat_siap_asn_2027_v1',
      JSON.stringify({
        schemaVersion: 10,
        managedUsers: [
          {
            id: 'usr-admin-1',
            name: 'Admin Lama',
            email: 'admin@legacy.example',
            whatsapp: '081200000000',
            role: 'admin',
            packageId: 'paket-pppk-guru-bidang',
            packageTitle: 'Akses Penuh Administrator',
            loginCode: 'DEV-ADMIN-2027',
            enabled: true,
            approvedAt: '2026-11-26T10:00:00.000Z'
          },
          {
            id: 'usr-guru-1',
            name: 'Rina Lama',
            email: 'rina@legacy.example',
            whatsapp: '081234567801',
            role: 'participant',
            packageId: 'paket-pppk-guru-bidang',
            packageTitle: 'Paket PPPK Guru',
            loginCode: 'DEV-GURU-01',
            enabled: true,
            approvedAt: '2026-11-26T15:10:00.000Z'
          },
          {
            id: 'usr-guru-1',
            name: 'Rina Kartika, S.Pd.',
            email: 'rina.guru@siapasn.local',
            whatsapp: '6281234567801',
            role: 'participant',
            packageId: 'paket-pppk-guru-bidang',
            packageTitle: 'Paket PPPK Guru & Bidang Lainnya',
            loginCode: 'DEV-GURU-01',
            enabled: true,
            approvedAt: '2026-11-26T15:10:00.000Z'
          },
          {
            id: 'usr-nakes-1',
            name: 'Sinta Lama',
            email: 'sinta@legacy.example',
            whatsapp: '081234567803',
            role: 'participant',
            packageId: 'paket-pppk-nakes',
            packageTitle: 'Paket Nakes',
            loginCode: 'DEV-NAKES-01',
            enabled: true,
            approvedAt: '2026-11-26T16:20:00.000Z'
          },
          {
            id: 'usr-nonguru-1',
            name: 'Budi Lama',
            email: 'budi@legacy.example',
            whatsapp: '081234567802',
            role: 'participant',
            packageId: 'paket-non-guru',
            packageTitle: 'Paket Non-Guru',
            loginCode: 'DEV-NONGURU-01',
            enabled: true,
            approvedAt: '2026-11-26T12:45:00.000Z'
          },
          {
            id: 'usr-cpns-1',
            name: 'Dimas Lama',
            email: 'dimas@legacy.example',
            whatsapp: '081234567804',
            role: 'participant',
            packageId: 'paket-cpns-teknis',
            packageTitle: 'Paket CPNS',
            loginCode: 'DEV-CPNS-01',
            enabled: true,
            approvedAt: '2026-11-26T17:00:00.000Z'
          }
        ],
        orders: []
      })
    );

    const migrated = loadLocalCatState();
    const ids = migrated.managedUsers.map(u => u.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual([
      'usr-admin-1',
      'usr-guru-1',
      'usr-nakes-1',
      'usr-nonguru-1',
      'usr-cpns-1'
    ]);
    // Prefers canonical @siapasn.local entry when same id existed twice
    expect(
      migrated.managedUsers.find(u => u.id === 'usr-guru-1')?.email
    ).toBe('rina.guru@siapasn.local');
  });
});
