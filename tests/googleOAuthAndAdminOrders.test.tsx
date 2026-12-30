// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import {
  approveOrder,
  buildCustomerGoogleApprovalWaUrl,
  createOrder,
  getManagedUsers,
  getOrders,
  rejectOrder,
  toggleManagedUserEnabled
} from '../src/engine/localCatStorage';
import PendingApprovalCard from '../src/components/PendingApprovalCard';

describe('Logika Pesanan & Multi-Paket Aman (Local Storage)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('mendeduplikasi order pending identik untuk email & paket yang sama', () => {
    const first = createOrder({
      buyerName: 'Budi Santoso',
      buyerEmail: 'budi.santoso@gmail.com',
      buyerWhatsapp: '081234567890',
      packageId: 'pkg-01',
      packageTitle: 'SKD CPNS 2026/2027',
      amount: 49000
    });
    const second = createOrder({
      buyerName: 'Budi Santoso Updated',
      buyerEmail: 'BUDI.SANTOSO@gmail.com',
      buyerWhatsapp: '081299998888',
      packageId: 'pkg-01',
      packageTitle: 'SKD CPNS 2026/2027',
      amount: 49000
    });

    expect(second.id).toBe(first.id);
    const matching = getOrders().filter(
      o => o.buyerEmail.toLowerCase() === 'budi.santoso@gmail.com'
    );
    expect(matching.length).toBe(1);
    expect(matching[0].buyerName).toBe('Budi Santoso Updated');
    expect(matching[0].buyerWhatsapp).toBe('081299998888');
  });

  it('menolak order ke-2 TIDAK mencabut paket order ke-1 yang sudah disetujui', () => {
    const orderA = createOrder({
      buyerName: 'Siti Rahma',
      buyerEmail: 'siti.rahma@gmail.com',
      buyerWhatsapp: '081211112222',
      packageId: 'pkg-01',
      packageTitle: 'SKD CPNS 2026/2027',
      amount: 49000
    });
    const orderB = createOrder({
      buyerName: 'Siti Rahma',
      buyerEmail: 'siti.rahma@gmail.com',
      buyerWhatsapp: '081211112222',
      packageId: 'pkg-04',
      packageTitle: 'PPPK Teknis & Operasional',
      amount: 59000
    });

    approveOrder(orderA.id);
    approveOrder(orderB.id);

    const userAfterBoth = getManagedUsers().find(
      u => u.email.toLowerCase() === 'siti.rahma@gmail.com'
    )!;
    expect(userAfterBoth.enabled).toBe(true);
    expect(userAfterBoth.ownedPackageIds).toContain('pkg-01');
    expect(userAfterBoth.ownedPackageIds).toContain('pkg-04');

    // Tolak order ke-2 (pkg-04) -> pkg-01 harus tetap aktif!
    const rejB = rejectOrder(orderB.id);
    expect(rejB.keptActive).toBe(true);
    const userAfterRejB = rejB.users.find(
      u => u.email.toLowerCase() === 'siti.rahma@gmail.com'
    )!;
    expect(userAfterRejB.enabled).toBe(true);
    expect(userAfterRejB.packageId).toBe('pkg-01');
    expect(userAfterRejB.ownedPackageIds).toEqual(['pkg-01']);

    // Tolak order terakhir (pkg-01) -> akun baru dinonaktifkan!
    const rejA = rejectOrder(orderA.id);
    expect(rejA.keptActive).toBe(false);
    const userAfterRejA = rejA.users.find(
      u => u.email.toLowerCase() === 'siti.rahma@gmail.com'
    )!;
    expect(userAfterRejA.enabled).toBe(false);
    expect(userAfterRejA.ownedPackageIds).toEqual([]);
  });

  it('melindungi akun Admin agar tidak dapat dinonaktifkan', () => {
    const adminUser = getManagedUsers().find(u => u.role === 'admin')!;
    expect(() => toggleManagedUserEnabled(adminUser.id, false)).toThrow(
      /Administrator/
    );
  });

  it('membentuk tautan WA persetujuan Gmail yang aman tanpa kode 8 angka', () => {
    const href = buildCustomerGoogleApprovalWaUrl({
      customerName: 'Dina Pertiwi',
      customerEmail: 'dina@gmail.com',
      customerWhatsapp: '081234567890',
      packageTitle: 'Lengkap Guru'
    });
    expect(href).toMatch(/^https:\/\/wa\.me\/6281234567890\?text=/);
    const decoded = decodeURIComponent(href);
    expect(decoded).toContain('dina@gmail.com');
    expect(decoded).toContain('Lanjutkan dengan Google');
    expect(decoded).toContain('Lengkap Guru');
  });
});

