// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import {
  LEGAL_IDENTITY,
  LegalIdentityStrip
} from '../src/components/LegalIdentityStrip';
import { FloatingWhatsAppButton } from '../src/components/FloatingWhatsAppButton';
import BackToTopButton from '../src/components/BackToTopButton';
import { AdminOrderWorkspace } from '../src/components/admin/AdminOrderWorkspace';
import {
  ORDER_MANAGER_ACTIONS,
  authorizeAdminAction
} from '../src/engine/adminRbac';
import { buildAuthorityGraphNodes } from '../src/engine/seoCatalog';
import {
  createOrder,
  deleteRejectedOrder,
  getLocalOrdersByEmail,
  getOrders,
  pruneMemberLocalOrdersFromServer,
  rejectOrder,
  replaceOrdersFromServer
} from '../src/engine/localCatStorage';
import type { OrderRecord2027 } from '../src/types';

const EXPECTED_WA_URL =
  'https://wa.me/6285111581115?text=Halo%20Admin%20Studihome%20ID%2C%20izin%20bertanya%20seputar%20CAT%20Studihome.%20Terima%20kasih.';

const SAMPLE_ORDERS: OrderRecord2027[] = [
  {
    id: 'ORD-PENDING-1',
    buyerName: 'Peserta Pending',
    buyerEmail: 'pending@example.test',
    buyerWhatsapp: '6281111111111',
    packageId: 'pkg-skd-cpns-2027',
    packageTitle: 'Paket SKD CPNS 2027',
    amount: 49000,
    status: 'pending',
    createdAt: '2026-12-20T08:00:00.000Z'
  },
  {
    id: 'ORD-APPROVED-1',
    buyerName: 'Peserta Aktif',
    buyerEmail: 'aktif@example.test',
    buyerWhatsapp: '6282222222222',
    packageId: 'pkg-pppk-guru-2027',
    packageTitle: 'Paket PPPK Guru 2027',
    amount: 59000,
    status: 'approved',
    createdAt: '2026-12-19T08:00:00.000Z',
    approvedAt: '2026-12-19T09:00:00.000Z'
  },
  {
    id: 'ORD-REJECTED-1',
    buyerName: 'Peserta Ditolak',
    buyerEmail: 'aktif@example.test',
    buyerWhatsapp: '6282222222222',
    packageId: 'pkg-skd-cpns-2027',
    packageTitle: 'Paket SKD CPNS 2027',
    amount: 49000,
    status: 'rejected',
    createdAt: '2026-12-18T08:00:00.000Z'
  }
];

