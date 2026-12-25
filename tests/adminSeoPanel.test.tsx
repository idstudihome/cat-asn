// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AdminSeoAutoIndexPanel } from '../src/components/admin/AdminSeoAutoIndexPanel';
import * as api from '../src/api';

vi.mock('../src/api', async importOriginal => {
  const actual = await importOriginal<typeof import('../src/api')>();
  return {
    ...actual,
    getFreshAccessToken: vi.fn()
  };
});

describe('AdminSeoAutoIndexPanel', () => {
  const mockGetToken = vi.mocked(api.getFreshAccessToken);

  beforeEach(() => {
    mockGetToken.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('sends Authorization Bearer token on GET, Audit Paywall, and Initial Push, retries once on 401, and displays Supabase Live source and diagnostic errors', async () => {
    mockGetToken.mockResolvedValueOnce('tok-initial').mockResolvedValueOnce('tok-refreshed');
    const seenAuthHeaders: Array<{ method: string; auth: string }> = [];

    let firstGetReturned401 = false;
    let pushShouldFail403 = false;

    vi.stubGlobal('fetch', async (_input: RequestInfo | URL, init?: RequestInit) => {
      const method = String(init?.method || 'GET').toUpperCase();
      const hdrs = (init?.headers || {}) as Record<string, string>;
      const auth = hdrs.Authorization || hdrs.authorization || '';
      seenAuthHeaders.push({ method, auth });

      if (method === 'GET') {
        if (!firstGetReturned401) {
          firstGetReturned401 = true;
          return new Response(JSON.stringify({ message: '401 Sesi kedaluwarsa' }), { status: 401 });
        }
        return new Response(
          JSON.stringify({
            ok: true,
            enabled: true,
            indexNowConfigured: true,
            totalQuestionUrls: 2117,
            totalSitemapUrls: 2130,
            feedEntriesCount: 50,
            source: 'supabase_live',
            sourceDetail: 'Terhubung langsung ke public.cat_public_seo_questions (2117 soal).',
            logs: []
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const body = JSON.parse(String(init?.body || '{}')) as { action?: string };
      if (body.action === 'audit_paywall') {
        return new Response(
          JSON.stringify({
            ok: true,
            source: 'supabase_live',
            report: {
              totalChecked: 2117,
              freeSampleCount: 60,
              paidCount: 2057,
              leaksFound: 0,
              missingDescriptionCount: 0,
              source: 'supabase_live',
              jsonLdValid: true,
              canonicalValid: true
            }
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }

      if (body.action === 'push_all') {
        if (pushShouldFail403) {
          return new Response(
            JSON.stringify({
              ok: false,
              message: '403 Akun bukan role owner/admin aktif.'
            }),
            { status: 403, headers: { 'Content-Type': 'application/json' } }
          );
        }
        return new Response(
          JSON.stringify({
            ok: true,
            source: 'supabase_live',
            result: {
              deltaCount: 2130,
              logEntry: { note: 'IndexNow OK (202) · 2130 URL. WebSub Google OK (204).' }
            },
            logs: [
              {
                id: 'log-1',
                at: '2026-12-25T10:00:00.000Z',
                trigger: 'Manual Seed',
                deltaCount: 2130,
                skippedCooldownCount: 0,
                rejectedCount: 0,
                indexNowStatus: 202,
                webSubStatus: 204,
                note: 'IndexNow OK (202) · 2130 URL. WebSub Google OK (204).'
              }
            ]
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }

      return new Response('{}', { status: 400 });
    });

    render(<AdminSeoAutoIndexPanel />);

    // Should retry GET once after 401 with refreshed token and display Supabase Live
    await waitFor(() => {
      expect(screen.getByTestId('admin-seo-source-badge').textContent).toContain('Supabase Live');
    });
    expect(seenAuthHeaders[0]).toEqual({ method: 'GET', auth: 'Bearer tok-initial' });
    expect(seenAuthHeaders[1]).toEqual({ method: 'GET', auth: 'Bearer tok-refreshed' });

    // Audit Paywall & Meta sends Bearer token and renders JSON-LD/Canonical/Source
    mockGetToken.mockResolvedValue('tok-action');
    fireEvent.click(screen.getByTestId('admin-seo-audit-paywall-btn'));
    await waitFor(() => {
      expect(screen.getByTestId('admin-seo-audit-report').textContent).toContain('JSON-LD');
    });
    expect(screen.getByTestId('admin-seo-audit-report').textContent).toContain('Canonical');
    expect(screen.getByRole('status').textContent).toContain('0 kebocoran');

    // Initial Push 200 OK
    fireEvent.click(screen.getByTestId('admin-seo-push-all-btn'));
    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('IndexNow OK (202)');
    });

    // Initial Push 403 surfaces exact diagnostic server error (not generic text)
    pushShouldFail403 = true;
    fireEvent.click(screen.getByTestId('admin-seo-push-all-btn'));
    await waitFor(() => {
      expect(screen.getByRole('status').textContent).toContain('403 Akun bukan role owner/admin aktif.');
    });

    expect(
      seenAuthHeaders
        .filter(h => h.method === 'POST')
        .every(h => h.auth === 'Bearer tok-action')
    ).toBe(true);
  });
});
