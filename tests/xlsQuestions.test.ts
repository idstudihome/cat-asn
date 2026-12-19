// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import {
  buildQuestionsXlsTemplate,
  extractQuestionRecordsFromText,
  getXlsTemplateFilename,
  isBinaryLegacyXlsBuffer,
  isXlsxZipBuffer,
  neutralizeFormulaCell,
  XLS_QUESTION_HEADERS
} from '../src/utils/xlsQuestions';

describe('xlsQuestions utility', () => {
  it('neutralizes formula injection characters cleanly', () => {
    expect(neutralizeFormulaCell('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)");
    expect(neutralizeFormulaCell('+123')).toBe("'+123");
    expect(neutralizeFormulaCell('-5')).toBe("'-5");
    expect(neutralizeFormulaCell('@cmd')).toBe("'@cmd");
    expect(neutralizeFormulaCell('Teks normal')).toBe('Teks normal');
  });

  it('generates valid Excel 2003 SpreadsheetML XML .xls template per bidang and round-trips cleanly', () => {
    const tracks = [
      'CPNS_UMUM',
      'PPPK_GURU',
      'PPPK_NAKES',
      'PPPK_NONGURU_TEKNIS'
    ] as const;

    for (const track of tracks) {
      const xml = buildQuestionsXlsTemplate(track, 'practice', '2027');
      expect(xml).toContain('<?mso-application progid="Excel.Sheet"?>');
      expect(xml).toContain('<Workbook');
      expect(xml).toContain(`Bank_${track}`);
      for (const h of XLS_QUESTION_HEADERS) {
        expect(xml).toContain(`<Data ss:Type="String">${h}</Data>`);
      }

      const parsed = extractQuestionRecordsFromText(xml);
      expect(parsed.kind).toBe('rows');
      if (parsed.kind === 'rows') {
        expect(parsed.rows).toHaveLength(1);
        expect(parsed.rows[0].code).toContain('LAT27-');
        expect(parsed.rows[0].stem.length).toBeGreaterThan(20);
        expect(parsed.rows[0].option_a.length).toBeGreaterThan(5);
      }

      const fileName = getXlsTemplateFilename(track, 'practice', '2027');
      expect(fileName.endsWith('.xls')).toBe(true);
    }
  });

  it('safely parses HTML-table .xls without executing markup', () => {
    const htmlXls = `
      <html><body><table>
        <tr><th>code</th><th>category</th><th>stem</th><th>option_a</th><th>score_a</th><th>option_b</th><th>score_b</th><th>option_c</th><th>score_c</th><th>option_d</th><th>score_d</th><th>explanation</th></tr>
        <tr><td>LAT27-HTML-1</td><td>TWK</td><td>Pertanyaan contoh aman dari HTML table xls?</td><td>Opsi A benar</td><td>5</td><td>Opsi B salah</td><td>0</td><td>Opsi C salah</td><td>0</td><td>Opsi D salah</td><td>0</td><td>Pembahasan cukup panjang untuk uji coba.</td></tr>
      </table></body></html>
    `;
    const parsed = extractQuestionRecordsFromText(htmlXls);
    expect(parsed.kind).toBe('rows');
    if (parsed.kind === 'rows') {
      expect(parsed.rows).toHaveLength(1);
      expect(parsed.rows[0].code).toBe('LAT27-HTML-1');
      expect(parsed.rows[0].score_a).toBe('5');
    }
  });

  it('parses tab-separated (TSV) rows copied straight from Excel', () => {
    const tsv = [
      'code\tcategory\tstem\toption_a\tscore_a\toption_b\tscore_b\toption_c\tscore_c\toption_d\tscore_d\texplanation',
      'LAT27-TSV-1\tTIU\tBerapakah hasil dari dua ditambah dua?\tEmpat\t5\tTiga\t0\tLima\t0\tEnam\t0\tDua ditambah dua sama dengan empat.'
    ].join('\n');
    const parsed = extractQuestionRecordsFromText(tsv);
    expect(parsed.kind).toBe('rows');
    if (parsed.kind === 'rows') {
      expect(parsed.rows[0].code).toBe('LAT27-TSV-1');
      expect(parsed.rows[0].option_a).toBe('Empat');
    }
  });

  it('detects binary BIFF8 .xls and ZIP .xlsx magic bytes', () => {
    expect(isBinaryLegacyXlsBuffer(new Uint8Array([0xd0, 0xcf, 0x11, 0xe0, 0x00]))).toBe(true);
    expect(isXlsxZipBuffer(new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14]))).toBe(true);
    expect(isBinaryLegacyXlsBuffer(new Uint8Array([0x3c, 0x3f, 0x78, 0x6d]))).toBe(false);
  });
});