describe('Identitas Legalitas, Floating WA & Back-to-Top Bawah Tengah', () => {
  it('merender identitas legalitas bersih di footer (tanpa WA) dan tepat 4 elemen di checkout/paket', () => {
    // Footer tanpa tautan WA (WA dipindah ke ikon melayang pojok kanan)
    const footerRender = render(<LegalIdentityStrip variant="footer" />);
    const footerText = footerRender.container.textContent || '';
    expect(footerText).toContain('Studihome ID');
    expect(footerText).toContain('NIB. 0802220000648');
    expect(footerText).toContain('Jawa Timur, Indonesia');
    expect(footerText).not.toContain('WA');
    expect(footerRender.container.querySelector('a')).toBeNull();
    footerRender.unmount();

    for (const variant of ['checkout', 'paket'] as const) {
      const { unmount, container } = render(
        <LegalIdentityStrip variant={variant} />
      );
      const text = container.textContent || '';
      expect(text).toContain('Studihome ID');
      expect(text).toContain('NIB. 0802220000648');
      expect(text).toContain('Jawa Timur, Indonesia');
      expect(text).toContain('0851-1158-1115');

      expect(text).not.toMatch(/\b(PT|CV|UD)\s+/);
      expect(text).not.toMatch(/Usaha Mikro Perseorangan/i);
      expect(text).not.toMatch(/KBLI/i);

      const link = screen.getByRole('link');
      expect(link.getAttribute('href')).toBe(EXPECTED_WA_URL);
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      unmount();
    }
    expect(LEGAL_IDENTITY.waUrl).toBe(EXPECTED_WA_URL);
  });

  it('merender FloatingWhatsAppButton pojok kanan bawah bertema Navy-Gold Siap ASN dengan nomor 0851-1158-1115', () => {
    const { rerender, container } = render(<FloatingWhatsAppButton />);
    const link = screen.getByTestId('floating-wa-btn');
    expect(link.getAttribute('href')).toBe(EXPECTED_WA_URL);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    expect(link.classList.contains('floating-wa-btn--brand-navy')).toBe(true);
    expect(link.getAttribute('data-theme')).toBe('navy-gold');
    expect(container.querySelector('.floating-wa-accent-dot')).toBeTruthy();

    const paths = link.querySelectorAll('svg path');
    expect(paths.length).toBe(2);
    expect(paths[0].getAttribute('stroke')).toBe('#FFFFFF');
    expect(paths[1].getAttribute('fill')).toBe('#FFFFFF');

    const css = readFileSync(resolve('src/style.css'), 'utf8');
    const waRuleMatch = css.match(/\.floating-wa-btn\{[^}]*\}/);
    const waHoverMatch = css.match(/\.floating-wa-btn:hover\{[^}]*\}/);
    expect(waRuleMatch?.[0]).toBeTruthy();
    expect(waRuleMatch?.[0]).not.toMatch(/#25d366/i);
    expect(waRuleMatch?.[0]).toMatch(/#0f172a/i);
    expect(waRuleMatch?.[0]).toMatch(/#1e3a8a/i);
    expect(waHoverMatch?.[0]).not.toMatch(/#1fbd5a/i);
    expect(waHoverMatch?.[0]).toMatch(/#1e40af/i);
    expect(css).not.toMatch(/\.floating-wa-btn[^{]*\{[^}]*#25d366/i);

    rerender(<FloatingWhatsAppButton hidden />);
    expect(screen.queryByTestId('floating-wa-btn')).toBeNull();
  });

  it('BackToTopButton tetap terpasang untuk transisi halus dan hanya aktif saat mendekati dasar halaman', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 2600
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 800
    });
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      writable: true,
      value: 0
    });

    render(<BackToTopButton />);
    const btn = screen.getByTestId('back-to-top-btn');
    // Di atas -> tidak aktif
    expect(btn.classList.contains('is-visible')).toBe(false);
    expect(btn.getAttribute('aria-hidden')).toBe('true');

    // Di tengah halaman -> tetap tidak aktif
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      writable: true,
      value: 700
    });
    fireEvent.scroll(window);
    expect(btn.classList.contains('is-visible')).toBe(false);

    // Dekat dasar halaman -> muncul halus (is-visible)
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      writable: true,
      value: 1500
    });
    fireEvent.scroll(window);
    expect(btn.classList.contains('is-visible')).toBe(true);
    expect(btn.getAttribute('aria-hidden')).toBe('false');

    // Kembali ke tengah -> menghilang halus lagi
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      writable: true,
      value: 600
    });
    fireEvent.scroll(window);
    expect(btn.classList.contains('is-visible')).toBe(false);
  });

  it('menyertakan identifier NIB, PostalAddress Jawa Timur ID, dan telephone terbaru pada JSON-LD #organization', () => {
    const nodes = buildAuthorityGraphNodes('https://cat.studihome.id');
    const org = nodes.find(n =>
      String(n['@id'] || '').endsWith('/#organization')
    ) as Record<string, unknown>;
    expect(org).toBeTruthy();
    expect(String(org.name)).toContain('Studihome ID');
    expect(org.identifier).toEqual({
      '@type': 'PropertyValue',
      name: 'NIB',
      value: '0802220000648'
    });
    expect(org.address).toEqual({
      '@type': 'PostalAddress',
      addressRegion: 'Jawa Timur',
      addressCountry: 'ID'
    });
    expect(org.telephone).toBe('+62-851-1158-1115');
  });
});

