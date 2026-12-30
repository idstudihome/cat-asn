import React, { useMemo, useState } from 'react';
import { Eye, Sparkles, Trash2 } from 'lucide-react';
import {
  getRichPresetTemplates,
  parseStructuredBlockShorthand,
  validateRichQuestionContent,
  type RichPresetId,
  type RichQuestionContent,
  type RichVisualType
} from '../../engine/richQuestionContent';
import {
  RichOptionVisualPreview,
  RichStemAndStimulus,
  RichTextBlock,
  hasRichOptionVisuals,
  resolveOptionVisual
} from '../RichQuestionRenderer';
import type { Question } from '../../types';

export interface AdminRichQuestionEditorProps {
  question: Question;
  onChange: (next: Question) => void;
}

export const AdminRichQuestionEditor: React.FC<AdminRichQuestionEditorProps> = ({
  question,
  onChange
}) => {
  const [open, setOpen] = useState<boolean>(() => Boolean(question.richContent));
  const [blockDraft, setBlockDraft] = useState<string>(() =>
    question.richContent?.structured_block
      ? JSON.stringify(question.richContent.structured_block, null, 2)
      : ''
  );
  const [payloadDraft, setPayloadDraft] = useState<string>(() => {
    const vp = question.richContent?.visual_payload;
    if (vp === undefined || vp === null) return '';
    return typeof vp === 'string' ? vp : JSON.stringify(vp, null, 2);
  });
  const [draftError, setDraftError] = useState<string>('');

  const presets = useMemo(() => getRichPresetTemplates(), []);
  const validationIssues = useMemo(
    () => validateRichQuestionContent(question.richContent, question.options),
    [question.richContent, question.options]
  );

  const rc: RichQuestionContent = question.richContent || {};

  const applyPreset = (presetId: RichPresetId) => {
    const found = presets.find(p => p.id === presetId);
    if (!found) return;
    const presetRc = found.question.richContent;
    setDraftError('');
    setOpen(true);
    setBlockDraft(
      presetRc?.structured_block
        ? JSON.stringify(presetRc.structured_block, null, 2)
        : ''
    );
    setPayloadDraft(
      presetRc?.visual_payload !== undefined
        ? typeof presetRc.visual_payload === 'string'
          ? presetRc.visual_payload
          : JSON.stringify(presetRc.visual_payload, null, 2)
        : ''
    );
    onChange({
      ...question,
      richContent: presetRc ? structuredClone(presetRc) : undefined,
      options: presetRc?.is_visual_options
        ? found.question.options.map(o => structuredClone(o))
        : question.options
    });
  };

  const clearRich = () => {
    setDraftError('');
    setBlockDraft('');
    setPayloadDraft('');
    onChange({
      ...question,
      richContent: undefined
    });
  };

  const updateRich = (patch: Partial<RichQuestionContent>) => {
    const nextRc: RichQuestionContent = {
      ...(question.richContent || {}),
      ...patch
    };
    const cleaned = Object.fromEntries(
      Object.entries(nextRc).filter(([, v]) => v !== undefined && v !== '' && v !== null)
    ) as RichQuestionContent;
    onChange({
      ...question,
      richContent: Object.keys(cleaned).length > 0 ? cleaned : undefined
    });
  };

  const useVisualOpts = hasRichOptionVisuals(question.options, question.richContent);

  return (
    <div className="admin-rich-panel" data-testid="admin-rich-question-editor">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn secondary small"
          onClick={() => setOpen(v => !v)}
          data-testid="admin-rich-toggle-btn"
        >
          <Sparkles size={14} aria-hidden="true" />
          <span>Visual, Figural &amp; Blok Terstruktur (Opsional)</span>
        </button>
        {question.richContent && (
          <button
            type="button"
            className="btn secondary small"
            onClick={clearRich}
          >
            <Trash2 size={14} aria-hidden="true" />
            <span>Hapus Rich</span>
          </button>
        )}
      </div>

      <div className="admin-rich-preset-row" aria-label="Preset cepat konten kaya">
        {presets.map(p => (
          <button
            key={p.id}
            type="button"
            className="btn secondary small"
            data-testid={`admin-rich-preset-${p.id}`}
            onClick={() => applyPreset(p.id)}
          >
            + {p.label}
          </button>
        ))}
      </div>

      {open && (
        <>
          <label>
            Stimulus / Kutipan (Opsional — mendukung **tebal**, *miring*, &gt; kutipan, daftar)
            <textarea
              rows={2}
              value={rc.stimulus_text || ''}
              onChange={e => updateRich({ stimulus_text: e.target.value })}
              placeholder="Contoh: > Pasien riwayat asma tidak terkontrol sejak 5 tahun lalu."
            />
          </label>

          <div className="grid two">
            <label>
              Tipe Visual SVG / Figural
              <select
                value={rc.visual_type || ''}
                onChange={e => {
                  const val = e.target.value as RichVisualType | '';
                  setDraftError('');
                  updateRich({
                    visual_type: val || undefined,
                    visual_payload: val ? rc.visual_payload : undefined
                  });
                }}
              >
                <option value="">Tidak ada visual</option>
                <option value="matrix_3x3">Matriks 3×3</option>
                <option value="figural_series">Deret Figural</option>
                <option value="figural_analogy">Analogi Figural</option>
                <option value="chart_bar">Grafik Batang</option>
                <option value="chart_line">Grafik Garis</option>
                <option value="chart_pie">Diagram Lingkaran</option>
                <option value="venn">Diagram Venn</option>
                <option value="flowchart">Flowchart</option>
                <option value="svg_inline">SVG Inline (Terfilter Anti-XSS)</option>
                <option value="image_path">Path Lokal (/figural/*.webp|svg|png)</option>
              </select>
            </label>
            <label>
              Deskripsi Aksesibilitas / Alt Text (min. 12 karakter)
              <input
                value={rc.visual_alt || ''}
                onChange={e => updateRich({ visual_alt: e.target.value })}
                placeholder="Deskripsikan diagram untuk aksesibilitas & SEO"
              />
            </label>
          </div>

          {rc.visual_type && (
            <label>
              Payload Visual ({rc.visual_type === 'image_path' ? '/figural/nama.webp' : rc.visual_type === 'svg_inline' ? 'SVG markup' : 'JSON'})
              <textarea
                rows={4}
                value={payloadDraft}
                onChange={e => {
                  const raw = e.target.value;
                  setPayloadDraft(raw);
                  if (rc.visual_type === 'svg_inline' || rc.visual_type === 'image_path') {
                    setDraftError('');
                    updateRich({ visual_payload: raw.trim() });
                  } else {
                    try {
                      const parsed = JSON.parse(raw);
                      setDraftError('');
                      updateRich({ visual_payload: parsed });
                    } catch {
                      setDraftError('JSON visual_payload belum valid.');
                    }
                  }
                }}
                placeholder='{"title":"Realisasi","data":[{"label":"Q1","value":10}]}'
              />
            </label>
          )}

          <label>
            Blok Terstruktur Opsional (JSON, Markdown Pipe Table, [[COMPARE:...]], atau [[VITALS:...]])
            <textarea
              rows={3}
              value={blockDraft}
              onChange={e => {
                const raw = e.target.value;
                setBlockDraft(raw);
                if (!raw.trim()) {
                  setDraftError('');
                  updateRich({ structured_block: undefined });
                  return;
                }
                const parsed = parseStructuredBlockShorthand(raw);
                if (parsed) {
                  setDraftError('');
                  updateRich({ structured_block: parsed });
                } else {
                  setDraftError('Format blok terstruktur belum valid.');
                }
              }}
              placeholder="[[VITALS: TD=150/90 mmHg | N=112x/m | SpO2=89%]]"
            />
          </label>

          {draftError && (
            <p className="admin-bias-warning" role="alert">{draftError}</p>
          )}
          {validationIssues.length > 0 && (
            <div className="admin-bias-warning" role="status">
              {validationIssues.map((iss, idx) => (
                <div key={`${iss.code}-${idx}`}>{iss.message}</div>
              ))}
            </div>
          )}

          <div className="admin-rich-preview-box" data-testid="admin-rich-live-preview">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, fontSize: '0.82rem', fontWeight: 700, color: '#1E3A8A' }}>
              <Eye size={14} aria-hidden="true" />
              <span>Pratinjau Langsung (Sesuai Tampilan Ujian)</span>
            </div>
            <RichStemAndStimulus
              stem={question.stem || 'Pratinjau teks pertanyaan'}
              richContent={question.richContent}
              legacyVisual={question.visual}
              code={question.code}
              stemClassName="clean-stem"
            />
            {useVisualOpts && (
              <div className="options rich-opt-grid" style={{ marginTop: 10 }}>
                {question.options.map(opt => {
                  const vis = resolveOptionVisual(opt, question.richContent);
                  return (
                    <div key={opt.id} className="option locked rich-opt-card">
                      <span className="rich-opt-letter-badge">{opt.id}</span>
                      {vis && <RichOptionVisualPreview visual={vis} alt={`Opsi ${opt.id}`} />}
                      <span className="option-text-body">
                        <RichTextBlock text={opt.text} inline />
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AdminRichQuestionEditor;
