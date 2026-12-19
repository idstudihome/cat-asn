import Papa from 'papaparse';
import type { ExamEdition, Question, TrialTrackId } from '../types';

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
  track: TrialTrackId,
  pool: QuestionPoolKind,
  edition: ExamEdition
): Record<XlsHeaderKey, string> {
  const prefix = pool === 'tryout' ? 'TO' : 'LAT';
  const yr = edition.slice(-2);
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
  track: TrialTrackId,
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
  track: TrialTrackId,
  pool: QuestionPoolKind,
  edition: ExamEdition
): string {
  const trackSlug = track.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const poolSlug = pool === 'tryout' ? 'tryout' : pool === 'both' ? 'semua' : 'latihan';
  return `template-soal-${trackSlug}-${poolSlug}-${edition}.xls`;
}

export function downloadQuestionsXlsTemplate(
  track: TrialTrackId,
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

function rowsMatrixToRecords(matrix: string[][]): Record<string, string>[] {
  const cleanRows = matrix.filter(row => row.some(cell => cell.trim() !== ''));
  if (cleanRows.length < 2) {
    throw new Error('File .xls minimal berisi 1 baris header dan 1 baris data soal.');
  }
  const headers = cleanRows[0].map(normalizeHeaderName);
  const hasStem = headers.includes('stem');
  const hasOptA = headers.includes('option_a');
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
