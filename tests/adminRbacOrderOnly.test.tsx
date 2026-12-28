// @vitest-environment jsdom
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  authorizeAdminAction,
  canAccessOrderManager,
  canAccessOwner,
  clampAdminTabForRole,
  isOrderManagerAction,
  resolveEffectiveAdminRole
} from '../src/engine/adminRbac';
import {
  onRequestGet as seoAdminGet,
  onRequestPost as seoAdminPost
} from '../functions/api/seo-admin';
import Admin from '../src/Admin';
import * as apiModule from '../src/api';
import { createOrder } from '../src/engine/localCatStorage';

function collectSourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) collectSourceFiles(full, out);
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry)) out.push(full);
  }
  return out;
}

describe('Zero-Trust RBAC policy (src/engine/adminRbac.ts)', () => {
  it('enforces order-only access for staff admin, full access for owner, and denies participant/disabled', () => {
    const owner = { role: 'owner' as const, enabled: true };
    const staffAdmin = { role: 'admin' as const, enabled: true };
    const disabledAdmin = { role: 'admin' as const, enabled: false };
    const disabledOwner = { role: 'owner' as const, enabled: false };
    const participant = { role: 'participant' as const, enabled: true };

    expect(canAccessOrderManager(owner)).toBe(true);
    expect(canAccessOrderManager(staffAdmin)).toBe(true);
    expect(canAccessOrderManager(disabledAdmin)).toBe(false);
    expect(canAccessOrderManager(disabledOwner)).toBe(false);
    expect(canAccessOrderManager(participant)).toBe(false);

    expect(canAccessOwner(owner)).toBe(true);
    expect(canAccessOwner(staffAdmin)).toBe(false);
    expect(canAccessOwner(disabledOwner)).toBe(false);
    expect(canAccessOwner(participant)).toBe(false);

    // Order actions allowed for admin & owner
    for (const action of [
      'admin_orders_sync',
      'admin_approve_order',
      'admin_reject_order'
    ]) {
      expect(isOrderManagerAction(action)).toBe(true);
      expect(authorizeAdminAction(action, owner).allowed).toBe(true);
      expect(authorizeAdminAction(action, staffAdmin).allowed).toBe(true);
      expect(authorizeAdminAction(action, disabledAdmin).allowed).toBe(false);
      expect(authorizeAdminAction(action, participant).allowed).toBe(false);
    }

    // Non-order admin actions strictly Owner-only (403 for staff admin!)
    for (const action of [
      'admin_create_member',
      'admin_questions',
      'admin_import',
      'admin_archive',
      'admin_access',
      'admin_reset_device',
      'admin_results',
      'admin_packages',
      'admin_package',
      'admin_list_package_entitlements',
      'admin_save_package_entitlements',
      'admin_delete_package_entitlements',
      'admin_save_public_catalog',
      'admin_chat_threads',
      'admin_chat_messages',
      'admin_chat_reply',
      'seo_admin'
    ]) {
      expect(authorizeAdminAction(action, owner).allowed).toBe(true);
      const adminDecision = authorizeAdminAction(action, staffAdmin);
      expect(adminDecision.allowed).toBe(false);
      if (!adminDecision.allowed) {
        expect(adminDecision.status).toBe(403);
      }
      const partDecision = authorizeAdminAction(action, participant);
      expect(partDecision.allowed).toBe(false);
      if (!partDecision.allowed) {
        expect(partDecision.status).toBe(403);
      }
    }
  });

  it('resolves effective role strictly and clamps admin tab to orders', () => {
    expect(
      resolveEffectiveAdminRole({
        profileRole: 'owner',
        profileEnabled: true,
        prodMode: true,
        localRole: null
      })
    ).toBe('owner');
    expect(
      resolveEffectiveAdminRole({
        profileRole: 'admin',
        profileEnabled: true,
        prodMode: true,
        localRole: null
      })
    ).toBe('admin');
    expect(
      resolveEffectiveAdminRole({
        profileRole: 'admin',
        profileEnabled: false,
        prodMode: true,
        localRole: null
      })
    ).toBeNull();
    expect(
      resolveEffectiveAdminRole({
        profileRole: 'participant',
        profileEnabled: true,
        prodMode: false,
        localRole: 'admin'
      })
    ).toBeNull();
    expect(clampAdminTabForRole('questions', 'admin')).toBe('orders');
    expect(clampAdminTabForRole('members', 'admin')).toBe('orders');
    expect(clampAdminTabForRole('questions', 'owner')).toBe('questions');
  });
});

