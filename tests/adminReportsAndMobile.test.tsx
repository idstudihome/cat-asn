// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import {
  extractReportSubtests,
  groupReportsByMember,
  type AdminReportRawRow
} from '../src/utils/adminReports';
import { AdminMemberResultModal } from '../src/components/AdminMemberResultModal';
import type { ManagedUser2027 } from '../src/types';

afterEach(() => {
  cleanup();
});

const SAMPLE_USERS: ManagedUser2027[] = [
  {
    id: 'user-nakes-1',
    name: 'Sinta Nakes',
    email: 'sinta.nakes@siapasn.local',
    whatsapp: '081234567890',
    role: 'participant',
    packageId: 'paket-pppk-nakes',
    packageTitle: 'Paket PPPK Nakes',
    loginCode: '11223344',
    enabled: true,
    approvedAt: '2026-12-01T08:00:00.000Z'
  },
  {
    id: 'user-cpns-1',
    name: 'Budi CPNS',
    email: 'budi.cpns@siapasn.local',
    whatsapp: '081298765432',
    role: 'participant',
    packageId: 'paket-cpns-teknis',
    packageTitle: 'Paket SKD CPNS',
    loginCode: '55667788',
    enabled: true,
    approvedAt: '2026-12-02T08:00:00.000Z'
  }
];

describe('groupReportsByMember & subtest extraction', () => {
  it('groups multiple sessions per member and computes best score, avg, and pass counts', () => {
    const rows: AdminReportRawRow[] = [
      {
        id: 'att-1',
        user_id: 'user-nakes-1',
        title: 'Paket SKB Perawat 2027',
        status: 'submitted',
        started_at: '2026-12-10T08:00:00.000Z',
        result: {
          TWK: 0,
          TIU: 0,
          TKP: 0,
          TEKNIS: 380,
          total: 380,
          maximum: 500,
          answered: 100,
          count: 100,
          counts: { TEKNIS: 100 },
          passed: null,
          ranking_mode: true,
          subtest_max: { TEKNIS: 500 },
          finished_at: '2026-12-10T09:30:00.000Z'
        }
      },
      {
        id: 'att-2',
        user_id: 'user-nakes-1',
        title: 'Paket Pelengkap ManSosWaw Nakes',
        status: 'submitted',
        started_at: '2026-12-12T08:00:00.000Z',
        result: {
          TWK: 0,
          TIU: 0,
          TKP: 0,
          MANAJERIAL: 88,
          SOSIOKULTURAL: 72,
          WAWANCARA: 36,
          total: 196,
          maximum: 220,
          answered: 55,
          count: 55,
          counts: { MANAJERIAL: 25, SOSIOKULTURAL: 20, WAWANCARA: 10 },
          passed: null,
          ranking_mode: true,
          subtest_max: { MANAJERIAL: 100, SOSIOKULTURAL: 80, WAWANCARA: 40 },
          finished_at: '2026-12-12T08:50:00.000Z'
        }
      },
      {
        id: 'att-3',
        user_id: 'user-cpns-1',
        title: 'Tryout SKD CPNS 2027',
        status: 'submitted',
        started_at: '2026-12-11T08:00:00.000Z',
        result: {
          TWK: 100,
          TIU: 130,
          TKP: 195,
          total: 425,
          maximum: 550,
          answered: 110,
          count: 110,
          counts: { TWK: 30, TIU: 35, TKP: 45 },
          passed: true,
          subtest_max: { TWK: 150, TIU: 175, TKP: 225 },
          finished_at: '2026-12-11T09:40:00.000Z'
        }
      },
      {
        id: 'att-local-1',
        title: 'Tryout Lokal',
        status: 'active',
        started_at: '2026-12-09T08:00:00.000Z',
        result: null
      }
    ];

    const groups = groupReportsByMember(rows, SAMPLE_USERS);
    expect(groups).toHaveLength(3);

    // Sorted newest first -> Sinta (Dec 12), Budi (Dec 11), Peserta Lokal (Dec 9)
    expect(groups[0].name).toBe('Sinta Nakes');
    expect(groups[0].attemptCount).toBe(2);
    expect(groups[0].pgEligibleCount).toBe(0);
    expect(groups[0].bestScore).toBe(196);
    expect(groups[0].bestPct).toBe(89);
    expect(groups[0].avgPct).toBe(83); // (76 + 89) / 2 = 82.5 -> 83
    expect(groups[0].latestTitle).toBe('Paket Pelengkap ManSosWaw Nakes');

    expect(groups[1].name).toBe('Budi CPNS');
    expect(groups[1].pgEligibleCount).toBe(1);
    expect(groups[1].passedCount).toBe(1);
    expect(groups[1].latestStatusLabel).toBe('Lulus PG');

    expect(groups[2].name).toBe('Peserta Lokal');
    expect(groups[2].latestStatusLabel).toBe('Sedang Berjalan');
  });

  it('extracts CPNS and PPPK subtests accurately without mixing categories', () => {
    const cpnsSubtests = extractReportSubtests({
      id: 'c1',
      title: 'SKD CPNS',
      status: 'submitted',
      result: {
        TWK: 95,
        TIU: 120,
        TKP: 188,
        total: 403,
        maximum: 550,
        subtest_max: { TWK: 150, TIU: 175, TKP: 225 }
      }
    });
    expect(cpnsSubtests.map(s => s.key)).toEqual(['TWK', 'TIU', 'TKP']);

    const pppkSubtests = extractReportSubtests({
      id: 'p1',
      title: 'PPPK Nakes',
      status: 'submitted',
      result: {
        TWK: 0,
        TIU: 0,
        TKP: 0,
        TEKNIS: 350,
        MANAJERIAL: 80,
        SOSIOKULTURAL: 68,
        WAWANCARA: 32,
        total: 530,
        maximum: 670,
        exam_track: 'PPPK'
      }
    });
    expect(pppkSubtests.map(s => s.key)).toEqual([
      'TEKNIS',
      'MANAJERIAL',
      'SOSIOKULTURAL',
      'WAWANCARA'
    ]);
  });
});

