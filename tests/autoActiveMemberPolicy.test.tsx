// @vitest-environment jsdom
import React from 'react';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach } from 'vitest';
import { PGlite } from '@electric-sql/pglite';
import { sanitizeDeviceLabel } from '../src/api';
import PendingApprovalCard from '../src/components/PendingApprovalCard';
import AdminMembersPanel from '../src/components/admin/AdminMembersPanel';
import type { ManagedUser2027, SalesPackage2027 } from '../src/types';

afterEach(() => {
  cleanup();
});

const SAMPLE_PACKAGES: SalesPackage2027[] = [
  {
    id: 'pkg-01',
    packageCode: 'PKG-01',
    title: 'SKD CPNS 2026/2027',
    subtitle: 'TWK, TIU, TKP',
    category: 'CPNS',
    price: 49000,
    features: [],
    examPackageIds: ['skd-110']
  }
];

describe('Auto-Active Member Policy — Device Label Sanitizer & Edge Guard', () => {
  it('membersihkan seluruh varian mojibake label perangkat menjadi pemisah bersih', () => {
    expect(sanitizeDeviceLabel('Windows Ã¯Â¿Â½ Chrome')).toBe('Windows · Chrome');
    expect(sanitizeDeviceLabel('Windows ï¿½ Chrome')).toBe('Windows · Chrome');
    expect(sanitizeDeviceLabel('Mac Â· Safari')).toBe('Mac · Safari');
    expect(sanitizeDeviceLabel('Linux \uFFFD Firefox')).toBe('Linux · Firefox');
    expect(sanitizeDeviceLabel('Android - Chrome')).toBe('Android · Chrome');
    expect(sanitizeDeviceLabel('Windows · Chrome')).toBe('Windows · Chrome');
    expect(sanitizeDeviceLabel('')).toBe('');
    expect(sanitizeDeviceLabel(null)).toBe('');
  });

  it('memastikan cat-api mengutamakan payload JSON UTF-8 dan hanya mengikat sesi saat enabled = true', () => {
    const edgeCode = readFileSync('install/functions/index.ts', 'utf8');
    expect(edgeCode).toContain('function sanitizeDeviceLabel');
    const jsonLabelIdx = edgeCode.indexOf("typeof data.device_label === 'string'");
    const headerLabelIdx = edgeCode.indexOf("req.headers.get('x-device-label')");
    expect(jsonLabelIdx).toBeGreaterThan(0);
    expect(headerLabelIdx).toBeGreaterThan(jsonLabelIdx);
    expect(edgeCode).toContain('if (profObj.enabled === true)');
  });
});

describe('PendingApprovalCard — 4 Status Akun Jelas', () => {
  const baseProps = {
    email: 'baru.google@gmail.com',
    fullName: 'Siti Rahma',
    whatsappAdmin: '6285111581115',
    onRefresh: () => {},
    onOrderPackage: () => {},
    onTryDemo: () => {},
    onSignOut: () => {}
  };

  it('menampilkan Akun Aktif · Belum Ada Paket Terbuka untuk member Google baru tanpa order', () => {
    render(<PendingApprovalCard {...baseProps} orders={[]} />);
    expect(screen.getByText('Akun Aktif · Belum Ada Paket Terbuka')).toBeTruthy();
    expect(screen.getByTestId('pending-order-pkg-btn')).toBeTruthy();
    expect(screen.getByTestId('pending-latihan-btn')).toBeTruthy();
  });

  it('menampilkan Order Menunggu Persetujuan Admin bila ada order pending', () => {
    render(
      <PendingApprovalCard
        {...baseProps}
        orders={[
          {
            id: 'ORD-P1',
            package_id: 'pkg-01',
            package_title: 'SKD CPNS 2026/2027',
            amount: 49000,
            status: 'pending',
            created_at: '2026-12-29T00:00:00Z'
          }
        ]}
      />
    );
    expect(screen.getByText('Order Menunggu Persetujuan Admin')).toBeTruthy();
  });

  it('menampilkan Pesanan Perlu Dicek Ulang bila seluruh order berstatus rejected', () => {
    render(
      <PendingApprovalCard
        {...baseProps}
        orders={[
          {
            id: 'ORD-R1',
            package_id: 'pkg-01',
            package_title: 'SKD CPNS 2026/2027',
            amount: 49000,
            status: 'rejected',
            created_at: '2026-12-29T00:00:00Z'
          }
        ]}
      />
    );
    expect(screen.getByText('Pesanan Perlu Dicek Ulang')).toBeTruthy();
  });

  it('menampilkan Akun Dinonaktifkan oleh Pengelola saat accountDisabled = true dan menyembunyikan aksi paket/demo', () => {
    render(<PendingApprovalCard {...baseProps} accountDisabled orders={[]} />);
    expect(screen.getByText('Akun Dinonaktifkan oleh Pengelola')).toBeTruthy();
    expect(screen.queryByTestId('pending-order-pkg-btn')).toBeNull();
    expect(screen.queryByTestId('pending-latihan-btn')).toBeNull();
    expect(screen.getByTestId('pending-wa-confirm-btn')).toBeTruthy();
  });
});

