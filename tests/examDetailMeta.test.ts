import { describe, expect, it } from 'vitest';
import { PACKAGES_2027 } from '../src/data/bank2027';
import { HOME_FAQ_ITEMS } from '../src/data/homeFaq';
import { getExamCardDetailMeta } from '../src/utils/examDetailMeta';

describe('examDetailMeta & Home FAQ', () => {
  it('computes SKD CPNS 110 detail meta matching BKN rules', () => {
    const skd = PACKAGES_2027.find(p => p.id === 'simulasi-110')!;
    const meta = getExamCardDetailMeta(skd, 'UMUM');
    expect(meta.durationMinutes).toBe(100);
    expect(meta.durationLabel).toBe('100 menit');
    expect(meta.totalQuestionsShort).toBe('110');
    expect(meta.passingGradeLabel).toBe('311.00');
    expect(meta.materials).toEqual([
      { label: 'Tes Wawasan Kebangsaan (TWK)', countLabel: '30 soal' },
      { label: 'Tes Intelegensi Umum (TIU)', countLabel: '35 soal' },
      { label: 'Tes Karakteristik Pribadi (TKP)', countLabel: '45 soal' }
    ]);
  });

  it('computes PPPK 145 detail meta including 130m 2-stage duration and 4 material parts', () => {
    const pppk = PACKAGES_2027.find(p => p.id === 'pppk-resmi-145')!;
    const meta = getExamCardDetailMeta(pppk);
    expect(meta.durationMinutes).toBe(130);
    expect(meta.durationLabel).toBe('130 menit');
    expect(meta.totalQuestionsShort).toBe('145');
    expect(meta.passingGradeLabel).toContain('Pemeringkatan');
    expect(meta.materials.length).toBe(4);
  });

  it('keeps concise 6 Home FAQ items with "Apakah harus membayar bulanan?" replacing Kode 8 question', () => {
    expect(HOME_FAQ_ITEMS.length).toBe(6);
    const questions = HOME_FAQ_ITEMS.map(item => item.question);
    expect(questions).toContain('Apakah harus membayar bulanan?');
    expect(questions.join(' ')).not.toContain('Kode Masuk 8');
  });
});
