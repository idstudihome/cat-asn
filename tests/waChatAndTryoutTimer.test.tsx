// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import MemberAccountView from '../src/components/MemberAccountView';
import TryoutCountdownStrip, {
  computeSkdSubtestBudgets,
  formatCountdownCompact
} from '../src/components/TryoutCountdownStrip';
import type { Question } from '../src/types';

function makeQuestions(twk: number, tkp: number, tiu: number): Question[] {
  const list: Question[] = [];
  for (let i = 0; i < twk; i += 1) {
    list.push({
      code: `TWK-${i + 1}`,
      category: 'TWK',
      stem: `Soal TWK ${i + 1}`,
      options: [{ id: 'A', text: 'Opsi A', score: 5 }],
      explanation: 'Pembahasan'
    });
  }
  for (let i = 0; i < tkp; i += 1) {
    list.push({
      code: `TKP-${i + 1}`,
      category: 'TKP',
      stem: `Soal TKP ${i + 1}`,
      options: [{ id: 'A', text: 'Opsi A', score: 5 }],
      explanation: 'Pembahasan'
    });
  }
  for (let i = 0; i < tiu; i += 1) {
    list.push({
      code: `TIU-${i + 1}`,
      category: 'TIU',
      stem: `Soal TIU ${i + 1}`,
      options: [{ id: 'A', text: 'Opsi A', score: 5 }],
      explanation: 'Pembahasan'
    });
  }
  return list;
}

describe('MemberAccountView: 1 Chat WA "Ngobrol bareng Admin" tanpa "Cerita & Testimoni"', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('menghapus Cerita & Testimoni dan menempatkan Ngobrol bareng Admin di bawah Preferensi Membaca Soal', () => {
    render(
      <MemberAccountView
        activeUser={{
          id: 'u1',
          name: 'Dina Putri',
          email: 'dina@gmail.com',
          whatsapp: '081234567890',
          role: 'participant',
          authProvider: 'google',
          packageId: 'pkg-01',
          packageTitle: 'SKD CPNS 2026/2027',
          loginCode: '',
          enabled: true,
          approvedAt: '2026-12-20T00:00:00.000Z'
        }}
        sessionEmail="dina@gmail.com"
        hasServerSession={false}
        isAdmin={false}
        orderedPackage={undefined}
        participant={{
          fullName: 'Dina Putri',
          participantNumber: '12345',
          formation: 'Analis',
          agency: 'Pemkab'
        }}
        history={[]}
        whatsappAdmin="6285111581115"
        examTextScale="comfort"
        onChangeExamTextScale={vi.fn()}
        onSaveParticipant={vi.fn()}
        onOpenAttempt={vi.fn()}
        onGoLatihan={vi.fn()}
        onGoSimulasi={vi.fn()}
        onGoAdmin={vi.fn()}
        onLogout={vi.fn()}
      />
    );

    // Bagian Cerita & Testimoni sudah tidak ada di akun member
    expect(screen.queryByTestId('member-testimonial-chatbox')).toBeNull();
    expect(screen.queryByText(/Cerita & Testimoni/i)).toBeNull();

    // Hanya ada 1 chat dengan judul "Ngobrol bareng Admin"
    const chat = screen.getByTestId('member-live-chatbox');
    expect(chat.textContent).toContain('Ngobrol bareng Admin');

    // Berada tepat di dalam kolom kanan (.member-account-right-stack) setelah kartu Preferensi Membaca Soal
    const rightStack = chat.closest('.member-account-right-stack');
    expect(rightStack).toBeTruthy();
    const prefsCard = rightStack?.querySelector('.member-prefs-card');
    expect(prefsCard).toBeTruthy();
    expect(prefsCard?.nextElementSibling).toBe(chat);
  });
});

