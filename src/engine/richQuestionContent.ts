import type { FiguralDotPosition, FiguralTileSpec, FiguralVisualSpec, Option, Question } from '../types';

export const RICH_CONTENT_MAX_BYTES = 24576; // 24 KB hard guard per row
export const BASE64_IMAGE_MAX_BYTES = 16384; // 16 KB guard
export const VISUAL_ALT_MIN_LENGTH = 12;

export const RICH_PALETTE = {
  navy: '#0F172A',
  royal: '#1E3A8A',
  gold: '#D97706',
  slate: '#64748B',
  slateLight: '#CBD5E1',
  surface: '#F8FAFC',
  white: '#FFFFFF',
  danger: '#B91C1C',
  success: '#047857'
} as const;

export type RichTableBlock = {
  kind: 'table';
  caption?: string;
  headers: string[];
  rows: string[][];
};

export type RichComparePQBlock = {
  kind: 'compare_pq';
  pTitle?: string;
  pValue: string;
  qTitle?: string;
  qValue: string;
  note?: string;
};

export type RichVitalItem = {
  label: string;
  value: string;
  unit?: string;
  flag?: 'normal' | 'high' | 'low';
};

export type RichVitalsBlock = {
  kind: 'vitals';
  caption?: string;
  items: RichVitalItem[];
};

export type RichStructuredBlock = RichTableBlock | RichComparePQBlock | RichVitalsBlock;

export type RichVisualType =
  | 'matrix_3x3'
  | 'figural_series'
  | 'figural_analogy'
  | 'chart_bar'
  | 'chart_line'
  | 'chart_pie'
  | 'venn'
  | 'flowchart'
  | 'svg_inline'
  | 'image_path';

export type RichShapeKind =
  | 'square'
  | 'circle'
  | 'triangle'
  | 'diamond'
  | 'pentagon'
  | 'hexagon'
  | 'star'
  | 'cross'
  | 'arrow'
  | 'line'
  | 'arc'
  | 'dot'
  | 'sector'
  | 'none';

export type RichFillKind =
  | 'none'
  | 'solid'
  | 'striped'
  | 'half-left'
  | 'half-right'
  | 'half-top'
  | 'half-bottom';

export type RichPosCode = 'tl' | 'tc' | 'tr' | 'ml' | 'mc' | 'mr' | 'bl' | 'bc' | 'br';

export type RichExtendedTileSpec = FiguralTileSpec & {
  shape?: RichShapeKind;
  fill?: RichFillKind;
  rotation?: number;
  pos?: RichPosCode;
  count?: number;
  scale?: number;
  inner?: RichShapeKind;
  color?: string;
  label?: string;
  shapes?: Array<{
    shape: RichShapeKind;
    fill?: RichFillKind;
    rotation?: number;
    pos?: RichPosCode;
    scale?: number;
    color?: string;
  }>;
};

export type RichChartDatum = {
  label: string;
  value: number;
  color?: string;
};

export type RichChartPayload = {
  title?: string;
  unit?: string;
  data: RichChartDatum[];
  series?: Array<{ name: string; values: number[]; color?: string }>;
  labels?: string[];
};

export type RichVennPayload = {
  title?: string;
  sets: Array<{ label: string; value?: string; color?: string }>;
  intersection?: string;
  overlap12?: string;
  overlap13?: string;
  overlap23?: string;
  outside?: string;
};

export type RichFlowchartPayload = {
  title?: string;
  direction?: 'row' | 'col';
  nodes: Array<{ id: string; label: string; kind?: 'start' | 'process' | 'decision' | 'end' }>;
  edges?: Array<{ from: string; to: string; label?: string }>;
};

export type RichOptionVisual =
  | { type: 'tile'; tile: RichExtendedTileSpec; alt?: string }
  | { type: 'svg_inline'; svg: string; alt?: string }
  | { type: 'image_path'; path: string; alt?: string }
  | RichExtendedTileSpec;

export type RichQuestionContent = {
  stimulus_text?: string;
  structured_block?: RichStructuredBlock | null;
  visual_type?: RichVisualType | null;
  visual_payload?: unknown;
  visual_alt?: string;
  option_visuals?: Record<string, RichOptionVisual>;
  is_visual_options?: boolean;
};

export type RichValidationIssue = {
  field: string;
  code: string;
  message: string;
};

export type RichPresetId =
  | 'matrix_3x3'
  | 'figural_series'
  | 'chart_bar'
  | 'table_data'
  | 'compare_pq'
  | 'vitals_ukom';

const LOCAL_FIGURAL_PATH_RE = /^\/figural\/[a-zA-Z0-9._-]+\.(webp|svg|png)$/;

const ALLOWED_SVG_TAGS = new Set<string>([
  'svg',
  'g',
  'path',
  'rect',
  'circle',
  'ellipse',
  'polygon',
  'polyline',
  'line',
  'text',
  'tspan',
  'title',
  'desc',
  'defs',
  'pattern',
  'marker'
]);

const ALLOWED_SVG_ATTRS = new Set<string>([
  'xmlns',
  'viewbox',
  'width',
  'height',
  'preserveaspectratio',
  'role',
  'aria-label',
  'aria-hidden',
  'class',
  'id',
  'fill',
  'fill-opacity',
  'fill-rule',
  'stroke',
  'stroke-width',
  'stroke-dasharray',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-opacity',
  'opacity',
  'transform',
  'd',
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'dx',
  'dy',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'points',
  'font-size',
  'font-weight',
  'font-family',
  'text-anchor',
  'dominant-baseline',
  'patternunits',
  'markerwidth',
  'markerheight',
  'refx',
  'refy',
  'orient',
  'markerend',
  'markerstart',
  'clip-rule'
]);

const DANGEROUS_SVG_TAGS_RE =
  /<\s*(script|foreignobject|iframe|object|embed|style|link|meta|audio|video|image|use|animate|set)\b[\s\S]*?(?:<\s*\/\s*\1\s*>|\/?>)/gi;

export function escapeHtmlStrict(raw: string): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function unescapeAttrEntities(raw: string): string {
  return raw
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16) || 0))
    .replace(/&#([0-9]+);/g, (_, d) => String.fromCharCode(parseInt(d, 10) || 0));
}

export function utf8ByteLength(str: string): number {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(str).byteLength;
  }
  let bytes = 0;
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    if (code <= 0x7f) bytes += 1;
    else if (code <= 0x7ff) bytes += 2;
    else if (code >= 0xd800 && code <= 0xdbff) {
      bytes += 4;
      i += 1;
    } else bytes += 3;
  }
  return bytes;
}

export function validateLocalFiguralPath(rawPath: string): {
  valid: boolean;
  path?: string;
  reason?: string;
} {
  const trimmed = String(rawPath || '').trim();
  if (!trimmed) return { valid: false, reason: 'Path gambar kosong.' };
  if (/^data:image\//i.test(trimmed)) {
    const approxBytes = utf8ByteLength(trimmed);
    if (approxBytes > BASE64_IMAGE_MAX_BYTES) {
      return {
        valid: false,
        reason: `Gambar Base64 melebihi batas 16 KB (${Math.round(approxBytes / 1024)} KB). Simpan file ke /figural/*.webp|svg|png agar 0 KB egress Supabase.`
      };
    }
    return {
      valid: false,
      reason: 'Inline Base64 tidak diizinkan untuk image_path. Gunakan path lokal /figural/nama-file.webp|svg|png.'
    };
  }
  if (/^(https?:|\/\/|javascript:|vbscript:|file:|ftp:)/i.test(trimmed)) {
    return {
      valid: false,
      reason: 'URL eksternal tidak diizinkan pada image_path. Wajib path lokal /figural/*.webp|svg|png.'
    };
  }
  if (trimmed.includes('..') || trimmed.includes('\\') || trimmed.includes('?') || trimmed.includes('#')) {
    return { valid: false, reason: 'Path mengandung karakter traversal atau query yang tidak diizinkan.' };
  }
  if (!LOCAL_FIGURAL_PATH_RE.test(trimmed)) {
    return {
      valid: false,
      reason: 'Format image_path harus /figural/[nama-file].(webp|svg|png).'
    };
  }
  return { valid: true, path: trimmed };
}

/**
 * Strict pure-string SVG sanitizer (isomorphic, zero DOMParser).
 * Rejects <script>, <foreignObject>, <iframe>, <image>, <use>, event handlers (on*),
 * javascript:, data:, and external url(...) references.
 */
