// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import MemberAccountView from '../src/components/MemberAccountView';
import QuestionCountdownBar, {
  getQuestionTypeTiming
} from '../src/components/QuestionCountdownBar';
import { SscasnExamView } from '../src/components/SscasnExamView';
import type { Attempt, Question } from '../src/types';

function makeSkdSampleAttempt(): Attempt {
  const questions: Question[] = [
    {
      code: 'TWK-1',
      category: 'TWK',
      stem: 'Apa makna sila ketiga Pancasila?',
      options: [
        { id: 'A', text: 'Persatuan Indonesia', score: 5 },
        { id: 'B', text: 'Keadilan sosial', score: 0 }
      ],
      explanation: 'Pembahasan TWK'
    },
    {
      code: 'TIU-1',
      category: 'TIU',
      stem: 'Lanjutan deret 2, 4, 8, 16, ...',
      options: [
        { id: 'A', text: '32', score: 5 },
        { id: 'B', text: '24', score: 0 }
      ],
      explanation: 'Pembahasan TIU'
    }
  ];

  return {
    id: 'att-last-q',
    package_id: 'pkg-01',
    title: 'Tryout SKD CPNS',
    mode: 'exam',
    status: 'active',
    is_local: true,
    started_at: new Date().toISOString(),
    expires_at: new Date(Date.now() + 6000 * 1000).toISOString(),
    revision: 1,
    questions,
    answers: {
      'TWK-1': { option: 'A', saved_at: new Date().toISOString() }
    }
  };
}

describe('MemberAccountView: 1 Chat WA "Ngobrol bareng Admin" tanpa "Cerita & Testimoni"', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('menghapus Cerita & Testimoni, memindahkan ukuran teks ke kiri Hubungi Admin, menghapus Kode Masuk, dan menempatkan Ngobrol bareng Admin rapi di kolom kanan', () => {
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
          loginCode: '12345678',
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
        salesPackages={[
          {
            id: 'pkg-01',
            title: 'SKD CPNS 2026/2027',
            subtitle: 'Paket SKD CPNS',
            cardSummary: 'TWK, TIU, TKP lengkap',
            badge: 'Favorit',
            targetFields: 'Umum',
            originalPrice: 129000,
            discountPrice: 49000,
            qrisImageUrl: '',
            features: [],
            examPackageIds: [],
            trackType: 'cpns_teknis'
          },
          {
            id: 'pkg-02',
            title: 'Lengkap Guru',
            subtitle: 'Paket PPPK Guru',
            cardSummary: 'SJT & SKB Guru lengkap',
            badge: 'Terbaru',
            targetFields: 'Guru',
            originalPrice: 159000,
            discountPrice: 69000,
            qrisImageUrl: '',
            features: [],
            examPackageIds: [],
            trackType: 'pppk_guru_bidang'
          }
        ]}
        verifiedPackageIds={['pkg-01']}
        onOrderPackage={vi.fn()}
      />
    );

    expect(screen.queryByTestId('member-testimonial-chatbox')).toBeNull();
    expect(screen.queryByText(/Cerita & Testimoni/i)).toBeNull();
    expect(screen.queryByText(/Kode Masuk Pribadi/i)).toBeNull();

    const textPrefs = screen.getByTestId('account-header-text-prefs');
    const contactBtn = screen.getByTestId('account-contact-admin-btn');
    expect(textPrefs.nextElementSibling).toBe(contactBtn);
    expect(textPrefs.closest('.member-account-top-actions')).toBeTruthy();

    const chat = screen.getByTestId('member-live-chatbox');
    expect(chat.textContent).toContain('Ngobrol bareng Admin');
    const rightStack = chat.closest('.member-account-right-stack');
    expect(rightStack).toBeTruthy();
    expect(rightStack?.querySelector('.member-prefs-card')).toBeNull();
    expect(rightStack?.firstElementChild).toBe(chat);

    const catalog = screen.getByTestId('member-package-catalog');
    expect(catalog.textContent).toContain('Paket Belajar Lainnya');
    expect(catalog.textContent).toContain('Lengkap Guru');
    expect(screen.getByTestId('member-catalog-action-pkg-02').textContent).toContain('Pesan Paket');
  });
});

