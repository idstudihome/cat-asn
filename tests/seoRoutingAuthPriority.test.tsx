// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor, cleanup, fireEvent } from '@testing-library/react';
import App from '../src/App';
import { setProdModeForTesting } from '../src/api';
import { loadLocalCatState, saveLocalCatState } from '../src/engine/localCatStorage';
import { buildPublicQuestionIndex } from '../src/engine/publicQuestionIndex';
import {
  SSR_SEO_DATA_SCRIPT_ID,
  serializeSafeJsonForScript
} from '../src/engine/seoCatalog';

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
    vi.restoreAllMocks();
    const existingScript = document.getElementById(SSR_SEO_DATA_SCRIPT_ID);
    if (existingScript) existingScript.remove();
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

  it('hydrates live non-seed question UKOM27-CBT-001 from __CAT_SSR_SEO_DATA__ without 404/leak/double-fetch and fetches live next question on click', async () => {
    const injectSsrPayload = (payload: unknown) => {
      const prev = document.getElementById(SSR_SEO_DATA_SCRIPT_ID);
      if (prev) prev.remove();
      const script = document.createElement('script');
      script.id = SSR_SEO_DATA_SCRIPT_ID;
      script.type = 'application/json';
      script.textContent = serializeSafeJsonForScript(payload);
      document.head.appendChild(script);
    };

    const paidLivePayload = {
      kind: 'soal',
      path: '/soal/ukom-nakes/UKOM27-CBT-001',
      slug: 'ukom-nakes',
      code: 'UKOM27-CBT-001',
      question: {
        code: 'UKOM27-CBT-001',
        bidangSlug: 'ukom-nakes',
        category: 'KEPERAWATAN',
        topic: 'UKOM Keperawatan KMB',
        regulationRef: 'Blueprint UKOM 180 Soal',
        stem: 'Seorang pasien pascaoperasi laparotomi mengeluh nyeri skala 7 dan takikardia. Prioritas pengkajian keperawatan awal adalah?',
        options: [
          { id: 'A', text: 'Pantau tanda vital, lokasi nyeri, dan tanda perdarahan aktif' },
          { id: 'B', text: 'Anjurkan pasien langsung berjalan di lorong ruangan' }
        ],
        isFreeSample: false,
        updatedAt: '2026-12-25',
        // Deliberately pass secret fields to verify client defense-in-depth sanitizer strips them
        answerKey: 'RAHASIA-KUNCI-CLIENT',
        explanation: 'RAHASIA-PEMBAHASAN-CLIENT',
        tip: 'RAHASIA-TIP-CLIENT'
      },
      prev: null,
      next: { code: 'UKOM27-CBT-FREE-01', topic: 'Keselamatan Pasien SKP' },
      related: []
    };

    const freeNextPayload = {
      kind: 'soal',
      path: '/soal/ukom-nakes/UKOM27-CBT-FREE-01',
      slug: 'ukom-nakes',
      code: 'UKOM27-CBT-FREE-01',
      question: {
        code: 'UKOM27-CBT-FREE-01',
        bidangSlug: 'ukom-nakes',
        category: 'KEPERAWATAN',
        topic: 'Keselamatan Pasien SKP',
        regulationRef: 'Blueprint UKOM 180 Soal',
        stem: 'Langkah pencegahan infeksi paling efektif sebelum menyentuh pasien adalah?',
        options: [
          { id: 'A', text: 'Cuci tangan 6 langkah sesuai 5 momen WHO' },
          { id: 'B', text: 'Menggunakan sarung tangan tanpa cuci tangan' }
        ],
        isFreeSample: true,
        updatedAt: '2026-12-25',
        answerKey: 'A',
        explanation: 'Hand hygiene WHO adalah standar utama pencegahan infeksi silang.',
        tip: 'Ingat 5 momen cuci tangan WHO.'
      },
      prev: { code: 'UKOM27-CBT-001', topic: 'UKOM Keperawatan KMB' },
      next: null,
      related: []
    };

    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (
        url.includes('/api/public-seo-page') &&
        decodeURIComponent(url).toLowerCase().includes('ukom27-cbt-free-01')
      ) {
        return new Response(JSON.stringify(freeNextPayload), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      return new Response(JSON.stringify({ kind: 'notfound', path: url }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    });
    vi.stubGlobal('fetch', fetchMock);

    injectSsrPayload(paidLivePayload);
    window.history.replaceState({}, '', '/soal/ukom-nakes/UKOM27-CBT-001');

    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('seo-question-page')).toBeTruthy();
    });

    // Full live question renders post-hydration, NOT 404
    expect(screen.queryByText(/404 — Soal Tidak Ditemukan/i)).toBeNull();
    expect(screen.getByText(/laparotomi mengeluh nyeri skala 7/i)).toBeTruthy();
    expect(screen.getByText(/Pantau tanda vital, lokasi nyeri/i)).toBeTruthy();
    expect(document.querySelector('.paywall-locked-explanation')).toBeTruthy();

    // Paid secrets must NEVER appear in DOM
    expect(document.body.textContent).not.toContain('RAHASIA-KUNCI-CLIENT');
    expect(document.body.textContent).not.toContain('RAHASIA-PEMBAHASAN-CLIENT');
    expect(document.body.textContent).not.toContain('RAHASIA-TIP-CLIENT');

    // Zero double-fetch on initial SSR load
    expect(
      fetchMock.mock.calls.filter(c => String(c[0]).includes('/api/public-seo-page')).length
    ).toBe(0);

    // Click next question link to trigger live client-side fetch for free sample question
    const nextLink = screen.getByRole('link', { name: /UKOM27-CBT-FREE-01/i });
    fireEvent.click(nextLink);

    await waitFor(() => {
      expect(screen.getByText(/Cuci tangan 6 langkah sesuai 5 momen WHO/i)).toBeTruthy();
    });
    expect(screen.queryByText(/404 — Soal Tidak Ditemukan/i)).toBeNull();
    expect(screen.getByText(/Hand hygiene WHO adalah standar utama/i)).toBeTruthy();
    expect(screen.getByText(/Ingat 5 momen cuci tangan WHO/i)).toBeTruthy();
    expect(
      fetchMock.mock.calls.some(c =>
        String(c[0]).includes('/api/public-seo-page?path=') &&
        String(c[0]).toLowerCase().includes('ukom27-cbt-free-01')
      )
    ).toBe(true);
  });
});