export function sanitizeSvgInline(
  rawSvg: string,
  options?: { title?: string; desc?: string }
): { ok: boolean; svg: string; rejectedReasons: string[] } {
  const rejectedReasons: string[] = [];
  const input = String(rawSvg || '').trim();
  if (!input) {
    return { ok: false, svg: '', rejectedReasons: ['SVG kosong.'] };
  }
  if (utf8ByteLength(input) > RICH_CONTENT_MAX_BYTES) {
    return { ok: false, svg: '', rejectedReasons: ['Ukuran SVG melebihi 24 KB.'] };
  }

  if (/<\s*script\b/i.test(input)) rejectedReasons.push('Tag <script> diblokir.');
  if (/<\s*foreignobject\b/i.test(input)) rejectedReasons.push('Tag <foreignObject> diblokir.');
  if (/<\s*iframe\b/i.test(input)) rejectedReasons.push('Tag <iframe> diblokir.');
  if (/<\s*image\b/i.test(input)) rejectedReasons.push('Tag <image> eksternal diblokir.');
  if (/\bon[a-z]+\s*=/i.test(input)) rejectedReasons.push('Atribut event handler on* diblokir.');
  if (/javascript\s*:/i.test(input)) rejectedReasons.push('Protokol javascript: diblokir.');
  if (/data\s*:\s*text\/html/i.test(input)) rejectedReasons.push('URI data:text/html diblokir.');
  if (/url\s*\(\s*['"]?\s*(?:https?:|\/\/|data:|javascript:)/i.test(input)) {
    rejectedReasons.push('Referensi url() eksternal diblokir.');
  }

  // Strip comments and dangerous subtrees
  const stripped = input
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '')
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(DANGEROUS_SVG_TAGS_RE, '');

  let hasRootSvg = false;
  const sanitized = stripped.replace(
    /<\s*(\/?)\s*([a-zA-Z][a-zA-Z0-9:-]*)((?:\s+[^<>]*?)?)(\/?)\s*>/g,
    (_full, closing: string, rawTag: string, rawAttrs: string, selfClose: string) => {
      const tag = rawTag.toLowerCase();
      if (!ALLOWED_SVG_TAGS.has(tag)) {
        return '';
      }
      if (closing) {
        return `</${tag}>`;
      }
      if (tag === 'svg') hasRootSvg = true;

      const safeAttrs: string[] = [];
      const attrRe = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
      let m: RegExpExecArray | null;
      while ((m = attrRe.exec(rawAttrs || '')) !== null) {
        const attrName = m[1].toLowerCase();
        if (attrName.startsWith('on')) continue;
        if (attrName === 'href' || attrName === 'xlink:href' || attrName === 'style') continue;
        if (!ALLOWED_SVG_ATTRS.has(attrName)) continue;

        const valDecoded = unescapeAttrEntities(m[2] ?? m[3] ?? m[4] ?? '').trim();
        if (/javascript:|vbscript:|data:text\/html/i.test(valDecoded)) continue;
        if (/url\s*\(/i.test(valDecoded) && !/^url\(\s*#[a-zA-Z0-9_-]+\s*\)$/.test(valDecoded)) {
          continue;
        }
        const canonicalName =
          attrName === 'viewbox'
            ? 'viewBox'
            : attrName === 'preserveaspectratio'
              ? 'preserveAspectRatio'
              : attrName === 'patternunits'
                ? 'patternUnits'
                : attrName === 'markerwidth'
                  ? 'markerWidth'
                  : attrName === 'markerheight'
                    ? 'markerHeight'
                    : attrName === 'refx'
                      ? 'refX'
                      : attrName === 'refy'
                        ? 'refY'
                        : attrName === 'markerend'
                          ? 'markerEnd'
                          : attrName === 'markerstart'
                            ? 'markerStart'
                            : attrName;
        safeAttrs.push(`${canonicalName}="${escapeHtmlStrict(valDecoded)}"`);
      }

      if (tag === 'svg') {
        if (!safeAttrs.some(a => a.startsWith('xmlns='))) safeAttrs.push('xmlns="http://www.w3.org/2000/svg"');
        if (!safeAttrs.some(a => a.startsWith('role='))) safeAttrs.push('role="img"');
        if (options?.title && !safeAttrs.some(a => a.startsWith('aria-label='))) {
          safeAttrs.push(`aria-label="${escapeHtmlStrict(options.title)}"`);
        }
      }

      const attrStr = safeAttrs.length ? ` ${safeAttrs.join(' ')}` : '';
      return `<${tag}${attrStr}${selfClose ? ' /' : ''}>`;
    }
  );

  if (!hasRootSvg || rejectedReasons.length > 0) {
    if (!hasRootSvg && !rejectedReasons.length) {
      rejectedReasons.push('Markup wajib memiliki elemen akar <svg>.');
    }
    return {
      ok: rejectedReasons.length === 0 && hasRootSvg,
      svg: '',
      rejectedReasons
    };
  }

  let finalSvg = sanitized.trim();
  if ((options?.title || options?.desc) && !/<\s*title\b/i.test(finalSvg)) {
    const meta =
      `${options.title ? `<title>${escapeHtmlStrict(options.title)}</title>` : ''}` +
      `${options.desc ? `<desc>${escapeHtmlStrict(options.desc)}</desc>` : ''}`;
    finalSvg = finalSvg.replace(/^(<svg\b[^>]*>)/i, `$1${meta}`);
  }

  return { ok: true, svg: finalSvg, rejectedReasons: [] };
}

/**
 * Pure helper to detect and neutralize mojibake/curly-quotes/CRLF during Bulk Import.
 */
export function healQuestionTypography(raw: string): string {
  return String(raw ?? '')
    .replace(/\uFEFF/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/\u00A0/g, ' ')
    .replace(/â€œ|â€/g, '"')
    .replace(/â€™|â€˜/g, "'")
    .replace(/â€“|â€”/g, '–')
    .replace(/Ã—/g, '×')
    .replace(/Â°/g, '°')
    .replace(/Â/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function renderInlineMathAndMarks(rawSegment: string): string {
  // 1. Escape HTML first (Zero-Trust Anti-XSS)
  let s = escapeHtmlStrict(rawSegment);

  // 2. Protect URLs from subscript/superscript/italic mangling
  const placeholders: string[] = [];
  const stash = (html: string) => {
    const key = `\u0000PH${placeholders.length}\u0000`;
    placeholders.push(html);
    return key;
  };

  s = s.replace(/https?:\/\/[^\s<>"')]+/gi, m => stash(m));

  // 3. Protect snake_case identifiers (e.g. skd_cpns, pkg_01, admin_import)
  // Chemical/clinical subscripts like H_2O, CO_2, PaCO_2, SpO_2, O_2, x_1 are handled BEFORE snake_case protection!
  s = s.replace(/\b([A-Za-z]{1,6})_(\{[^{}]{1,12}\}|\d{1,3})([A-Za-z0-9]*)/g, (_m, base: string, sub: string, tail: string) => {
    const cleanSub = sub.replace(/^\{|\}$/g, '');
    return stash(`${base}<sub>${cleanSub}</sub>${tail}`);
  });
  s = s.replace(/\b[a-zA-Z0-9]+(?:_[a-zA-Z0-9]+)+\b/g, m => stash(m));

  // 4. Fractions: {{frac:a/b}} and $\frac{a}{b}$
  s = s.replace(/\{\{\s*frac\s*:\s*([^/{}]+?)\s*\/\s*([^{}]+?)\s*\}\}/gi, (_m, num: string, den: string) =>
    stash(
      `<span class="math-frac" role="math" aria-label="${num.trim()} per ${den.trim()}"><span class="math-frac-num">${num.trim()}</span><span class="math-frac-den">${den.trim()}</span></span>`
    )
  );
  s = s.replace(/\$\s*\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}\s*\$/g, (_m, num: string, den: string) =>
    stash(
      `<span class="math-frac" role="math" aria-label="${num.trim()} per ${den.trim()}"><span class="math-frac-num">${num.trim()}</span><span class="math-frac-den">${den.trim()}</span></span>`
    )
  );

  // 5. Square roots: {{sqrt:x+1}} and $\sqrt{144}$
  s = s.replace(/\{\{\s*sqrt\s*:\s*([^{}]+?)\s*\}\}/gi, (_m, rad: string) =>
    stash(`<span class="math-sqrt" role="math" aria-label="akar ${rad.trim()}"><span class="math-sqrt-sign" aria-hidden="true">√</span><span class="math-sqrt-body">${rad.trim()}</span></span>`)
  );
  s = s.replace(/\$\s*\\sqrt\s*\{([^{}]+)\}\s*\$/g, (_m, rad: string) =>
    stash(`<span class="math-sqrt" role="math" aria-label="akar ${rad.trim()}"><span class="math-sqrt-sign" aria-hidden="true">√</span><span class="math-sqrt-body">${rad.trim()}</span></span>`)
  );

  // 6. Simple inline superscripts: x^2, 10^{-3}, m^2, cm^3, (x+1)^2
  s = s.replace(/([A-Za-z0-9)\]])\^(\{[^{}]{1,12}\}|-?\d{1,4}|[a-zA-Z])/g, (_m, base: string, exp: string) => {
    const cleanExp = exp.replace(/^\{|\}$/g, '');
    return stash(`${base}<sup>${cleanExp}</sup>`);
  });

  // 7. Bold, Underline, Italic
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<u>$1</u>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');

  // Restore placeholders (double pass for nested safety)
  for (let pass = 0; pass < 2; pass += 1) {
    s = s.replace(/\u0000PH(\d+)\u0000/g, (_m, idx: string) => placeholders[Number(idx)] ?? '');
  }
  return s;
}

/**
 * Pure micro-RichText + micro-Math parser returning safe HTML (zero XSS, zero library).
 * Supports paragraphs, bold, italic, underline, lists ((1), 1., - ), blockquote (> ),
 * fractions, square roots, superscripts, and chemical/clinical subscripts.
 */
export function renderRichTextToSafeHtml(rawText: string): string {
  const normalized = String(rawText ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!normalized) return '';

  const lines = normalized.split('\n');
  const blocks: string[] = [];
  let listItems: string[] = [];
  let listType: 'ul' | 'ol' | null = null;
  let quoteLines: string[] = [];
  let paraLines: string[] = [];

  const flushPara = () => {
    if (!paraLines.length) return;
    blocks.push(`<p>${paraLines.map(renderInlineMathAndMarks).join('<br />')}</p>`);
    paraLines = [];
  };
  const flushList = () => {
    if (!listItems.length || !listType) return;
    blocks.push(`<${listType} class="rich-q-list">${listItems.map(li => `<li>${renderInlineMathAndMarks(li)}</li>`).join('')}</${listType}>`);
    listItems = [];
    listType = null;
  };
  const flushQuote = () => {
    if (!quoteLines.length) return;
    blocks.push(`<blockquote class="rich-q-quote">${quoteLines.map(renderInlineMathAndMarks).join('<br />')}</blockquote>`);
    quoteLines = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushPara();
      flushList();
      flushQuote();
      continue;
    }
    if (/^>\s+/.test(line)) {
      flushPara();
      flushList();
      quoteLines.push(line.replace(/^>\s+/, ''));
      continue;
    }
    const bulletMatch = /^[-•]\s+(.+)$/.exec(line);
    if (bulletMatch) {
      flushPara();
      flushQuote();
      if (listType && listType !== 'ul') flushList();
      listType = 'ul';
      listItems.push(bulletMatch[1]);
      continue;
    }
    const numMatch = /^(?:\((\d+)\)|(\d+)\.)\s+(.+)$/.exec(line);
    if (numMatch) {
      flushPara();
      flushQuote();
      if (listType && listType !== 'ol') flushList();
      listType = 'ol';
      listItems.push(numMatch[3]);
      continue;
    }
    flushList();
    flushQuote();
    paraLines.push(line);
  }
  flushPara();
  flushList();
  flushQuote();

  return blocks.join('');
}

export function renderInlineRichTextToSafeHtml(rawText: string): string {
  return renderInlineMathAndMarks(String(rawText ?? '').trim());
}

/**
 * Strips all RichText, micro-math, and structured shorthand markers for
 * JSON-LD, meta descriptions, search indexing, stem_hash, and screen readers.
 */
export function toPlainReadableText(input: string): string {
  let s = String(input ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  // [[COMPARE: P=... | Q=...]]
  s = s.replace(/\[\[\s*COMPARE\s*:\s*([^\]]+)\]\]/gi, (_m, inner: string) => {
    const parts = inner.split('|').map(p => p.trim()).filter(Boolean);
    return parts.join(' dibandingkan ');
  });

  // [[VITALS: TD=... | N=...]]
  s = s.replace(/\[\[\s*VITALS\s*:\s*([^\]]+)\]\]/gi, (_m, inner: string) => {
    return inner.split('|').map(p => p.trim()).filter(Boolean).join(', ');
  });

  // Pipe tables -> readable summary
  s = s.replace(/^\|(.+)\|\s*$/gm, (_m, inner: string) => {
    if (/^[\s|:-]+$/.test(inner)) return '';
    return inner.split('|').map(c => c.trim()).filter(Boolean).join(', ');
  });

  // Fractions & sqrt
  s = s.replace(/\{\{\s*frac\s*:\s*([^/{}]+?)\s*\/\s*([^{}]+?)\s*\}\}/gi, '$1/$2');
  s = s.replace(/\$\s*\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}\s*\$/g, '$1/$2');
  s = s.replace(/\{\{\s*sqrt\s*:\s*([^{}]+?)\s*\}\}/gi, 'akar $1');
  s = s.replace(/\$\s*\\sqrt\s*\{([^{}]+)\}\s*\$/g, 'akar $1');

  // Braced sup/sub
  s = s.replace(/\^\{([^{}]+)\}/g, '^$1');
  s = s.replace(/_\{([^{}]+)\}/g, '$1');
  // Chemical subscripts like SpO_2 -> SpO2, H_2O -> H2O (leave snake_case like skd_cpns intact)
  s = s.replace(/\b([A-Za-z]{1,6})_(\d{1,3})([A-Za-z0-9]*)/g, '$1$2$3');

  // Markdown marks
  s = s.replace(/\*\*([^*]+)\*\*/g, '$1');
  s = s.replace(/__([^_]+)__/g, '$1');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1$2');
  s = s.replace(/^>\s+/gm, '');

  // Residual bracketed markers stripped safely
  s = s.replace(/\[\[|\]\]|\{\{|\}\}/g, '');

  return s.replace(/\s+/g, ' ').trim();
}

export function parseStructuredBlockShorthand(raw: string): RichStructuredBlock | null {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;

  // JSON format (skip [[COMPARE:...]] / [[VITALS:...]] shorthands!)
  if (trimmed.startsWith('{') || (trimmed.startsWith('[') && !trimmed.startsWith('[['))) {
    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown> | unknown[];
      if (Array.isArray(parsed)) {
        const items: RichVitalItem[] = parsed
          .map(it => it as Record<string, unknown>)
          .filter(it => it && typeof it.label === 'string' && it.value !== undefined)
          .map(it => {
            const flag: RichVitalItem['flag'] =
              it.flag === 'high' || it.flag === 'low' || it.flag === 'normal'
                ? it.flag
                : undefined;
            return {
              label: String(it.label).trim(),
              value: String(it.value).trim(),
              ...(it.unit ? { unit: String(it.unit).trim() } : {}),
              ...(flag ? { flag } : {})
            };
          });
        if (items.length > 0) return { kind: 'vitals', items };
      } else if (parsed && typeof parsed === 'object') {
        const kind = String(parsed.kind || '').toLowerCase();
        if (Array.isArray(parsed.headers) && Array.isArray(parsed.rows)) {
          return {
            kind: 'table',
            ...(parsed.caption ? { caption: String(parsed.caption).trim() } : {}),
            headers: parsed.headers.map(h => String(h ?? '').trim()),
            rows: (parsed.rows as unknown[]).map(r =>
              Array.isArray(r) ? r.map(c => String(c ?? '').trim()) : [String(r ?? '').trim()]
            )
          };
        }
        if (
          kind === 'compare_pq' ||
          (parsed.pValue !== undefined && parsed.qValue !== undefined)
        ) {
          return {
            kind: 'compare_pq',
            ...(parsed.pTitle ? { pTitle: String(parsed.pTitle).trim() } : {}),
            pValue: String(parsed.pValue ?? '').trim(),
            ...(parsed.qTitle ? { qTitle: String(parsed.qTitle).trim() } : {}),
            qValue: String(parsed.qValue ?? '').trim(),
            ...(parsed.note ? { note: String(parsed.note).trim() } : {})
          };
        }
        if (kind === 'vitals' && Array.isArray(parsed.items)) {
          const items: RichVitalItem[] = (parsed.items as Array<Record<string, unknown>>)
            .filter(it => it && it.label !== undefined && it.value !== undefined)
            .map(it => {
              const flag: RichVitalItem['flag'] =
                it.flag === 'high' || it.flag === 'low' || it.flag === 'normal'
                  ? it.flag
                  : undefined;
              return {
                label: String(it.label).trim(),
                value: String(it.value).trim(),
                ...(it.unit ? { unit: String(it.unit).trim() } : {}),
                ...(flag ? { flag } : {})
              };
            });
          if (items.length > 0) {
            return {
              kind: 'vitals',
              ...(parsed.caption ? { caption: String(parsed.caption).trim() } : {}),
              items
            };
          }
        }
      }
    } catch {
      return null;
    }
  }

  // [[COMPARE: P=... | Q=... | note=...]]
  const cmpMatch = /^\[\[\s*COMPARE\s*:\s*([^\]]+)\]\]$/i.exec(trimmed);
  if (cmpMatch) {
    const parts = cmpMatch[1].split('|').map(p => p.trim()).filter(Boolean);
    let pTitle = 'Kuantitas P';
    let pValue = '';
    let qTitle = 'Kuantitas Q';
    let qValue = '';
    let note = '';
    for (const part of parts) {
      const eq = part.indexOf('=');
      if (eq === -1) continue;
      const k = part.slice(0, eq).trim();
      const v = part.slice(eq + 1).trim();
      if (/^p$/i.test(k)) pValue = v;
      else if (/^q$/i.test(k)) qValue = v;
      else if (/^ptitle$/i.test(k)) pTitle = v;
      else if (/^qtitle$/i.test(k)) qTitle = v;
      else if (/^note|catatan$/i.test(k)) note = v;
      else if (!pValue) {
        pTitle = k;
        pValue = v;
      } else if (!qValue) {
        qTitle = k;
        qValue = v;
      }
    }
    if (pValue && qValue) {
      return { kind: 'compare_pq', pTitle, pValue, qTitle, qValue, ...(note ? { note } : {}) };
    }
  }

  // [[VITALS: TD=150/90 mmHg | N=112x/m | S=38.2 C | RR=24x/m | SpO2=94%]]
  const vitMatch = /^\[\[\s*VITALS\s*:\s*([^\]]+)\]\]$/i.exec(trimmed);
  if (vitMatch) {
    const parts = vitMatch[1].split('|').map(p => p.trim()).filter(Boolean);
    const items: RichVitalItem[] = [];
    for (const part of parts) {
      const eq = part.indexOf('=');
      if (eq === -1) continue;
      const label = part.slice(0, eq).trim();
      let rawVal = part.slice(eq + 1).trim();
      let flag: RichVitalItem['flag'];
      if (/\(\s*(high|tinggi|↑)\s*\)|\*high$/i.test(rawVal)) {
        flag = 'high';
        rawVal = rawVal.replace(/\(\s*(high|tinggi|↑)\s*\)|\*high$/i, '').trim();
      } else if (/\(\s*(low|rendah|↓)\s*\)|\*low$/i.test(rawVal)) {
        flag = 'low';
        rawVal = rawVal.replace(/\(\s*(low|rendah|↓)\s*\)|\*low$/i, '').trim();
      } else {
        flag = inferVitalFlag(label, rawVal);
      }
      if (label && rawVal) items.push({ label, value: rawVal, ...(flag ? { flag } : {}) });
    }
    if (items.length > 0) return { kind: 'vitals', items };
  }

  // Markdown pipe table
  const lines = trimmed.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length >= 2 && lines.every(l => l.startsWith('|') && l.endsWith('|'))) {
    const parseRow = (l: string) =>
      l
        .slice(1, -1)
        .split('|')
        .map(c => c.trim());
    const headers = parseRow(lines[0]);
    const bodyStart = /^[\s|:-]+$/.test(lines[1]) ? 2 : 1;
    const rows = lines.slice(bodyStart).map(parseRow);
    if (headers.length >= 2 && rows.length >= 1) {
      return { kind: 'table', headers, rows };
    }
  }

  return null;
}

