// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import PendingApprovalCard from '../src/components/PendingApprovalCard';
import MemberHomeDashboard from '../src/components/MemberHomeDashboard';
import {
  approveOrder,
  createOrder,
  getManagedUsers,
  getOrders,
  getSalesPackages,
  updateMemberContactInfo
} from '../src/engine/localCatStorage';
import {
  CORE_DEFAULT_SALES_PACKAGE_IDS,
  mergeServerPackageConfigs
} from '../src/engine/packageEntitlementsSync';
import type { SalesPackage2027 } from '../src/types';

const SAMPLE_PKG_01: SalesPackage2027 = {
  id: 'pkg-01',
  code: 'PKG-01',
  badge: 'CPNS 2026',
  title: 'SKD CPNS 2026/2027',
  subtitle: 'Paket SKD lengkap',
  originalPrice: 199000,
  discountPrice: 49000,
  features: ['TWK, TIU, TKP'],
  examPackageIds: ['twk-30', 'tiu-35', 'tkp-45', 'skd-110-a'],
  track: 'CPNS'
};

describe('Member Waiting Card & Contact Step (Post-Login Gmail)', () => {
  afterEach(() => {
    cleanup();
  });

  it('menampilkan tombol utama WA konfirmasi, form nama & WA lanjutan, serta tombol Latihan & Dashboard', async () => {
    const onSaveContactInfo = vi.fn().mockResolvedValue(undefined);
    const onTryDemo = vi.fn();
    const onGoDashboard = vi.fn();

    render(
      <PendingApprovalCard
        embedded
        email="peserta.baru@gmail.com"
        fullName=""
        whatsappNumber=""
        whatsappAdmin="6285111581115"
        orders={[
          {
            id: 'ORD-NEW-01',
            package_id: 'pkg-01',
            package_title: 'SKD CPNS 2026/2027',
            amount: 49000,
            status: 'pending',
            created_at: new Date().toISOString()
          }
        ]}
        onRefresh={vi.fn()}
        onOrderPackage={vi.fn()}
        onTryDemo={onTryDemo}
        onGoDashboard={onGoDashboard}
        onSaveContactInfo={onSaveContactInfo}
        onSignOut={vi.fn()}
      />
    );

    const waBtn = screen.getByTestId('pending-wa-confirm-btn') as HTMLAnchorElement;
    expect(waBtn.className).toContain('pending-wa-hero-btn');
    expect(waBtn.href).toMatch(/^https:\/\/wa\.me\/6285111581115\?text=/);
    expect(screen.getByTestId('pending-approval-gate').className).toContain('is-embedded');

    // Form kontak otomatis terbuka bila nama/WA belum lengkap
    expect(screen.getByTestId('pending-contact-form')).toBeTruthy();

    fireEvent.change(screen.getByTestId('pending-contact-name-input'), {
      target: { value: 'Rina Kartika' }
    });
    fireEvent.change(screen.getByTestId('pending-contact-wa-input'), {
      target: { value: '081234567899' }
    });
    fireEvent.click(screen.getByTestId('pending-contact-save-btn'));

    await waitFor(() => {
      expect(onSaveContactInfo).toHaveBeenCalledWith({
        fullName: 'Rina Kartika',
        whatsapp: '6281234567899'
      });
    });

    // Tautan WA langsung memuat nama & nomor WA terbaru
    const updatedWaHref = decodeURIComponent(
      (screen.getByTestId('pending-wa-confirm-btn') as HTMLAnchorElement).href
    );
    expect(updatedWaHref).toContain('Rina Kartika');
    expect(updatedWaHref).toContain('081234567899');

    fireEvent.click(screen.getByTestId('pending-latihan-btn'));
    expect(onTryDemo).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByTestId('pending-dashboard-btn'));
    expect(onGoDashboard).toHaveBeenCalledTimes(1);
  });

  it('menolak penyimpanan bila nama atau nomor WA tidak valid', () => {
    const onSaveContactInfo = vi.fn();
    render(
      <PendingApprovalCard
        email="uji@gmail.com"
        fullName=""
        whatsappNumber=""
        whatsappAdmin="6285111581115"
        orders={[]}
        onRefresh={vi.fn()}
        onOrderPackage={vi.fn()}
        onTryDemo={vi.fn()}
        onSaveContactInfo={onSaveContactInfo}
        onSignOut={vi.fn()}
      />
    );

    fireEvent.change(screen.getByTestId('pending-contact-name-input'), {
      target: { value: 'A' }
    });
    fireEvent.click(screen.getByTestId('pending-contact-save-btn'));
    expect(screen.getByRole('alert').textContent).toMatch(/minimal 2 huruf/i);
    expect(onSaveContactInfo).not.toHaveBeenCalled();
  });
});

