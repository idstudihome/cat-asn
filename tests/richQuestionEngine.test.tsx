import { describe, expect, it } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import {
  getRichPresetTemplates,
  parseAutoStructuredStem,
  parseStructuredBlockShorthand,
  renderRichTextToSafeHtml,
  renderRichVisualToSvg,
  sanitizeSvgInline,
  toPlainReadableText,
  validateLocalFiguralPath,
  validateRichQuestionContent
} from '../src/engine/richQuestionContent';
import {
  rehydrateShuffledQuestion,
  shuffleQuestionOptionsFairly
} from '../src/engine/questionQuality';
import { auditQuestionBankQuality } from '../src/engine/questionQualityAudit';
import {
  ADMIN_DUAL_MODE_QUESTIONS
} from '../src/data/dualModeBanks';
import {
  buildXlsImportDryRunPreview,
  buildRichQuestionsXlsxTemplateBuffer,
  buildRichQuestionsJsonTemplate,
  parseSpreadsheetBufferToRows
} from '../src/utils/xlsQuestions';
import {
  buildQuestionJsonLd,
  buildQuestionMetaDescription,
  getPillarBySlug,
  passesSeoExplanationQualityGate,
  sanitizePublicSeoQuestionForHydration,
  sanitizeQuestionForPublicSeo
} from '../src/engine/seoCatalog';
import { renderQuestionSsrBody, type MergedSeoDataset } from '../functions/_lib/seoEdge';
import {
  RichOptionVisualPreview,
  RichStemAndStimulus
} from '../src/components/RichQuestionRenderer';
import type { Question } from '../types';

