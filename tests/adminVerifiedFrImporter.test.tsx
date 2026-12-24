// @vitest-environment jsdom
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  auditVerifiedFrBatch,
  buildVerifiedFrCsvTemplate,
  sanitizeCsvCell
} from '../src/engine/verifiedFrAudit';
import { AdminVerifiedFrImporter } from '../src/components/admin/AdminVerifiedFrImporter';
import type { Question } from '../src/types';

const EXISTING: Question[] = [
  {
    code: 'EXIST-001',
    category: 'TIU',
    topic: 'TIU · Silogisme',
    stem: 'Semua anggota tim inti mengikuti pelatihan keamanan siber setiap semester di pusat.',
    options: [
      { id: 'A', text: 'Satu kalimat contoh opsi A yang cukup panjang.', score: 5 },
      { id: 'B', text: 'Satu kalimat contoh opsi B yang cukup panjang.', score: 0 },
      { id: 'C', text: 'Satu kalimat contoh opsi C yang cukup panjang.', score: 0 },
      { id: 'D', text: 'Satu kalimat contoh opsi D yang cukup panjang.', score: 0 },
      { id: 'E', text: 'Satu kalimat contoh opsi E yang cukup panjang.', score: 0 }
    ]
  }
];

describe('verifiedFrAudit & AdminVerifiedFrImporter', () => {
  it('menetralkan formula injection pada sel CSV unduhan', () => {
    expect(sanitizeCsvCell('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)");
    expect(sanitizeCsvCell('+cmd|calc')).toBe("'+cmd|calc");
    expect(sanitizeCsvCell('@alert')).toBe("'@alert");
    expect(sanitizeCsvCell('Teks biasa')).toBe('Teks biasa');
    expect(buildVerifiedFrCsvTemplate()).toContain('FR-VER-001');
  });

  it('menolak duplikat, materi usang 674/2026, length bias, klise, klaim palsu, dan tanpa catatan sumber', () => {
    const batch = JSON.stringify([
      {
        code: 'EXIST-001',
        category: 'TIU',
        topic: 'TIU · Antonim',
        stem: 'Lawan kata dari STABIL adalah apa menurut kamus besar?',
        options: [
          { id: 'A', text: 'Opsi sangat panjang sekali hingga melebihi rata-rata pengecoh lain jauh di atas batas wajar.', score: 5 },
          { id: 'B', text: 'Pendek satu dua.', score: 0 },
          { id: 'C', text: 'Pendek tiga empat.', score: 0 },
          { id: 'D', text: 'Pendek lima enam.', score: 0 },
          { id: 'E', text: 'Pendek tujuh delapan.', score: 0 }
        ],
        explanation: 'Berdasarkan soal di atas maka jawaban yang paling tepat adalah A.'
      },
      {
        code: 'CLEAN-001',
        category: 'TIU',
        topic: 'TIU · Penalaran Induktif',
        stem: 'Lima kantor menerapkan layanan digital dan seluruhnya mencatat waktu tunggu turun drastis.',
        options: [
          { id: 'A', text: 'Layanan digital berkaitan erat dengan turunnya waktu tunggu layanan.', score: 5 },
          { id: 'B', text: 'Semua kantor dunia pasti bebas total dari antrean panjang warga.', score: 0 },
          { id: 'C', text: 'Hanya kantor pusat provinsi yang wajib memakai antrean daring.', score: 0 },
          { id: 'D', text: 'Petugas loket tidak lagi dibutuhkan di seluruh gedung pelayanan.', score: 0 },
          { id: 'E', text: 'Layanan tatap muka selalu lebih cepat dibandingkan sistem daring.', score: 0 }
        ],
        explanation: 'Trik Cepat: Cocokkan pola data 5 kantor → A. Paham Kilat: Jangan melompat ke klaim global.'
      }
    ]);

    const res = auditVerifiedFrBatch(
      batch,
      {
        packageCode: 'PKG-01',
        examYear: '2026/2027',
        destinationMode: 'tryout',
        sourceType: 'VERIFIED_FR_IMPORT',
        verifiedSourceNote: ''
      },
      EXISTING
    );
    expect(res.passedCount).toBe(0); // catatan sumber kosong memblokir semua
    expect(res.results[0].issues.map(i => i.code)).toEqual(
      expect.arrayContaining([
        'MISSING_SOURCE_NOTE',
        'DUPLICATE_CODE',
        'LENGTH_BIAS',
        'OBSOLETE_TOPIC_674',
        'CLICHE_EXPLANATION'
      ])
    );

    const resWithNote = auditVerifiedFrBatch(
      batch,
      {
        packageCode: 'PKG-01',
        examYear: '2026/2027',
        destinationMode: 'tryout',
        sourceType: 'VERIFIED_FR_IMPORT',
        verifiedSourceNote: 'Catatan terverifikasi tim pengajar sesi uji internal'
      },
      EXISTING
    );
    expect(resWithNote.passedCount).toBe(1);
    expect(resWithNote.rejectedCount).toBe(1);
    expect(resWithNote.cleanQuestions[0].code).toBe('CLEAN-001');
  });

  it('merender AdminVerifiedFrImporter dan hanya mengimpor soal yang lulus audit', async () => {
    const onImport = vi.fn();
    render(
      <AdminVerifiedFrImporter
        existingQuestions={EXISTING}
        onImportCleanQuestions={onImport}
      />
    );

    fireEvent.click(screen.getByTestId('toggle-verified-fr-importer'));
    fireEvent.change(screen.getByTestId('fr-import-source-note'), {
      target: { value: 'Arsip terverifikasi tim akademik 2026' }
    });
    fireEvent.change(screen.getByTestId('fr-import-textarea'), {
      target: {
        value: JSON.stringify([
          {
            code: 'FR-BAD-01',
            category: 'TIU',
            topic: 'TIU · Sinonim',
            stem: 'Sinonim dari kata CERMAT dalam kalimat dinas adalah ...',
            options: [
              { id: 'A', text: 'Saksama', score: 5 },
              { id: 'B', text: 'Lamban', score: 0 },
              { id: 'C', text: 'Cepat', score: 0 },
              { id: 'D', text: 'Singkat', score: 0 },
              { id: 'E', text: 'Panjang', score: 0 }
            ]
          },
          {
            code: 'FR-OK-01',
            category: 'TIU',
            topic: 'TIU · Penalaran Induktif',
            stem: 'Enam puskesmas menerapkan jadwal daring sehingga waktu tunggu turun merata.',
            options: [
              { id: 'A', text: 'Jadwal daring berkaitan dengan berkurangnya waktu tunggu pasien.', score: 5 },
              { id: 'B', text: 'Semua rumah sakit negara pasti sudah tanpa antrean panjang.', score: 0 },
              { id: 'C', text: 'Pasien tidak pernah lagi datang pagi hari ke puskesmas.', score: 0 },
              { id: 'D', text: 'Hanya puskesmas besar kota yang bisa membuat jadwal rapi.', score: 0 },
              { id: 'E', text: 'Dokter tidak lagi diperlukan pada antrean pemeriksaan daring.', score: 0 }
            ],
            explanation: 'Trik Cepat: Sesuai sampel 6 puskesmas → A. Paham Kilat: Jangan melebih-lebihkan data.'
          }
        ])
      }
    });

    expect(screen.getByTestId('fr-audit-passed-count').textContent).toContain('1');
    expect(screen.getByTestId('fr-audit-rejected-count').textContent).toContain('1');

    fireEvent.click(screen.getByTestId('fr-import-submit-btn'));
    expect(onImport).toHaveBeenCalledTimes(1);
    expect(onImport.mock.calls[0][0]).toHaveLength(1);
    expect(onImport.mock.calls[0][0][0].code).toBe('FR-OK-01');
  });
});
