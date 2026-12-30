import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import type {
  ExamEdition,
  PackageCode,
  PackageCodeOrUnmapped,
  Question,
  TrialTrackId
} from '../types';
import type { QuestionDomainId } from '../engine/bankDomains';
import { PACKAGE_CODE_META } from '../engine/packageCatalog';
import {
  buildNextCanonicalCode,
  classifyQuestionSmart,
  computeStemHash
} from './questionClassifier';

import {
  getRichPresetTemplates,
  healQuestionTypography,
  parseAutoStructuredStem,
  parseStructuredBlockShorthand,
  sanitizeRichContentForPublicSeo,
  toPlainReadableText,
  validateRichQuestionContent,
  type RichOptionVisual,
  type RichQuestionContent,
  type RichStructuredBlock,
  type RichVisualType
} from '../engine/richQuestionContent';

export type QuestionPoolKind = 'practice' | 'tryout' | 'both';

export const XLS_QUESTION_HEADERS = [
  'code',
  'category',
  'sub_track',
  'topic',
  'regulation_ref',
  'stem',
  'option_a',
  'score_a',
  'option_b',
  'score_b',
  'option_c',
  'score_c',
  'option_d',
  'score_d',
  'option_e',
  'score_e',
  'explanation',
  'tip'
] as const;

export const XLS_RICH_OPTIONAL_HEADERS = [
  'stimulus_text',
  'structured_block',
  'visual_type',
  'visual_payload',
  'visual_alt',
  'opt_a_visual',
  'opt_b_visual',
  'opt_c_visual',
  'opt_d_visual',
  'opt_e_visual',
  'opt_a_score',
  'opt_b_score',
  'opt_c_score',
  'opt_d_score',
  'opt_e_score'
] as const;

export const XLS_ALL_RICH_HEADERS = [
  ...XLS_QUESTION_HEADERS,
  ...XLS_RICH_OPTIONAL_HEADERS
] as const;

export type XlsHeaderKey = (typeof XLS_QUESTION_HEADERS)[number];

