import React, { useState } from 'react';
import { Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { HOME_FAQ_ITEMS, type HomeFaqItem } from '../../data/homeFaq';
import type { PublicCatalogPassingGradeItem } from '../../engine/publicCatalogSync';

export const DEFAULT_PASSING_GRADE_GUIDE: PublicCatalogPassingGradeItem[] = [
  {
    id: 'pg-skd-cpns',
    trackLabel: 'SKD CPNS Umum',
    summary: 'TWK 65 · TIU 80 · TKP 166 (Total 110 soal · 100 menit · Skor maks 550)',
    legalBasis: 'KepmenPANRB Standar Seleksi CPNS'
  },
  {
    id: 'pg-pppk-guru',
    trackLabel: 'PPPK Guru (SJT + Kompetensi)',
    summary: '90 SJT (1–5) · 25 Manajerial · 20 Sosiokultural · 10 Wawancara (Skor maks 670)',
    legalBasis: 'KepmenPANRB Seleksi PPPK Jabatan Fungsional Guru'
  },
  {
    id: 'pg-pppk-nakes',
    trackLabel: 'PPPK Tenaga Kesehatan',
    summary: '90 Teknis Klinis (+5/0) · 25 Manajerial · 20 Sosiokultural · 10 Wawancara (Skor maks 670)',
    legalBasis: 'KepmenPANRB Seleksi PPPK Tenaga Kesehatan'
  },
  {
    id: 'pg-pppk-nonguru',
    trackLabel: 'PPPK Non-Guru / Teknis',
    summary: '90 Teknis Operasional (+5/0) · 25 Manajerial · 20 Sosiokultural · 10 Wawancara (Skor maks 670)',
    legalBasis: 'KepmenPANRB Seleksi PPPK Teknis'
  }
];

export interface AdminFaqAndGuideEditorProps {
  faqItems: HomeFaqItem[];
  passingGradeInfo: PublicCatalogPassingGradeItem[];
  onSaveFaq: (nextItems: HomeFaqItem[]) => void;
  onSavePassingGrade: (nextItems: PublicCatalogPassingGradeItem[]) => void;
}

export const AdminFaqAndGuideEditor: React.FC<AdminFaqAndGuideEditorProps> = ({
  faqItems,
  passingGradeInfo,
  onSaveFaq,
  onSavePassingGrade
}) => {
  const [draftFaq, setDraftFaq] = useState<HomeFaqItem[]>(faqItems);
  const [draftPg, setDraftPg] = useState<PublicCatalogPassingGradeItem[]>(
    passingGradeInfo.length > 0 ? passingGradeInfo : DEFAULT_PASSING_GRADE_GUIDE
  );
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [faqError, setFaqError] = useState('');

  React.useEffect(() => {
    setDraftFaq(faqItems);
  }, [faqItems]);

  React.useEffect(() => {
    if (passingGradeInfo.length > 0) {
      setDraftPg(passingGradeInfo);
    }
  }, [passingGradeInfo]);

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    const q = newQuestion.trim();
    const a = newAnswer.trim();
    if (q.length < 5 || a.length < 5) {
      setFaqError('Pertanyaan dan jawaban minimal 5 karakter ya.');
      return;
    }
    setFaqError('');
    const next = [
      ...draftFaq,
      { id: `faq-${Date.now()}`, question: q, answer: a }
    ];
    setDraftFaq(next);
    setNewQuestion('');
    setNewAnswer('');
    onSaveFaq(next);
  };

  return (
    <div className="adm2-guide-stack">
      <section className="adm2-subpanel" data-testid="admin-faq-editor">
        <div className="adm2-subpanel-head">
          <div>
            <h3>Pertanyaan Umum (FAQ) · {draftFaq.length} item</h3>
            <p>
              Tampil langsung di bagian Pertanyaan Umum beranda publik dan
              tersinkron otomatis lintas perangkat.
            </p>
          </div>
          <div className="adm2-panel-head-actions">
            <button
              type="button"
              className="btn secondary small"
              onClick={() => {
                setDraftFaq(HOME_FAQ_ITEMS);
                onSaveFaq(HOME_FAQ_ITEMS);
              }}
            >
              <RotateCcw size={14} /> Reset Default
            </button>
            <button
              type="button"
              className="btn small adm2-save-primary-btn"
              data-testid="admin-save-faq-btn"
              onClick={() => onSaveFaq(draftFaq)}
            >
              <Save size={14} /> Simpan FAQ
            </button>
          </div>
        </div>

        <form onSubmit={handleAddFaq} className="adm2-inline-add-form">
          <input
            type="text"
            placeholder="Tulis pertanyaan baru peserta…"
            aria-label="Pertanyaan FAQ baru"
            value={newQuestion}
            onChange={e => setNewQuestion(e.target.value)}
          />
          <input
            type="text"
            placeholder="Jawaban singkat, ramah, dan jelas…"
            aria-label="Jawaban FAQ baru"
            value={newAnswer}
            onChange={e => setNewAnswer(e.target.value)}
          />
          <button type="submit" className="btn small">
            <Plus size={14} /> Tambah
          </button>
        </form>
        {faqError && (
          <p className="adm2-field-error" role="alert">
            {faqError}
          </p>
        )}

        <div className="adm2-editor-list">
          {draftFaq.map((item, idx) => (
            <div className="adm2-editor-row" key={item.id}>
              <span className="adm2-row-index tabular-num">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="adm2-editor-fields">
                <input
                  type="text"
                  aria-label={`Pertanyaan FAQ ${idx + 1}`}
                  value={item.question}
                  onChange={e =>
                    setDraftFaq(prev =>
                      prev.map(row =>
                        row.id === item.id
                          ? { ...row, question: e.target.value }
                          : row
                      )
                    )
                  }
                />
                <textarea
                  rows={2}
                  aria-label={`Jawaban FAQ ${idx + 1}`}
                  value={item.answer}
                  onChange={e =>
                    setDraftFaq(prev =>
                      prev.map(row =>
                        row.id === item.id
                          ? { ...row, answer: e.target.value }
                          : row
                      )
                    )
                  }
                />
              </div>
              <button
                type="button"
                className="btn ghost small"
                aria-label={`Hapus FAQ ${idx + 1}`}
                disabled={draftFaq.length <= 1}
                onClick={() => {
                  const next = draftFaq.filter(row => row.id !== item.id);
                  setDraftFaq(next);
                  onSaveFaq(next);
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="adm2-subpanel" data-testid="admin-passing-grade-editor">
        <div className="adm2-subpanel-head">
          <div>
            <h3>Catatan Ambang Batas &amp; Kisi-Kisi</h3>
            <p>
              Ringkasan regulasi seleksi CPNS &amp; PPPK yang ikut dikirim pada
              snapshot katalog publik.
            </p>
          </div>
          <div className="adm2-panel-head-actions">
            <button
              type="button"
              className="btn secondary small"
              onClick={() => {
                setDraftPg(DEFAULT_PASSING_GRADE_GUIDE);
                onSavePassingGrade(DEFAULT_PASSING_GRADE_GUIDE);
              }}
            >
              <RotateCcw size={14} /> Reset Default
            </button>
            <button
              type="button"
              className="btn small adm2-save-primary-btn"
              data-testid="admin-save-passing-grade-btn"
              onClick={() => onSavePassingGrade(draftPg)}
            >
              <Save size={14} /> Simpan Kisi-Kisi
            </button>
          </div>
        </div>

        <div className="adm2-editor-list">
          {draftPg.map((item, idx) => (
            <div className="adm2-editor-row" key={item.id}>
              <span className="adm2-row-index tabular-num">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="adm2-editor-fields">
                <div className="admin-grid-2">
                  <input
                    type="text"
                    aria-label={`Nama jalur ambang batas ${idx + 1}`}
                    value={item.trackLabel}
                    onChange={e =>
                      setDraftPg(prev =>
                        prev.map(row =>
                          row.id === item.id
                            ? { ...row, trackLabel: e.target.value }
                            : row
                        )
                      )
                    }
                  />
                  <input
                    type="text"
                    aria-label={`Dasar regulasi ${idx + 1}`}
                    placeholder="Dasar regulasi (opsional)"
                    value={item.legalBasis || ''}
                    onChange={e =>
                      setDraftPg(prev =>
                        prev.map(row =>
                          row.id === item.id
                            ? { ...row, legalBasis: e.target.value }
                            : row
                        )
                      )
                    }
                  />
                </div>
                <textarea
                  rows={2}
                  aria-label={`Ringkasan ambang batas ${idx + 1}`}
                  value={item.summary}
                  onChange={e =>
                    setDraftPg(prev =>
                      prev.map(row =>
                        row.id === item.id
                          ? { ...row, summary: e.target.value }
                          : row
                      )
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AdminFaqAndGuideEditor;