function inferVitalFlag(label: string, val: string): RichVitalItem['flag'] {
  const lbl = label.toLowerCase();
  const numMatch = /(\d+(?:[.,]\d+)?)/.exec(val);
  if (!numMatch) return undefined;
  const num = Number(numMatch[1].replace(',', '.'));
  if (!Number.isFinite(num)) return undefined;
  if (lbl === 'td' || lbl.includes('tekanan darah')) {
    const bp = /(\d{2,3})\s*\/\s*(\d{2,3})/.exec(val);
    if (!bp) return undefined;
    const sys = Number(bp[1]);
    const dia = Number(bp[2]);
    if (sys >= 140 || dia >= 90) return 'high';
    if (sys < 90 || dia < 60) return 'low';
    return 'normal';
  }
  if (lbl === 'n' || lbl.includes('nadi') || lbl === 'hr') {
    if (num > 100) return 'high';
    if (num < 60) return 'low';
    return 'normal';
  }
  if (lbl === 'rr' || lbl.includes('napas') || lbl.includes('pernapasan')) {
    if (num > 20) return 'high';
    if (num < 12) return 'low';
    return 'normal';
  }
  if (lbl === 's' || lbl.includes('suhu') || lbl === 't') {
    if (num >= 37.5) return 'high';
    if (num < 36) return 'low';
    return 'normal';
  }
  if (lbl.includes('spo2') || lbl.includes('spo_2')) {
    if (num < 95) return 'low';
    return 'normal';
  }
  return undefined;
}

/**
 * Auto-detect shorthand structured blocks (Markdown pipe-table, [[COMPARE:...]], [[VITALS:...]])
 * embedded directly inside a stem/question cell.
 */
export function parseAutoStructuredStem(
  rawStem: string,
  explicitBlock?: RichStructuredBlock | null
): { cleanStem: string; detectedBlock: RichStructuredBlock | null } {
  const healed = healQuestionTypography(rawStem);
  if (explicitBlock) {
    return { cleanStem: healed, detectedBlock: explicitBlock };
  }

  // 1. [[COMPARE: ...]]
  const cmpRe = /\[\[\s*COMPARE\s*:[^\]]+\]\]/i;
  const cmpHit = cmpRe.exec(healed);
  if (cmpHit) {
    const parsed = parseStructuredBlockShorthand(cmpHit[0]);
    if (parsed) {
      return {
        cleanStem: healed.replace(cmpHit[0], '').replace(/\n{3,}/g, '\n\n').trim(),
        detectedBlock: parsed
      };
    }
  }

  // 2. [[VITALS: ...]]
  const vitRe = /\[\[\s*VITALS\s*:[^\]]+\]\]/i;
  const vitHit = vitRe.exec(healed);
  if (vitHit) {
    const parsed = parseStructuredBlockShorthand(vitHit[0]);
    if (parsed) {
      return {
        cleanStem: healed.replace(vitHit[0], '').replace(/\n{3,}/g, '\n\n').trim(),
        detectedBlock: parsed
      };
    }
  }

  // 3. Embedded Markdown pipe table (>= 2 consecutive |...| lines)
  const lines = healed.split('\n');
  let start = -1;
  let end = -1;
  for (let i = 0; i < lines.length; i += 1) {
    const t = lines[i].trim();
    if (t.startsWith('|') && t.endsWith('|') && t.split('|').length >= 3) {
      if (start === -1) start = i;
      end = i;
    } else if (start !== -1) {
      break;
    }
  }
  if (start !== -1 && end - start >= 1) {
    const tableStr = lines.slice(start, end + 1).join('\n');
    const parsed = parseStructuredBlockShorthand(tableStr);
    if (parsed) {
      const remaining = [...lines.slice(0, start), ...lines.slice(end + 1)]
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      return { cleanStem: remaining, detectedBlock: parsed };
    }
  }

  return { cleanStem: healed, detectedBlock: null };
}

/* ============================================================================
 * PURE-SVG DECLARATIVE VISUAL & FIGURAL ENGINE (ZERO DOM / ZERO PACKAGES)
 * ========================================================================== */

const POS_COORDS: Record<RichPosCode, [number, number]> = {
  tl: [28, 28],
  tc: [50, 28],
  tr: [72, 28],
  ml: [28, 50],
  mc: [50, 50],
  mr: [72, 50],
  bl: [28, 72],
  bc: [50, 72],
  br: [72, 72]
};

function mapDotPos(pos?: FiguralDotPosition | RichPosCode): [number, number] {
  if (!pos) return [50, 50];
  switch (pos) {
    case 'tl': return [26, 26];
    case 'top':
    case 'tc': return [50, 22];
    case 'tr': return [74, 26];
    case 'left':
    case 'ml': return [22, 50];
    case 'center':
    case 'mc': return [50, 50];
    case 'right':
    case 'mr': return [78, 50];
    case 'bl': return [26, 74];
    case 'bottom':
    case 'bc': return [50, 78];
    case 'br': return [74, 74];
    default: return [50, 50];
  }
}

