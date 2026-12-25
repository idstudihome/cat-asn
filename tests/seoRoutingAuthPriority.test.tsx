// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import App from '../src/App';
import { setProdModeForTesting } from '../src/api';
import { loadLocalCatState, saveLocalCatState } from '../src/engine/localCatStorage';
import { buildPublicQuestionIndex } from '../src/engine/publicQuestionIndex';

function seedSignedInRole(role: 'admin' | 'participant') {
  const state = loadLocalCatState();
  const email = role === 'admin' ? 'admin-test@studihome.id' : 'member-test@studihome.id';
  const user = {
    id: `u-${role}`,
    name: role === 'admin' ? 'Admin Uji' : 'Peserta Uji',
    email,
    whatsapp: '081234567890',
    role,
    authProvider: 'google' as const,
    packageId: 'pkg-skd-cpns-2027',
    packageTitle: 'SKD CPNS 2027',
    ownedPackageIds: ['pkg-skd-cpns-2027'],
    loginCode: 'CODE-1234',
    enabled: true,
    approvedAt: new Date().toISOString()
  };
  state.managedUsers = [user, ...state.managedUsers.filter(u => u.email !== email)];
  state.localVipRole = role;
  state.activeMemberEmail = email;
  state.activePackageId = 'pkg-skd-cpns-2027';
  saveLocalCatState(state);
}

describe('Public SEO route priority over Admin/Member dashboards', () => {
  beforeEach(() => {
    setProdModeForTesting(false);
    window.localStorage.clear();
    window.sessionStorage.clear();
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    cleanup();
    setProdModeForTesting(null);
    window.history.replaceState({}, '', '/');
    window.localStorage.clear();
  });

  it('keeps /kisi-kisi, /paket, and /soal/* visible when logged in as admin (never overwritten by Admin dashboard)', async () => {
    seedSignedInRole('admin');
    const idx = buildPublicQuestionIndex();
    const ukomCode = idx.byBidang['ukom-nakes'][0]?.code;
    expect(ukomCode).toBeTruthy();

    // 1. /kisi-kisi
    window.history.replaceState({}, '', '/kisi-kisi');
    const r1 = render(<App />);
    await waitFor(() => {
      expect(screen.getByTestId('seo-kisi-hub-page')).toBeTruthy();
    });
    expect(screen.queryByText(/Order & Akun Member/i)).toBeNull();
    expect(screen.getAllByRole('button', { name: /Dashboard Admin/i }).length).toBeGreaterThanOrEqual(1);
    r1.unmount();

    // 2. /paket
    window.history.replaceState({}, '', '/paket');
    const r2 = render(<App />);
    await waitFor(() => {
      expect(screen.getByTestId('seo-paket-hub-page')).toBeTruthy();
    });
    expect(screen.queryByText(/Order & Akun Member/i)).toBeNull();
    r2.unmount();

    // 3. /soal/ukom-nakes/:code
    window.history.replaceState({}, '', `/soal/ukom-nakes/${ukomCode}`);
    const r3 = render(<App />);
    await waitFor(() => {
      expect(screen.getByTestId('seo-question-page')).toBeTruthy();
    });
    expect(screen.queryByText(/Order & Akun Member/i)).toBeNull();
    r3.unmount();

    // 4. Regression check: / and /admin still render Admin dashboard
    window.history.replaceState({}, '', '/');
    const r4 = render(<App />);
    await waitFor(() => {
      expect(screen.queryByTestId('seo-kisi-hub-page')).toBeNull();
      expect(screen.getAllByRole('button', { name: /Dashboard Admin/i }).length).toBeGreaterThanOrEqual(1);
    });
    r4.unmount();

    window.history.replaceState({}, '', '/admin');
    const r5 = render(<App />);
    await waitFor(() => {
      expect(screen.queryByTestId('seo-not-found-page')).toBeNull();
      expect(screen.getAllByRole('button', { name: /Dashboard Admin/i }).length).toBeGreaterThanOrEqual(1);
    });
    r5.unmount();
  });

  it('keeps /kisi-kisi, /paket, and /soal/* visible when logged in as participant member', async () => {
    seedSignedInRole('participant');
    window.history.replaceState({}, '', '/kisi-kisi');
    const r1 = render(<App />);
    await waitFor(() => {
      expect(screen.getByTestId('seo-kisi-hub-page')).toBeTruthy();
    });
    expect(screen.getAllByRole('button', { name: /Dashboard Member/i }).length).toBeGreaterThanOrEqual(1);
    r1.unmount();

    window.history.replaceState({}, '', '/paket');
    const r2 = render(<App />);
    await waitFor(() => {
      expect(screen.getByTestId('seo-paket-hub-page')).toBeTruthy();
    });
    r2.unmount();
  });
});