describe('MemberHomeDashboard: Paket Terkunci Sebelum Verifikasi & Order Baru Akun Sama', () => {
  afterEach(() => {
    cleanup();
  });

  it('menampilkan paket terkunci & kolom waiting di beranda saat belum punya paket aktif', () => {
    render(
      <MemberHomeDashboard
        participantName="Andi Gmail"
        memberEmail="andi.gmail@gmail.com"
        memberWhatsapp=""
        whatsappAdmin="6285111581115"
        activeSalesPkg={undefined}
        verifiedSalesPackages={[]}
        pendingOrders={[
          {
            id: 'ORD-LOCK-1',
            package_id: 'pkg-02',
            package_title: 'Lengkap Guru',
            amount: 59000,
            status: 'pending',
            created_at: new Date().toISOString()
          }
        ]}
        scopedModules={[]}
        history={[]}
        onSaveContactInfo={vi.fn()}
        onGoLatihan={vi.fn()}
        onGoTryout={vi.fn()}
        onStartModule={vi.fn()}
        onOpenHistory={vi.fn()}
        onOrderPackage={vi.fn()}
      />
    );

    expect(screen.getByTestId('member-home-dashboard')).toBeTruthy();
    expect(screen.getByTestId('pending-approval-gate')).toBeTruthy();
    expect(screen.getAllByText(/Lengkap Guru/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByTestId('pending-wa-confirm-btn')).toBeTruthy();
    expect(screen.getAllByText(/Order Menunggu Persetujuan Admin/i).length).toBeGreaterThanOrEqual(1);
  });

  it('menjaga paket aktif tetap bisa diakses dan menampilkan order baru sebagai terkunci', () => {
    render(
      <MemberHomeDashboard
        participantName="Sari Active"
        memberEmail="sari.active@gmail.com"
        memberWhatsapp="6281211122233"
        whatsappAdmin="6285111581115"
        activeSalesPkg={SAMPLE_PKG_01}
        verifiedSalesPackages={[SAMPLE_PKG_01]}
        pendingOrders={[
          {
            id: 'ORD-NEW-04',
            package_id: 'pkg-04',
            package_title: 'PPPK Teknis & Operasional',
            amount: 59000,
            status: 'pending',
            created_at: new Date().toISOString()
          }
        ]}
        scopedModules={[
          {
            id: 'skd-110-a',
            title: 'Tryout SKD 110',
            mode: 'exam',
            count: 110,
            duration: 6000
          }
        ]}
        history={[]}
        onRefreshStatus={vi.fn()}
        onGoLatihan={vi.fn()}
        onGoTryout={vi.fn()}
        onStartModule={vi.fn()}
        onOpenHistory={vi.fn()}
        onOrderPackage={vi.fn()}
      />
    );

    expect(screen.getByTestId('mhd-locked-orders-section')).toBeTruthy();
    expect(screen.getByTestId('mhd-locked-order-pkg-04')).toBeTruthy();
    expect(screen.getByTestId('mhd-locked-wa-pkg-04')).toBeTruthy();
    expect(screen.getByText('Mulai Tryout')).toBeTruthy();
  });
});

describe('6 Paket Kanonik & Order Baru Tetap Wajib Verifikasi Admin', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('CORE_DEFAULT_SALES_PACKAGE_IDS tepat 6 paket dan mergeServerPackageConfigs menyatukan 4 legacy ID', () => {
    expect(Array.from(CORE_DEFAULT_SALES_PACKAGE_IDS)).toEqual([
      'pkg-01',
      'pkg-02',
      'pkg-03',
      'pkg-04',
      'pkg-05',
      'pkg-06'
    ]);

    const merged = mergeServerPackageConfigs(getSalesPackages(), [
      {
        id: 'paket-cpns-teknis',
        code: 'LEG-1',
        title: 'Legacy CPNS Teknis',
        subtitle: '',
        badge: '',
        original_price: 200000,
        discount_price: 49000,
        features: [],
        exam_package_ids: ['teknis-lainnya-2027'],
        track: 'CPNS',
        is_active: true
      },
      {
        id: 'paket-pppk-guru-bidang',
        code: 'LEG-2',
        title: 'Legacy Guru',
        subtitle: '',
        badge: '',
        original_price: 200000,
        discount_price: 49000,
        features: [],
        exam_package_ids: ['pppk-kompetensi-25'],
        track: 'PPPK_GURU',
        is_active: true
      }
    ]);

    expect(merged).toHaveLength(6);
    const pkg01 = merged.find(p => p.id === 'pkg-01')!;
    const pkg02 = merged.find(p => p.id === 'pkg-02')!;
    expect(pkg01.examPackageIds).toContain('teknis-lainnya-2027');
    expect(pkg02.examPackageIds).toContain('pppk-kompetensi-25');
    expect(merged.some(p => p.id === 'paket-cpns-teknis')).toBe(false);
    expect(merged.some(p => p.id === 'paket-pppk-guru-bidang')).toBe(false);
  });

  it('order baru di akun yang sudah aktif selalu pending/terkunci & legacy ID otomatis terkanonisasi', () => {
    const order1 = createOrder({
      buyerName: 'Dina',
      buyerEmail: 'dina.asn@gmail.com',
      buyerWhatsapp: '081234567890',
      packageId: 'paket-cpns-teknis',
      packageTitle: 'Legacy CPNS Teknis',
      amount: 49000
    });
    expect(order1.packageId).toBe('pkg-01');
    approveOrder(order1.id);

    const order2 = createOrder({
      buyerName: 'Dina',
      buyerEmail: 'dina.asn@gmail.com',
      buyerWhatsapp: '081234567890',
      packageId: 'paket-pppk-nakes',
      packageTitle: 'Legacy Nakes',
      amount: 59000
    });
    expect(order2.packageId).toBe('pkg-03');
    expect(order2.status).toBe('pending');

    const user = getManagedUsers().find(
      u => u.email.toLowerCase() === 'dina.asn@gmail.com'
    )!;
    expect(user.ownedPackageIds).toEqual(['pkg-01']);
    expect(user.ownedPackageIds).not.toContain('pkg-03');

    // Update kontak member pasca login juga menyinkronkan ke order pending
    updateMemberContactInfo({
      email: 'dina.asn@gmail.com',
      fullName: 'Dina Marlina',
      whatsapp: '081299990000'
    });
    const refreshedOrd2 = getOrders().find(o => o.id === order2.id)!;
    expect(refreshedOrd2.buyerName).toBe('Dina Marlina');
    expect(refreshedOrd2.buyerWhatsapp).toBe('6281299990000');
  });
});