describe('Public repo security scan & Edge Function RBAC contract', () => {
  it('contains zero hardcoded Gmail/Studihome admin emails or UIDs in backend functions', () => {
    const backendFiles = [
      ...collectSourceFiles('functions'),
      'install/functions/index.ts'
    ];
    for (const file of backendFiles) {
      const content = readFileSync(file, 'utf8');
      expect(content, `Hardcoded email in ${file}`).not.toMatch(
        /[a-zA-Z0-9._%+-]+@(gmail\.com|studihome\.id)/i
      );
      expect(content, `Hardcoded UUID in ${file}`).not.toMatch(
        /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
      );
    }

    const edgeFn = readFileSync('install/functions/index.ts', 'utf8');
    expect(edgeFn).toContain('ORDER_MANAGER_ACTIONS');
    expect(edgeFn).toContain('resolveVerifiedActorRole');
    expect(edgeFn).toContain('isOrderManagerAllowed');
    expect(edgeFn).toContain('isOwnerAllowed');
    expect(edgeFn).toContain('if (profObj.enabled === true)');
    expect(edgeFn).toContain('users: []');
    expect(edgeFn).toContain('Akses ditolak: fitur ini khusus Owner.');
  });

  it('locks /api/seo-admin strictly to enabled Owner (rejects staff admin with 403)', async () => {
    const supabaseUrl = 'https://mock.supabase.co';
    const env = {
      CF_PAGES: '1',
      ALLOWED_ORIGINS: 'https://cat.studihome.id',
      SUPABASE_URL: supabaseUrl,
      SUPABASE_ANON_KEY: 'mock-anon-key'
    };

    let currentRole = 'admin';
    let currentEnabled: boolean | undefined = true;

    vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url === `${supabaseUrl}/auth/v1/user`) {
        return new Response(
          JSON.stringify({ id: 'uid-test', email: 'user@example.invalid' }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (url === `${supabaseUrl}/functions/v1/cat-api`) {
        return new Response(
          JSON.stringify({
            data: { role: currentRole, enabled: currentEnabled }
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });

    const makeReq = (method: 'GET' | 'POST') =>
      new Request('https://cat.studihome.id/api/seo-admin', {
        method,
        headers: {
          Host: 'cat.studihome.id',
          Origin: 'https://cat.studihome.id',
          Authorization: 'Bearer test-jwt',
          'Content-Type': 'application/json'
        },
        ...(method === 'POST'
          ? { body: JSON.stringify({ action: 'audit_paywall' }) }
          : {})
      });

    // Staff admin -> 403 on both GET and POST
    currentRole = 'admin';
    currentEnabled = true;
    expect((await seoAdminGet({ request: makeReq('GET'), env })).status).toBe(403);
    expect((await seoAdminPost({ request: makeReq('POST'), env })).status).toBe(403);

    // Owner with missing enabled flag (fail-closed) -> 403
    currentRole = 'owner';
    currentEnabled = undefined;
    expect((await seoAdminGet({ request: makeReq('GET'), env })).status).toBe(403);

    // Owner with enabled: false -> 403
    currentRole = 'owner';
    currentEnabled = false;
    expect((await seoAdminPost({ request: makeReq('POST'), env })).status).toBe(403);

    // Participant -> 403
    currentRole = 'participant';
    currentEnabled = true;
    expect((await seoAdminGet({ request: makeReq('GET'), env })).status).toBe(403);

    vi.unstubAllGlobals();
  });
});

describe('Admin UI RBAC separation & zero non-order over-fetching', () => {
  beforeEach(() => {
    localStorage.clear();
    createOrder({
      buyerName: 'Raka Pratama',
      buyerEmail: 'raka.test@example.invalid',
      buyerWhatsapp: '081234567891',
      packageId: 'pkg-01',
      packageTitle: 'Paket SKD CPNS 2027',
      amount: 99000
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders ONLY Order Workspace for actorRole=admin with zero non-order tabs or manual member button', () => {
    const apiSpy = vi.spyOn(apiModule, 'api').mockResolvedValue({ orders: [], users: [] });
    const onNav = vi.fn();

    render(
      <Admin
        hasServerSession={false}
        actorRole="admin"
        onNavigatePublic={onNav}
        onError={vi.fn()}
      />
    );

    expect(screen.getByTestId('admin-order-only-shell')).toBeTruthy();
    expect(screen.getByTestId('admin-role-badge').textContent).toContain(
      'Admin · Akses Order'
    );
    expect(screen.getByTestId('admin-order-kpi-grid')).toBeTruthy();
    expect(screen.getAllByText('Raka Pratama').length).toBeGreaterThanOrEqual(1);

    // No non-order tabs or owner-only controls in DOM
    expect(screen.queryByTestId('admin-toggle-manual-user-btn')).toBeNull();
    expect(screen.queryByText(/Bank Soal & XLS/i)).toBeNull();
    expect(screen.queryByText(/Manajemen Member/i)).toBeNull();
    expect(screen.queryByText(/Status & Sinkron/i)).toBeNull();
    expect(screen.queryByText(/Chat Member/i)).toBeNull();

    // Quick public links work directly
    fireEvent.click(screen.getByRole('button', { name: 'Beranda' }));
    expect(onNav).toHaveBeenCalledWith('home');
    fireEvent.click(screen.getByRole('button', { name: 'Modul' }));
    expect(onNav).toHaveBeenCalledWith('bank2027');
    fireEvent.click(screen.getByRole('button', { name: 'Uji Coba' }));
    expect(onNav).toHaveBeenCalledWith('demo');

    // Detail modal & confirm reject dialog work cleanly
    const detailBtns = screen.getAllByRole('button', { name: /Detail order ORD-/i });
    fireEvent.click(detailBtns[0]);
    expect(screen.getByTestId('admin-order-detail-modal')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Tutup detail order/i }));

    fireEvent.click(screen.getByRole('button', { name: /Tolak order Raka Pratama/i }));
    expect(screen.getByRole('alertdialog')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Batal' }));

    // Zero non-order API calls triggered
    const calledActions = apiSpy.mock.calls.map(c => c[0]);
    expect(calledActions).not.toContain('admin_questions');
    expect(calledActions).not.toContain('admin_list_package_entitlements');
    expect(calledActions).not.toContain('admin_results');
    expect(calledActions).not.toContain('admin_packages');
    expect(calledActions).not.toContain('admin_chat_threads');
  });

  it('keeps full Panel Pengelola tabs & manual account button for actorRole=owner', () => {
    render(
      <Admin
        hasServerSession={false}
        actorRole="owner"
        onError={vi.fn()}
      />
    );

    expect(screen.queryByTestId('admin-order-only-shell')).toBeNull();
    expect(screen.getByTestId('admin-role-badge').textContent).toContain(
      'Owner · Akses Penuh'
    );
    expect(screen.getByTestId('admin-order-workspace')).toBeTruthy();
    expect(screen.getByTestId('admin-toggle-manual-user-btn')).toBeTruthy();
    expect(screen.getAllByText(/Bank Soal & XLS/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Manajemen Member/i).length).toBeGreaterThan(0);
  });
});