function polygonPoints(cx: number, cy: number, r: number, sides: number, offsetDeg = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i += 1) {
    const a = ((offsetDeg + (360 / sides) * i) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function starPoints(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = ((-90 + 36 * i) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function renderSingleShapeSvg(
  shape: RichShapeKind,
  cx: number,
  cy: number,
  r: number,
  fill: RichFillKind,
  rotation: number,
  color: string,
  patId: string
): string {
  if (!shape || shape === 'none') return '';
  const isHalf =
    fill === 'half-left' || fill === 'half-right' || fill === 'half-top' || fill === 'half-bottom';
  const baseFill =
    fill === 'solid'
      ? color
      : fill === 'striped'
        ? `url(#${patId})`
        : RICH_PALETTE.white;
  const rot = Number.isFinite(rotation) && rotation !== 0 ? ` transform="rotate(${rotation} ${cx} ${cy})"` : '';

  let prim = '';
  let halfOverlay = '';

  switch (shape) {
    case 'circle':
      prim = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${baseFill}" stroke="${color}" stroke-width="2.4" />`;
      if (isHalf) {
        const d =
          fill === 'half-left'
            ? `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`
            : fill === 'half-right'
              ? `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`
              : fill === 'half-top'
                ? `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`
                : `M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy} Z`;
        halfOverlay = `<path d="${d}" fill="${color}" />`;
      }
      break;
    case 'square':
      prim = `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" rx="3" fill="${baseFill}" stroke="${color}" stroke-width="2.4" />`;
      if (isHalf) {
        halfOverlay =
          fill === 'half-left'
            ? `<rect x="${cx - r}" y="${cy - r}" width="${r}" height="${r * 2}" fill="${color}" />`
            : fill === 'half-right'
              ? `<rect x="${cx}" y="${cy - r}" width="${r}" height="${r * 2}" fill="${color}" />`
              : fill === 'half-top'
                ? `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r}" fill="${color}" />`
                : `<rect x="${cx - r}" y="${cy}" width="${r * 2}" height="${r}" fill="${color}" />`;
      }
      break;
    case 'triangle':
      prim = `<polygon points="${polygonPoints(cx, cy + 2, r * 1.05, 3, -90)}" fill="${baseFill}" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" />`;
      break;
    case 'diamond':
      prim = `<polygon points="${polygonPoints(cx, cy, r * 1.08, 4, -90)}" fill="${baseFill}" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" />`;
      break;
    case 'pentagon':
      prim = `<polygon points="${polygonPoints(cx, cy + 1, r * 1.04, 5, -90)}" fill="${baseFill}" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" />`;
      break;
    case 'hexagon':
      prim = `<polygon points="${polygonPoints(cx, cy, r * 1.04, 6, 0)}" fill="${baseFill}" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" />`;
      break;
    case 'star':
      prim = `<polygon points="${starPoints(cx, cy, r * 1.05, r * 0.45)}" fill="${baseFill}" stroke="${color}" stroke-width="2.1" stroke-linejoin="round" />`;
      break;
    case 'cross': {
      const w = r * 0.36;
      const d = `M ${cx - w} ${cy - r} H ${cx + w} V ${cy - w} H ${cx + r} V ${cy + w} H ${cx + w} V ${cy + r} H ${cx - w} V ${cy + w} H ${cx - r} V ${cy - w} H ${cx - w} Z`;
      prim = `<path d="${d}" fill="${baseFill}" stroke="${color}" stroke-width="2.1" stroke-linejoin="round" />`;
      break;
    }
    case 'arrow':
      prim = `<g><line x1="${cx}" y1="${cy + r * 0.85}" x2="${cx}" y2="${cy - r * 0.72}" stroke="${color}" stroke-width="3.2" stroke-linecap="round" /><polygon points="${cx},${cy - r} ${cx - r * 0.48},${cy - r * 0.25} ${cx + r * 0.48},${cy - r * 0.25}" fill="${color}" /></g>`;
      break;
    case 'line':
      prim = `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${color}" stroke-width="3" stroke-linecap="round" />`;
      break;
    case 'arc':
      prim = `<path d="M ${cx - r} ${cy + r * 0.25} A ${r} ${r} 0 0 1 ${cx + r} ${cy + r * 0.25}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" />`;
      break;
    case 'dot':
      prim = `<circle cx="${cx}" cy="${cy}" r="${Math.max(4, r * 0.42)}" fill="${fill === 'none' ? RICH_PALETTE.white : color}" stroke="${color}" stroke-width="2.2" />`;
      break;
    case 'sector':
      prim = `<path d="M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="${fill === 'none' ? RICH_PALETTE.white : color}" stroke="${color}" stroke-width="2.2" />`;
      break;
    default:
      return '';
  }

  return `<g${rot}>${prim}${halfOverlay}</g>`;
}

export function renderRichTileInnerSvg(
  tile: RichExtendedTileSpec,
  patId = 'rc-stripe'
): string {
  if (!tile) return '';
  if (tile.isUnknown) {
    return (
      `<rect x="6" y="6" width="88" height="88" rx="10" fill="#FEF3C7" stroke="${RICH_PALETTE.gold}" stroke-width="2.5" stroke-dasharray="6 4" />` +
      `<text x="50" y="61" text-anchor="middle" font-size="38" font-weight="800" fill="${RICH_PALETTE.gold}">?</text>`
    );
  }

  const parts: string[] = [
    `<rect x="4" y="4" width="92" height="92" rx="10" fill="${RICH_PALETTE.white}" stroke="${RICH_PALETTE.slateLight}" stroke-width="2" />`
  ];
  const color = tile.color && /^#[0-9a-fA-F]{3,6}$/.test(tile.color) ? tile.color : RICH_PALETTE.navy;

  // Support multi-shape composition
  if (Array.isArray(tile.shapes) && tile.shapes.length > 0) {
    for (const s of tile.shapes) {
      const [px, py] = s.pos ? POS_COORDS[s.pos] || [50, 50] : [50, 50];
      const sc = Number.isFinite(s.scale) ? Math.max(0.2, Math.min(1.3, Number(s.scale))) : 0.72;
      parts.push(
        renderSingleShapeSvg(
          s.shape,
          px,
          py,
          28 * sc,
          s.fill || 'none',
          Number(s.rotation || 0),
          s.color && /^#[0-9a-fA-F]{3,6}$/.test(s.color) ? s.color : color,
          patId
        )
      );
    }
    return parts.join('');
  }

  // Lines layer (legacy compat)
  if (tile.lines) {
    const lColor = RICH_PALETTE.slate;
    if (tile.lines === 'h' || tile.lines === 'plus') {
      parts.push(`<line x1="12" y1="50" x2="88" y2="50" stroke="${lColor}" stroke-width="1.8" stroke-dasharray="4 3" />`);
    }
    if (tile.lines === 'v' || tile.lines === 'plus') {
      parts.push(`<line x1="50" y1="12" x2="50" y2="88" stroke="${lColor}" stroke-width="1.8" stroke-dasharray="4 3" />`);
    }
    if (tile.lines === 'diag1' || tile.lines === 'x') {
      parts.push(`<line x1="14" y1="14" x2="86" y2="86" stroke="${lColor}" stroke-width="1.8" stroke-dasharray="4 3" />`);
    }
    if (tile.lines === 'diag2' || tile.lines === 'x') {
      parts.push(`<line x1="86" y1="14" x2="14" y2="86" stroke="${lColor}" stroke-width="1.8" stroke-dasharray="4 3" />`);
    }
  }

  // Primary outer shape (accepts both extended `shape` and legacy `outer`)
  const mainShape = (tile.shape || tile.outer || 'none') as RichShapeKind;
  const mainFill = (tile.fill || tile.outerFill || 'none') as RichFillKind;
  const mainRot = Number(tile.rotation ?? tile.outerRotate ?? 0);
  const scale = Number.isFinite(tile.scale) ? Math.max(0.25, Math.min(1.25, Number(tile.scale))) : 1;
  const [cx, cy] = tile.pos ? POS_COORDS[tile.pos] || [50, 50] : [50, 50];
  const baseRadius = 29 * scale;

  const content: string[] = [];
  if (mainShape !== 'none') {
    const count = Math.max(1, Math.min(6, Math.floor(Number(tile.count || 1))));
    if (count === 1) {
      content.push(renderSingleShapeSvg(mainShape, cx, cy, baseRadius, mainFill, mainRot, color, patId));
    } else {
      const cols = count <= 3 ? count : 3;
      const rows = Math.ceil(count / cols);
      const cellR = count <= 2 ? 15 * scale : 11 * scale;
      for (let i = 0; i < count; i += 1) {
        const rIdx = Math.floor(i / cols);
        const cIdx = i % cols;
        const xOff = (cIdx - (cols - 1) / 2) * (cellR * 2.35);
        const yOff = (rIdx - (rows - 1) / 2) * (cellR * 2.35);
        content.push(
          renderSingleShapeSvg(mainShape, 50 + xOff, 50 + yOff, cellR, mainFill, mainRot, color, patId)
        );
      }
    }
  }

  // Inner shape (extended `inner` or legacy `innerShape`)
  const innerKind = tile.inner || tile.innerShape;
  if (innerKind && innerKind !== 'bars') {
    const innerFill: RichFillKind = tile.innerFill === 'solid' ? 'solid' : 'none';
    const ic = Math.max(1, Math.min(5, Math.floor(Number(tile.innerCount || 1))));
    if (ic === 1) {
      content.push(renderSingleShapeSvg(innerKind as RichShapeKind, 50, 50, 12, innerFill, 0, RICH_PALETTE.royal, patId));
    } else {
      for (let i = 0; i < ic; i += 1) {
        const xOff = (i - (ic - 1) / 2) * 14;
        content.push(renderSingleShapeSvg(innerKind as RichShapeKind, 50 + xOff, 50, 5.2, innerFill, 0, RICH_PALETTE.royal, patId));
      }
    }
  } else if (tile.innerShape === 'bars') {
    const ic = Math.max(1, Math.min(5, Math.floor(Number(tile.innerCount || 3))));
    for (let i = 0; i < ic; i += 1) {
      const xOff = 50 + (i - (ic - 1) / 2) * 10;
      content.push(`<line x1="${xOff}" y1="36" x2="${xOff}" y2="64" stroke="${RICH_PALETTE.royal}" stroke-width="3" stroke-linecap="round" />`);
    }
  }

  // Arrow overlay
  if (typeof tile.arrowAngle === 'number' && Number.isFinite(tile.arrowAngle)) {
    const arrowColor = RICH_PALETTE.royal;
    content.push(
      `<g transform="rotate(${tile.arrowAngle} 50 50)">` +
        `<line x1="50" y1="74" x2="50" y2="28" stroke="${arrowColor}" stroke-width="3.6" stroke-linecap="round" />` +
        `<polygon points="50,20 40,36 60,36" fill="${arrowColor}" />` +
        `</g>`
    );
  }

  // Dots overlay
  if (tile.dotPos) {
    const [dx, dy] = mapDotPos(tile.dotPos);
    content.push(
      `<circle cx="${dx}" cy="${dy}" r="6.5" fill="${tile.dotFill === 'hollow' ? RICH_PALETTE.white : RICH_PALETTE.gold}" stroke="${RICH_PALETTE.navy}" stroke-width="2" />`
    );
  }
  if (tile.dot2Pos) {
    const [dx, dy] = mapDotPos(tile.dot2Pos);
    content.push(
      `<circle cx="${dx}" cy="${dy}" r="5.5" fill="${tile.dot2Fill === 'hollow' ? RICH_PALETTE.white : RICH_PALETTE.royal}" stroke="${RICH_PALETTE.navy}" stroke-width="2" />`
    );
  }

  if (tile.label) {
    content.push(
      `<text x="50" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="${RICH_PALETTE.slate}">${escapeHtmlStrict(tile.label.slice(0, 8))}</text>`
    );
  }

  if (tile.flipX) {
    parts.push(`<g transform="translate(100 0) scale(-1 1)">${content.join('')}</g>`);
  } else {
    parts.push(content.join(''));
  }

  return parts.join('');
}

function stripeDefs(patId: string): string {
  return (
    `<defs><pattern id="${patId}" width="8" height="8" patternUnits="userSpaceOnUse" transform="rotate(45)">` +
    `<rect width="8" height="8" fill="${RICH_PALETTE.white}" />` +
    `<line x1="0" y1="0" x2="0" y2="8" stroke="${RICH_PALETTE.royal}" stroke-width="3" />` +
    `</pattern></defs>`
  );
}

export function renderRichTileSvg(
  tile: RichExtendedTileSpec,
  alt = 'Diagram opsi figural',
  sizePx = 76
): string {
  const patId = `rcp-${Math.abs(hashString(JSON.stringify(tile))).toString(36)}`;
  const safeAlt = escapeHtmlStrict(alt);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${sizePx}" height="${sizePx}" role="img" aria-label="${safeAlt}" class="rich-tile-svg">` +
    `<title>${safeAlt}</title>` +
    stripeDefs(patId) +
    renderRichTileInnerSvg(tile, patId) +
    `</svg>`
  );
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h | 0;
}

function renderMatrix3x3Svg(payload: Record<string, unknown>, alt: string): string {
  const cells = Array.isArray(payload.cells) ? (payload.cells as RichExtendedTileSpec[]) : [];
  const caption = typeof payload.caption === 'string' ? payload.caption.trim() : '';
  const safeAlt = escapeHtmlStrict(alt || caption || 'Matriks figural 3 kali 3');
  const patId = `rcm-${Math.abs(hashString(JSON.stringify(cells))).toString(36)}`;
  const gridCells: string[] = [];
  for (let i = 0; i < 9; i += 1) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const tx = 14 + col * 108;
    const ty = 14 + row * 108;
    const tile = cells[i] || (i === 8 ? { isUnknown: true } : {});
    gridCells.push(`<g transform="translate(${tx} ${ty})">${renderRichTileInnerSvg(tile, patId)}</g>`);
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 344 344" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-matrix">` +
    `<title>${safeAlt}</title><desc>${escapeHtmlStrict(caption || 'Pola penalaran matriks 3 baris dan 3 kolom dengan sel terakhir tanda tanya.')}</desc>` +
    stripeDefs(patId) +
    `<rect x="2" y="2" width="340" height="340" rx="14" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="2" />` +
    gridCells.join('') +
    `</svg>`
  );
}

function renderFiguralSeriesSvg(payload: Record<string, unknown>, alt: string): string {
  const tiles = Array.isArray(payload.tiles) ? (payload.tiles as RichExtendedTileSpec[]) : [];
  const caption = typeof payload.caption === 'string' ? payload.caption.trim() : '';
  const list = tiles.length > 0 ? tiles : [{ isUnknown: true }];
  const patId = `rcs-${Math.abs(hashString(JSON.stringify(list))).toString(36)}`;
  const step = 118;
  const w = Math.max(120, list.length * step + 12);
  const safeAlt = escapeHtmlStrict(alt || caption || 'Deret gambar figural');
  const inner = list
    .map((tile, i) => {
      const tx = 12 + i * step;
      const arrow =
        i < list.length - 1
          ? `<text x="${tx + 109}" y="68" text-anchor="middle" font-size="20" font-weight="800" fill="${RICH_PALETTE.slate}">→</text>`
          : '';
      return `<g transform="translate(${tx} 12)">${renderRichTileInnerSvg(tile, patId)}</g>${arrow}`;
    })
    .join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 124" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-series">` +
    `<title>${safeAlt}</title><desc>${escapeHtmlStrict(caption || 'Urutan deret pola gambar figural dari kiri ke kanan.')}</desc>` +
    stripeDefs(patId) +
    `<rect x="1" y="1" width="${w - 2}" height="122" rx="12" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="1.5" />` +
    inner +
    `</svg>`
  );
}

function renderFiguralAnalogySvg(payload: Record<string, unknown>, alt: string): string {
  const a = (payload.a || {}) as RichExtendedTileSpec;
  const b = (payload.b || {}) as RichExtendedTileSpec;
  const c = (payload.c || {}) as RichExtendedTileSpec;
  const caption = typeof payload.caption === 'string' ? payload.caption.trim() : '';
  const patId = `rca-${Math.abs(hashString(JSON.stringify([a, b, c]))).toString(36)}`;
  const safeAlt = escapeHtmlStrict(alt || caption || 'Analogi figural A berbanding B sama dengan C berbanding tanda tanya');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 510 124" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-analogy">` +
    `<title>${safeAlt}</title><desc>${escapeHtmlStrict(caption || 'Analogi pasangan gambar figural.')}</desc>` +
    stripeDefs(patId) +
    `<rect x="1" y="1" width="508" height="122" rx="12" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="1.5" />` +
    `<g transform="translate(12 12)">${renderRichTileInnerSvg(a, patId)}</g>` +
    `<text x="126" y="69" text-anchor="middle" font-size="22" font-weight="800" fill="${RICH_PALETTE.royal}">:</text>` +
    `<g transform="translate(140 12)">${renderRichTileInnerSvg(b, patId)}</g>` +
    `<text x="255" y="69" text-anchor="middle" font-size="22" font-weight="800" fill="${RICH_PALETTE.gold}">::</text>` +
    `<g transform="translate(270 12)">${renderRichTileInnerSvg(c, patId)}</g>` +
    `<text x="384" y="69" text-anchor="middle" font-size="22" font-weight="800" fill="${RICH_PALETTE.royal}">:</text>` +
    `<g transform="translate(398 12)">${renderRichTileInnerSvg({ isUnknown: true }, patId)}</g>` +
    `</svg>`
  );
}

function renderChartBarSvg(payload: RichChartPayload, alt: string): string {
  const data = Array.isArray(payload.data) ? payload.data : [];
  if (!data.length) return '';
  const unit = payload.unit ? ` ${payload.unit}` : '';
  const maxVal = Math.max(1, ...data.map(d => Math.abs(Number(d.value || 0))));
  const w = 520;
  const h = 264;
  const padL = 52;
  const padR = 20;
  const padT = 58;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const barSlot = plotW / data.length;
  const barW = Math.min(54, Math.max(22, barSlot * 0.58));
  const palette = [RICH_PALETTE.royal, RICH_PALETTE.navy, RICH_PALETTE.gold, RICH_PALETTE.slate];

  const grid = [0, 0.25, 0.5, 0.75, 1]
    .map(frac => {
      const y = padT + plotH * (1 - frac);
      const val = Math.round(maxVal * frac);
      return (
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1" />` +
        `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${RICH_PALETTE.slate}">${val}</text>`
      );
    })
    .join('');

  const bars = data
    .map((d, i) => {
      const v = Number(d.value || 0);
      const bh = Math.max(2, (Math.max(0, v) / maxVal) * plotH);
      const x = padL + i * barSlot + (barSlot - barW) / 2;
      const y = padT + plotH - bh;
      const fill = d.color && /^#[0-9a-fA-F]{3,6}$/.test(d.color) ? d.color : palette[i % palette.length];
      return (
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${fill}" />` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(String(v))}</text>` +
        `<text x="${(x + barW / 2).toFixed(1)}" y="${padT + plotH + 18}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(String(d.label).slice(0, 14))}</text>`
      );
    })
    .join('');

  const summaryDesc = data.map(d => `${d.label}: ${d.value}${unit}`).join(', ');
  const safeAlt = escapeHtmlStrict(alt || payload.title || 'Grafik batang data');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-chart">` +
    `<title>${safeAlt}</title><desc>${escapeHtmlStrict(summaryDesc)}</desc>` +
    `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="1.5" />` +
    (payload.title
      ? `<text x="${w / 2}" y="24" text-anchor="middle" font-size="13.5" font-weight="800" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(payload.title)}${unit ? ` (${escapeHtmlStrict(payload.unit!)})` : ''}</text>`
      : '') +
    grid +
    `<line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="${RICH_PALETTE.navy}" stroke-width="1.8" />` +
    bars +
    `</svg>`
  );
}

