// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { onRequestOptions as catApiOptions, onRequestPost as catApiPost } from '../functions/api/cat-api';
import {
  CatApiError,
  isDeviceLimitError,
  isSessionRevokedOtherDeviceError
} from '../src/api';
import {
  resetUserDeviceQuota,
  saveManagedUsers,
  getManagedUsers
} from '../src/engine/localCatStorage';
import MemberAccountView from '../src/components/MemberAccountView';

describe('Hybrid Single-Device Session & 30-Day Switch Quota', () => {
  let db: PGlite;
  const ownerId = randomUUID();
  const adminId = randomUUID();
  const memberId = randomUUID();
  const otherMemberId = randomUUID();

  const callApi = async (
    action: string,
    data: unknown = {},
    actor: string | null = memberId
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
    actor: string | null = ownerId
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
    await db.exec(readFileSync('install/sql/06-production-hardening.sql', 'utf8'));

    const sql07 = readFileSync('install/sql/07-single-device-session.sql', 'utf8');
    // Pastikan migrasi 07 idempoten (aman dijalankan berulang kali)
    await db.exec(sql07);
    await db.exec(sql07);

    await db.query('insert into auth.users values($1,$2),($3,$4),($5,$6),($7,$8)', [
      ownerId,
      'owner.device@test.id',
      adminId,
      'admin.device@test.id',
      memberId,
      'member.device@test.id',
      otherMemberId,
      'other.device@test.id'
    ]);

    await db.query(
      "insert into cat_private.users(id, role, enabled, full_name, email, package_id, package_title) values($1,'owner',true,'Owner Utama','owner.device@test.id','',''),($2,'admin',true,'Admin Operasional','admin.device@test.id','',''),($3,'participant',true,'Peserta Member','member.device@test.id','paket-cpns-teknis','Paket CPNS & Bidang Teknis Lainnya'),($4,'participant',true,'Peserta Lain','other.device@test.id','paket-non-guru','Paket Non-Guru')",
      [ownerId, adminId, memberId, otherMemberId]
    );
  }, 30000);

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  afterAll(async () => {
    await db?.close();
  });

  it('locks member to 1 active device, does not burn quota on same device, enforces 3 switches per 30 days, and resets after 30 days', async () => {
    // 1. Login perangkat pertama (Dev-1) -> terikat, switch_count = 0
    const d1First = await callApi('register_device_login', {
      device_id: 'dev-phone-1',
      device_label: 'Android · Chrome',
      session_token: 'tok-1a'
    });
    expect(d1First.allowed).toBe(true);
    expect(d1First.switched).toBe(false);
    expect(d1First.switch_count).toBe(0);
    expect(d1First.remaining_switches).toBe(3);

    // Login ulang di device_id sama -> kuota TETAP 0/3 (session_token baru diperbarui)
    const d1Relogin = await callApi('register_device_login', {
      device_id: 'dev-phone-1',
      device_label: 'Android · Chrome',
      session_token: 'tok-1b'
    });
    expect(d1Relogin.switched).toBe(false);
    expect(d1Relogin.switch_count).toBe(0);
    expect(d1Relogin.remaining_switches).toBe(3);

    // Token lama tok-1a pada perangkat sama pun tertolak setelah relogin tok-1b
    await expect(
      callApi('check_device_session', {
        device_id: 'dev-phone-1',
        session_token: 'tok-1a'
      })
    ).rejects.toThrow(/SESSION_REVOKED_OTHER_DEVICE/);

    // tok-1b valid untuk packages & start
    const pkgs = await callApi('packages', {
      device_id: 'dev-phone-1',
      session_token: 'tok-1b'
    });
    expect(Array.isArray(pkgs)).toBe(true);
    expect(pkgs.length).toBeGreaterThan(0);

    // 2. Pindah ke perangkat 2 (switch 1/3) -> otomatis mencabut dev-phone-1
    const d2 = await callApi('register_device_login', {
      device_id: 'dev-laptop-2',
      device_label: 'Windows · Chrome',
      session_token: 'tok-2'
    });
    expect(d2.switched).toBe(true);
    expect(d2.previous_device_label).toBe('Android · Chrome');
    expect(d2.switch_count).toBe(1);
    expect(d2.remaining_switches).toBe(2);

    await expect(
      callApi('check_device_session', {
        device_id: 'dev-phone-1',
        session_token: 'tok-1b'
      })
    ).rejects.toThrow(/SESSION_REVOKED_OTHER_DEVICE/);

    await expect(
      callApi('packages', {
        device_id: 'dev-phone-1',
        session_token: 'tok-1b'
      })
    ).rejects.toThrow(/SESSION_REVOKED_OTHER_DEVICE/);

    // Perangkat 2 berjalan normal
    const d2Check = await callApi('check_device_session', {
      device_id: 'dev-laptop-2',
      session_token: 'tok-2'
    });
    expect(d2Check.ok).toBe(true);
    expect(d2Check.remaining_switches).toBe(2);

    // 3. Pindah perangkat ke-2 dan ke-3 dalam 30 hari -> kuota mencapai 3/3
    const d3 = await callApi('register_device_login', {
      device_id: 'dev-tablet-3',
      device_label: 'iPad · Safari',
      session_token: 'tok-3'
    });
    expect(d3.switch_count).toBe(2);
    expect(d3.remaining_switches).toBe(1);

    const d4 = await callApi('register_device_login', {
      device_id: 'dev-pc-4',
      device_label: 'Linux · Firefox',
      session_token: 'tok-4'
    });
    expect(d4.switch_count).toBe(3);
    expect(d4.remaining_switches).toBe(0);

    // Login ulang di device_id aktif saat ini (dev-pc-4) MASIH BOLEH meski sisa kuota pindah = 0
    const d4Relogin = await callApi('register_device_login', {
      device_id: 'dev-pc-4',
      device_label: 'Linux · Firefox',
      session_token: 'tok-4b'
    });
    expect(d4Relogin.allowed).toBe(true);
    expect(d4Relogin.switch_count).toBe(3);

    // 4. Percobaan pindah perangkat ke-4 dalam 30 hari -> DITOLAK DEVICE_LIMIT_REACHED
    await expect(
      callApi('register_device_login', {
        device_id: 'dev-phone-5',
        device_label: 'iPhone · Safari',
        session_token: 'tok-5'
      })
    ).rejects.toThrow(/DEVICE_LIMIT_REACHED/);

    // Pastikan dev-pc-4 tidak terganggu karena upaya ke-5 gagal
    const stillValid = await callApi('check_device_session', {
      device_id: 'dev-pc-4',
      session_token: 'tok-4b'
    });
    expect(stillValid.ok).toBe(true);

    // 5. Simulasikan jendela 30 hari telah lewat -> kuota reset otomatis saat login
    await db.query(
      "update cat_private.users set device_switch_window_start = clock_timestamp() - interval '31 days' where id = $1",
      [memberId]
    );
    const d5AfterWindow = await callApi('register_device_login', {
      device_id: 'dev-phone-5',
      device_label: 'iPhone · Safari',
      session_token: 'tok-5b'
    });
    expect(d5AfterWindow.allowed).toBe(true);
    expect(d5AfterWindow.switched).toBe(true);
    expect(d5AfterWindow.switch_count).toBe(1);
    expect(d5AfterWindow.remaining_switches).toBe(2);
  });

  it('exempts owner and admin roles from 1-device lock and 30-day switch quota', async () => {
    const ownerPc = await callApi(
      'register_device_login',
      {
        device_id: 'owner-pc',
        device_label: 'Windows · Edge',
        session_token: 'owner-tok-1'
      },
      ownerId
    );
    expect(ownerPc.unlimited).toBe(true);

    const ownerHp = await callApi(
      'register_device_login',
      {
        device_id: 'owner-hp',
        device_label: 'Android · Chrome',
        session_token: 'owner-tok-2'
      },
      ownerId
    );
    expect(ownerHp.unlimited).toBe(true);
    expect(ownerHp.switched).toBe(false);

    // Keduanya tetap aktif bersamaan untuk owner
    expect(
      (
        await callApi(
          'check_device_session',
          { device_id: 'owner-pc', session_token: 'owner-tok-1' },
          ownerId
        )
      ).unlimited
    ).toBe(true);

    // Admin login di 5 perangkat berbeda berturut-turut tetap bebas
    for (let i = 1; i <= 5; i++) {
      const res = await callApi(
        'register_device_login',
        {
          device_id: `admin-dev-${i}`,
          device_label: `Admin Device ${i}`,
          session_token: `admin-tok-${i}`
        },
        adminId
      );
      expect(res.allowed).toBe(true);
      expect(res.unlimited).toBe(true);
      expect(res.switch_limit).toBeNull();
    }
    const adminFirstStillValid = await callApi(
      'check_device_session',
      { device_id: 'admin-dev-1', session_token: 'admin-tok-1' },
      adminId
    );
    expect(adminFirstStillValid.ok).toBe(true);
    expect(adminFirstStillValid.unlimited).toBe(true);
  });

  it('exposes device quota safely in get_verified_profile & admin_orders_sync and allows admin_reset_device', async () => {
    // Member sudah pernah pindah 1x (dari test pertama), naikkan ke 3x
    await callApi(
      'register_device_login',
      { device_id: 'reset-d1', device_label: 'HP 1', session_token: 'rt1' },
      otherMemberId
    );
    await callApi(
      'register_device_login',
      { device_id: 'reset-d2', device_label: 'Laptop 2', session_token: 'rt2' },
      otherMemberId
    );
    await callApi(
      'register_device_login',
      { device_id: 'reset-d3', device_label: 'Tablet 3', session_token: 'rt3' },
      otherMemberId
    );
    await callApi(
      'register_device_login',
      { device_id: 'reset-d4', device_label: 'PC 4', session_token: 'rt4' },
      otherMemberId
    );

    const profileBefore = await callOrders(
      'get_verified_profile',
      {},
      otherMemberId
    );
    expect(profileBefore.active_device_label).toBe('PC 4');
    expect(profileBefore.device_switch_count).toBe(3);
    expect(profileBefore.device_switch_remaining).toBe(0);
    expect(profileBefore.device_unlimited).toBe(false);

    const adminSyncBefore = await callOrders('admin_orders_sync', {}, adminId);
    const otherRow = adminSyncBefore.users.find(
      (u: { id: string }) => u.id === otherMemberId
    );
    expect(otherRow.activeDeviceLabel).toBe('PC 4');
    expect(otherRow.deviceSwitchCount).toBe(3);
    expect(otherRow.deviceUnlimited).toBe(false);
    expect(otherRow.loginCode).toBe('');

    const adminRow = adminSyncBefore.users.find(
      (u: { id: string }) => u.id === adminId
    );
    expect(adminRow.deviceUnlimited).toBe(true);

    // Member biasa dilarang reset perangkat siapa pun
    await expect(
      callApi('admin_reset_device', { user_id: otherMemberId }, otherMemberId)
    ).rejects.toThrow(/FORBIDDEN/);

    // Admin dilarang reset perangkat milik owner/admin
    await expect(
      callApi('admin_reset_device', { user_id: ownerId }, adminId)
    ).rejects.toThrow(/PROTECTED_USER/);

    // Admin reset perangkat member -> kembali 0/3 dan bisa login perangkat baru lagi
    const resetRes = await callApi(
      'admin_reset_device',
      { user_id: otherMemberId },
      adminId
    );
    expect(resetRes.ok).toBe(true);
    expect(resetRes.reset).toBe(true);

    const profileAfter = await callOrders(
      'get_verified_profile',
      {},
      otherMemberId
    );
    expect(profileAfter.active_device_label).toBe('');
    expect(profileAfter.device_switch_count).toBe(0);
    expect(profileAfter.device_switch_remaining).toBe(3);

    const freshLogin = await callApi(
      'register_device_login',
      { device_id: 'reset-d5', device_label: 'HP Baru', session_token: 'rt5' },
      otherMemberId
    );
    expect(freshLogin.allowed).toBe(true);
    expect(freshLogin.switch_count).toBe(0);
  });

  it('forwards x-device-id, x-device-label, and x-session-token in Cloudflare Proxy & allows them in CORS', async () => {
    const optRes = await catApiOptions({
      request: new Request('https://cat.studihome.id/api/cat-api', {
        method: 'OPTIONS',
        headers: {
          Origin: 'https://cat.studihome.id',
          Host: 'cat.studihome.id'
        }
      }),
      env: {
        CF_PAGES: '1',
        ALLOWED_ORIGINS: 'https://cat.studihome.id'
      }
    });
    expect(optRes.status).toBe(204);
    const allowedHeaders =
      optRes.headers.get('Access-Control-Allow-Headers') || '';
    expect(allowedHeaders).toContain('x-device-id');
    expect(allowedHeaders).toContain('x-device-label');
    expect(allowedHeaders).toContain('x-session-token');

    let capturedHeaders: Record<string, string> = {};
    vi.spyOn(globalThis, 'fetch').mockImplementationOnce(async (_url, init) => {
      capturedHeaders = (init?.headers as Record<string, string>) || {};
      return new Response(JSON.stringify({ data: { ok: true } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    });

    const postRes = await catApiPost({
      request: new Request('https://cat.studihome.id/api/cat-api', {
        method: 'POST',
        headers: {
          Origin: 'https://cat.studihome.id',
          Host: 'cat.studihome.id',
          Authorization: 'Bearer jwt-abc',
          apikey: 'anon-xyz',
          'x-device-id': 'dev-123',
          'x-device-label': 'Android · Chrome',
          'x-session-token': 'sess-999'
        },
        body: JSON.stringify({ action: 'profile', data: {} })
      }),
      env: {
        CF_PAGES: '1',
        ALLOWED_ORIGINS: 'https://cat.studihome.id',
        SUPABASE_URL: 'https://demo-project.supabase.co'
      }
    });

    expect(postRes.status).toBe(200);
    expect(capturedHeaders['x-device-id']).toBe('dev-123');
    expect(capturedHeaders['x-device-label']).toBe('Android · Chrome');
    expect(capturedHeaders['x-session-token']).toBe('sess-999');
  });

  it('provides clean local fallback resetUserDeviceQuota, error type guards, and MemberAccountView device status UI', () => {
    saveManagedUsers([
      {
        id: 'u-local-1',
        name: 'Peserta Uji',
        email: 'peserta@uji.id',
        whatsapp: '6281234567890',
        role: 'participant',
        packageId: 'paket-non-guru',
        packageTitle: 'Paket Non-Guru',
        loginCode: '11223344',
        enabled: true,
        approvedAt: new Date().toISOString(),
        activeDeviceLabel: 'Android · Chrome',
        deviceSwitchCount: 3,
        deviceSwitchLimit: 3
      }
    ]);

    const resetResult = resetUserDeviceQuota('u-local-1');
    expect(resetResult.user.deviceSwitchCount).toBe(0);
    expect(resetResult.user.activeDeviceLabel).toBe('');
    expect(getManagedUsers()[0].deviceSwitchCount).toBe(0);

    expect(
      isDeviceLimitError(new CatApiError('Kuota habis', 'DEVICE_LIMIT_REACHED'))
    ).toBe(true);
    expect(
      isSessionRevokedOtherDeviceError(
        new CatApiError('Sesi dihentikan', 'SESSION_REVOKED_OTHER_DEVICE')
      )
    ).toBe(true);

    render(
      React.createElement(MemberAccountView, {
        activeUser: {
          id: 'u-1',
          name: 'Peserta Satu',
          email: 'satu@uji.id',
          whatsapp: '628123456789',
          role: 'participant',
          packageId: 'paket-non-guru',
          packageTitle: 'Paket Non-Guru',
          loginCode: '',
          enabled: true,
          approvedAt: new Date().toISOString()
        },
        serverProfile: {
          role: 'participant',
          enabled: true,
          active_device_label: 'Windows · Edge',
          device_switch_count: 2,
          device_switch_limit: 3,
          device_switch_remaining: 1,
          device_unlimited: false
        },
        isAdmin: false,
        orderedPackage: undefined,
        participant: {
          fullName: 'Peserta Satu',
          nik: '',
          participantNumber: '',
          formation: 'Non-Guru',
          agency: '',
          location: '',
          pinSession: ''
        },
        history: [],
        whatsappAdmin: '6285111581115',
        examTextScale: 'comfort',
        onChangeExamTextScale: () => {},
        onSaveParticipant: () => {},
        onOpenAttempt: () => {},
        onGoLatihan: () => {},
        onGoSimulasi: () => {},
        onGoAdmin: () => {},
        onLogout: () => {}
      })
    );

    expect(screen.getByTestId('account-device-status').textContent).toContain(
      'Windows · Edge'
    );
    expect(screen.getByTestId('account-device-quota').textContent).toContain(
      '2 / 3 terpakai (sisa 1x)'
    );
  });
});