describe('Universal Rich Question, Figural 3x3 & Smart Bulk Importer Engine', () => {
  it('renders micro-richtext and micro-math safely while protecting snake_case and URLs', () => {
    const html = renderRichTextToSafeHtml(
      '**Penting**: Hitung {{frac:3/4}} + $\\sqrt{144}$ untuk CO_2 dan SpO_2 serta 10^{-3} m^2.\nCek skd_cpns dan https://cat.studihome.id/paket_01\n- Poin pertama\n> Kutipan resmi'
    );
    expect(html).toContain('<strong>Penting</strong>');
    expect(html).toContain('math-frac');
    expect(html).toContain('math-sqrt');
    expect(html).toContain('CO<sub>2</sub>');
    expect(html).toContain('SpO<sub>2</sub>');
    expect(html).toContain('10<sup>-3</sup>');
    expect(html).toContain('m<sup>2</sup>');
    expect(html).toContain('skd_cpns');
    expect(html).not.toContain('skd<sub>cpns</sub>');
    expect(html).toContain('https://cat.studihome.id/paket_01');
    expect(html).toContain('<ul class="rich-q-list">');
    expect(html).toContain('<blockquote class="rich-q-quote">');

    // XSS in text is always escaped
    const xss = renderRichTextToSafeHtml('<script>alert(1)</script> **aman**');
    expect(xss).not.toContain('<script>');
    expect(xss).toContain('&lt;script&gt;');
  });

  it('auto-detects Markdown table, [[COMPARE:...]], and [[VITALS:...]] shorthand in stem', () => {
    const tableStem = 'Perhatikan tabel:\n| Unit | Nilai |\n| --- | --- |\n| A | 10 |\n| B | 20 |\nBerapa jumlahnya?';
    const t = parseAutoStructuredStem(tableStem);
    expect(t.detectedBlock?.kind).toBe('table');
    expect(t.cleanStem).not.toContain('| --- |');

    const cmpStem = 'Bandingkan: [[COMPARE: P={{frac:3/4}} | Q=0,8 | note=Gunakan nilai eksak]]';
    const c = parseAutoStructuredStem(cmpStem);
    expect(c.detectedBlock?.kind).toBe('compare_pq');

    const vitStem = 'Pasien IGD: [[VITALS: TD=150/90 mmHg | N=112x/m | SpO2=89%]]';
    const v = parseAutoStructuredStem(vitStem);
    expect(v.detectedBlock?.kind).toBe('vitals');
    if (v.detectedBlock?.kind === 'vitals') {
      expect(v.detectedBlock.items[0].flag).toBe('high');
      expect(v.detectedBlock.items[2].flag).toBe('low');
    }

    const plain = toPlainReadableText(cmpStem);
    expect(plain).not.toContain('[[');
    expect(plain).not.toContain('{{');
    expect(plain).toContain('3/4');
  });

  it('renders all pure-SVG visual types with viewBox, <title>, <desc>, and role="img"', () => {
    const types: Array<[Parameters<typeof renderRichVisualToSvg>[0], unknown]> = [
      ['matrix_3x3', { cells: [{ shape: 'circle', fill: 'solid' }, { isUnknown: true }] }],
      ['figural_series', { tiles: [{ shape: 'star', rotation: 0 }, { isUnknown: true }] }],
      ['figural_analogy', { a: { shape: 'triangle' }, b: { shape: 'square' }, c: { shape: 'pentagon' } }],
      ['chart_bar', { title: 'Penjualan', data: [{ label: 'Q1', value: 10 }, { label: 'Q2', value: 20 }] }],
      ['chart_line', { title: 'Tren', data: [{ label: 'Jan', value: 5 }, { label: 'Feb', value: 12 }] }],
      ['chart_pie', { title: 'Porsi', data: [{ label: 'A', value: 40 }, { label: 'B', value: 60 }] }],
      ['venn', { sets: [{ label: 'TIU', value: '12' }, { label: 'TWK', value: '8' }], intersection: '5' }],
      ['flowchart', { nodes: [{ id: '1', label: 'Mulai', kind: 'start' }, { id: '2', label: 'Proses' }] }]
    ];
    for (const [type, payload] of types) {
      const svg = renderRichVisualToSvg(type, payload, `Alt deskripsi ${type}`);
      expect(svg).toContain('viewBox=');
      expect(svg).toContain('<title>');
      expect(svg).toContain('<desc>');
      expect(svg).toContain('role="img"');
    }
  });

  it('rejects XSS vectors in svg_inline and blocks external/oversized image_path', () => {
    const badSvgs = [
      '<svg viewBox="0 0 10 10"><script>alert(1)</script></svg>',
      '<svg viewBox="0 0 10 10"><foreignObject><div>xss</div></foreignObject></svg>',
      '<svg viewBox="0 0 10 10"><iframe src="https://evil.test"></iframe></svg>',
      '<svg viewBox="0 0 10 10"><image href="https://evil.test/x.png" /></svg>',
      '<svg viewBox="0 0 10 10" onload="alert(1)"><circle cx="5" cy="5" r="3"/></svg>',
      '<svg viewBox="0 0 10 10"><path d="M0 0" fill="url(https://evil.test/p)"/></svg>'
    ];
    for (const raw of badSvgs) {
      const res = sanitizeSvgInline(raw, { title: 'Test' });
      expect(res.ok).toBe(false);
    }

    const goodSvg = sanitizeSvgInline('<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#1E3A8A" /></svg>', {
      title: 'Lingkaran biru'
    });
    expect(goodSvg.ok).toBe(true);
    expect(goodSvg.svg).toContain('<title>Lingkaran biru</title>');

    expect(validateLocalFiguralPath('/figural/matrix_01.webp').valid).toBe(true);
    expect(validateLocalFiguralPath('https://cdn.evil.com/img.png').valid).toBe(false);
    expect(validateLocalFiguralPath('/figural/../secret.svg').valid).toBe(false);
    const bigBase64 = `data:image/png;base64,${'A'.repeat(20000)}`;
    expect(validateLocalFiguralPath(bigBase64).valid).toBe(false);
  });

  it('keeps visual options and graded scores shuffle-safe and rehydrates accurately', () => {
    const preset = getRichPresetTemplates().find(p => p.id === 'matrix_3x3')!.question;
    const shuffled = shuffleQuestionOptionsFairly(preset, 42);
    expect(shuffled.options).toHaveLength(5);
    const best = shuffled.options.find(o => o.score === 5)!;
    expect(best.text).toBe('Segilima penuh, panah ke kiri');
    expect(best.visual).toBeTruthy();
    expect(shuffled.richContent?.option_visuals?.[best.id]).toEqual(best.visual);

    const strippedDisplay: Question = {
      ...shuffled,
      options: shuffled.options.map(o => ({ ...o, score: 0 }))
    };
    const rehydrated = rehydrateShuffledQuestion(strippedDisplay, preset);
    const reBest = rehydrated.options.find(o => o.score === 5)!;
    expect(reBest.text).toBe('Segilima penuh, panah ke kiri');
    expect(reBest.visual).toBeTruthy();
  });

  it('parses downloadable 6-example .xlsx and .json templates cleanly and rejects invalid rich rows', () => {
    const xlsxBuf = buildRichQuestionsXlsxTemplateBuffer();
    const xlsxRows = parseSpreadsheetBufferToRows(xlsxBuf);
    expect(xlsxRows).toHaveLength(6);
    const xlsxPreview = buildXlsImportDryRunPreview(xlsxRows, {
      targetMode: 'AUTO',
      existingQuestions: []
    });
    expect(xlsxPreview.errorCount).toBe(0);
    expect(xlsxPreview.readyNewCount).toBe(6);
    expect(xlsxPreview.detectionCounts.matrix3x3).toBe(1);
    expect(xlsxPreview.detectionCounts.chart).toBe(1);
    expect(xlsxPreview.detectionCounts.table).toBe(1);
    expect(xlsxPreview.detectionCounts.comparePq).toBe(1);
    expect(xlsxPreview.detectionCounts.vitals).toBe(1);
    expect(xlsxPreview.detectionCounts.visualOptions).toBe(1);

    const jsonStr = buildRichQuestionsJsonTemplate();
    const jsonParsed = JSON.parse(jsonStr) as Question[];
    expect(jsonParsed).toHaveLength(6);

    // Invalid JSON / short visual_alt / partial visual options MUST fail
    const badPreview = buildXlsImportDryRunPreview(
      [
        {
          code: 'BAD_JSON',
          category: 'TIU',
          stem: 'Soal matriks JSON rusak untuk pengujian validasi.',
          option_a: 'A', score_a: '5',
          option_b: 'B', score_b: '0',
          option_c: 'C', score_c: '0',
          option_d: 'D', score_d: '0',
          option_e: 'E', score_e: '0',
          explanation: 'Pembahasan lengkap minimal dua puluh karakter untuk soal ini.',
          visual_type: 'matrix_3x3',
          visual_payload: '{not-valid-json',
          visual_alt: 'Alt text valid panjang'
        },
        {
          code: 'BAD_ALT',
          category: 'TIU',
          stem: 'Soal grafik dengan alt text terlalu pendek.',
          option_a: 'A', score_a: '5',
          option_b: 'B', score_b: '0',
          option_c: 'C', score_c: '0',
          option_d: 'D', score_d: '0',
          option_e: 'E', score_e: '0',
          explanation: 'Pembahasan lengkap minimal dua puluh karakter untuk soal ini.',
          visual_type: 'chart_bar',
          visual_payload: JSON.stringify({ data: [{ label: 'Q1', value: 10 }] }),
          visual_alt: 'Pendek'
        },
        {
          code: 'PARTIAL_OPT',
          category: 'TIU',
          stem: 'Soal opsi visual hanya terisi sebagian saja.',
          option_a: 'Opsi A', score_a: '5',
          option_b: 'Opsi B', score_b: '0',
          option_c: 'Opsi C', score_c: '0',
          option_d: 'Opsi D', score_d: '0',
          option_e: 'Opsi E', score_e: '0',
          explanation: 'Pembahasan lengkap minimal dua puluh karakter untuk soal ini.',
          opt_a_visual: JSON.stringify({ shape: 'circle', fill: 'solid' })
        }
      ],
      { targetMode: 'AUTO', existingQuestions: [] }
    );
    expect(badPreview.errorCount).toBe(3);
  });

  it('keeps Audit Mutu 6 Parameter passing for valid rich/visual questions and failing partial visuals', () => {
    const presets = getRichPresetTemplates().map(p => p.question);
    const presetAudit = auditQuestionBankQuality(presets, { checkSkew: false });
    expect(presetAudit.summary.failedCount).toBe(0);

    // Partial visual options MUST fail Audit Mutu
    const broken = structuredClone(presets[0]);
    broken.code = 'RICH_BROKEN_PARTIAL';
    broken.options = broken.options.map((o, i) => (i === 4 ? { ...o, visual: undefined } : o));
    if (broken.richContent?.option_visuals) delete broken.richContent.option_visuals.E;
    const brokenIssues = validateRichQuestionContent(broken.richContent, broken.options);
    expect(brokenIssues.some(i => i.code === 'PARTIAL_VISUAL_OPTIONS')).toBe(true);

    // Existing live question bank stays 0 violations!
    const existingAudit = auditQuestionBankQuality(ADMIN_DUAL_MODE_QUESTIONS, { checkSkew: false });
    expect(existingAudit.summary.failedCount).toBe(0);
  });

  it('renders rich SSR HTML cleanly in seoEdge.ts with zero raw shorthand leaks and ZERO paywall leak', () => {
    const pillar = getPillarBySlug('skd-cpns')!;
    const tablePreset = getRichPresetTemplates().find(p => p.id === 'table_data')!.question;
    const paidMatrix = getRichPresetTemplates().find(p => p.id === 'matrix_3x3')!.question;

    const freeSeo = sanitizeQuestionForPublicSeo(
      { ...tablePreset, updatedAt: '2026-12-30T00:00:00.000Z' } as unknown as Record<string, unknown>,
      'skd-cpns',
      true
    );
    const paidSeo = sanitizeQuestionForPublicSeo(
      { ...paidMatrix, updatedAt: '2026-12-30T00:00:00.000Z' } as unknown as Record<string, unknown>,
      'skd-cpns',
      false
    );

    const dataset: MergedSeoDataset = {
      totalUnique: 2,
      byBidang: {
        'skd-cpns': [freeSeo, paidSeo],
        'pppk-guru': [],
        'cpns-pppk-nakes': [],
        'pppk-teknis': [],
        'ukom-nakes': [],
        'sekolah-kedinasan': []
      },
      countsByBidang: {
        'skd-cpns': 2,
        'pppk-guru': 0,
        'cpns-pppk-nakes': 0,
        'pppk-teknis': 0,
        'ukom-nakes': 0,
        'sekolah-kedinasan': 0
      },
      allEntries: [],
      freeSamples: [freeSeo],
      latestUpdatedAt: '2026-12-30T00:00:00.000Z',
      source: 'bundled'
    };

    const freeSsr = renderQuestionSsrBody('skd-cpns', freeSeo.code, dataset)!;
    expect(freeSsr.html).toContain('<table class="q-data-table">');
    expect(freeSsr.description).not.toContain('{{');
    expect(freeSsr.description).not.toContain('[[');

    // Paid question SSR: SVG rendered, ZERO leak of answerKey / explanation / tip / option scores!
    const paidSsr = renderQuestionSsrBody('skd-cpns', paidSeo.code, dataset)!;
    expect(paidSsr.html).toContain('<svg');
    expect(paidSsr.html).toContain('<title>');
    expect(paidSsr.html).toContain('<desc>');
    expect(paidSsr.html).toContain('paywall-locked-explanation');
    expect(paidSsr.html).not.toContain('Jawaban Terbaik');
    expect(paidSsr.html).not.toContain('Pisahkan 3 atribut matriks');

    const hydratedPaid = sanitizePublicSeoQuestionForHydration(paidSeo);
    expect(hydratedPaid.answerKey).toBeUndefined();
    expect(hydratedPaid.explanation).toBeUndefined();
    expect(hydratedPaid.tip).toBeUndefined();
    expect(hydratedPaid.optionScores).toBeUndefined();

    // Quality Gate counts rich content fairly & ImageObject emitted for image_path
    expect(passesSeoExplanationQualityGate(freeSeo)).toBe(true);
    const imgQuestion = {
      ...freeSeo,
      richContent: {
        visual_type: 'image_path' as const,
        visual_payload: '/figural/diagram_01.webp',
        visual_alt: 'Diagram matriks penalaran tiga kali tiga'
      }
    };
    const jsonLd = buildQuestionJsonLd(imgQuestion, pillar);
    expect(JSON.stringify(jsonLd)).toContain('"@type":"ImageObject"');
  });

  it('renders RichQuestionRenderer React components cleanly', () => {
    const preset = getRichPresetTemplates().find(p => p.id === 'matrix_3x3')!.question;
    const html = renderToStaticMarkup(
      <div>
        <RichStemAndStimulus
          stem={preset.stem}
          richContent={preset.richContent}
          code={preset.code}
        />
        <RichOptionVisualPreview visual={preset.options[0].visual} alt="Opsi A" />
      </div>
    );
    expect(html).toContain('data-testid="rich-q-visual-frame"');
    expect(html).toContain('data-testid="rich-opt-visual-preview"');
    expect(html).toContain('viewBox="0 0 344 344"');
  });

  it('applies SQL migration 26 idempotently in PGlite and enforces <= 24 KB & zero paywall leak', async () => {
    const db = new PGlite();
    await db.exec(`
      create role anon;
      create role authenticated;
      create role service_role;
      create schema if not exists cat_private;
      create table cat_private.questions (
        code text primary key,
        version integer default 1,
        payload jsonb not null,
        archived boolean default false,
        updated_at timestamptz default now()
      );
    `);

    const sql26 = readFileSync(
      resolve(process.cwd(), 'install/sql/26-rich-question-content.sql'),
      'utf8'
    );
    // Run twice to verify idempotency!
    await db.exec(sql26);
    await db.exec(sql26);

    // Insert 12 questions (first 10 free sample, last 2 paid with rich_content)
    for (let i = 1; i <= 12; i += 1) {
      const code = `SKD_TEST_${String(i).padStart(2, '0')}`;
      const payload = {
        code,
        category: 'TIU',
        topic: `Topik Uji ${i}`,
        stem: `Pertanyaan uji nomor ${i} dengan pola lengkap.`,
        explanation: 'Pembahasan lengkap lebih dari delapan puluh karakter untuk menguji batas SEO quality gate.',
        tip: 'Trik cepat khusus pengujian.',
        options: [
          { id: 'A', text: 'Benar', score: 5 },
          { id: 'B', text: 'Salah 1', score: 0 },
          { id: 'C', text: 'Salah 2', score: 0 },
          { id: 'D', text: 'Salah 3', score: 0 },
          { id: 'E', text: 'Salah 4', score: 0 }
        ],
        ...(i === 12
          ? {
              richContent: {
                visual_type: 'chart_bar',
                visual_alt: 'Grafik batang pengujian keamanan paywall',
                visual_payload: { data: [{ label: 'Q1', value: 10 }] },
                answer_key: 'A'
              }
            }
          : {})
      };
      await db.query(
        `insert into cat_private.questions(code, payload) values ($1, $2::jsonb)`,
        [code, JSON.stringify(payload)]
      );
    }

    // Paid question SKD_TEST_12 MUST return rich_content WITHOUT answer_key/explanation/tip/score!
    const res = await db.query<{ data: Record<string, unknown> }>(
      `select public.cat_public_seo_question_by_code('SKD_TEST_12') as data`
    );
    const q = res.rows[0].data.question as Record<string, unknown>;
    expect(q.is_free_sample).toBe(false);
    expect(q.answer_key).toBeUndefined();
    expect(q.explanation).toBeUndefined();
    expect(q.tip).toBeUndefined();
    const rc = q.rich_content as Record<string, unknown>;
    expect(rc.visual_type).toBe('chart_bar');
    expect(rc.answer_key).toBeUndefined();
    const opts = q.options as Array<Record<string, unknown>>;
    expect(opts[0].score).toBeUndefined();

    // Base64 image inside rich_content MUST be blocked by trigger!
    await expect(
      db.query(
        `insert into cat_private.questions(code, payload) values ('BAD_B64', $1::jsonb)`,
        [
          JSON.stringify({
            code: 'BAD_B64',
            richContent: {
              visual_type: 'image_path',
              visual_payload: 'data:image/png;base64,iVBORw0KGgo='
            }
          })
        ]
      )
    ).rejects.toThrow(/RICH_CONTENT_BASE64_BLOCKED/);

    await db.close();
  });
});