describe('AdminMembersPanel — Label Perangkat Bersih & Struktur Tabel Rapi', () => {
  it('merender label perangkat bebas mojibake dan tombol aksi Reset Sesi / Nonaktifkan', () => {
    const users: ManagedUser2027[] = [
      {
        id: 'u-1',
        name: 'Budi Santoso Panjang Sekali',
        email: 'budi.santoso.asn.2027@example.com',
        whatsapp: '081234567890',
        role: 'participant',
        enabled: true,
        packageId: 'pkg-01',
        packageTitle: 'SKD CPNS 2026/2027',
        ownedPackageIds: ['pkg-01'],
        activeDeviceLabel: 'Windows Ã¯Â¿Â½ Chrome',
        deviceSwitchCount: 1,
        deviceSwitchLimit: 3
      }
    ];

    const { container } = render(
      <AdminMembersPanel
        users={users}
        salesPackages={SAMPLE_PACKAGES}
        onToggleEnabled={() => {}}
        onResetDevice={() => {}}
      />
    );

    expect(container.querySelector('table.admin-members-table')).toBeTruthy();
    expect(container.textContent).not.toContain('Ã¯Â¿Â½');
    expect(screen.getByText('Windows · Chrome')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Reset Sesi/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Nonaktifkan/i })).toBeTruthy();
  });
});