describe('Layar Menunggu Persetujuan Admin (PendingApprovalCard)', () => {
  it('menampilkan status menunggu, daftar pesanan, tautan WA aman, tanpa tombol bypass akses', () => {
    render(
      <PendingApprovalCard
        email="peserta.baru@gmail.com"
        fullName="Peserta Baru"
        orders={[
          {
            id: 'ORD-ABC123',
            package_id: 'pkg-02',
            package_title: 'Lengkap Guru',
            amount: 69000,
            status: 'pending',
            created_at: '2026-12-21T00:00:00Z'
          }
        ]}
        whatsappAdmin="6285111581115"
        onRefresh={() => {}}
        onOrderPackage={() => {}}
        onTryDemo={() => {}}
        onSignOut={() => {}}
      />
    );

    expect(screen.getByTestId('pending-approval-gate')).toBeTruthy();
    expect(screen.getByText('Order Menunggu Persetujuan Admin')).toBeTruthy();
    expect(screen.getByText('peserta.baru@gmail.com')).toBeTruthy();
    expect(screen.getByText('Lengkap Guru')).toBeTruthy();
    expect(screen.getByText('Menunggu Verifikasi')).toBeTruthy();
    const waLink = screen.getByTestId(
      'pending-wa-confirm-btn'
    ) as HTMLAnchorElement;
    expect(waLink.rel).toBe('noopener noreferrer');
    expect(decodeURIComponent(waLink.href)).toContain('peserta.baru@gmail.com');
    expect(screen.queryByText(/Buka Panel Admin/i)).toBeNull();
  });
});