describe('AdminMemberResultModal', () => {
  it('renders member summary and attempts, and closes via button or Escape', () => {
    const onClose = vi.fn();
    const [member] = groupReportsByMember(
      [
        {
          id: 'modal-att-1',
          user_id: 'user-cpns-1',
          title: 'Tryout SKD CPNS Paket A',
          status: 'submitted',
          started_at: '2026-12-15T10:00:00.000Z',
          result: {
            TWK: 110,
            TIU: 135,
            TKP: 192,
            total: 437,
            maximum: 550,
            answered: 110,
            count: 110,
            counts: { TWK: 30, TIU: 35, TKP: 45 },
            passed: true,
            subtest_max: { TWK: 150, TIU: 175, TKP: 225 },
            pg_summary: 'Lulus seluruh ambang batas TWK/TIU/TKP.',
            finished_at: '2026-12-15T11:35:00.000Z'
          }
        }
      ],
      SAMPLE_USERS
    );

    render(<AdminMemberResultModal member={member} onClose={onClose} />);

    expect(screen.getByTestId('admin-member-result-modal')).toBeTruthy();
    expect(screen.getByText('Budi CPNS')).toBeTruthy();
    expect(screen.getByText('Tryout SKD CPNS Paket A')).toBeTruthy();
    expect(screen.getByText('110/150')).toBeTruthy();
    expect(screen.getByText('135/175')).toBeTruthy();
    expect(screen.getByText('192/225')).toBeTruthy();
    expect(
      screen.getByText('Lulus seluruh ambang batas TWK/TIU/TKP.')
    ).toBeTruthy();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Tutup Rincian' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