function renderChartLineSvg(payload: RichChartPayload, alt: string): string {
  const data = Array.isArray(payload.data) ? payload.data : [];
  if (!data.length) return '';
  const w = 520;
  const h = 264;
  const padL = 52;
  const padR = 26;
  const padT = 58;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxVal = Math.max(1, ...data.map(d => Number(d.value || 0)));
  const minVal = Math.min(0, ...data.map(d => Number(d.value || 0)));
  const span = Math.max(1, maxVal - minVal);
  const stepX = data.length > 1 ? plotW / (data.length - 1) : 0;

  const grid = [0, 0.25, 0.5, 0.75, 1]
    .map(frac => {
      const y = padT + plotH * (1 - frac);
      const val = Math.round(minVal + span * frac);
      return (
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1" />` +
        `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${RICH_PALETTE.slate}">${val}</text>`
      );
    })
    .join('');

  const pts = data.map((d, i) => {
    const x = padL + (data.length > 1 ? i * stepX : plotW / 2);
    const y = padT + plotH - ((Number(d.value || 0) - minVal) / span) * plotH;
    return { x, y, d };
  });
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const dots = pts
    .map(
      p =>
        `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.8" fill="${RICH_PALETTE.gold}" stroke="${RICH_PALETTE.navy}" stroke-width="2" />` +
        `<text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(String(p.d.value))}</text>` +
        `<text x="${p.x.toFixed(1)}" y="${padT + plotH + 18}" text-anchor="middle" font-size="11" font-weight="600" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(String(p.d.label).slice(0, 12))}</text>`
    )
    .join('');
  const safeAlt = escapeHtmlStrict(alt || payload.title || 'Grafik garis data');
  const desc = data.map(d => `${d.label}: ${d.value}`).join(', ');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-chart">` +
    `<title>${safeAlt}</title><desc>${escapeHtmlStrict(desc)}</desc>` +
    `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="1.5" />` +
    (payload.title
      ? `<text x="${w / 2}" y="24" text-anchor="middle" font-size="13.5" font-weight="800" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(payload.title)}</text>`
      : '') +
    grid +
    `<line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="${RICH_PALETTE.navy}" stroke-width="1.8" />` +
    `<path d="${linePath}" fill="none" stroke="${RICH_PALETTE.royal}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />` +
    dots +
    `</svg>`
  );
}

function renderChartPieSvg(payload: RichChartPayload, alt: string): string {
  const data = Array.isArray(payload.data) ? payload.data.filter(d => Number(d.value) > 0) : [];
  if (!data.length) return '';
  const total = data.reduce((s, d) => s + Number(d.value || 0), 0);
  const cx = 140;
  const cy = 128;
  const r = 80;
  const palette = [RICH_PALETTE.navy, RICH_PALETTE.royal, RICH_PALETTE.gold, RICH_PALETTE.slate, '#334155', '#0EA5E9'];
  let angle = -Math.PI / 2;

  const slices = data
    .map((d, i) => {
      const frac = Number(d.value || 0) / total;
      const sweep = frac * Math.PI * 2;
      const fill = d.color && /^#[0-9a-fA-F]{3,6}$/.test(d.color) ? d.color : palette[i % palette.length];
      if (data.length === 1) {
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="2" />`;
      }
      const x1 = cx + r * Math.cos(angle);
      const y1 = cy + r * Math.sin(angle);
      angle += sweep;
      const x2 = cx + r * Math.cos(angle);
      const y2 = cy + r * Math.sin(angle);
      const large = sweep > Math.PI ? 1 : 0;
      return `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${fill}" stroke="#fff" stroke-width="2" />`;
    })
    .join('');

  const legend = data
    .map((d, i) => {
      const pct = ((Number(d.value || 0) / total) * 100).toFixed(1);
      const fill = d.color && /^#[0-9a-fA-F]{3,6}$/.test(d.color) ? d.color : palette[i % palette.length];
      const ly = 58 + i * 26;
      return (
        `<rect x="260" y="${ly - 11}" width="14" height="14" rx="3" fill="${fill}" />` +
        `<text x="282" y="${ly}" font-size="12" font-weight="600" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(String(d.label).slice(0, 18))}: ${d.value} (${pct}%)</text>`
      );
    })
    .join('');

  const safeAlt = escapeHtmlStrict(alt || payload.title || 'Diagram lingkaran data');
  const desc = data.map(d => `${d.label} ${d.value}`).join(', ');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 490 232" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-chart">` +
    `<title>${safeAlt}</title><desc>${escapeHtmlStrict(desc)}</desc>` +
    `<rect x="1" y="1" width="488" height="230" rx="12" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="1.5" />` +
    (payload.title
      ? `<text x="245" y="26" text-anchor="middle" font-size="13.5" font-weight="800" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(payload.title)}</text>`
      : '') +
    slices +
    legend +
    `</svg>`
  );
}

function renderVennSvg(payload: RichVennPayload, alt: string): string {
  const sets = Array.isArray(payload.sets) ? payload.sets.slice(0, 3) : [];
  if (sets.length < 2) return '';
  const safeAlt = escapeHtmlStrict(alt || payload.title || 'Diagram Venn');
  if (sets.length === 2) {
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 220" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-venn">` +
      `<title>${safeAlt}</title><desc>${escapeHtmlStrict(sets.map(s => s.label).join(' dan '))}</desc>` +
      `<rect x="1" y="1" width="418" height="218" rx="12" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="1.5" />` +
      `<circle cx="165" cy="118" r="74" fill="${RICH_PALETTE.royal}" fill-opacity="0.16" stroke="${RICH_PALETTE.royal}" stroke-width="2.5" />` +
      `<circle cx="255" cy="118" r="74" fill="${RICH_PALETTE.gold}" fill-opacity="0.18" stroke="${RICH_PALETTE.gold}" stroke-width="2.5" />` +
      `<text x="128" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(sets[0].label)}</text>` +
      `<text x="292" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(sets[1].label)}</text>` +
      (sets[0].value ? `<text x="132" y="124" text-anchor="middle" font-size="16" font-weight="800" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(sets[0].value)}</text>` : '') +
      (sets[1].value ? `<text x="288" y="124" text-anchor="middle" font-size="16" font-weight="800" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(sets[1].value)}</text>` : '') +
      (payload.intersection ? `<text x="210" y="124" text-anchor="middle" font-size="16" font-weight="800" fill="${RICH_PALETTE.royal}">${escapeHtmlStrict(payload.intersection)}</text>` : '') +
      (payload.outside ? `<text x="380" y="200" text-anchor="end" font-size="11.5" font-weight="700" fill="${RICH_PALETTE.slate}">Luar: ${escapeHtmlStrict(payload.outside)}</text>` : '') +
      `</svg>`
    );
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 265" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-venn">` +
    `<title>${safeAlt}</title><desc>${escapeHtmlStrict(sets.map(s => s.label).join(', '))}</desc>` +
    `<rect x="1" y="1" width="418" height="263" rx="12" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="1.5" />` +
    `<circle cx="170" cy="108" r="68" fill="${RICH_PALETTE.royal}" fill-opacity="0.14" stroke="${RICH_PALETTE.royal}" stroke-width="2.4" />` +
    `<circle cx="250" cy="108" r="68" fill="${RICH_PALETTE.gold}" fill-opacity="0.16" stroke="${RICH_PALETTE.gold}" stroke-width="2.4" />` +
    `<circle cx="210" cy="172" r="68" fill="${RICH_PALETTE.slate}" fill-opacity="0.16" stroke="${RICH_PALETTE.navy}" stroke-width="2.4" />` +
    `<text x="128" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(sets[0].label)}</text>` +
    `<text x="292" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(sets[1].label)}</text>` +
    `<text x="210" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(sets[2].label)}</text>` +
    (payload.intersection ? `<text x="210" y="138" text-anchor="middle" font-size="15" font-weight="800" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(payload.intersection)}</text>` : '') +
    `</svg>`
  );
}

function renderFlowchartSvg(payload: RichFlowchartPayload, alt: string): string {
  const nodes = Array.isArray(payload.nodes) ? payload.nodes.slice(0, 6) : [];
  if (!nodes.length) return '';
  const isCol = payload.direction === 'col';
  const safeAlt = escapeHtmlStrict(alt || payload.title || 'Diagram alur');
  const boxW = isCol ? 220 : 118;
  const boxH = 48;
  const gap = isCol ? 32 : 28;
  const w = isCol ? 280 : nodes.length * boxW + (nodes.length - 1) * gap + 36;
  const h = isCol ? nodes.length * boxH + (nodes.length - 1) * gap + 36 : 116;
  const markerId = `rcf-arr-${Math.abs(hashString(JSON.stringify(nodes))).toString(36)}`;

  const elements = nodes
    .map((n, i) => {
      const x = isCol ? 30 : 18 + i * (boxW + gap);
      const y = isCol ? 18 + i * (boxH + gap) : 34;
      const stroke = n.kind === 'decision' ? RICH_PALETTE.gold : n.kind === 'start' || n.kind === 'end' ? RICH_PALETTE.navy : RICH_PALETTE.royal;
      const fill = n.kind === 'start' || n.kind === 'end' ? '#EFF6FF' : n.kind === 'decision' ? '#FFFBEB' : RICH_PALETTE.white;
      const rx = n.kind === 'start' || n.kind === 'end' ? 22 : 8;
      const arrow =
        i < nodes.length - 1
          ? isCol
            ? `<line x1="${x + boxW / 2}" y1="${y + boxH}" x2="${x + boxW / 2}" y2="${y + boxH + gap - 4}" stroke="${RICH_PALETTE.navy}" stroke-width="2" marker-end="url(#${markerId})" />`
            : `<line x1="${x + boxW}" y1="${y + boxH / 2}" x2="${x + boxW + gap - 4}" y2="${y + boxH / 2}" stroke="${RICH_PALETTE.navy}" stroke-width="2" marker-end="url(#${markerId})" />`
          : '';
      return (
        `<rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2.2" />` +
        `<text x="${x + boxW / 2}" y="${y + boxH / 2 + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${RICH_PALETTE.navy}">${escapeHtmlStrict(String(n.label).slice(0, isCol ? 28 : 16))}</text>` +
        arrow
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${safeAlt}" class="rich-svg-diagram rich-svg-flow">` +
    `<title>${safeAlt}</title><desc>${escapeHtmlStrict(nodes.map(n => n.label).join(' → '))}</desc>` +
    `<defs><marker id="${markerId}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polygon points="0 0, 8 4, 0 8" fill="${RICH_PALETTE.navy}" /></marker></defs>` +
    `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="12" fill="${RICH_PALETTE.surface}" stroke="${RICH_PALETTE.slateLight}" stroke-width="1.5" />` +
    elements +
    `</svg>`
  );
}