describe('SQL Migrasi 25: Auto-Enable Member Google Baru, Anti-Bypass Ban & Zero Paywall Leak', () => {
  it('berjalan idempoten di Postgres (PGlite), menjaga paywall & anti-bypass ban, serta membersihkan mojibake DB', async () => {
    const db = new PGlite();
    try {
      await db.exec(
        'create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key, email text, email_confirmed_at timestamptz, raw_user_meta_data jsonb, raw_app_meta_data jsonb);'
      );
      await db.exec(readFileSync('install/01-database.sql', 'utf8'));
      await db.exec(readFileSync('install/02-seed.sql', 'utf8'));
      await db.exec(readFileSync('install/05-orders-realtime.sql', 'utf8'));
      await db.exec(readFileSync('install/sql/12-dynamic-package-entitlements.sql', 'utf8'));
      await db.exec(readFileSync('install/sql/14-google-oauth-and-order-approval.sql', 'utf8'));

      // Simulasikan akun lama yang dinonaktifkan manual oleh Owner + mojibake lama di DB
      const bannedId = randomUUID();
      const adminId = randomUUID();
      const newGoogleId = randomUUID();

      await db.query(
        "insert into auth.users values($1,$2,now(),'{\"full_name\":\"Akun Diblokir\"}'::jsonb,'{\"provider\":\"google\"}'::jsonb)",
        [bannedId, 'banned.member@example.com']
      );
      await db.query(
        "insert into cat_private.users(id, role, enabled, full_name, email, auth_provider, active_device_label) values($1,'participant',false,'Akun Diblokir','banned.member@example.com','google',$2)",
        [bannedId, 'Windows Ã¯Â¿Â½ Chrome']
      );

      // Akun admin eksisting wajib tetap utuh
      await db.query(
        "insert into auth.users values($1,$2,now(),'{\"full_name\":\"Staff Admin\"}'::jsonb,'{\"provider\":\"google\"}'::jsonb)",
        [adminId, 'staff.admin@example.com']
      );
      await db.query(
        "insert into cat_private.users(id, role, enabled, full_name, email, auth_provider, active_device_label) values($1,'admin',true,'Staff Admin','staff.admin@example.com','google',$2)",
        [adminId, 'Linux \uFFFD Firefox']
      );

      // Akun Google baru (belum ada di cat_private.users)
      await db.query(
        "insert into auth.users values($1,$2,now(),'{\"full_name\":\"Member Baru\"}'::jsonb,'{\"provider\":\"google\"}'::jsonb)",
        [newGoogleId, 'member.baru@example.com']
      );

      const sql25 = readFileSync(
        'install/sql/25-auto-enable-new-google-members.sql',
        'utf8'
      );
      // Jalankan 2x untuk memastikan 100% idempoten
      await db.exec(sql25);
      const res = await db.exec(sql25);
      const last = res[res.length - 1];
      expect(last.rows[0]).toEqual({
        enabled_default_true: true,
        device_labels_clean: true
      });

      // 1. Mojibake pada label perangkat eksisting bersih tanpa mengubah enabled/role
      const bannedRow = await db.query<{
        role: string;
        enabled: boolean;
        active_device_label: string;
      }>(
        'select role, enabled, active_device_label from cat_private.users where id = $1',
        [bannedId]
      );
      expect(bannedRow.rows[0]).toEqual({
        role: 'participant',
        enabled: false,
        active_device_label: 'Windows · Chrome'
      });

      const adminRow = await db.query<{
        role: string;
        enabled: boolean;
        active_device_label: string;
      }>(
        'select role, enabled, active_device_label from cat_private.users where id = $1',
        [adminId]
      );
      expect(adminRow.rows[0]).toEqual({
        role: 'admin',
        enabled: true,
        active_device_label: 'Linux · Firefox'
      });

      // 2. Member Google baru -> role='participant', enabled=true, verified_package_ids=[]
      const newProf = await db.query<{ d: Record<string, unknown> }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [newGoogleId, 'get_verified_profile', '{}']
      );
      expect(newProf.rows[0].d.role).toBe('participant');
      expect(newProf.rows[0].d.enabled).toBe(true);
      expect(newProf.rows[0].d.verified_package_ids).toEqual([]);

      // 3. ZERO PAYWALL LEAK: enabled=true tanpa order approved -> is_package_entitled = false
      const entitledBefore = await db.query<{ ok: boolean }>(
        'select cat_private.is_package_entitled($1, $2) as ok',
        [newGoogleId, 'skd-110']
      );
      expect(entitledBefore.rows[0].ok).toBe(false);

      // 4. ANTI-BYPASS BAN: akun disabled login ulang via Google -> tetap enabled=false & 0 paket
      await db.query(
        "insert into cat_private.orders(id, user_id, buyer_name, buyer_email, buyer_whatsapp, package_id, package_title, amount, status) values('ORD-BANNED', $1, 'Banned', 'banned.member@example.com', '081200000000', 'pkg-01', 'SKD CPNS 2026/2027', 49000, 'approved')",
        [bannedId]
      );
      const bannedProf = await db.query<{ d: Record<string, unknown> }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [bannedId, 'get_verified_profile', '{}']
      );
      expect(bannedProf.rows[0].d.enabled).toBe(false);
      expect(bannedProf.rows[0].d.role).toBe('participant');
      expect(bannedProf.rows[0].d.verified_package_ids).toEqual([]);

      const bannedEntitled = await db.query<{ ok: boolean }>(
        'select cat_private.is_package_entitled($1, $2) as ok',
        [bannedId, 'skd-110']
      );
      expect(bannedEntitled.rows[0].ok).toBe(false);

      // 5. Setelah order member baru DISETUJUI Admin/Owner -> paket langsung terbuka
      await db.query(
        "insert into cat_private.orders(id, user_id, buyer_name, buyer_email, buyer_whatsapp, package_id, package_title, amount, status) values('ORD-NEW-01', $1, 'Member Baru', 'member.baru@example.com', '081299999999', 'pkg-01', 'SKD CPNS 2026/2027', 49000, 'approved')",
        [newGoogleId]
      );
      const profAfterApprove = await db.query<{ d: Record<string, unknown> }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [newGoogleId, 'get_verified_profile', '{}']
      );
      expect(profAfterApprove.rows[0].d.verified_package_ids).toEqual(['pkg-01']);

      // 6. Akun admin login ulang -> role='admin' tetap tidak berubah (zero downgrade/escalation)
      const adminProf = await db.query<{ d: Record<string, unknown> }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [adminId, 'get_verified_profile', '{}']
      );
      expect(adminProf.rows[0].d.role).toBe('admin');
      expect(adminProf.rows[0].d.enabled).toBe(true);
    } finally {
      await db.close();
    }
  }, 20000);
});
