import { jsPDF } from 'jspdf';
import type {
  FiguralDotPosition,
  FiguralTileSpec,
  FiguralVisualSpec,
  Question
} from '../types';

export interface PracticePdfOptions {
  packageTitle: string;
  memberName: string;
  memberEmail: string;
  questions: Question[];
  watermarkText?: string;
  siteUrl?: string;
}

export interface PracticePdfSummary {
  fileName: string;
  questionCount: number;
  pageCount: number;
  watermarkText: string;
  watermarkFontSize: number;
  siteUrl: string;
}

const WATERMARK_FONT_SIZE = 84;
const DEFAULT_SAFE_SITE_URL = 'https://studihome.id';
const DEFAULT_WATERMARK_TEXT = 'studihome.id';
const MAX_PDF_QUESTIONS = 500;

/**
 * Normalizes untrusted or Unicode text into clean WinAnsi-safe text for jsPDF
 * built-in Helvetica font: removes ASCII control chars & zero-width characters,
 * replaces common math/typographic glyphs that jsPDF renders as mojibake, and
 * clamps length to prevent layout overflow or DoS.
 */
export function sanitizePdfText(raw: unknown, maxLength = 4000): string {
  if (typeof raw !== 'string') return '';
  const normalized = raw
    .normalize('NFC')
    // Strip zero-width & bidi control characters
    .replace(/[\u200B-\u200F\u202A-\u202E\uFEFF]/g, '')
    // Replace control chars except newline/tab with space
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ' ')
    // Normalize typographic punctuation & math symbols for WinAnsi Helvetica
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=')
    .replace(/\u2260/g, '!=')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00F7/g, '/')
    .replace(/\u2022/g, '-')
    .replace(/\u00B7/g, ' - ')
    // Strip any remaining non-ISO-8859-1 glyphs that break standard PDF Helvetica
    .replace(/[^\x09\x0A\x20-\x7E\xA1-\xFF]/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();

  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, Math.max(0, maxLength - 3)).trimEnd()}...`;
}

/**
 * Strictly validates PDF hyperlink targets against http/https allowlist
 * to prevent javascript:, data:, or file: link injection inside exported PDFs.
 */
export function sanitizePdfUrl(raw: unknown): string {
  if (typeof raw !== 'string') return DEFAULT_SAFE_SITE_URL;
  const trimmed = raw.trim();
  if (!trimmed) return DEFAULT_SAFE_SITE_URL;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString().replace(/\/$/, '');
    }
  } catch {
    // Reject malformed URLs
  }
  return DEFAULT_SAFE_SITE_URL;
}

/**
 * Pure helper to construct safe filename and formatted metadata for the PDF module.
 */
export function buildPracticePdfFileName(packageTitle: string): string {
  const slug = sanitizePdfText(packageTitle, 120)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `modul-latihan-${slug || 'cat-siap-asn'}-studihome.pdf`;
}

function pdfDotCoords(
  pos: FiguralDotPosition,
  x: number,
  y: number,
  s: number
): [number, number] {
  const m = s * 0.24;
  switch (pos) {
    case 'tl':
      return [x + m, y + m];
    case 'tr':
      return [x + s - m, y + m];
    case 'br':
      return [x + s - m, y + s - m];
    case 'bl':
      return [x + m, y + s - m];
    case 'top':
      return [x + s / 2, y + m * 0.9];
    case 'right':
      return [x + s - m * 0.9, y + s / 2];
    case 'bottom':
      return [x + s / 2, y + s - m * 0.9];
    case 'left':
      return [x + m * 0.9, y + s / 2];
    default:
      return [x + s / 2, y + s / 2];
  }
}

function drawPolygonPdf(
  doc: jsPDF,
  cx: number,
  cy: number,
  r: number,
  sides: number,
  startDeg: number,
  style: 'S' | 'F' | 'FD'
): void {
  const pts: [number, number][] = [];
  for (let i = 0; i < sides; i += 1) {
    const rad = ((startDeg + (360 / sides) * i) * Math.PI) / 180;
    pts.push([cx + r * Math.cos(rad), cy + r * Math.sin(rad)]);
  }
  const deltas: [number, number][] = [];
  for (let i = 1; i < pts.length; i += 1) {
    deltas.push([pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]]);
  }
  doc.lines(deltas, pts[0][0], pts[0][1], [1, 1], style, true);
}

function drawFiguralTileOnPdf(
  doc: jsPDF,
  tile: FiguralTileSpec,
  x: number,
  y: number,
  s: number
): void {
  const cx = x + s / 2;
  const cy = y + s / 2;

  // Tile frame
  doc.setDrawColor(148, 163, 184);
  doc.setFillColor(tile.isUnknown ? 248 : 255, tile.isUnknown ? 250 : 255, tile.isUnknown ? 252 : 255);
  doc.setLineWidth(0.3);
  doc.roundedRect(x, y, s, s, 1.4, 1.4, 'FD');

  if (tile.isUnknown) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(Math.max(11, s * 0.52));
    doc.setTextColor(37, 99, 235);
    doc.text('?', cx, cy + s * 0.16, { align: 'center' });
    return;
  }

  doc.setDrawColor(10, 25, 61);
  doc.setFillColor(10, 25, 61);
  doc.setLineWidth(0.38);

  // Outer shape
  const outer = tile.outer ?? 'none';
  const r = s * 0.34;
  const outerStyle: 'S' | 'FD' = tile.outerFill === 'solid' ? 'FD' : 'S';
  const rot = tile.outerRotate ?? 0;

  if (outer === 'square') {
    if (tile.outerFill === 'half-left') {
      doc.rect(cx - r, cy - r, r, r * 2, 'F');
    } else if (tile.outerFill === 'half-top') {
      doc.rect(cx - r, cy - r, r * 2, r, 'F');
    } else if (tile.outerFill === 'striped') {
      for (let d = -r + 1.4; d < r; d += 1.9) {
        doc.line(cx - r, cy + d, cx + r, cy + d);
      }
    }
    doc.rect(cx - r, cy - r, r * 2, r * 2, outerStyle);
  } else if (outer === 'circle') {
    if (tile.outerFill === 'striped') {
      for (let d = -r * 0.65; d <= r * 0.65; d += 1.8) {
        const halfChord = Math.sqrt(Math.max(0, r * r - d * d));
        doc.line(cx - halfChord, cy + d, cx + halfChord, cy + d);
      }
    }
    doc.circle(cx, cy, r, outerStyle);
  } else if (outer === 'triangle') {
    drawPolygonPdf(doc, cx, cy, r * 1.05, 3, -90 + rot, outerStyle);
  } else if (outer === 'diamond') {
    drawPolygonPdf(doc, cx, cy, r * 1.05, 4, -90 + rot, outerStyle);
  } else if (outer === 'pentagon') {
    drawPolygonPdf(doc, cx, cy, r * 1.02, 5, -90 + rot, outerStyle);
  } else if (outer === 'hexagon') {
    drawPolygonPdf(doc, cx, cy, r * 1.02, 6, -90 + rot, outerStyle);
  }

  // Axis lines
  const lSpan = s * 0.36;
  if (tile.lines === 'h' || tile.lines === 'plus') {
    doc.line(cx - lSpan, cy, cx + lSpan, cy);
  }
  if (tile.lines === 'v' || tile.lines === 'plus') {
    doc.line(cx, cy - lSpan, cx, cy + lSpan);
  }
  if (tile.lines === 'diag1' || tile.lines === 'x') {
    doc.line(cx - lSpan * 0.85, cy - lSpan * 0.85, cx + lSpan * 0.85, cy + lSpan * 0.85);
  }
  if (tile.lines === 'diag2' || tile.lines === 'x') {
    doc.line(cx + lSpan * 0.85, cy - lSpan * 0.85, cx - lSpan * 0.85, cy + lSpan * 0.85);
  }

  // Directional arrow / L-bar
  if (typeof tile.arrowAngle === 'number') {
    const rad = ((tile.arrowAngle - 90) * Math.PI) / 180;
    const fx = tile.flipX ? -1 : 1;
    const tipX = cx + Math.cos(rad) * s * 0.32 * fx;
    const tipY = cy + Math.sin(rad) * s * 0.32;
    const tailX = cx - Math.cos(rad) * s * 0.22 * fx;
    const tailY = cy - Math.sin(rad) * s * 0.22;

    doc.setLineWidth(0.5);
    doc.line(tailX, tailY, tipX, tipY);

    if (tile.arrowStyle === 'l-bar') {
      const perpRad = rad + Math.PI / 2;
      const hookX = tipX + Math.cos(perpRad) * s * 0.16 * fx;
      const hookY = tipY + Math.sin(perpRad) * s * 0.16;
      doc.line(tipX, tipY, hookX, hookY);
    } else {
      const leftRad = rad + (150 * Math.PI) / 180;
      const rightRad = rad - (150 * Math.PI) / 180;
      const headLen = s * 0.14;
      doc.line(tipX, tipY, tipX + Math.cos(leftRad) * headLen * fx, tipY + Math.sin(leftRad) * headLen);
      doc.line(tipX, tipY, tipX + Math.cos(rightRad) * headLen * fx, tipY + Math.sin(rightRad) * headLen);
    }
    doc.setLineWidth(0.38);
  }

  // Inner shapes
  if (tile.innerShape) {
    const count = Math.max(1, Math.min(3, tile.innerCount ?? 1));
    const innerStyle: 'S' | 'FD' = tile.innerFill === 'solid' ? 'FD' : 'S';
    const ir = count === 1 ? s * 0.16 : s * 0.085;
    const offsets =
      count === 1
        ? [0]
        : count === 2
          ? [-s * 0.14, s * 0.14]
          : [-s * 0.2, 0, s * 0.2];
    offsets.forEach(dx => {
      const ix = cx + dx;
      if (tile.innerShape === 'circle') {
        doc.circle(ix, cy, ir, innerStyle);
      } else if (tile.innerShape === 'square') {
        doc.rect(ix - ir, cy - ir, ir * 2, ir * 2, innerStyle);
      } else if (tile.innerShape === 'triangle') {
        drawPolygonPdf(doc, ix, cy, ir * 1.15, 3, -90, innerStyle);
      } else if (tile.innerShape === 'diamond') {
        drawPolygonPdf(doc, ix, cy, ir * 1.15, 4, -90, innerStyle);
      } else if (tile.innerShape === 'cross') {
        doc.line(ix - ir, cy, ix + ir, cy);
        doc.line(ix, cy - ir, ix, cy + ir);
      } else if (tile.innerShape === 'bars') {
        doc.line(ix, cy - ir * 1.3, ix, cy + ir * 1.3);
      }
    });
  }

  // Dots
  if (tile.dotPos) {
    const [dx, dy] = pdfDotCoords(tile.dotPos, x, y, s);
    doc.setFillColor(tile.dotFill === 'hollow' ? 255 : 10, tile.dotFill === 'hollow' ? 255 : 25, tile.dotFill === 'hollow' ? 255 : 61);
    doc.circle(dx, dy, s * 0.085, 'FD');
  }
  if (tile.dot2Pos) {
    const [dx, dy] = pdfDotCoords(tile.dot2Pos, x, y, s);
    doc.setFillColor(tile.dot2Fill === 'hollow' ? 255 : 10, tile.dot2Fill === 'hollow' ? 255 : 25, tile.dot2Fill === 'hollow' ? 255 : 61);
    doc.circle(dx, dy, s * 0.072, 'FD');
  }
}

function measureVisualHeightMm(visual: FiguralVisualSpec): number {
  if (visual.kind === 'matrix3x3') return 47;
  if (visual.kind === 'single') return 22;
  return 24;
}

function drawFiguralVisualOnPdf(
  doc: jsPDF,
  visual: FiguralVisualSpec,
  marginX: number,
  startY: number
): number {
  let y = startY;
  if (visual.kind === 'sequence') {
    const tileSize = 15.5;
    const gap = 5.5;
    visual.tiles.forEach((tile, idx) => {
      const tx = marginX + idx * (tileSize + gap);
      drawFiguralTileOnPdf(doc, tile, tx, y, tileSize);
      if (idx < visual.tiles.length - 1) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(100, 116, 139);
        doc.text('->', tx + tileSize + gap / 2, y + tileSize / 2 + 1, { align: 'center' });
      }
    });
    y += tileSize + 4.5;
  } else if (visual.kind === 'analogy') {
    const tileSize = 15.5;
    const items: (FiguralTileSpec | string)[] = [
      visual.a,
      ':',
      visual.b,
      '::',
      visual.c,
      ':',
      { isUnknown: true }
    ];
    let x = marginX;
    items.forEach(item => {
      if (typeof item === 'string') {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(71, 85, 105);
        doc.text(item, x + 3.2, y + tileSize / 2 + 1.2, { align: 'center' });
        x += 6.4;
      } else {
        drawFiguralTileOnPdf(doc, item, x, y, tileSize);
        x += tileSize + 1.8;
      }
    });
    y += tileSize + 4.5;
  } else if (visual.kind === 'matrix3x3') {
    const cell = 13;
    const gap = 1.6;
    visual.cells.slice(0, 9).forEach((tile, idx) => {
      const row = Math.floor(idx / 3);
      const col = idx % 3;
      drawFiguralTileOnPdf(
        doc,
        tile,
        marginX + col * (cell + gap),
        y + row * (cell + gap),
        cell
      );
    });
    y += 3 * cell + 2 * gap + 4;
  } else if (visual.kind === 'single') {
    drawFiguralTileOnPdf(doc, visual.tile, marginX, y, 16);
    y += 20;
  }

  if ('caption' in visual && visual.caption) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.8);
    doc.setTextColor(100, 116, 139);
    doc.text(sanitizePdfText(visual.caption, 180), marginX, y);
    y += 4;
  }
  return y;
}

/**
 * Generates a clean, well-structured A4 PDF containing ALL practice questions of the
 * member's ordered package (including crisp vector TIU Figural diagrams), verified answers,
 * practical explanations, and fastest-method tips, with a prominent yet clean diagonal
 * `studihome.id` watermark and clickable link on every page.
 */
export function createPracticePdfDocument(opts: PracticePdfOptions): {
  doc: jsPDF;
  summary: PracticePdfSummary;
} {
  const safeWatermarkText =
    sanitizePdfText(opts.watermarkText || DEFAULT_WATERMARK_TEXT, 40) ||
    DEFAULT_WATERMARK_TEXT;
  const safeSiteUrl = sanitizePdfUrl(opts.siteUrl || DEFAULT_SAFE_SITE_URL);
  const safePackageTitle =
    sanitizePdfText(opts.packageTitle, 90) || 'Paket Latihan CAT Siap ASN';
  const safeMemberName =
    sanitizePdfText(opts.memberName, 64) || 'Peserta Siap ASN';
  const safeMemberEmail = sanitizePdfText(opts.memberEmail, 80) || '-';
  const safeQuestions = Array.isArray(opts.questions)
    ? opts.questions.slice(0, MAX_PDF_QUESTIONS)
    : [];

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  doc.setProperties({
    title: `Modul Latihan - ${safePackageTitle}`,
    subject: 'Modul Latihan & Pembahasan CAT ASN',
    author: safeWatermarkText,
    creator: 'CAT Siap ASN'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 20;

  let cursorY = 18;

  const drawLargeCleanWatermark = () => {
    doc.saveGraphicsState();
    const gStateCtor = (
      doc as unknown as { GState?: new (cfg: { opacity: number }) => unknown }
    ).GState;
    if (typeof gStateCtor === 'function') {
      doc.setGState(new gStateCtor({ opacity: 0.09 }));
    }
    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(WATERMARK_FONT_SIZE);
    doc.text(safeWatermarkText, pageWidth / 2, pageHeight / 2 + 18, {
      align: 'center',
      angle: 38
    });
    doc.setFontSize(22);
    doc.text(
      safeSiteUrl.replace(/^https?:\/\//, '').toUpperCase(),
      pageWidth / 2 + 6,
      pageHeight / 2 + 34,
      {
        align: 'center',
        angle: 38
      }
    );
    doc.restoreGraphicsState();
  };

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > bottomLimit) {
      doc.addPage();
      drawLargeCleanWatermark();
      cursorY = 18;
    }
  };

  // Page 1 large clean watermark first (behind content)
  drawLargeCleanWatermark();

  // Editorial Cover Header Banner
  doc.setFillColor(10, 25, 61);
  doc.roundedRect(marginX, cursorY, contentWidth, 30, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('MODUL LATIHAN & PEMBAHASAN CEPAT CAT ASN', marginX + 6, cursorY + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text(safePackageTitle, marginX + 6, cursorY + 17);

  doc.setFontSize(8.5);
  const memberHeaderLine = sanitizePdfText(
    `Peserta: ${safeMemberName} (${safeMemberEmail}) | Total: ${safeQuestions.length} Soal Lengkap Paket`,
    115
  );
  doc.text(memberHeaderLine, marginX + 6, cursorY + 24);

  cursorY += 37;

  // Subtitle notice strip
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(marginX, cursorY, contentWidth, 11, 2, 2, 'FD');
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    'Seluruh soal latihan CAT 2025, 2026 & 2027 sesuai paket Anda lengkap dengan kunci jawaban, cara tercepat, dan pembahasan.',
    marginX + 4,
    cursorY + 7
  );
  cursorY += 16;

  // Render every question cleanly
  safeQuestions.forEach((q, idx) => {
    const safeOptions = Array.isArray(q.options) ? q.options : [];
    const sortedByScore = [...safeOptions].sort(
      (a, b) => (b.score ?? 0) - (a.score ?? 0)
    );
    const best = sortedByScore[0];
    const maxOptScore = typeof best?.score === 'number' ? best.score : 5;
    const distinctPositiveScores = new Set(
      safeOptions
        .map(o => o.score)
        .filter((s): s is number => typeof s === 'number' && s > 0)
    );
    const isGraduated = distinctPositiveScores.size > 1;

    const cleanStem = sanitizePdfText(q.stem, 2400) || '(Teks soal tidak tersedia)';
    const stemLines = doc.splitTextToSize(cleanStem, contentWidth - 4);
    const visualMm = q.visual
      ? measureVisualHeightMm(q.visual)
      : q.imageUrl
        ? 11
        : 0;
    const estHeight =
      22 + stemLines.length * 4.8 + visualMm + safeOptions.length * 5.4 + 24;
    ensureSpace(Math.min(estHeight, 78));

    // Question header line
    doc.setDrawColor(226, 232, 240);
    doc.line(marginX, cursorY, marginX + contentWidth, cursorY);
    cursorY += 5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(10, 25, 61);
    const edLabel = q.examEdition ? ` | CAT ${sanitizePdfText(q.examEdition, 12)}` : '';
    const metaLabel = sanitizePdfText(
      `SOAL ${idx + 1} | ${q.subTrack || q.category} | ${q.code}${edLabel}`,
      110
    );
    doc.text(metaLabel, marginX, cursorY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(100, 116, 139);
    const topicLines = doc.splitTextToSize(
      sanitizePdfText(q.topic || 'Materi CAT ASN', 200),
      contentWidth
    );
    cursorY += 4.5;
    doc.text(topicLines, marginX, cursorY);
    cursorY += topicLines.length * 3.8 + 1.5;

    // Stem
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(15, 23, 42);
    doc.text(stemLines, marginX, cursorY);
    cursorY += stemLines.length * 4.6 + 2.5;

    // Visual TIU Figural diagram (if present)
    if (q.visual) {
      ensureSpace(visualMm + 6);
      cursorY = drawFiguralVisualOnPdf(doc, q.visual, marginX + 2, cursorY);
    } else if (q.imageUrl) {
      ensureSpace(13);
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(marginX, cursorY, contentWidth, 9, 1.5, 1.5, 'FD');
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.2);
      doc.setTextColor(51, 65, 85);
      doc.text(
        sanitizePdfText(
          `[Diagram Figural interaktif tersedia di aplikasi: ${q.imageAlt || q.code}]`,
          160
        ),
        marginX + 3,
        cursorY + 5.8
      );
      cursorY += 12;
    }

    // Options A - D/E (with inline visual tile when option is figural)
    safeOptions.forEach(opt => {
      const isBest = best?.id === opt.id;
      const hasTile = Boolean(opt.visualTile);
      const tileSize = 11.5;
      const textOffset = hasTile ? tileSize + 8 : 4;
      const scoreTag =
        isGraduated && typeof opt.score === 'number' ? ` [Skor ${opt.score}]` : '';
      const optText = `${sanitizePdfText(opt.id, 4)}. ${sanitizePdfText(opt.text, 800)}${scoreTag}`;
      const optLines = doc.splitTextToSize(optText, contentWidth - textOffset - 2);
      const rowHeight = Math.max(
        optLines.length * 4.4 + 1.2,
        hasTile ? tileSize + 2 : 0
      );

      ensureSpace(rowHeight + 2);

      if (opt.visualTile) {
        drawFiguralTileOnPdf(doc, opt.visualTile, marginX + 4, cursorY - 3, tileSize);
      }

      doc.setFont('helvetica', isBest ? 'bold' : 'normal');
      doc.setFontSize(9.2);
      if (isBest) {
        doc.setTextColor(6, 95, 70);
      } else {
        doc.setTextColor(51, 65, 85);
      }
      doc.text(optLines, marginX + textOffset, hasTile ? cursorY + 2 : cursorY);
      cursorY += rowHeight + 0.8;
    });

    cursorY += 1.5;

    // Practical explanation & Fast Tip box
    const scaleSuffix = isGraduated ? ` (Berjenjang 1-${maxOptScore})` : '';
    const answerLabel = best
      ? `Kunci Jawaban: ${sanitizePdfText(best.id, 4)}${
          typeof best.score === 'number' ? ` (Skor ${best.score})${scaleSuffix}` : ''
        }`
      : 'Kunci Jawaban: -';
    const expText = q.explanation
      ? `Pembahasan Praktis: ${sanitizePdfText(q.explanation, 1600)}`
      : 'Pembahasan Praktis: Pilih opsi yang paling sesuai regulasi & sistem merit.';
    const tipText = q.tip ? `Cara Tercepat: ${sanitizePdfText(q.tip, 600)}` : '';

    const expLines = doc.splitTextToSize(expText, contentWidth - 8);
    const tipLines = tipText ? doc.splitTextToSize(tipText, contentWidth - 8) : [];
    const boxHeight =
      7 + expLines.length * 4.1 + (tipLines.length ? tipLines.length * 4.1 + 2 : 0) + 4;

    ensureSpace(boxHeight + 4);

    doc.setFillColor(240, 253, 244);
    doc.setDrawColor(187, 247, 208);
    doc.roundedRect(marginX, cursorY, contentWidth, boxHeight, 2, 2, 'FD');

    let innerY = cursorY + 5.2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(6, 95, 70);
    doc.text(answerLabel, marginX + 4, innerY);
    innerY += 4.6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.7);
    doc.setTextColor(30, 41, 59);
    doc.text(expLines, marginX + 4, innerY);
    innerY += expLines.length * 4.1 + 1.5;

    if (tipLines.length) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.7);
      doc.setTextColor(30, 64, 175);
      doc.text(tipLines, marginX + 4, innerY);
    }

    cursorY += boxHeight + 5;
  });

  // Footer with clickable studihome.id link + page numbering on EVERY page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    const footerY = pageHeight - 10;
    doc.setDrawColor(226, 232, 240);
    doc.line(marginX, footerY - 4, pageWidth - marginX, footerY - 4);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(100, 116, 139);
    doc.text('Materi resmi member | ', marginX, footerY);

    const prefixWidth = doc.getTextWidth('Materi resmi member | ');
    doc.setTextColor(29, 78, 216);
    doc.setFont('helvetica', 'bold');
    doc.textWithLink(safeWatermarkText, marginX + prefixWidth, footerY, {
      url: safeSiteUrl
    });

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(`Hal. ${p} / ${totalPages}`, pageWidth - marginX, footerY, {
      align: 'right'
    });
  }

  const fileName = buildPracticePdfFileName(safePackageTitle);
  return {
    doc,
    summary: {
      fileName,
      questionCount: safeQuestions.length,
      pageCount: totalPages,
      watermarkText: safeWatermarkText,
      watermarkFontSize: WATERMARK_FONT_SIZE,
      siteUrl: safeSiteUrl
    }
  };
}

export function downloadPracticePdf(opts: PracticePdfOptions): PracticePdfSummary {
  const { doc, summary } = createPracticePdfDocument(opts);
  doc.save(summary.fileName);
  return summary;
}