/**
 * Pure isomorphic visual renderer: outputs responsive safe SVG string (or safe <img> for verified local /figural/* path).
 */
export function renderRichVisualToSvg(
  visualType: RichVisualType | null | undefined,
  visualPayload: unknown,
  visualAlt?: string
): string {
  if (!visualType || visualPayload === null || visualPayload === undefined) return '';
  const alt = String(visualAlt || '').trim();

  if (visualType === 'svg_inline') {
    const raw = typeof visualPayload === 'string' ? visualPayload : '';
    const res = sanitizeSvgInline(raw, { title: alt || 'Diagram soal', desc: alt || undefined });
    return res.ok ? res.svg : '';
  }

  if (visualType === 'image_path') {
    const rawPath =
      typeof visualPayload === 'string'
        ? visualPayload
        : typeof (visualPayload as { path?: unknown })?.path === 'string'
          ? String((visualPayload as { path: string }).path)
          : '';
    const check = validateLocalFiguralPath(rawPath);
    if (!check.valid || !check.path) return '';
    return `<img src="${escapeHtmlStrict(check.path)}" alt="${escapeHtmlStrict(alt || 'Gambar diagram soal')}" class="figural-image-asset" loading="lazy" decoding="async" />`;
  }

  let obj: Record<string, unknown> | null = null;
  if (typeof visualPayload === 'string') {
    try {
      const parsed = JSON.parse(visualPayload);
      if (parsed && typeof parsed === 'object') obj = parsed as Record<string, unknown>;
    } catch {
      return '';
    }
  } else if (typeof visualPayload === 'object') {
    obj = visualPayload as Record<string, unknown>;
  }
  if (!obj) return '';

  switch (visualType) {
    case 'matrix_3x3':
      return renderMatrix3x3Svg(obj, alt);
    case 'figural_series':
      return renderFiguralSeriesSvg(obj, alt);
    case 'figural_analogy':
      return renderFiguralAnalogySvg(obj, alt);
    case 'chart_bar':
      return renderChartBarSvg(obj as unknown as RichChartPayload, alt);
    case 'chart_line':
      return renderChartLineSvg(obj as unknown as RichChartPayload, alt);
    case 'chart_pie':
      return renderChartPieSvg(obj as unknown as RichChartPayload, alt);
    case 'venn':
      return renderVennSvg(obj as unknown as RichVennPayload, alt);
    case 'flowchart':
      return renderFlowchartSvg(obj as unknown as RichFlowchartPayload, alt);
    default:
      return '';
  }
}

export function renderOptionVisualToSafeHtml(
  optVisual: RichOptionVisual | undefined,
  alt = 'Gambar opsi jawaban'
): string {
  if (!optVisual) return '';
  if (typeof optVisual === 'object' && 'type' in optVisual) {
    if (optVisual.type === 'svg_inline') {
      const res = sanitizeSvgInline(optVisual.svg, { title: optVisual.alt || alt });
      return res.ok ? res.svg : '';
    }
    if (optVisual.type === 'image_path') {
      const check = validateLocalFiguralPath(optVisual.path);
      return check.valid && check.path
        ? `<img src="${escapeHtmlStrict(check.path)}" alt="${escapeHtmlStrict(optVisual.alt || alt)}" class="rich-opt-img" loading="lazy" decoding="async" />`
        : '';
    }
    if (optVisual.type === 'tile') {
      return renderRichTileSvg(optVisual.tile, optVisual.alt || alt, 68);
    }
  }
  return renderRichTileSvg(optVisual as RichExtendedTileSpec, alt, 68);
}

export function renderStructuredBlockToSafeHtml(block?: RichStructuredBlock | null): string {
  if (!block) return '';
  if (block.kind === 'table') {
    const headers = block.headers.map(h => `<th scope="col">${renderInlineRichTextToSafeHtml(h)}</th>`).join('');
    const rows = block.rows
      .map(row => `<tr>${row.map(c => `<td>${renderInlineRichTextToSafeHtml(c)}</td>`).join('')}</tr>`)
      .join('');
    return (
      `<div class="q-data-table-wrap" role="region" aria-label="${escapeHtmlStrict(block.caption || 'Tabel data soal')}" tabindex="0">` +
      `<table class="q-data-table">` +
      (block.caption ? `<caption>${renderInlineRichTextToSafeHtml(block.caption)}</caption>` : '') +
      `<thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table></div>`
    );
  }
  if (block.kind === 'compare_pq') {
    return (
      `<div class="q-compare-pq" role="group" aria-label="Perbandingan kuantitas P dan Q">` +
      `<dl class="q-compare-pq-grid">` +
      `<div class="q-compare-card"><dt>${renderInlineRichTextToSafeHtml(block.pTitle || 'Kuantitas P')}</dt><dd>${renderInlineRichTextToSafeHtml(block.pValue)}</dd></div>` +
      `<div class="q-compare-card"><dt>${renderInlineRichTextToSafeHtml(block.qTitle || 'Kuantitas Q')}</dt><dd>${renderInlineRichTextToSafeHtml(block.qValue)}</dd></div>` +
      `</dl>` +
      (block.note ? `<p class="q-compare-note">${renderInlineRichTextToSafeHtml(block.note)}</p>` : '') +
      `</div>`
    );
  }
  if (block.kind === 'vitals') {
    const items = block.items
      .map(it => {
        const flagCls = it.flag === 'high' ? ' is-high' : it.flag === 'low' ? ' is-low' : ' is-normal';
        const flagText = it.flag === 'high' ? ' ↑' : it.flag === 'low' ? ' ↓' : '';
        return (
          `<div class="q-vital-chip${flagCls}">` +
          `<dt>${renderInlineRichTextToSafeHtml(it.label)}</dt>` +
          `<dd>${escapeHtmlStrict(it.value)}${it.unit ? ` <span class="q-vital-unit">${renderInlineRichTextToSafeHtml(it.unit)}</span>` : ''}${flagText ? `<span class="sr-only">${it.flag === 'high' ? ' tinggi' : ' rendah'}</span><span aria-hidden="true">${flagText}</span>` : ''}</dd>` +
          `</div>`
        );
      })
      .join('');
    return (
      `<div class="q-vitals-strip" role="region" aria-label="${escapeHtmlStrict(block.caption || 'Tanda vital klinis pasien')}">` +
      (block.caption ? `<div class="q-vitals-caption">${renderInlineRichTextToSafeHtml(block.caption)}</div>` : '') +
      `<dl class="q-vitals-grid">${items}</dl></div>`
    );
  }
  return '';
}

export function normalizeLegacyVisualToRich(
  visual?: FiguralVisualSpec | null
): { visual_type: RichVisualType; visual_payload: unknown } | null {
  if (!visual) return null;
  if (visual.kind === 'matrix3x3') {
    return { visual_type: 'matrix_3x3', visual_payload: { caption: visual.caption, cells: visual.cells } };
  }
  if (visual.kind === 'sequence') {
    return { visual_type: 'figural_series', visual_payload: { caption: visual.caption, tiles: visual.tiles } };
  }
  if (visual.kind === 'analogy') {
    return {
      visual_type: 'figural_analogy',
      visual_payload: { caption: visual.caption, a: visual.a, b: visual.b, c: visual.c }
    };
  }
  if (visual.kind === 'single') {
    return { visual_type: 'figural_series', visual_payload: { tiles: [visual.tile] } };
  }
  return null;
}

export function extractStructuredBlockPlainText(block?: RichStructuredBlock | null): string {
  if (!block) return '';
  if (block.kind === 'table') {
    const cap = block.caption ? `${toPlainReadableText(block.caption)}: ` : '';
    const hdr = block.headers.map(toPlainReadableText).join(' | ');
    const rows = block.rows.map(r => r.map(toPlainReadableText).join(' | ')).join('; ');
    return `${cap}${hdr}. ${rows}`.trim();
  }
  if (block.kind === 'compare_pq') {
    return `${block.pTitle || 'P'} = ${toPlainReadableText(block.pValue)} dibandingkan ${block.qTitle || 'Q'} = ${toPlainReadableText(block.qValue)}${block.note ? `. ${toPlainReadableText(block.note)}` : ''}`.trim();
  }
  if (block.kind === 'vitals') {
    return block.items.map(it => `${it.label} ${it.value}${it.unit ? ` ${it.unit}` : ''}`).join(', ');
  }
  return '';
}

