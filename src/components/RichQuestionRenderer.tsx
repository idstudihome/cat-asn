import React, { useMemo } from 'react';
import type { FiguralVisualSpec, Option } from '../types';
import {
  normalizeLegacyVisualToRich,
  parseAutoStructuredStem,
  renderInlineRichTextToSafeHtml,
  renderOptionVisualToSafeHtml,
  renderRichTextToSafeHtml,
  renderRichVisualToSvg,
  renderStructuredBlockToSafeHtml,
  type RichOptionVisual,
  type RichQuestionContent
} from '../engine/richQuestionContent';

/**
 * Note on security: Every HTML/SVG string passed to dangerouslySetInnerHTML below
 * is produced strictly by our pure isomorphic sanitizers in `src/engine/richQuestionContent.ts`:
 *  - `renderRichTextToSafeHtml` / `renderInlineRichTextToSafeHtml` escapes HTML entities FIRST.
 *  - `renderRichVisualToSvg` / `renderOptionVisualToSafeHtml` emits declarative pure SVG or
 *    runs strict allowlist `sanitizeSvgInline` + local `/figural/*` path validation.
 */

export const RichTextBlock: React.FC<{
  text: string;
  inline?: boolean;
  className?: string;
  testId?: string;
}> = ({ text, inline = false, className = '', testId }) => {
  const html = useMemo(
    () => (inline ? renderInlineRichTextToSafeHtml(text) : renderRichTextToSafeHtml(text)),
    [text, inline]
  );
  if (!html) return null;
  if (inline) {
    return (
      <span
        className={`rich-text-inline ${className}`.trim()}
        data-testid={testId}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <div
      className={`rich-text-block ${className}`.trim()}
      data-testid={testId}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const RichStemAndStimulus: React.FC<{
  stem: string;
  richContent?: RichQuestionContent | null;
  legacyVisual?: FiguralVisualSpec | null;
  imageUrl?: string;
  imageAlt?: string;
  code?: string;
  asLegend?: boolean;
  stemClassName?: string;
  stemTestId?: string;
  skipLegacyVisual?: boolean;
}> = ({
  stem,
  richContent,
  legacyVisual,
  imageUrl,
  imageAlt,
  code,
  asLegend = false,
  stemClassName = '',
  stemTestId,
  skipLegacyVisual = false
}) => {
  const parsed = useMemo(() => {
    const { cleanStem, detectedBlock } = parseAutoStructuredStem(
      stem,
      richContent?.structured_block ?? null
    );
    const block = richContent?.structured_block || detectedBlock;
    const stimulusHtml = richContent?.stimulus_text
      ? renderRichTextToSafeHtml(richContent.stimulus_text)
      : '';
    const blockHtml = block ? renderStructuredBlockToSafeHtml(block) : '';
    const stemHtml = renderRichTextToSafeHtml(cleanStem);

    let visualHtml = '';
    if (richContent?.visual_type && richContent.visual_payload) {
      visualHtml = renderRichVisualToSvg(
        richContent.visual_type,
        richContent.visual_payload,
        richContent.visual_alt || imageAlt || `Diagram soal ${code || ''}`.trim()
      );
    } else if (!skipLegacyVisual && legacyVisual) {
      const norm = normalizeLegacyVisualToRich(legacyVisual);
      if (norm) {
        visualHtml = renderRichVisualToSvg(
          norm.visual_type,
          norm.visual_payload,
          imageAlt || `Diagram figural ${code || ''}`.trim()
        );
      }
    }

    return { stimulusHtml, blockHtml, stemHtml, visualHtml };
  }, [stem, richContent, legacyVisual, imageAlt, code, skipLegacyVisual]);

  const stemElement = asLegend ? (
    <legend
      className={`${stemClassName} rich-stem-node`.trim()}
      data-testid={stemTestId}
      dangerouslySetInnerHTML={{ __html: parsed.stemHtml }}
    />
  ) : (
    <div
      className={`${stemClassName} rich-stem-node`.trim()}
      data-testid={stemTestId}
      dangerouslySetInnerHTML={{ __html: parsed.stemHtml }}
    />
  );

  return (
    <>
      {stemElement}
      {parsed.stimulusHtml && (
        <blockquote
          className="rich-q-stimulus"
          data-testid="rich-q-stimulus"
          dangerouslySetInnerHTML={{ __html: parsed.stimulusHtml }}
        />
      )}
      {parsed.blockHtml && (
        <div
          className="rich-q-structured-block"
          data-testid="rich-q-structured-block"
          dangerouslySetInnerHTML={{ __html: parsed.blockHtml }}
        />
      )}
      {!richContent?.visual_type && imageUrl && !skipLegacyVisual && (
        <figure className="figural-image-frame" data-testid="figural-image-frame">
          <img
            src={imageUrl}
            alt={imageAlt || `Diagram figural ${code || ''}`.trim()}
            className="figural-image-asset"
            loading="lazy"
            decoding="async"
          />
        </figure>
      )}
      {parsed.visualHtml && (
        <figure className="rich-q-visual-frame" data-testid="rich-q-visual-frame">
          <div
            className="rich-q-visual-canvas"
            dangerouslySetInnerHTML={{ __html: parsed.visualHtml }}
          />
          {richContent?.visual_alt && (
            <figcaption className="rich-q-visual-cap">{richContent.visual_alt}</figcaption>
          )}
        </figure>
      )}
    </>
  );
};

export const RichOptionVisualPreview: React.FC<{
  visual?: RichOptionVisual;
  alt: string;
}> = ({ visual, alt }) => {
  const html = useMemo(() => renderOptionVisualToSafeHtml(visual, alt), [visual, alt]);
  if (!html) return null;
  return (
    <span
      className="rich-opt-visual-preview"
      data-testid="rich-opt-visual-preview"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export function hasRichOptionVisuals(
  options: ReadonlyArray<Pick<Option, 'id' | 'visualTile'> & { visual?: RichOptionVisual }>,
  richContent?: RichQuestionContent | null
): boolean {
  if (richContent?.is_visual_options) return true;
  if (richContent?.option_visuals && Object.keys(richContent.option_visuals).length > 0) return true;
  return options.some(o => Boolean(o.visual));
}

export function resolveOptionVisual(
  opt: Pick<Option, 'id' | 'visualTile'> & { visual?: RichOptionVisual },
  richContent?: RichQuestionContent | null
): RichOptionVisual | undefined {
  if (opt.visual) return opt.visual;
  const fromMap = richContent?.option_visuals?.[String(opt.id || '').toUpperCase()];
  if (fromMap) return fromMap;
  if (opt.visualTile) return opt.visualTile;
  return undefined;
}