describe('SQL Migrasi 14: Google OAuth, 6 Paket Kanonik & Multi-Order Safe Reject', () => {
  it('berjalan idempoten di Postgres dan mengamankan akses pending & multi-order', async () => {
    const db = new PGlite();
    try {
      await db.exec(
        'create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key, email text);'
      );
      await db.exec(readFileSync('install/01-database.sql', 'utf8'));
      await db.exec(readFileSync('install/02-seed.sql', 'utf8'));
      await db.exec(readFileSync('install/05-orders-realtime.sql', 'utf8'));

      const ownerId = randomUUID();
      const buyerId = randomUUID();
      await db.query('insert into auth.users values($1,$2)', [
        ownerId,
        'idstudihome@gmail.com'
      ]);
      await db.query('insert into auth.users values($1,$2)', [
        buyerId,
        'rina.google@gmail.com'
      ]);

      const sql14 = readFileSync(
        'install/sql/14-google-oauth-and-order-approval.sql',
        'utf8'
      );
      // Jalankan 2x untuk membuktikan 100% idempoten
      await db.exec(sql14);
      const res = await db.exec(sql14);
      const last = res[res.length - 1];
      expect(last.rows[0]).toEqual({
        pkg01_ready: true,
        pkg06_ready: true,
        orders_rpc_ready: true
      });

      // 1. Akun owner idstudihome@gmail.com otomatis dipromosikan
      const ownerRow = await db.query<{ role: string; enabled: boolean }>(
        'select role, enabled from cat_private.users where id = $1',
        [ownerId]
      );
      expect(ownerRow.rows[0]).toEqual({ role: 'owner', enabled: true });

      // 2. Peserta Google baru otomatis dibuat dengan enabled = false & verified_package_ids = []
      const pendingProf = await db.query<{ d: Record<string, unknown> }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [buyerId, 'get_verified_profile', '{}']
      );
      expect(pendingProf.rows[0].d.enabled).toBe(false);
      expect(pendingProf.rows[0].d.role).toBe('participant');
      expect(pendingProf.rows[0].d.verified_package_ids).toEqual([]);

      // 3. Order paket pkg-01 masuk & deduplikasi bila dikirim 2x
      const ord1 = await db.query<{ d: { id: string; amount: number } }>(
        'select public.cat_orders_rpc(null,$1,$2::jsonb) as d',
        [
          'public_order',
          JSON.stringify({
            id: 'ORD-GGL-001',
            buyerName: 'Rina Google',
            buyerEmail: 'rina.google@gmail.com',
            buyerWhatsapp: '081234567890',
            packageId: 'pkg-01',
            packageTitle: 'SKD CPNS 2026/2027',
            amount: 1000 // coba manipulasi harga -> wajib dikunci ke 49000!
          })
        ]
      );
      expect(ord1.rows[0].d.amount).toBe(49000);

      const ord1Dup = await db.query<{ d: { id: string } }>(
        'select public.cat_orders_rpc(null,$1,$2::jsonb) as d',
        [
          'public_order',
          JSON.stringify({
            id: 'ORD-GGL-001-DUP',
            buyerName: 'Rina Google',
            buyerEmail: 'rina.google@gmail.com',
            buyerWhatsapp: '081234567890',
            packageId: 'pkg-01',
            packageTitle: 'SKD CPNS 2026/2027',
            amount: 49000
          })
        ]
      );
      expect(ord1Dup.rows[0].d.id).toBe('ORD-GGL-001');

      // 4. Owner menyetujui Order 1 (pkg-01) & Order 2 (pkg-04) tanpa kode 8 angka
      await db.query(
        'select public.cat_orders_rpc(null,$1,$2::jsonb)',
        [
          'public_order',
          JSON.stringify({
            id: 'ORD-GGL-002',
            buyerName: 'Rina Google',
            buyerEmail: 'rina.google@gmail.com',
            buyerWhatsapp: '081234567890',
            packageId: 'pkg-04',
            packageTitle: 'PPPK Teknis & Operasional',
            amount: 59000
          })
        ]
      );
      await db.query('select public.cat_orders_rpc($1,$2,$3::jsonb)', [
        ownerId,
        'admin_finalize_approve_order',
        JSON.stringify({
          order_id: 'ORD-GGL-001',
          user_id: buyerId,
          login_code: '',
          auth_provider: 'google'
        })
      ]);
      await db.query('select public.cat_orders_rpc($1,$2,$3::jsonb)', [
        ownerId,
        'admin_finalize_approve_order',
        JSON.stringify({
          order_id: 'ORD-GGL-002',
          user_id: buyerId,
          login_code: '',
          auth_provider: 'google'
        })
      ]);

      // 5. Tolak Order 2 -> Order 1 tetap aktif!
      const rej2 = await db.query<{ d: { kept_active: boolean } }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [
          ownerId,
          'admin_reject_order',
          JSON.stringify({ order_id: 'ORD-GGL-002' })
        ]
      );
      expect(rej2.rows[0].d.kept_active).toBe(true);

      const afterRej2 = await db.query<{ d: Record<string, unknown> }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [buyerId, 'get_verified_profile', '{}']
      );
      expect(afterRej2.rows[0].d.enabled).toBe(true);
      expect(afterRej2.rows[0].d.verified_package_ids).toEqual(['pkg-01']);

      // 6. Tolak Order 1 (terakhir) -> akun nonaktif & verified_package_ids kosong
      const rej1 = await db.query<{ d: { kept_active: boolean } }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [
          ownerId,
          'admin_reject_order',
          JSON.stringify({ order_id: 'ORD-GGL-001' })
        ]
      );
      expect(rej1.rows[0].d.kept_active).toBe(false);

      const afterRej1 = await db.query<{ d: Record<string, unknown> }>(
        'select public.cat_orders_rpc($1,$2,$3::jsonb) as d',
        [buyerId, 'get_verified_profile', '{}']
      );
      expect(afterRej1.rows[0].d.enabled).toBe(false);
      expect(afterRej1.rows[0].d.verified_package_ids).toEqual([]);
    } finally {
      await db.close();
    }
  }, 30000);
});