export function escapeXmlText(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function neutralizeFormulaCell(value: unknown): string {
  const str = String(value ?? '');
  if (!str) return '';
  const first = str[0];
  if (
    first === '=' ||
    first === '+' ||
    first === '-' ||
    first === '@' ||
    first === '\t' ||
    first === '\r'
  ) {
    return `'${str}`;
  }
  return str;
}

function unescapeExcelLeadingQuote(value: string): string {
  const trimmed = value.trim();
  if (
    trimmed.length >= 2 &&
    trimmed[0] === "'" &&
    (trimmed[1] === '=' ||
      trimmed[1] === '+' ||
      trimmed[1] === '-' ||
      trimmed[1] === '@')
  ) {
    return trimmed.slice(1);
  }
  return trimmed;
}

function normalizeHeaderName(raw: string): string {
  return raw
    .replace(/^\uFEFF/, '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');
}

function getSampleRowByTrack(
  track: TrialTrackId | QuestionDomainId,
  pool: QuestionPoolKind,
  edition: ExamEdition
): Record<XlsHeaderKey, string> {
  const prefix = pool === 'tryout' ? 'TO' : 'LAT';
  const yr = edition.slice(-2);
  if (track === 'UKOM_NAKES') {
    return {
      code: `${prefix}${yr}-UKOM-001`,
      category: 'TWK',
      sub_track: 'TEKNIS',
      topic: 'UKOM Nakes Vignette · Keamanan Obat High-Alert',
      regulation_ref: `UU No. 17/2023 · Exit Exam STR UKOM Nakes ${edition}`,
      stem: 'Apoteker menerima resep insulin kerja cepat untuk pasien diabetes rawat inap. Sebelum penyerahan, langkah keselamatan obat kewaspadaan tinggi (High-Alert) yang wajib dilakukan adalah...',
      option_a: 'Melakukan verifikasi ganda independen serta menempelkan label merah High-Alert jelas',
      score_a: '5',
      option_b: 'Menyimpan obat di rak terbuka tanpa label agar mudah dijangkau perawat saat sif malam',
      score_b: '0',
      option_c: 'Menyerahkan obat langsung ke keluarga pasien tanpa verifikasi dosis dan jadwal injeksi',
      score_c: '0',
      option_d: 'Mencampur seluruh jenis sediaan insulin dalam satu kotak polos tanpa sekat pemisah',
      score_d: '0',
      option_e: 'Mengubah satuan dosis pada etiket dari unit menjadi mililiter tanpa konfirmasi dokter',
      score_e: '0',
      explanation: 'Trik Cepat: Insulin termasuk obat High-Alert → wajib double check independen + label merah. Paham Kilat: Kesalahan kecil dosis insulin berisiko fatal sehingga wajib diperiksa dua petugas berbeda sebelum diserahkan.',
      tip: 'Aturan keselamatan obat High-Alert: pisahkan penyimpanan, beri penanda khusus, dan lakukan double check.'
    };
  }
  if (track === 'SEKOLAH_KEDINASAN') {
    return {
      code: `${prefix}${yr}-KED-001`,
      category: 'TKP',
      sub_track: 'TKP',
      topic: 'TKP Kedinasan · Profesionalisme & Kerja Tim (PG ≥ 156)',
      regulation_ref: `KepmenPANRB No. 406 Tahun 2026 · SKD Sekolah Kedinasan`,
      stem: 'Kelompok belajar harus menyelesaikan laporan proyek sebelum besok pagi, sementara satu anggota sakit sehingga tidak dapat mengerjakan bagian lampiran. Sikap Anda sebagai ketua kelompok adalah...',
      option_a: 'Membagi rata tugas lampiran, mengecek mutu bersama, dan memantau kondisi rekan yang sakit',
      score_a: '5',
      option_b: 'Membagi tugas lampiran kepada anggota sehat lalu menyusun ringkasan secara teratur',
      score_b: '4',
      option_c: 'Mengerjakan sendiri seluruh lampiran diam-diam tanpa berkoordinasi dengan anggota lain',
      score_c: '3',
      option_d: 'Menunggu anggota tersebut pulih lalu meminta perpanjangan batas waktu pengumpulan',
      score_d: '2',
      option_e: 'Menghapus namanya dari kelompok dan mengumpulkan laporan tanpa lampiran pendukung',
      score_e: '1',
      explanation: 'Trik Cepat: Target kelompok aman + kolaborasi adil + empati kepada rekan → skor 5. Paham Kilat: Di seleksi Sekolah Kedinasan (PG TKP ≥ 156), kombinasi disiplin target dan jiwa korsa sehat selalu meraih nilai tertinggi.',
      tip: 'Utamakan penyelesaian tugas kolektif tanpa mengabaikan kepedulian terhadap rekan tim.'
    };
  }
  if (track === 'PPPK_GURU') {
    return {
      code: `${prefix}${yr}-GURU-001`,
      category: 'TKP',
      sub_track: 'TEKNIS',
      topic: 'SJT Pedagogik & Pembelajaran Berdiferensiasi',
      regulation_ref: `Permendikdasmen & Kisi-kisi CAT ${edition}`,
      stem: 'Sebagian peserta didik di kelas Anda kesulitan memahami materi pecahan meskipun sudah dijelaskan secara lisan. Langkah pedagogis pertama yang paling efektif adalah...',
      option_a: 'Menggunakan alat peraga konkret dan membagi kelompok belajar berdasarkan kesiapan siswa',
      score_a: '5',
      option_b: 'Mengulang penjelasan lisan yang sama dengan tempo lebih lambat kepada seluruh kelas',
      score_b: '3',
      option_c: 'Memberikan tugas latihan tambahan di rumah agar siswa belajar mandiri lebih giat',
      score_c: '2',
      option_d: 'Melakukan asesmen diagnostik singkat lalu menyesuaikan contoh visual sesuai kebutuhan',
      score_d: '4',
      option_e: 'Melanjutkan ke bab berikutnya agar target kurikulum semester tetap tercapai tepat waktu',
      score_e: '1',
      explanation: 'Pendekatan berdiferensiasi berbasis media konkret dan pengelompokan kesiapan langsung mengatasi hambatan pemahaman siswa secara inklusif.',
      tip: 'Pada soal SJT Guru, pilih tindakan paling proaktif, berpusat pada siswa, dan kontekstual.'
    };
  }
  if (track === 'PPPK_NAKES') {
    return {
      code: `${prefix}${yr}-NAKES-001`,
      category: 'TWK',
      sub_track: 'TEKNIS',
      topic: 'Keselamatan Pasien & Pencegahan Infeksi',
      regulation_ref: `PMK & Kisi-kisi CAT ${edition}`,
      stem: 'Sebelum melakukan tindakan keperawatan invasif pada pasien rawat inap, prosedur kebersihan tangan yang wajib diterapkan tenaga kesehatan adalah...',
      option_a: 'Mencuci tangan enam langkah pada momen sebelum tindakan aseptik sesuai standar WHO',
      score_a: '5',
      option_b: 'Menggunakan sarung tangan langsung tanpa kebersihan tangan bila tangan tampak bersih',
      score_b: '0',
      option_c: 'Membilas ujung jari dengan air mengalir singkat setelah tindakan selesai',
      score_c: '0',
      option_d: 'Mengusap telapak tangan pada jas kerja sebelum menyiapkan alat medis',
      score_d: '0',
      option_e: 'Menunggu pergantian shift agar seluruh tim mencuci tangan secara bersamaan',
      score_e: '0',
      explanation: 'Kebersihan tangan 6 langkah sebelum tindakan aseptik (5 Moments WHO) wajib dilakukan untuk mencegah infeksi terkait layanan kesehatan (HAIs).',
      tip: 'Fokus pada 5 momen cuci tangan dan urutan pencegahan infeksi standar.'
    };
  }
  if (track === 'PPPK_NONGURU_TEKNIS') {
    return {
      code: `${prefix}${yr}-NONGURU-001`,
      category: 'TWK',
      sub_track: 'TEKNIS',
      topic: 'Pelayanan Publik & Tata Kelola Administrasi',
      regulation_ref: `UU Pelayanan Publik & Kisi-kisi CAT ${edition}`,
      stem: 'Saat menerima berkas permohonan layanan yang belum lengkap dari masyarakat, sikap profesional petugas administrasi adalah...',
      option_a: 'Menjelaskan daftar kekurangan berkas secara ramah dan tertulis agar mudah dilengkapi',
      score_a: '5',
      option_b: 'Menolak berkas tanpa rincian alasan agar pemohon mencari tahu sendiri di papan pengumuman',
      score_b: '0',
      option_c: 'Menyimpan berkas tanpa memberi tanda terima maupun batas waktu perbaikan',
      score_c: '0',
      option_d: 'Meminta pemohon kembali bulan depan meskipun antrean layanan masih longgar',
      score_d: '0',
      option_e: 'Menyerahkan penanganan sepenuhnya kepada petugas lain tanpa pencatatan serah terima',
      score_e: '0',
      explanation: 'Standar pelayanan publik mewajibkan kejelasan informasi syarat layanan secara ramah, transparan, dan akuntabel.',
      tip: 'Pilih opsi yang memberi kepastian prosedur dan menghormati hak masyarakat.'
    };
  }
  return {
    code: `${prefix}${yr}-CPNS-001`,
    category: 'TWK',
    sub_track: 'TWK',
    topic: 'Integritas & Gratifikasi ASN',
    regulation_ref: `UU No. 20/2001 Pasal 12C`,
    stem: 'Batas maksimal pelaporan penerimaan gratifikasi ke KPK agar penerima terbebas dari ancaman pidana suap adalah...',
    option_a: '7 hari kalender sejak tanggal barang diterima oleh pegawai',
    score_a: '0',
    option_b: '14 hari kerja sejak laporan disampaikan kepada atasan langsung',
    score_b: '0',
    option_c: '30 hari kerja terhitung sejak tanggal gratifikasi diterima',
    score_c: '5',
    option_d: '30 hari kalender terhitung sejak tanggal gratifikasi diterima',
    score_d: '0',
    option_e: '60 hari kerja melalui unit pengendalian gratifikasi instansi',
    score_e: '0',
    explanation: 'Sesuai Pasal 12C UU No. 20/2001, penerima gratifikasi wajib melaporkan kepada KPK paling lambat 30 hari kerja sejak tanggal diterima.',
    tip: 'Bedakan 30 hari KERJA (tepat) dengan jebakan 30 hari kalender.'
  };
}

export function buildQuestionsXlsTemplate(
  track: TrialTrackId | QuestionDomainId,
  pool: QuestionPoolKind,
  edition: ExamEdition
): string {
  const sample = getSampleRowByTrack(track, pool, edition);
  const sheetName = escapeXmlText(`Bank_${track}`);

  const headerCells = XLS_QUESTION_HEADERS.map(
    h => `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXmlText(h)}</Data></Cell>`
  ).join('');

  const dataCells = XLS_QUESTION_HEADERS.map(h => {
    const val = sample[h];
    const isScore = h.startsWith('score_');
    const safeVal = isScore ? String(Number(val) || 0) : neutralizeFormulaCell(val);
    const type = isScore ? 'Number' : 'String';
    return `<Cell><Data ss:Type="${type}">${escapeXmlText(safeVal)}</Data></Cell>`;
  }).join('');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?mso-application progid="Excel.Sheet"?>',
    '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"',
    ' xmlns:o="urn:schemas-microsoft-com:office:office"',
    ' xmlns:x="urn:schemas-microsoft-com:office:excel"',
    ' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">',
    ' <Styles>',
    '  <Style ss:ID="Default" ss:Name="Normal">',
    '   <Font ss:FontName="Calibri" ss:Size="11"/>',
    '  </Style>',
    '  <Style ss:ID="Header">',
    '   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/>',
    '   <Interior ss:Color="#1E3A8A" ss:Pattern="Solid"/>',
    '  </Style>',
    ' </Styles>',
    ` <Worksheet ss:Name="${sheetName}">`,
    '  <Table>',
    `   <Row>${headerCells}</Row>`,
    `   <Row>${dataCells}</Row>`,
    '  </Table>',
    ' </Worksheet>',
    '</Workbook>'
  ].join('\n');
}