export function countRichQuestionWords(input: {
  stem?: string;
  explanation?: string;
  richContent?: RichQuestionContent | null;
}): number {
  const parts: string[] = [toPlainReadableText(input.stem || '')];
  if (input.explanation) parts.push(toPlainReadableText(input.explanation));
  const rc = input.richContent;
  if (rc) {
    if (rc.stimulus_text) parts.push(toPlainReadableText(rc.stimulus_text));
    if (rc.structured_block) parts.push(extractStructuredBlockPlainText(rc.structured_block));
    if (rc.visual_alt) parts.push(toPlainReadableText(rc.visual_alt));
  }
  const combined = parts.join(' ').trim();
  return combined ? combined.split(/\s+/).filter(Boolean).length : 0;
}

export function isOptionVisualPresent(opt: Pick<Option, 'visualTile'> & { visual?: RichOptionVisual }): boolean {
  return Boolean(opt.visual || opt.visualTile);
}

export function getOptionVisualCount(
  options: ReadonlyArray<Pick<Option, 'id' | 'visualTile'> & { visual?: RichOptionVisual }>,
  richContent?: RichQuestionContent | null
): number {
  let count = 0;
  for (const o of options) {
    if (o.visual || o.visualTile || richContent?.option_visuals?.[o.id.toUpperCase()]) {
      count += 1;
    }
  }
  return count;
}

export function isValidRichVisualQuestion(
  q: Pick<Question, 'options' | 'richContent'>
): boolean {
  const opts = Array.isArray(q.options) ? q.options : [];
  if (opts.length !== 5) return false;
  const rc = q.richContent;
  const visCount = getOptionVisualCount(opts, rc);
  return visCount === 5 && (Boolean(rc?.is_visual_options) || visCount === 5);
}

/**
 * Validates RichQuestionContent strictly for Smart Bulk Importer & Audit Mutu 6 Parameter.
 */
export function validateRichQuestionContent(
  rc: RichQuestionContent | null | undefined,
  options?: ReadonlyArray<Pick<Option, 'id' | 'text' | 'visualTile'> & { visual?: RichOptionVisual }>
): RichValidationIssue[] {
  const issues: RichValidationIssue[] = [];
  if (!rc) return issues;

  const bytes = utf8ByteLength(JSON.stringify(rc));
  if (bytes > RICH_CONTENT_MAX_BYTES) {
    issues.push({
      field: 'richContent',
      code: 'RICH_PAYLOAD_TOO_LARGE',
      message: `Ukuran rich_content (${Math.round(bytes / 1024)} KB) melebihi batas 24 KB.`
    });
  }

  if (rc.visual_type) {
    const alt = String(rc.visual_alt || '').trim();
    if (alt.length < VISUAL_ALT_MIN_LENGTH) {
      issues.push({
        field: 'visual_alt',
        code: 'VISUAL_ALT_TOO_SHORT',
        message: `Deskripsi visual_alt minimal ${VISUAL_ALT_MIN_LENGTH} karakter untuk aksesibilitas & SEO.`
      });
    }

    if (rc.visual_type === 'image_path') {
      const p =
        typeof rc.visual_payload === 'string'
          ? rc.visual_payload
          : String((rc.visual_payload as { path?: unknown })?.path || '');
      const check = validateLocalFiguralPath(p);
      if (!check.valid) {
        issues.push({
          field: 'visual_payload',
          code: 'INVALID_IMAGE_PATH',
          message: check.reason || 'Path gambar tidak valid.'
        });
      }
    } else if (rc.visual_type === 'svg_inline') {
      const raw = typeof rc.visual_payload === 'string' ? rc.visual_payload : '';
      const res = sanitizeSvgInline(raw, { title: alt || 'Diagram' });
      if (!res.ok) {
        issues.push({
          field: 'visual_payload',
          code: 'UNSAFE_SVG_INLINE',
          message: `SVG inline ditolak sanitizer: ${res.rejectedReasons.join(' ')}`
        });
      }
    } else {
      const rendered = renderRichVisualToSvg(rc.visual_type, rc.visual_payload, alt || 'Diagram');
      if (!rendered) {
        issues.push({
          field: 'visual_payload',
          code: 'INVALID_VISUAL_PAYLOAD',
          message: `Payload JSON untuk visual_type "${rc.visual_type}" tidak valid atau kosong.`
        });
      }
    }
  }

  // Option visual completeness (either 0 or all N options must have valid visuals)
  if (Array.isArray(options) && options.length >= 4) {
    const visCount = getOptionVisualCount(options, rc);
    if (visCount > 0 && visCount < options.length) {
      issues.push({
        field: 'option_visuals',
        code: 'PARTIAL_VISUAL_OPTIONS',
        message: `Opsi visual tidak lengkap (${visCount}/${options.length}). Semua opsi wajib memiliki visual yang valid.`
      });
    }
    if (visCount > 0) {
      for (const o of options) {
        const v = o.visual || o.visualTile || rc.option_visuals?.[o.id.toUpperCase()];
        if (!v) continue;
        const html = renderOptionVisualToSafeHtml(v, `Opsi ${o.id}`);
        if (!html) {
          issues.push({
            field: `opt_${o.id.toLowerCase()}_visual`,
            code: 'INVALID_OPTION_VISUAL',
            message: `Visual opsi ${o.id} tidak valid atau diblokir sanitizer keamanan.`
          });
        }
      }
    }
  }

  return issues;
}

/**
 * Strips any paid option scores before exposing rich_content publicly for SEO/hydration.
 */
export function sanitizeRichContentForPublicSeo(
  rc?: RichQuestionContent | null
): RichQuestionContent | undefined {
  if (!rc || typeof rc !== 'object') return undefined;
  const clean: RichQuestionContent = {};
  if (rc.stimulus_text) clean.stimulus_text = String(rc.stimulus_text).trim();
  if (rc.structured_block) clean.structured_block = rc.structured_block;
  if (rc.visual_type) clean.visual_type = rc.visual_type;
  if (rc.visual_payload !== undefined && rc.visual_payload !== null) {
    if (rc.visual_type === 'svg_inline' && typeof rc.visual_payload === 'string') {
      const safe = sanitizeSvgInline(rc.visual_payload, { title: rc.visual_alt });
      if (safe.ok) clean.visual_payload = safe.svg;
    } else if (rc.visual_type === 'image_path') {
      const p =
        typeof rc.visual_payload === 'string'
          ? rc.visual_payload
          : String((rc.visual_payload as { path?: unknown })?.path || '');
      if (validateLocalFiguralPath(p).valid) clean.visual_payload = p;
    } else {
      clean.visual_payload = rc.visual_payload;
    }
  }
  if (rc.visual_alt) clean.visual_alt = String(rc.visual_alt).trim();
  if (rc.option_visuals && typeof rc.option_visuals === 'object') {
    const safeOpts: Record<string, RichOptionVisual> = {};
    for (const [k, v] of Object.entries(rc.option_visuals)) {
      if (renderOptionVisualToSafeHtml(v, `Opsi ${k}`)) {
        safeOpts[k.toUpperCase()] = v;
      }
    }
    if (Object.keys(safeOpts).length > 0) clean.option_visuals = safeOpts;
  }
  if (rc.is_visual_options) clean.is_visual_options = true;
  return Object.keys(clean).length > 0 ? clean : undefined;
}

/**
 * Full isomorphic SSR HTML fragment for stimulus, structured block, and pure-SVG visual.
 * Used directly by Cloudflare Edge `functions/_lib/seoEdge.ts`.
 */
export function renderRichQuestionSsrHtml(input: {
  stem: string;
  richContent?: RichQuestionContent | null;
  legacyVisual?: FiguralVisualSpec | null;
  imageUrl?: string;
  imageAlt?: string;
}): { stemHtml: string; richBlocksHtml: string; visualHtml: string; plainStem: string } {
  const rc = input.richContent;
  const { cleanStem, detectedBlock } = parseAutoStructuredStem(input.stem, rc?.structured_block);
  const block = rc?.structured_block || detectedBlock;

  const stimulusHtml = rc?.stimulus_text
    ? `<blockquote class="rich-q-stimulus" style="margin:0 0 12px;padding:12px 14px;border-left:4px solid #1E3A8A;background:#F8FAFC;border-radius:0 8px 8px 0;font-size:14.5px;">${renderRichTextToSafeHtml(rc.stimulus_text)}</blockquote>`
    : '';
  const blockHtml = block ? renderStructuredBlockToSafeHtml(block) : '';

  let visualHtml = '';
  if (rc?.visual_type && rc.visual_payload) {
    const svg = renderRichVisualToSvg(rc.visual_type, rc.visual_payload, rc.visual_alt);
    if (svg) {
      visualHtml = `<figure class="rich-q-visual-frame">${svg}${rc.visual_alt ? `<figcaption class="rich-q-visual-cap">${escapeHtmlStrict(rc.visual_alt)}</figcaption>` : ''}</figure>`;
    }
  } else if (input.legacyVisual) {
    const norm = normalizeLegacyVisualToRich(input.legacyVisual);
    if (norm) {
      const svg = renderRichVisualToSvg(norm.visual_type, norm.visual_payload, input.imageAlt || 'Diagram figural');
      if (svg) {
        visualHtml = `<figure class="rich-q-visual-frame">${svg}</figure>`;
      }
    }
  } else if (input.imageUrl && validateLocalFiguralPath(input.imageUrl).valid) {
    visualHtml = `<figure class="rich-q-visual-frame"><img src="${escapeHtmlStrict(input.imageUrl)}" alt="${escapeHtmlStrict(input.imageAlt || 'Diagram figural')}" class="figural-image-asset" loading="lazy" decoding="async" /></figure>`;
  }

  return {
    stemHtml: renderRichTextToSafeHtml(cleanStem),
    richBlocksHtml: `${stimulusHtml}${blockHtml}`,
    visualHtml,
    plainStem: toPlainReadableText(cleanStem)
  };
}

/**
 * 6 real production-ready preset templates for Admin 1-Click Editor & Smart Bulk Importer (.xlsx/.json).
 */