describe('QuestionCountdownBar: Waktu Mundur Otomatis per Soal (TWK 40s, TKP 46s, TIU 77s)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('memetakan durasi tepat sesuai jenis soal TWK, TKP, dan TIU', () => {
    expect(getQuestionTypeTiming('TWK').seconds).toBe(40);
    expect(getQuestionTypeTiming('TKP').seconds).toBe(46);
    expect(getQuestionTypeTiming('TIU').seconds).toBe(77);
  });

  it('menghitung mundur otomatis per detik, menyusutkan bar, dan mereset saat soal berganti', () => {
    const { rerender } = render(
      <QuestionCountdownBar questionKey="q-1" category="TWK" />
    );

    const bar = screen.getByTestId('question-countdown-bar');
    const digits = screen.getByTestId('question-countdown-digits');
    const fill = screen.getByTestId('question-countdown-track').firstElementChild as HTMLElement;

    expect(bar.getAttribute('data-seconds-total')).toBe('40');
    expect(digits.textContent).toBe('40 dtk');
    expect(parseFloat(fill.style.width)).toBe(100);

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(digits.textContent).toBe('35 dtk');
    expect(parseFloat(fill.style.width)).toBeLessThan(100);

    // Pindah ke soal TKP -> otomatis reset ke 46 dtk
    rerender(<QuestionCountdownBar questionKey="q-2" category="TKP" />);
    expect(digits.textContent).toBe('46 dtk');
    expect(bar.getAttribute('data-question-type')).toBe('TKP');

    // Pindah ke soal TIU -> otomatis reset ke 77 dtk dan jalan mundur
    rerender(<QuestionCountdownBar questionKey="q-3" category="TIU" />);
    expect(digits.textContent).toBe('77 dtk');
    act(() => {
      vi.advanceTimersByTime(77000);
    });
    expect(digits.textContent).toBe('0 dtk');
    expect(bar.classList.contains('is-expired')).toBe(true);
    expect(bar.textContent).toContain('Waktu ideal habis');

    // Pindah ke soal TWK baru dari soal yang sudah habis -> langsung 40 dtk tanpa flash 0 dtk
    rerender(<QuestionCountdownBar questionKey="q-4" category="TWK" />);
    expect(digits.textContent).toBe('40 dtk');
    expect(bar.classList.contains('is-normal')).toBe(true);
  });
});

describe('SscasnExamView: Tombol soal terakhir Simpan & Kumpulkan membuka popup konfirmasi', () => {
  afterEach(() => {
    cleanup();
  });

  it('memanggil onSave dengan openConfirmAfterSave saat ada jawaban baru di soal terakhir', () => {
    const attempt = makeSkdSampleAttempt();
    const onSave = vi.fn();
    const onConfirmFinish = vi.fn();

    render(
      <SscasnExamView
        attempt={attempt}
        q={attempt.questions[1]}
        index={1}
        picked="A"
        saved={undefined}
        dirty={true}
        busy={false}
        online={true}
        seconds={5900}
        flags={{}}
        participant={{
          fullName: 'Dina Putri',
          participantNumber: '12345',
          formation: 'Analis',
          agency: 'Pemkab'
        }}
        onPick={vi.fn()}
        onNavigate={vi.fn()}
        onToggleFlag={vi.fn()}
        onSave={onSave}
        onConfirmFinish={onConfirmFinish}
      />
    );

    const submitLastBtn = screen.getByRole('button', { name: /Simpan & Kumpulkan/i });
    expect(submitLastBtn).toBeTruthy();
    fireEvent.click(submitLastBtn);

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave).toHaveBeenCalledWith({ openConfirmAfterSave: true });
    expect(screen.queryByTestId('tryout-countdown-panel')).toBeNull();
    expect(screen.getByTestId('question-countdown-bar').getAttribute('data-seconds-total')).toBe('77');
  });

  it('langsung membuka popup konfirmasi saat jawaban soal terakhir sudah tersimpan', () => {
    const attempt = makeSkdSampleAttempt();
    attempt.answers['TIU-1'] = { option: 'A', saved_at: new Date().toISOString() };
    const onSave = vi.fn();
    const onConfirmFinish = vi.fn();

    render(
      <SscasnExamView
        attempt={attempt}
        q={attempt.questions[1]}
        index={1}
        picked="A"
        saved="A"
        dirty={false}
        busy={false}
        online={true}
        seconds={5890}
        flags={{}}
        participant={{
          fullName: 'Dina Putri',
          participantNumber: '12345',
          formation: 'Analis',
          agency: 'Pemkab'
        }}
        onPick={vi.fn()}
        onNavigate={vi.fn()}
        onToggleFlag={vi.fn()}
        onSave={onSave}
        onConfirmFinish={onConfirmFinish}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Simpan & Kumpulkan/i }));
    expect(onSave).not.toHaveBeenCalled();
    expect(onConfirmFinish).toHaveBeenCalledTimes(1);
  });
});