describe('Hapus Permanen Order Ditolak — RBAC & Sinkronisasi Anti-Zombie', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('memasukkan admin_delete_rejected_order ke ORDER_MANAGER_ACTIONS untuk owner & admin aktif saja', () => {
    expect(ORDER_MANAGER_ACTIONS.has('admin_delete_rejected_order')).toBe(true);
    expect(
      authorizeAdminAction('admin_delete_rejected_order', {
        role: 'owner',
        enabled: true
      })
    ).toEqual({ allowed: true });
    expect(
      authorizeAdminAction('admin_delete_rejected_order', {
        role: 'admin',
        enabled: true
      })
    ).toEqual({ allowed: true });
    expect(
      authorizeAdminAction('admin_delete_rejected_order', {
        role: 'participant',
        enabled: true
      })
    ).toMatchObject({ allowed: false, status: 403 });
    expect(
      authorizeAdminAction('admin_delete_rejected_order', {
        role: 'admin',
        enabled: false
      })
    ).toMatchObject({ allowed: false, status: 403 });
    expect(
      authorizeAdminAction('admin_delete_rejected_order', {
        role: 'owner',
        enabled: false
      })
    ).toMatchObject({ allowed: false, status: 403 });
  });

  it('menghapus hanya order rejected di localCatStorage dan memangkas zombie order member', () => {
    const oPending = createOrder({
      buyerName: 'Member Satu',
      buyerEmail: 'satu@example.test',
      buyerWhatsapp: '081234567890',
      packageId: 'pkg-skd-cpns-2027',
      packageTitle: 'Paket SKD CPNS 2027',
      amount: 49000
    });
    const oReject = createOrder({
      buyerName: 'Member Satu',
      buyerEmail: 'satu@example.test',
      buyerWhatsapp: '081234567890',
      packageId: 'pkg-pppk-guru-2027',
      packageTitle: 'Paket PPPK Guru 2027',
      amount: 59000
    });
    const oOther = createOrder({
      buyerName: 'Member Lain',
      buyerEmail: 'lain@example.test',
      buyerWhatsapp: '081299999999',
      packageId: 'pkg-skd-cpns-2027',
      packageTitle: 'Paket SKD CPNS 2027',
      amount: 49000
    });

    rejectOrder(oReject.id);

    // Order pending tidak boleh dihapus
    expect(() => deleteRejectedOrder(oPending.id)).toThrow(/ditolak/i);

    // Order rejected berhasil dihapus, order lain aman
    const delRes = deleteRejectedOrder(oReject.id);
    expect(delRes.deletedOrderId).toBe(oReject.id);
    expect(getOrders().map(o => o.id)).toContain(oPending.id);
    expect(getOrders().map(o => o.id)).toContain(oOther.id);
    expect(getOrders().map(o => o.id)).not.toContain(oReject.id);

    // Simulasi zombie cache: server sudah tidak mengembalikan oReject
    replaceOrdersFromServer([oPending, oOther]);
    const pruned = pruneMemberLocalOrdersFromServer('satu@example.test', [
      { id: oPending.id }
    ]);
    expect(pruned.map(o => o.id)).toEqual([oPending.id]);
    expect(
      getLocalOrdersByEmail('lain@example.test').map(o => o.id)
    ).toEqual([oOther.id]);
  });

  it('menjalankan SQL 25-delete-rejected-order.sql di PostgreSQL (PGlite) dengan guard 409/403/404 ketat', async () => {
    const db = new PGlite();
    await db.exec(`
      create role service_role nologin;
      create role authenticated nologin;
      create role anon nologin;
      create schema cat_private;
      create table cat_private.users (
        id uuid primary key,
        role text not null check (role in ('participant', 'admin', 'owner')),
        enabled boolean not null default true
      );
      create table cat_private.orders (
        id text primary key,
        user_id uuid,
        buyer_email text not null,
        status text not null
      );
      insert into cat_private.users values
        ('00000000-0000-0000-0000-000000000001', 'owner', true),
        ('00000000-0000-0000-0000-000000000002', 'admin', true),
        ('00000000-0000-0000-0000-000000000003', 'admin', false),
        ('00000000-0000-0000-0000-000000000004', 'participant', true);
      insert into cat_private.orders values
        ('ORD-REJ-1', '00000000-0000-0000-0000-000000000004', 'user@test.id', 'rejected'),
        ('ORD-REJ-2', '00000000-0000-0000-0000-000000000004', 'user@test.id', 'rejected'),
        ('ORD-PEND', '00000000-0000-0000-0000-000000000004', 'user@test.id', 'pending'),
        ('ORD-APPR', '00000000-0000-0000-0000-000000000004', 'user@test.id', 'approved');
    `);

    const sqlPath = resolve(
      process.cwd(),
      'install/sql/25-delete-rejected-order.sql'
    );
    const migrationSql = readFileSync(sqlPath, 'utf8');
    await db.exec(migrationSql);

    // Participant & disabled admin ditolak (FORBIDDEN)
    await expect(
      db.query(
        `select public.cat_delete_rejected_order('00000000-0000-0000-0000-000000000004', 'ORD-REJ-1')`
      )
    ).rejects.toThrow(/FORBIDDEN/);
    await expect(
      db.query(
        `select public.cat_delete_rejected_order('00000000-0000-0000-0000-000000000003', 'ORD-REJ-1')`
      )
    ).rejects.toThrow(/FORBIDDEN/);

    // Order pending & approved ditolak (ORDER_NOT_REJECTED)
    await expect(
      db.query(
        `select public.cat_delete_rejected_order('00000000-0000-0000-0000-000000000001', 'ORD-PEND')`
      )
    ).rejects.toThrow(/ORDER_NOT_REJECTED/);
    await expect(
      db.query(
        `select public.cat_delete_rejected_order('00000000-0000-0000-0000-000000000002', 'ORD-APPR')`
      )
    ).rejects.toThrow(/ORDER_NOT_REJECTED/);

    // Order tidak ada -> NOT_FOUND
    await expect(
      db.query(
        `select public.cat_delete_rejected_order('00000000-0000-0000-0000-000000000001', 'ORD-MISSING')`
      )
    ).rejects.toThrow(/NOT_FOUND/);

    // Admin aktif boleh hapus ORD-REJ-1
    const res1 = await db.query<{ res: { ok: boolean; deletedOrderId: string } }>(
      `select public.cat_delete_rejected_order('00000000-0000-0000-0000-000000000002', 'ORD-REJ-1') as res`
    );
    expect(res1.rows[0].res).toEqual({
      ok: true,
      deletedOrderId: 'ORD-REJ-1',
      deletedOrderCode: 'ORD-REJ-1'
    });

    // Owner boleh hapus ORD-REJ-2
    const res2 = await db.query<{ res: { ok: boolean; deletedOrderId: string } }>(
      `select public.cat_delete_rejected_order('00000000-0000-0000-0000-000000000001', 'ORD-REJ-2') as res`
    );
    expect(res2.rows[0].res.ok).toBe(true);

    // Order approved, pending, dan akun member tetap utuh
    const remaining = await db.query<{ id: string }>(
      `select id from cat_private.orders order by id`
    );
    expect(remaining.rows.map(r => r.id)).toEqual(['ORD-APPR', 'ORD-PEND']);
    const users = await db.query<{ id: string }>(
      `select id from cat_private.users`
    );
    expect(users.rows.length).toBe(4);
    await db.close();
  });

  it('UI AdminOrderWorkspace menampilkan tombol Hapus HANYA pada order rejected dan meminta konfirmasi', () => {
    const onDelete = vi.fn();
    render(
      <AdminOrderWorkspace
        actorRole="admin"
        orders={SAMPLE_ORDERS}
        managedUsers={[]}
        salesPackages={[]}
        busy={false}
        processingOrderId={null}
        processingAction={null}
        orderStatusFilter="all"
        orderSearchQuery=""
        lastApprovedOrder={null}
        showManualUserForm={false}
        manualBuyerName=""
        manualBuyerEmail=""
        manualBuyerWhatsapp=""
        manualPackageId=""
        onChangeStatusFilter={vi.fn()}
        onChangeSearchQuery={vi.fn()}
        onRefreshOrders={vi.fn()}
        onApproveOrder={vi.fn()}
        onRejectOrder={vi.fn()}
        onDeleteRejectedOrder={onDelete}
      />
    );

    // Hanya order rejected yang punya tombol Hapus
    expect(screen.queryByTestId('delete-order-ORD-PENDING-1')).toBeNull();
    expect(screen.queryByTestId('delete-order-ORD-APPROVED-1')).toBeNull();
    const deleteBtn = screen.getByTestId('delete-order-ORD-REJECTED-1');
    expect(deleteBtn).toBeTruthy();

    // Klik Hapus -> buka alertdialog konfirmasi (belum menghapus)
    fireEvent.click(deleteBtn);
    expect(onDelete).not.toHaveBeenCalled();

    const dialog = screen.getByTestId('admin-delete-order-dialog');
    expect(within(dialog).getByText('ORD-REJECTED-1')).toBeTruthy();
    expect(within(dialog).getByText('Peserta Ditolak')).toBeTruthy();
    expect(within(dialog).getByText(/dihapus permanen/i)).toBeTruthy();

    // Klik Batal tidak menghapus
    fireEvent.click(within(dialog).getByRole('button', { name: 'Batal' }));
    expect(onDelete).not.toHaveBeenCalled();
    expect(screen.queryByTestId('admin-delete-order-dialog')).toBeNull();

    // Buka ulang -> konfirmasi Hapus Permanen
    fireEvent.click(screen.getByTestId('delete-order-ORD-REJECTED-1'));
    fireEvent.click(screen.getByTestId('confirm-delete-order-btn'));
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith('ORD-REJECTED-1');
  });
});