describe('TryoutCountdownStrip: Balok Menyusut & Rincian Waktu TWK / TKP / TIU', () => {
  afterEach(() => {
    cleanup();
  });

  it('menghitung alokasi eksak SKD (TWK 20 mnt ~40s, TKP 35 mnt ~46s, TIU 45 mnt ~77s)', () => {
    const skd = makeQuestions(30, 45, 35);
    const budgets = computeSkdSubtestBudgets(skd, 6000);
    expect(budgets.length).toBe(3);

    expect(budgets[0].blueprint.key).toBe('TWK');
    expect(budgets[0].questionCount).toBe(30);
    expect(budgets[0].minutesLabel).toBe(20);
    expect(budgets[0].avgSeconds).toBe(40);
    expect(budgets[0].budgetSeconds).toBe(1200);

    expect(budgets[1].blueprint.key).toBe('TKP');
    expect(budgets[1].questionCount).toBe(45);
    expect(budgets[1].minutesLabel).toBe(35);
    expect(budgets[1].avgSeconds).toBe(46);
    expect(budgets[1].budgetSeconds).toBe(2100);

    expect(budgets[2].blueprint.key).toBe('TIU');
    expect(budgets[2].questionCount).toBe(35);
    expect(budgets[2].minutesLabel).toBe(45);
    expect(budgets[2].avgSeconds).toBe(77);
    expect(budgets[2].budgetSeconds).toBe(2700);
  });

  it('merender balok waktu menyusut, angka mundur otomatis, dan panduan waktu subtes', () => {
    const skd = makeQuestions(30, 45, 35);
    const { rerender } = render(
      <TryoutCountdownStrip
        attemptId="att-1"
        questions={skd}
        currentCategory="TWK"
        secondsRemaining={6000}
        totalDurationSeconds={6000}
        mode="exam"
      />
    );

    expect(screen.getByTestId('tryout-countdown-digits').textContent).toBe(
      formatCountdownCompact(6000)
    );
    expect(screen.getByTestId('tryout-countdown-panel').classList.contains('is-normal')).toBe(
      true
    );
    expect(screen.getByTestId('tryout-pacing-TWK').classList.contains('is-critical')).toBe(
      false
    );
    const bar = screen.getByTestId('tryout-countdown-bar');
    const fill = bar.firstElementChild as HTMLElement;
    expect(parseFloat(fill.style.width)).toBe(100);

    // Kurangi waktu 5 detik di TWK -> balok menyusut & waktu TWK ikut mundur
    rerender(
      <TryoutCountdownStrip
        attemptId="att-1"
        questions={skd}
        currentCategory="TWK"
        secondsRemaining={5995}
        totalDurationSeconds={6000}
        mode="exam"
      />
    );

    expect(screen.getByTestId('tryout-countdown-digits').textContent).toBe('01:39:55');
    expect(parseFloat(fill.style.width)).toBeLessThan(100);
    expect(screen.getByTestId('tryout-pacing-TWK').textContent).toContain('30 soal · 20 menit · ~40 detik');
    expect(screen.getByTestId('tryout-pacing-TWK').textContent).toContain('19:55');
    expect(screen.getByTestId('tryout-pacing-TKP').textContent).toContain('45 soal · 35 menit · ~46 detik');
    expect(screen.getByTestId('tryout-pacing-TIU').textContent).toContain('35 soal · 45 menit · ~77 detik');

    // Penjelasan waktu subtes tampil langsung secara default
    expect(screen.getByText(/Soal berbasis pemahaman dan hafalan/i)).toBeTruthy();
    expect(screen.getByText(/Butuh ketelitian membaca kasus/i)).toBeTruthy();
    expect(screen.getByText(/Paling menyita energi dan waktu/i)).toBeTruthy();

    // Klik toggle untuk menutup & membuka ulang rincian
    fireEvent.click(screen.getByTestId('tryout-pacing-toggle'));
    expect(screen.queryByText(/Soal berbasis pemahaman dan hafalan/i)).toBeNull();
    fireEvent.click(screen.getByTestId('tryout-pacing-toggle'));
    expect(screen.getByText(/Soal berbasis pemahaman dan hafalan/i)).toBeTruthy();
  });
});