export function getRichPresetTemplates(): Array<{
  id: RichPresetId;
  label: string;
  question: Question;
}> {
  return [
    {
      id: 'matrix_3x3',
      label: 'Matriks 3×3',
      question: {
        code: 'RICH_TIU_MAT_01',
        category: 'TIU',
        subTrack: 'TIU',
        examTrack: 'CPNS',
        testTrack: 'CPNS_UMUM',
        examEdition: '2027',
        questionPool: 'practice',
        packageCode: 'PKG-01',
        topic: 'Penalaran Matriks 3×3',
        regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
        stem: 'Perhatikan pola perubahan bentuk, rotasi panah, dan arsiran pada matriks 3×3 berikut. Tentukan gambar yang paling tepat untuk mengisi kotak bertanda tanya.',
        richContent: {
          visual_type: 'matrix_3x3',
          visual_alt: 'Matriks 3x3 pola rotasi panah searah jarum jam dan progresi poligon dari segitiga ke heksagon',
          visual_payload: {
            caption: 'Baris 1→3 menambah sisi poligon; kolom 1→3 memutar panah 45° searah jarum jam',
            cells: [
              { shape: 'triangle', fill: 'none', arrowAngle: 0 },
              { shape: 'triangle', fill: 'striped', arrowAngle: 45 },
              { shape: 'triangle', fill: 'solid', arrowAngle: 90 },
              { shape: 'square', fill: 'none', arrowAngle: 90 },
              { shape: 'square', fill: 'striped', arrowAngle: 135 },
              { shape: 'square', fill: 'solid', arrowAngle: 180 },
              { shape: 'pentagon', fill: 'none', arrowAngle: 180 },
              { shape: 'pentagon', fill: 'striped', arrowAngle: 225 },
              { isUnknown: true }
            ]
          },
          is_visual_options: true,
          option_visuals: {
            A: { type: 'tile', tile: { shape: 'pentagon', fill: 'solid', arrowAngle: 270 }, alt: 'Segilima padat panah 270 derajat' },
            B: { type: 'tile', tile: { shape: 'pentagon', fill: 'striped', arrowAngle: 270 }, alt: 'Segilima arsir panah 270 derajat' },
            C: { type: 'tile', tile: { shape: 'pentagon', fill: 'solid', arrowAngle: 180 }, alt: 'Segilima padat panah 180 derajat' },
            D: { type: 'tile', tile: { shape: 'hexagon', fill: 'solid', arrowAngle: 270 }, alt: 'Segienam padat panah 270 derajat' },
            E: { type: 'tile', tile: { shape: 'pentagon', fill: 'none', arrowAngle: 315 }, alt: 'Segilima kosong panah 315 derajat' }
          }
        },
        options: [
          { id: 'A', text: 'Segilima penuh, panah ke kiri', score: 5, visual: { type: 'tile', tile: { shape: 'pentagon', fill: 'solid', arrowAngle: 270 }, alt: 'Segilima padat panah 270 derajat' } },
          { id: 'B', text: 'Segilima arsir, panah ke kiri', score: 0, visual: { type: 'tile', tile: { shape: 'pentagon', fill: 'striped', arrowAngle: 270 }, alt: 'Segilima arsir panah 270 derajat' } },
          { id: 'C', text: 'Segilima penuh, panah ke bawah', score: 0, visual: { type: 'tile', tile: { shape: 'pentagon', fill: 'solid', arrowAngle: 180 }, alt: 'Segilima padat panah 180 derajat' } },
          { id: 'D', text: 'Segienam penuh, panah ke kiri', score: 0, visual: { type: 'tile', tile: { shape: 'hexagon', fill: 'solid', arrowAngle: 270 }, alt: 'Segienam padat panah 270 derajat' } },
          { id: 'E', text: 'Segilima kosong, panah kiri-atas', score: 0, visual: { type: 'tile', tile: { shape: 'pentagon', fill: 'none', arrowAngle: 315 }, alt: 'Segilima kosong panah 315 derajat' } }
        ],
        explanation: 'Pada tiap baris, bentuk luar tetap (segitiga, persegi, segilima) sedangkan isian berkembang dari kosong → arsir → penuh dan panah berputar +45° ke kanan. Baris ketiga dimulai 180°, lanjut 225°, sehingga kotak terakhir wajib segilima penuh dengan panah 270°.',
        tip: 'Pisahkan 3 atribut matriks satu per satu: bentuk luar, pola arsiran, lalu arah panah agar tidak terkecoh pengecoh mirip.'
      }
    },
    {
      id: 'figural_series',
      label: 'Deret Figural',
      question: {
        code: 'RICH_TIU_SER_01',
        category: 'TIU',
        subTrack: 'TIU',
        examTrack: 'CPNS',
        testTrack: 'CPNS_UMUM',
        examEdition: '2027',
        questionPool: 'practice',
        packageCode: 'PKG-01',
        topic: 'Serial Figural',
        regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
        stem: 'Amati urutan perubahan jumlah titik dan posisi sudut pada deret gambar berikut. Tentukan lanjutan gambar ke-5.',
        richContent: {
          visual_type: 'figural_series',
          visual_alt: 'Deret empat kotak berisi bintang berputar dan jumlah titik bertambah dari satu ke empat',
          visual_payload: {
            caption: 'Bintang berotasi 45° per langkah; titik bergerak searah jarum jam',
            tiles: [
              { shape: 'star', fill: 'none', rotation: 0, dotPos: 'tl', innerCount: 1 },
              { shape: 'star', fill: 'none', rotation: 45, dotPos: 'tr', innerCount: 2 },
              { shape: 'star', fill: 'none', rotation: 90, dotPos: 'br', innerCount: 3 },
              { shape: 'star', fill: 'none', rotation: 135, dotPos: 'bl', innerCount: 4 },
              { isUnknown: true }
            ]
          }
        },
        options: [
          { id: 'A', text: 'Bintang rotasi 180° dengan titik di sudut kiri-atas', score: 5 },
          { id: 'B', text: 'Bintang rotasi 180° dengan titik di sudut kanan-atas', score: 0 },
          { id: 'C', text: 'Bintang rotasi 135° dengan titik di sudut kiri-atas', score: 0 },
          { id: 'D', text: 'Bintang rotasi 225° dengan titik di sudut kanan-bawah', score: 0 },
          { id: 'E', text: 'Bintang rotasi 90° dengan titik di sudut kiri-bawah', score: 0 }
        ],
        explanation: 'Titik berpindah satu sudut searah jarum jam (tl → tr → br → bl → tl), sementara bintang berputar konstan +45° tiap kotak sehingga posisi ke-5 berada pada 180°.',
        tip: 'Lacak satu penanda paling mencolok lebih dulu (posisi titik di sudut), langsung eliminasi 3 opsi salah dalam 10 detik.'
      }
    },
    {
      id: 'chart_bar',
      label: 'Grafik Batang',
      question: {
        code: 'RICH_TIU_CHT_01',
        category: 'TIU',
        subTrack: 'TIU',
        examTrack: 'CPNS',
        testTrack: 'CPNS_UMUM',
        examEdition: '2027',
        questionPool: 'practice',
        packageCode: 'PKG-01',
        topic: 'Interpretasi Data Grafik Batang',
        regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
        stem: 'Berdasarkan grafik realisasi layanan digital berikut, **persentase kenaikan** dari Triwulan I ke Triwulan IV adalah...',
        richContent: {
          visual_type: 'chart_bar',
          visual_alt: 'Grafik batang realisasi layanan digital Q1 120, Q2 150, Q3 180, dan Q4 210 ribu dokumen',
          visual_payload: {
            title: 'Realisasi Layanan Digital ASN 2026',
            unit: 'ribu dokumen',
            data: [
              { label: 'TW I', value: 120 },
              { label: 'TW II', value: 150 },
              { label: 'TW III', value: 180 },
              { label: 'TW IV', value: 210 }
            ]
          }
        },
        options: [
          { id: 'A', text: '60%', score: 0 },
          { id: 'B', text: '65%', score: 0 },
          { id: 'C', text: '70%', score: 0 },
          { id: 'D', text: '75%', score: 5 },
          { id: 'E', text: '80%', score: 0 }
        ],
        explanation: 'Kenaikan absolut = 210 - 120 = 90 ribu. Persentase kenaikan terhadap basis awal TW I adalah {{frac:90/120}} × 100% = {{frac:3/4}} × 100% = 75%.',
        tip: 'Selalu gunakan nilai awal sebagai penyebut. Sederhanakan 90/120 menjadi 3/4 = 75% tanpa menghitung desimal panjang.'
      }
    },
    {
      id: 'table_data',
      label: 'Tabel Data',
      question: {
        code: 'RICH_TIU_TBL_01',
        category: 'TIU',
        subTrack: 'TIU',
        examTrack: 'CPNS',
        testTrack: 'CPNS_UMUM',
        examEdition: '2027',
        questionPool: 'practice',
        packageCode: 'PKG-01',
        topic: 'Analisis Tabel & Perhitungan',
        regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
        stem: 'Tabel berikut menunjukkan luas lahan dan emisi karbon rata-rata (CO_2) per hektar di empat kawasan. Berapakah total emisi CO_2 kawasan **B dan D**?',
        richContent: {
          structured_block: {
            kind: 'table',
            caption: 'Data Emisi Kawasan Konservasi',
            headers: ['Kawasan', 'Luas (m^2 × 10^4)', 'Emisi CO_2 (ton/ha)'],
            rows: [
              ['A', '12', '2,5'],
              ['B', '15', '3,0'],
              ['C', '10', '4,0'],
              ['D', '20', '2,5']
            ]
          }
        },
        options: [
          { id: 'A', text: '85 ton', score: 0 },
          { id: 'B', text: '90 ton', score: 0 },
          { id: 'C', text: '95 ton', score: 5 },
          { id: 'D', text: '100 ton', score: 0 },
          { id: 'E', text: '105 ton', score: 0 }
        ],
        explanation: '1 × 10^4 m^2 = 1 hektare. Kawasan B = 15 × 3,0 = 45 ton. Kawasan D = 20 × 2,5 = 50 ton. Total = 45 + 50 = 95 ton CO_2.',
        tip: 'Pastikan satuan luas sama (10^4 m^2 = 1 ha), lalu hitung perkalian bulat kawasan yang diminta saja.'
      }
    },
    {
      id: 'compare_pq',
      label: 'P vs Q',
      question: {
        code: 'RICH_TIU_PVQ_01',
        category: 'TIU',
        subTrack: 'TIU',
        examTrack: 'CPNS',
        testTrack: 'CPNS_UMUM',
        examEdition: '2027',
        questionPool: 'practice',
        packageCode: 'PKG-01',
        topic: 'Perbandingan Kuantitatif P dan Q',
        regulationRef: 'KepmenPANRB No. 674 Tahun 2026',
        stem: 'Berdasarkan informasi pada kotak perbandingan berikut, hubungan yang benar antara kuantitas **P** dan **Q** adalah...',
        richContent: {
          structured_block: {
            kind: 'compare_pq',
            pTitle: 'Kuantitas P',
            pValue: '{{frac:3/4}} + {{frac:5/8}}',
            qTitle: 'Kuantitas Q',
            qValue: '{{sqrt:2,25}}',
            note: 'Bandingkan nilai eksak kedua ruas tanpa pembulatan kasar.'
          }
        },
        options: [
          { id: 'A', text: 'P > Q', score: 0 },
          { id: 'B', text: 'P < Q', score: 5 },
          { id: 'C', text: 'P = Q', score: 0 },
          { id: 'D', text: 'P = 2Q', score: 0 },
          { id: 'E', text: 'Informasi tidak cukup', score: 0 }
        ],
        explanation: 'P = {{frac:6/8}} + {{frac:5/8}} = {{frac:11/8}} = 1,375. Sementara Q = {{sqrt:2,25}} = 1,5. Karena 1,375 < 1,5 maka **P < Q**.',
        tip: 'Ubah pecahan perdelapan langsung ke desimal (1/8 = 0,125) dan ingat akar kuadrat 15^2 = 225.'
      }
    },
    {
      id: 'vitals_ukom',
      label: 'Tanda Vital UKOM',
      question: {
        code: 'UKOM_VIT_01',
        category: 'TWK',
        subTrack: 'TEKNIS',
        examTrack: 'PPPK',
        testTrack: 'PPPK_NAKES',
        examEdition: '2027',
        questionPool: 'practice',
        packageCode: 'PKG-05',
        topic: 'Prioritas Keperawatan Gawat Darurat',
        regulationRef: 'Standar UKOM Nakes & UU Kesehatan No. 17/2023',
        stem: 'Seorang laki-laki usia 54 tahun datang ke IGD mengeluh sesak napas mendadak sejak 30 menit lalu, tampak sianosis ringan pada bibir, dan menggunakan otot bantu napas. Tindakan keperawatan **prioritas utama** pada pasien ini adalah...',
        richContent: {
          stimulus_text: '> Pasien memiliki riwayat asma bronkial tidak terkontrol dan tampak gelisah saat diminta berbicara kalimat panjang.',
          structured_block: {
            kind: 'vitals',
            caption: 'Tanda Vital Saat Triase IGD',
            items: [
              { label: 'TD', value: '150/90', unit: 'mmHg', flag: 'high' },
              { label: 'N', value: '112', unit: 'x/mnt', flag: 'high' },
              { label: 'RR', value: '28', unit: 'x/mnt', flag: 'high' },
              { label: 'S', value: '36,9', unit: '°C', flag: 'normal' },
              { label: 'SpO_2', value: '89', unit: '%', flag: 'low' }
            ]
          }
        },
        options: [
          { id: 'A', text: 'Memposisikan semi-Fowler dan memberi oksigenasi sesuai indikasi', score: 5 },
          { id: 'B', text: 'Mengambil sampel darah vena untuk pemeriksaan elektrolit', score: 0 },
          { id: 'C', text: 'Memberikan edukasi teknik napas dalam jangka panjang', score: 0 },
          { id: 'D', text: 'Menyusun jadwal kontrol rawat jalan ke poli paru', score: 0 },
          { id: 'E', text: 'Mencatat riwayat alergi obat keluarga secara lengkap', score: 0 }
        ],
        explanation: 'Nilai SpO_2 89% dan RR 28 x/mnt menunjukkan ancaman gagal napas akut (Airway-Breathing). Prioritas ABCDE adalah memperbaiki ventilasi dan oksigenasi segera melalui posisi semi-Fowler/high-Fowler serta terapi oksigen terukur.',
        tip: 'Pada soal vignette UKOM dengan tanda vital tidak stabil, selalu dahulukan masalah Airway & Breathing sebelum tindakan penunjang atau edukasi.'
      }
    }
  ];
}