describe('SQL Migrasi 15: 6 Paket Unifikasi & cat_member_contact_rpc', () => {
  it('idempoten, menyatukan 4 paket lama ke pkg-01..pkg-04, dan memperbarui kontak actor saja', async () => {
    const db = new PGlite();
    try {
      await db.exec(
        'create role anon; create role authenticated; create role service_role bypassrls; create schema auth; create table auth.users(id uuid primary key, email text);'
      );
      await db.exec(readFileSync('install/01-database.sql', 'utf8'));
      await db.exec(readFileSync('install/02-seed.sql', 'utf8'));
      await db.exec(readFileSync('install/05-orders-realtime.sql', 'utf8'));
      await db.exec(readFileSync('install/sql/12-dynamic-package-entitlements.sql', 'utf8'));
      await db.exec(readFileSync('install/sql/13-six-packages-and-question-taxonomy.sql', 'utf8'));
      await db.exec(readFileSync('install/sql/14-google-oauth-and-order-approval.sql', 'utf8'));

      const memberA = randomUUID();
      const memberB = randomUUID();
      await db.query('insert into auth.users values($1,$2)', [memberA, 'member.a@gmail.com']);
      await db.query('insert into auth.users values($1,$2)', [memberB, 'member.b@gmail.com']);

      await db.query(
        `insert into cat_private.users(id, email, full_name, role, enabled, package_id, package_title)
         values ($1, 'member.a@gmail.com', 'Member A', 'participant', false, 'paket-pppk-guru-bidang', 'Legacy Guru')`,
        [memberA]
      );
      await db.query(
        `insert into cat_private.users(id, email, full_name, role, enabled, package_id, package_title)
         values ($1, 'member.b@gmail.com', 'Member B', 'participant', false, 'pkg-01', 'SKD CPNS 2026/2027')`,
        [memberB]
      );
      await db.query(
        `insert into cat_private.orders(id, buyer_name, buyer_email, buyer_whatsapp, package_id, package_title, amount, status)
         values ('ORD-LEG-GURU', 'Member A', 'member.a@gmail.com', '081200001111', 'paket-pppk-guru-bidang', 'Legacy Guru', 49000, 'pending')`
      );
      await db.query(
        `insert into cat_private.orders(id, buyer_name, buyer_email, buyer_whatsapp, package_id, package_title, amount, status)
         values ('ORD-OTHER', 'Member B', 'member.b@gmail.com', '081299998888', 'pkg-01', 'SKD CPNS 2026/2027', 49000, 'pending')`
      );

      const sql15 = readFileSync(
        'install/sql/15-member-dashboard-contact-and-6-packages.sql',
        'utf8'
      );
      await db.exec(sql15);
      await db.exec(sql15);

      const legacyActive = await db.query<{ cnt: string }>(
        `select count(*)::text as cnt from cat_private.sales_package_configs
          where id in ('paket-cpns-teknis','paket-pppk-guru-bidang','paket-pppk-nakes','paket-non-guru')
            and is_active = true`
      );
      expect(legacyActive.rows[0].cnt).toBe('0');

      const migratedUserA = await db.query<{ package_id: string; package_title: string }>(
        `select package_id, package_title from cat_private.users where id = $1`,
        [memberA]
      );
      expect(migratedUserA.rows[0]).toEqual({
        package_id: 'pkg-02',
        package_title: 'Lengkap Guru'
      });

      const migratedOrd = await db.query<{ package_id: string; package_title: string }>(
        `select package_id, package_title from cat_private.orders where id = 'ORD-LEG-GURU'`
      );
      expect(migratedOrd.rows[0]).toEqual({
        package_id: 'pkg-02',
        package_title: 'Lengkap Guru'
      });

      // cat_member_contact_rpc hanya memperbarui memberA dan order pending miliknya
      const rpcRes = await db.query<{ d: Record<string, unknown> }>(
        `select public.cat_member_contact_rpc($1, $2, $3) as d`,
        [memberA, 'Member A Baru', '081234567777']
      );
      expect(rpcRes.rows[0].d.full_name).toBe('Member A Baru');
      expect(rpcRes.rows[0].d.whatsapp).toBe('6281234567777');

      const ordA = await db.query<{ buyer_name: string; buyer_whatsapp: string }>(
        `select buyer_name, buyer_whatsapp from cat_private.orders where id = 'ORD-LEG-GURU'`
      );
      expect(ordA.rows[0]).toEqual({
        buyer_name: 'Member A Baru',
        buyer_whatsapp: '6281234567777'
      });

      const ordB = await db.query<{ buyer_name: string; buyer_whatsapp: string }>(
        `select buyer_name, buyer_whatsapp from cat_private.orders where id = 'ORD-OTHER'`
      );
      expect(ordB.rows[0]).toEqual({
        buyer_name: 'Member B',
        buyer_whatsapp: '081299998888'
      });
    } finally {
      await db.close();
    }
  }, 25000);
});