export function getXlsTemplateFilename(
  track: TrialTrackId | QuestionDomainId,
  pool: QuestionPoolKind,
  edition: ExamEdition
): string {
  const trackSlug = track.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const poolSlug = pool === 'tryout' ? 'tryout' : pool === 'both' ? 'semua' : 'latihan';
  return `template-soal-${trackSlug}-${poolSlug}-${edition}.xls`;
}

export function downloadQuestionsXlsTemplate(
  track: TrialTrackId | QuestionDomainId,
  pool: QuestionPoolKind,
  edition: ExamEdition
): string {
  const xml = buildQuestionsXlsTemplate(track, pool, edition);
  const fileName = getXlsTemplateFilename(track, pool, edition);
  const blob = new Blob([xml], {
    type: 'application/vnd.ms-excel;charset=utf-8;'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return fileName;
}

export function buildQuestionsXlsExport(
  questions: readonly Question[],
  sheetName = 'Soal_Perbaikan_Live'
): string {
  const safeSheetName = escapeXmlText(sheetName.slice(0, 31));
  const headerCells = XLS_QUESTION_HEADERS.map(
    h => `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXmlText(h)}</Data></Cell>`
  ).join('');

  const dataRows = questions.map(q => {
    const opts = Array.isArray(q.options) ? q.options : [];
    const byId = new Map<string, { text: string; score: number }>();
    opts.forEach((o, idx) => {
      const id = String(o.id || ['A', 'B', 'C', 'D', 'E'][idx] || '').toUpperCase();
      byId.set(id, { text: String(o.text ?? ''), score: Number(o.score ?? 0) });
    });
    const rowValues: Record<XlsHeaderKey, string> = {
      code: String(q.code || ''),
      category: String(q.category || 'TWK'),
      sub_track: String(q.subTrack || q.category || 'TWK'),
      topic: String(q.topic || ''),
      regulation_ref: String(q.regulationRef || ''),
      stem: String(q.stem || ''),
      option_a: byId.get('A')?.text || '',
      score_a: String(byId.get('A')?.score ?? 0),
      option_b: byId.get('B')?.text || '',
      score_b: String(byId.get('B')?.score ?? 0),
      option_c: byId.get('C')?.text || '',
      score_c: String(byId.get('C')?.score ?? 0),
      option_d: byId.get('D')?.text || '',
      score_d: String(byId.get('D')?.score ?? 0),
      option_e: byId.get('E')?.text || '',
      score_e: String(byId.get('E')?.score ?? 0),
      explanation: String(q.explanation || ''),
      tip: String(q.tip || '')
    };
    const cells = XLS_QUESTION_HEADERS.map(h => {
      const val = rowValues[h];
      const isScore = h.startsWith('score_');
      const safeVal = isScore ? String(Number(val) || 0) : neutralizeFormulaCell(val);
      const type = isScore ? 'Number' : 'String';
      return `<Cell><Data ss:Type="${type}">${escapeXmlText(safeVal)}</Data></Cell>`;
    }).join('');
    return `   <Row>${cells}</Row>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?mso-application progid="Excel.Sheet"?>',
    '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"',
    ' xmlns:o="urn:schemas-microsoft-com:office:office"',
    ' xmlns:x="urn:schemas-microsoft-com:office:excel"',
    ' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">',
    ' <Styles>',
    '  <Style ss:ID="Default" ss:Name="Normal">',
    '   <Font ss:FontName="Calibri" ss:Size="11"/>',
    '  </Style>',
    '  <Style ss:ID="Header">',
    '   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/>',
    '   <Interior ss:Color="#1E3A8A" ss:Pattern="Solid"/>',
    '  </Style>',
    ' </Styles>',
    ` <Worksheet ss:Name="${safeSheetName}">`,
    '  <Table>',
    `   <Row>${headerCells}</Row>`,
    ...dataRows,
    '  </Table>',
    ' </Worksheet>',
    '</Workbook>'
  ].join('\n');
}

export function downloadProblematicQuestionsXls(
  questions: readonly Question[],
  fileName?: string
): string {
  const xml = buildQuestionsXlsExport(questions, 'Soal_Bermasalah_Live');
  const stamp = new Date().toISOString().slice(0, 10);
  const resolvedName = fileName || `soal-bermasalah-live-${stamp}.xls`;
  const blob = new Blob([xml], {
    type: 'application/vnd.ms-excel;charset=utf-8;'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = resolvedName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return resolvedName;
}

function rowsMatrixToRecords(matrix: string[][]): Record<string, string>[] {
  const cleanRows = matrix.filter(row => row.some(cell => cell.trim() !== ''));
  if (cleanRows.length < 2) {
    throw new Error('File .xls minimal berisi 1 baris header dan 1 baris data soal.');
  }
  const headers = cleanRows[0].map(normalizeHeaderName);
  const hasStem = headers.includes('stem') || headers.includes('question');
  const hasOptA = headers.includes('option_a') || headers.includes('opt_a_visual');
  if (!hasStem || !hasOptA) {
    throw new Error(
      'Header .xls tidak lengkap. Gunakan Template .xls resmi (kolom wajib: stem, option_a..e, score_a..e, explanation).'
    );
  }
  return cleanRows.slice(1).map(row => {
    const rec: Record<string, string> = {};
    headers.forEach((h, i) => {
      if (!h) return;
      rec[h] = unescapeExcelLeadingQuote(row[i] ?? '');
    });
    return rec;
  });
}

function parseSpreadsheetMlXml(xmlText: string): Record<string, string>[] {
  if (typeof DOMParser === 'undefined') {
    throw new Error('Parser XML tidak tersedia di lingkungan ini.');
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');
  if (doc.querySelector('parsererror')) {
    throw new Error('Format XML Spreadsheet .xls tidak valid.');
  }

  const rowNodes = Array.from(doc.getElementsByTagName('Row'));
  const matrix: string[][] = rowNodes.map(rowNode => {
    const cells: string[] = [];
    let colIdx = 0;
    const cellNodes = Array.from(rowNode.children).filter(
      el => el.localName === 'Cell'
    );
    for (const cell of cellNodes) {
      const idxAttr =
        cell.getAttribute('ss:Index') ||
        cell.getAttributeNS('urn:schemas-microsoft-com:office:spreadsheet', 'Index');
      if (idxAttr) {
        const parsedIdx = Number.parseInt(idxAttr, 10);
        if (Number.isFinite(parsedIdx) && parsedIdx > 0) {
          colIdx = parsedIdx - 1;
        }
      }
      while (cells.length < colIdx) {
        cells.push('');
      }
      const dataNode = Array.from(cell.children).find(
        el => el.localName === 'Data'
      );
      cells[colIdx] = (dataNode?.textContent ?? cell.textContent ?? '').trim();
      colIdx += 1;
    }
    return cells;
  });

  return rowsMatrixToRecords(matrix);
}

function parseHtmlTableXls(htmlText: string): Record<string, string>[] {
  if (typeof DOMParser === 'undefined') {
    throw new Error('Parser tabel .xls tidak tersedia di lingkungan ini.');
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlText, 'text/html');
  const rowNodes = Array.from(doc.querySelectorAll('table tr'));
  const matrix: string[][] = rowNodes.map(tr =>
    Array.from(tr.querySelectorAll('th, td')).map(td =>
      (td.textContent ?? '').trim()
    )
  );
  return rowsMatrixToRecords(matrix);
}

export function isBinaryLegacyXlsBuffer(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 4 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0
  );
}

export function isXlsxZipBuffer(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    bytes[2] === 0x03 &&
    bytes[3] === 0x04
  );
}

export function extractQuestionRecordsFromText(
  rawText: string
): { kind: 'json'; items: Question[] } | { kind: 'rows'; rows: Record<string, string>[] } {
  const trimmed = rawText.replace(/^\uFEFF/, '').trim();
  if (!trimmed) {
    throw new Error('Data soal kosong. Pilih file .xls atau tempelkan baris soal dari template.');
  }

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    const parsedJson = JSON.parse(trimmed);
    const list = Array.isArray(parsedJson) ? parsedJson : [parsedJson];
    return { kind: 'json', items: list };
  }

  if (/<Workbook[\s>]/i.test(trimmed) || /<Worksheet[\s>]/i.test(trimmed)) {
    return { kind: 'rows', rows: parseSpreadsheetMlXml(trimmed) };
  }

  if (/<table[\s>]/i.test(trimmed) && /<tr[\s>]/i.test(trimmed)) {
    return { kind: 'rows', rows: parseHtmlTableXls(trimmed) };
  }

  const parsedCsv = Papa.parse<Record<string, string>>(trimmed, {
    header: true,
    skipEmptyLines: true,
    transformHeader: normalizeHeaderName
  });
  if (parsedCsv.errors.length > 0) {
    throw new Error('Format baris soal tidak valid: ' + parsedCsv.errors[0].message);
  }
  const normalizedRows = parsedCsv.data.map(row => {
    const clean: Record<string, string> = {};
    Object.entries(row).forEach(([k, v]) => {
      clean[normalizeHeaderName(k)] = unescapeExcelLeadingQuote(String(v ?? ''));
    });
    return clean;
  });
  return { kind: 'rows', rows: normalizedRows };
}

export interface ImportRowValidationError {
  excelRow: number;
  code: string;
  reason: string;
}

export interface ImportPreviewItem {
  excelRow: number;
  status: 'new' | 'duplicate_stem' | 'update_code' | 'error';
  question: Question | null;
  targetPackage: PackageCodeOrUnmapped;
  canonicalCode: string;
  stemHash: string;
  reason?: string;
}

export interface ImportDetectionCounts {
  textOnly: number;
  matrix3x3: number;
  figuralOther: number;
  chart: number;
  table: number;
  comparePq: number;
  vitals: number;
  visualOptions: number;
  stimulus: number;
}

export interface XlsImportDryRunPreview {
  totalRows: number;
  readyNewCount: number;
  readyUpdateCount: number;
  duplicateSkippedCount: number;
  errorCount: number;
  errors: ImportRowValidationError[];
  items: ImportPreviewItem[];
  detectionCounts: ImportDetectionCounts;
}

export function parseSpreadsheetBufferToRows(
  buffer: ArrayBuffer
): Record<string, string>[] {
  const bytes = new Uint8Array(buffer);
  if (isXlsxZipBuffer(bytes) || isBinaryLegacyXlsBuffer(bytes)) {
    const wb = XLSX.read(bytes, { type: 'array' });
    const firstSheetName = wb.SheetNames[0];
    if (!firstSheetName) {
      throw new Error('File Excel tidak memiliki sheet yang dapat dibaca.');
    }
    const ws = wb.Sheets[firstSheetName];
    const matrix = XLSX.utils.sheet_to_json<unknown[]>(ws, {
      header: 1,
      defval: '',
      blankrows: false
    });
    const strMatrix = matrix.map(row =>
      Array.isArray(row) ? row.map(cell => String(cell ?? '').trim()) : []
    );
    return rowsMatrixToRecords(strMatrix);
  }

  const text = new TextDecoder('utf-8').decode(bytes);
  const extracted = extractQuestionRecordsFromText(text);
  if (extracted.kind === 'rows') {
    return extracted.rows;
  }
  return extracted.items.map(q => {
    const optMap: Record<string, string> = {};
    (q.options || []).forEach(o => {
      const k = o.id.toLowerCase();
      optMap[`option_${k}`] = o.text || '';
      optMap[`score_${k}`] = String(o.score ?? 0);
      if (o.visual) {
        optMap[`opt_${k}_visual`] = JSON.stringify(o.visual);
      } else if (q.richContent?.option_visuals?.[o.id.toUpperCase()]) {
        optMap[`opt_${k}_visual`] = JSON.stringify(q.richContent.option_visuals[o.id.toUpperCase()]);
      }
    });
    const rc = q.richContent;
    return {
      code: q.code || '',
      category: q.category || 'TWK',
      sub_track: q.subTrack || q.category || 'TWK',
      topic: q.topic || '',
      regulation_ref: q.regulationRef || '',
      stem: q.stem || '',
      option_a: optMap.option_a || '',
      score_a: optMap.score_a || '0',
      option_b: optMap.option_b || '',
      score_b: optMap.score_b || '0',
      option_c: optMap.option_c || '',
      score_c: optMap.score_c || '0',
      option_d: optMap.option_d || '',
      score_d: optMap.score_d || '0',
      option_e: optMap.option_e || '',
      score_e: optMap.score_e || '0',
      explanation: q.explanation || '',
      tip: q.tip || '',
      ...(rc?.stimulus_text ? { stimulus_text: rc.stimulus_text } : {}),
      ...(rc?.structured_block ? { structured_block: JSON.stringify(rc.structured_block) } : {}),
      ...(rc?.visual_type ? { visual_type: rc.visual_type } : {}),
      ...(rc?.visual_payload !== undefined
        ? {
            visual_payload:
              typeof rc.visual_payload === 'string'
                ? rc.visual_payload
                : JSON.stringify(rc.visual_payload)
          }
        : {}),
      ...(rc?.visual_alt ? { visual_alt: rc.visual_alt } : {}),
      ...(optMap.opt_a_visual ? { opt_a_visual: optMap.opt_a_visual } : {}),
      ...(optMap.opt_b_visual ? { opt_b_visual: optMap.opt_b_visual } : {}),
      ...(optMap.opt_c_visual ? { opt_c_visual: optMap.opt_c_visual } : {}),
      ...(optMap.opt_d_visual ? { opt_d_visual: optMap.opt_d_visual } : {}),
      ...(optMap.opt_e_visual ? { opt_e_visual: optMap.opt_e_visual } : {})
    };
  });
}

function parseOptionVisualCell(raw: string): { visual?: RichOptionVisual; error?: string } {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return {};
  if (trimmed.startsWith('/figural/')) {
    return { visual: { type: 'image_path', path: trimmed } };
  }
  if (/^<\s*svg\b/i.test(trimmed)) {
    return { visual: { type: 'svg_inline', svg: trimmed } };
  }
  if (trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown>;
      if (parsed && typeof parsed === 'object') {
        if ('type' in parsed && (parsed.type === 'tile' || parsed.type === 'svg_inline' || parsed.type === 'image_path')) {
          return { visual: parsed as unknown as RichOptionVisual };
        }
        return { visual: { type: 'tile', tile: parsed as never } };
      }
    } catch {
      return { error: 'JSON visual opsi tidak valid.' };
    }
  }
  return { error: 'Format visual opsi tidak dikenali (gunakan JSON tile, <svg>, atau /figural/*.webp|svg|png).' };
}

function isValidRichVisualType(v: string): v is RichVisualType {
  return [
    'matrix_3x3',
    'figural_series',
    'figural_analogy',
    'chart_bar',
    'chart_line',
    'chart_pie',
    'venn',
    'flowchart',
    'svg_inline',
    'image_path'
  ].includes(v);
}

function parseScoreInt(raw: string | undefined): number {
  const cleaned = String(raw ?? '').trim().replace(',', '.');
  if (!cleaned) return 0;
  const num = Number(cleaned);
  return Number.isFinite(num) ? Math.round(num) : 0;
}

function allowsEmptyOptionE(subTrack: string, category: string): boolean {
  const hay = `${subTrack} ${category}`.toUpperCase();
  return (
    hay.includes('MANAJERIAL') ||
    hay.includes('SOSIO') ||
    hay.includes('SOSIAL') ||
    hay.includes('WAWANCARA')
  );
}

/**
 * Validasi 18 kolom standar, rubrik skor, toleransi opsi E kosong untuk ManSosWaw,
 * dan anti-duplikat berbasis `stem_hash` sebelum tombol Konfirmasi Import aktif.
 */
export function buildXlsImportDryRunPreview(
  rawRows: Record<string, string>[],
  options: {
    targetMode: 'AUTO' | PackageCode;
    existingQuestions: Question[];
    updateIfSameCode?: boolean;
    defaultEdition?: ExamEdition;
    defaultPool?: QuestionPoolKind;
  }
): XlsImportDryRunPreview {
  const existingCodes = new Set(
    options.existingQuestions.map(q => q.code.trim().toUpperCase())
  );
  const existingStemHashes = new Set(
    options.existingQuestions.map(q => q.stemHash || computeStemHash(q.stem))
  );
  const seenBatchHashes = new Set<string>();
  const seenBatchCodes = new Set<string>();
  const pkgCounters: Record<string, number> = {};

  options.existingQuestions.forEach(q => {
    const pk = q.packageCode || classifyQuestionSmart(q).packageCode;
    pkgCounters[pk] = (pkgCounters[pk] || 0) + 1;
  });

  const errors: ImportRowValidationError[] = [];
  const items: ImportPreviewItem[] = [];
  let readyNewCount = 0;
  let readyUpdateCount = 0;
  let duplicateSkippedCount = 0;

  const detectionCounts: ImportDetectionCounts = {
    textOnly: 0,
    matrix3x3: 0,
    figuralOther: 0,
    chart: 0,
    table: 0,
    comparePq: 0,
    vitals: 0,
    visualOptions: 0,
    stimulus: 0
  };

  rawRows.forEach((raw, idx) => {
    const excelRow = idx + 2; // Row 1 = header
    const norm: Record<string, string> = {};
    Object.entries(raw).forEach(([k, v]) => {
      norm[normalizeHeaderName(k)] = unescapeExcelLeadingQuote(String(v ?? ''));
    });

    const rawStemCell = healQuestionTypography(norm.stem || norm.question || '');
    const rawCode = (norm.code || '').trim();
    const rawCategory = (norm.category || 'TWK').trim().toUpperCase();
    const subTrackRaw = (norm.sub_track || norm.subtrack || rawCategory)
      .trim()
      .toUpperCase();
    const topic = healQuestionTypography(norm.topic || 'Bank Soal CAT');
    const regulationRef = healQuestionTypography(norm.regulation_ref || norm.regulationref || '');
    const explanation = healQuestionTypography(norm.explanation || '');
    const tip = healQuestionTypography(norm.tip || '');

    if (!rawStemCell) {
      errors.push({
        excelRow,
        code: rawCode || `BARIS-${excelRow}`,
        reason: 'Teks pertanyaan (stem) kosong.'
      });
      items.push({
        excelRow,
        status: 'error',
        question: null,
        targetPackage: 'UNMAPPED',
        canonicalCode: '',
        stemHash: '',
        reason: 'Teks pertanyaan (stem) kosong.'
      });
      return;
    }

    // Parse optional explicit structured block or auto-detect shorthand inside stem
    let explicitBlock: RichStructuredBlock | null = null;
    const rawBlockCell = (norm.structured_block || '').trim();
    if (rawBlockCell) {
      explicitBlock = parseStructuredBlockShorthand(rawBlockCell);
      if (!explicitBlock) {
        const reason = 'Kolom structured_block tidak valid (gunakan JSON, Markdown table, [[COMPARE:...]], atau [[VITALS:...]]).';
        errors.push({ excelRow, code: rawCode || `BARIS-${excelRow}`, reason });
        items.push({
          excelRow,
          status: 'error',
          question: null,
          targetPackage: 'UNMAPPED',
          canonicalCode: '',
          stemHash: computeStemHash(toPlainReadableText(rawStemCell)),
          reason
        });
        return;
      }
    }
    const { cleanStem: stem, detectedBlock } = parseAutoStructuredStem(rawStemCell, explicitBlock);
    const finalBlock = explicitBlock || detectedBlock;

    // Parse optional visual_type / visual_payload / visual_alt
    const rawVisualType = (norm.visual_type || '').trim().toLowerCase();
    const rawVisualPayload = (norm.visual_payload || '').trim();
    const visualAlt = healQuestionTypography(norm.visual_alt || '');
    const stimulusText = healQuestionTypography(norm.stimulus_text || '');
    let visualType: RichVisualType | null = null;
    let visualPayload: unknown;

    if (rawVisualType) {
      if (!isValidRichVisualType(rawVisualType)) {
        const reason = `visual_type "${rawVisualType}" tidak dikenali.`;
        errors.push({ excelRow, code: rawCode || `BARIS-${excelRow}`, reason });
        items.push({
          excelRow,
          status: 'error',
          question: null,
          targetPackage: 'UNMAPPED',
          canonicalCode: '',
          stemHash: computeStemHash(toPlainReadableText(stem)),
          reason
        });
        return;
      }
      visualType = rawVisualType;
      if (rawVisualType === 'svg_inline' || rawVisualType === 'image_path') {
        visualPayload = rawVisualPayload;
      } else {
        try {
          visualPayload = JSON.parse(rawVisualPayload);
        } catch {
          const reason = `JSON tidak valid pada kolom visual_payload (${rawVisualType}).`;
          errors.push({ excelRow, code: rawCode || `BARIS-${excelRow}`, reason });
          items.push({
            excelRow,
            status: 'error',
            question: null,
            targetPackage: 'UNMAPPED',
            canonicalCode: '',
            stemHash: computeStemHash(toPlainReadableText(stem)),
            reason
          });
          return;
        }
      }
    }

    const allowNoE = allowsEmptyOptionE(subTrackRaw, rawCategory);
    const optLetters = ['A', 'B', 'C', 'D', 'E'] as const;
    let optVisErr: string | null = null;
    const optionVisualsMap: Record<string, RichOptionVisual> = {};

    const rawOptions = optLetters
      .map(id => {
        const lower = id.toLowerCase();
        const optVisCell = (norm[`opt_${lower}_visual`] || '').trim();
        const parsedVis = parseOptionVisualCell(optVisCell);
        if (parsedVis.error && !optVisErr) {
          optVisErr = `Kolom opt_${lower}_visual: ${parsedVis.error}`;
        }
        if (parsedVis.visual) optionVisualsMap[id] = parsedVis.visual;
        const scoreCell = norm[`score_${lower}`] ?? norm[`opt_${lower}_score`];
        const rawOptText = healQuestionTypography(norm[`option_${lower}`] || '');
        return {
          id,
          text: rawOptText || (parsedVis.visual ? `Gambar ${id}` : ''),
          score: parseScoreInt(scoreCell),
          ...(parsedVis.visual ? { visual: parsedVis.visual } : {})
        };
      })
      .filter(opt => {
        if (opt.id === 'E' && allowNoE && !opt.text && !opt.visual) return false;
        return Boolean(opt.text || opt.visual);
      });

    if (optVisErr) {
      errors.push({ excelRow, code: rawCode || `BARIS-${excelRow}`, reason: optVisErr });
      items.push({
        excelRow,
        status: 'error',
        question: null,
        targetPackage: 'UNMAPPED',
        canonicalCode: '',
        stemHash: computeStemHash(toPlainReadableText(stem)),
        reason: optVisErr
      });
      return;
    }

    if (rawOptions.length < 4) {
      const reason = allowNoE
        ? 'Minimal 4 opsi jawaban (A–D) wajib terisi untuk Manajerial/Soskul/Wawancara.'
        : 'Minimal 5 opsi jawaban (A–E) wajib terisi lengkap.';
      errors.push({ excelRow, code: rawCode || `BARIS-${excelRow}`, reason });
      items.push({
        excelRow,
        status: 'error',
        question: null,
        targetPackage: 'UNMAPPED',
        canonicalCode: '',
        stemHash: computeStemHash(toPlainReadableText(stem)),
        reason
      });
      return;
    }

    const allZero = rawOptions.every(o => (o.score ?? 0) === 0);
    if (allZero) {
      const reason = 'Semua skor opsi bernilai 0. Minimal satu opsi harus memiliki skor > 0.';
      errors.push({ excelRow, code: rawCode || `BARIS-${excelRow}`, reason });
      items.push({
        excelRow,
        status: 'error',
        question: null,
        targetPackage: 'UNMAPPED',
        canonicalCode: '',
        stemHash: computeStemHash(toPlainReadableText(stem)),
        reason
      });
      return;
    }

    const optVisCount = Object.keys(optionVisualsMap).length;
    const isVisualOptions = optVisCount > 0 && optVisCount === rawOptions.length;
    if (!isVisualOptions) {
      const normalizedTexts = rawOptions.map(o =>
        o.text.toLowerCase().replace(/\s+/g, ' ')
      );
      if (new Set(normalizedTexts).size !== normalizedTexts.length) {
        const reason = 'Terdapat teks opsi jawaban yang ganda pada baris ini.';
        errors.push({ excelRow, code: rawCode || `BARIS-${excelRow}`, reason });
        items.push({
          excelRow,
          status: 'error',
          question: null,
          targetPackage: 'UNMAPPED',
          canonicalCode: '',
          stemHash: computeStemHash(toPlainReadableText(stem)),
          reason
        });
        return;
      }
    }

    const builtRich: RichQuestionContent | undefined =
      stimulusText || finalBlock || visualType || optVisCount > 0
        ? sanitizeRichContentForPublicSeo({
            ...(stimulusText ? { stimulus_text: stimulusText } : {}),
            ...(finalBlock ? { structured_block: finalBlock } : {}),
            ...(visualType ? { visual_type: visualType, visual_payload: visualPayload } : {}),
            ...(visualAlt ? { visual_alt: visualAlt } : {}),
            ...(optVisCount > 0 ? { option_visuals: optionVisualsMap } : {}),
            ...(isVisualOptions ? { is_visual_options: true } : {})
          })
        : undefined;

    if (builtRich || optVisCount > 0) {
      const richToValidate: RichQuestionContent = {
        ...(stimulusText ? { stimulus_text: stimulusText } : {}),
        ...(finalBlock ? { structured_block: finalBlock } : {}),
        ...(visualType ? { visual_type: visualType, visual_payload: visualPayload } : {}),
        ...(visualAlt ? { visual_alt: visualAlt } : {}),
        ...(optVisCount > 0 ? { option_visuals: optionVisualsMap } : {}),
        ...(isVisualOptions ? { is_visual_options: true } : {})
      };
      const richIssues = validateRichQuestionContent(richToValidate, rawOptions);
      if (richIssues.length > 0) {
        const reason = richIssues.map(i => `${i.field}: ${i.message}`).join(' | ');
        errors.push({ excelRow, code: rawCode || `BARIS-${excelRow}`, reason });
        items.push({
          excelRow,
          status: 'error',
          question: null,
          targetPackage: 'UNMAPPED',
          canonicalCode: '',
          stemHash: computeStemHash(toPlainReadableText(stem)),
          reason
        });
        return;
      }
    }

    // Track detection counts for dry-run summary
    if (!builtRich) {
      detectionCounts.textOnly += 1;
    } else {
      if (builtRich.visual_type === 'matrix_3x3') detectionCounts.matrix3x3 += 1;
      else if (
        builtRich.visual_type === 'figural_series' ||
        builtRich.visual_type === 'figural_analogy' ||
        builtRich.visual_type === 'svg_inline' ||
        builtRich.visual_type === 'image_path'
      ) {
        detectionCounts.figuralOther += 1;
      } else if (
        builtRich.visual_type === 'chart_bar' ||
        builtRich.visual_type === 'chart_line' ||
        builtRich.visual_type === 'chart_pie' ||
        builtRich.visual_type === 'venn' ||
        builtRich.visual_type === 'flowchart'
      ) {
        detectionCounts.chart += 1;
      }
      if (builtRich.structured_block?.kind === 'table') detectionCounts.table += 1;
      if (builtRich.structured_block?.kind === 'compare_pq') detectionCounts.comparePq += 1;
      if (builtRich.structured_block?.kind === 'vitals') detectionCounts.vitals += 1;
      if (builtRich.is_visual_options) detectionCounts.visualOptions += 1;
      if (builtRich.stimulus_text) detectionCounts.stimulus += 1;
    }

    const stemHash = computeStemHash(toPlainReadableText(stem));
    const smart =
      options.targetMode === 'AUTO'
        ? classifyQuestionSmart({
            code: rawCode,
            category: rawCategory,
            subTrack: subTrackRaw,
            topic,
            stem: toPlainReadableText(stem),
            regulationRef
          })
        : {
            packageCode: options.targetMode,
            packageCodes:
              options.targetMode === 'PKG-01'
                ? (['PKG-01', 'PKG-06'] as PackageCode[])
                : [options.targetMode],
            confidence: 'high' as const,
            ruleMatched: `forced:${options.targetMode}`
          };

    const pkgCode = smart.packageCode;
    const basePkgForCode: PackageCode =
      pkgCode === 'UNMAPPED' ? 'PKG-01' : pkgCode;
    const currentCount = pkgCounters[basePkgForCode] || 0;
    pkgCounters[basePkgForCode] = currentCount + 1;
    const canonicalCode =
      pkgCode === 'UNMAPPED'
        ? `UNMAPPED-${excelRow}`
        : buildNextCanonicalCode(basePkgForCode, subTrackRaw, currentCount);

    const safeCode = (rawCode || canonicalCode)
      .replace(/[^A-Za-z0-9_-]/g, '-')
      .slice(0, 40);
    const codeUpper = safeCode.toUpperCase();
    const isExistingCode = existingCodes.has(codeUpper);
    const isDupStem =
      existingStemHashes.has(stemHash) || seenBatchHashes.has(stemHash);

    const metaTrack =
      PACKAGE_CODE_META[basePkgForCode]?.bankTrackId || 'CPNS_UMUM';
    const mappedCat: Question['category'] =
      rawCategory === 'TIU' || rawCategory === 'TKP' ? rawCategory : 'TWK';

    const question: Question = {
      code: safeCode,
      category: mappedCat,
      subTrack: (subTrackRaw || mappedCat) as Question['subTrack'],
      examTrack:
        metaTrack === 'CPNS_UMUM'
          ? 'CPNS'
          : metaTrack === 'PPPK_NONGURU_TEKNIS'
            ? 'NON_GURU_ASN'
            : 'PPPK',
      testTrack: metaTrack,
      examEdition: options.defaultEdition || '2027',
      questionPool: options.defaultPool || 'both',
      packageCode: pkgCode,
      packageCodes: smart.packageCodes,
      canonicalCode,
      stemHash,
      topic,
      regulationRef,
      stem,
      ...(builtRich ? { richContent: builtRich } : {}),
      explanation,
      tip,
      options: rawOptions
    };

    if (isExistingCode && options.updateIfSameCode && !seenBatchCodes.has(codeUpper)) {
      seenBatchCodes.add(codeUpper);
      seenBatchHashes.add(stemHash);
      readyUpdateCount += 1;
      items.push({
        excelRow,
        status: 'update_code',
        question,
        targetPackage: pkgCode,
        canonicalCode,
        stemHash,
        reason: 'Kode sama ditemukan — akan diperbarui.'
      });
      return;
    }

    if (isDupStem || (isExistingCode && !options.updateIfSameCode)) {
      duplicateSkippedCount += 1;
      items.push({
        excelRow,
        status: 'duplicate_stem',
        question,
        targetPackage: pkgCode,
        canonicalCode,
        stemHash,
        reason: isExistingCode
          ? 'Kode sudah ada di database (dilewati).'
          : 'Teks soal duplikat terdeteksi via stem_hash (dilewati).'
      });
      return;
    }

    seenBatchCodes.add(codeUpper);
    seenBatchHashes.add(stemHash);
    readyNewCount += 1;
    items.push({
      excelRow,
      status: 'new',
      question,
      targetPackage: pkgCode,
      canonicalCode,
      stemHash
    });
  });

  return {
    totalRows: rawRows.length,
    readyNewCount,
    readyUpdateCount,
    duplicateSkippedCount,
    errorCount: errors.length,
    errors,
    items,
    detectionCounts
  };
}

/**
 * Generates real 6-example Rich & Figural template (.xlsx binary buffer).
 */
export function buildRichQuestionsXlsxTemplateBuffer(): ArrayBuffer {
  const presets = getRichPresetTemplates().map(p => p.question);
  const rows: string[][] = [Array.from(XLS_ALL_RICH_HEADERS)];
  for (const q of presets) {
    const rc = q.richContent;
    const byId = new Map((q.options || []).map(o => [o.id.toUpperCase(), o]));
    const optVisStr = (id: string) => {
      const o = byId.get(id);
      const v = o?.visual || rc?.option_visuals?.[id];
      return v ? JSON.stringify(v) : '';
    };
    rows.push([
      q.code,
      q.category,
      q.subTrack || q.category,
      q.topic,
      q.regulationRef || '',
      q.stem,
      byId.get('A')?.text || '',
      String(byId.get('A')?.score ?? 0),
      byId.get('B')?.text || '',
      String(byId.get('B')?.score ?? 0),
      byId.get('C')?.text || '',
      String(byId.get('C')?.score ?? 0),
      byId.get('D')?.text || '',
      String(byId.get('D')?.score ?? 0),
      byId.get('E')?.text || '',
      String(byId.get('E')?.score ?? 0),
      q.explanation || '',
      q.tip || '',
      rc?.stimulus_text || '',
      rc?.structured_block ? JSON.stringify(rc.structured_block) : '',
      rc?.visual_type || '',
      rc?.visual_payload !== undefined
        ? typeof rc.visual_payload === 'string'
          ? rc.visual_payload
          : JSON.stringify(rc.visual_payload)
        : '',
      rc?.visual_alt || '',
      optVisStr('A'),
      optVisStr('B'),
      optVisStr('C'),
      optVisStr('D'),
      optVisStr('E'),
      String(byId.get('A')?.score ?? 0),
      String(byId.get('B')?.score ?? 0),
      String(byId.get('C')?.score ?? 0),
      String(byId.get('D')?.score ?? 0),
      String(byId.get('E')?.score ?? 0)
    ]);
  }
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, 'TemplateRich');
  return XLSX.write(wb, { type: 'array', bookType: 'xlsx' }) as ArrayBuffer;
}

export function buildRichQuestionsJsonTemplate(): string {
  return JSON.stringify(
    getRichPresetTemplates().map(p => p.question),
    null,
    2
  );
}

export function downloadRichQuestionsXlsxTemplate(): string {
  const filename = 'template-soal-rich-figural-cat-2027.xlsx';
  const buffer = buildRichQuestionsXlsxTemplateBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return filename;
}

export function downloadRichQuestionsJsonTemplate(): string {
  const filename = 'template-soal-rich-figural-cat-2027.json';
  const json = buildRichQuestionsJsonTemplate();
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return filename;
}


