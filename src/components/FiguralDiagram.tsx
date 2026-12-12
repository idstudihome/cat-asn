import React, { useId } from 'react';
import type {
  FiguralDotPosition,
  FiguralTileSpec,
  FiguralVisualSpec
} from '../types';

const STROKE = '#0a193d';
const FILL_DARK = '#0a193d';
const FILL_LIGHT = '#ffffff';
const ACCENT = '#1d4ed8';

function getDotCoords(pos: FiguralDotPosition): [number, number] {
  switch (pos) {
    case 'tl':
      return [17, 17];
    case 'tr':
      return [63, 17];
    case 'br':
      return [63, 63];
    case 'bl':
      return [17, 63];
    case 'top':
      return [40, 14];
    case 'right':
      return [66, 40];
    case 'bottom':
      return [40, 66];
    case 'left':
      return [14, 40];
    case 'center':
    default:
      return [40, 40];
  }
}

function renderOuterShape(
  tile: FiguralTileSpec,
  stripeId: string,
  clipLeftId: string,
  clipTopId: string
) {
  const shape = tile.outer;
  if (!shape || shape === 'none') return null;

  const fill =
    tile.outerFill === 'solid'
      ? FILL_DARK
      : tile.outerFill === 'striped'
        ? `url(#${stripeId})`
        : FILL_LIGHT;

  const rot = tile.outerRotate ?? 0;
  const transform = rot ? `rotate(${rot} 40 40)` : undefined;

  const baseEl = (() => {
    switch (shape) {
      case 'square':
        return (
          <rect
            x="20"
            y="20"
            width="40"
            height="40"
            rx="2"
            fill={fill}
            stroke={STROKE}
            strokeWidth="2.4"
          />
        );
      case 'circle':
        return (
          <circle
            cx="40"
            cy="40"
            r="21"
            fill={fill}
            stroke={STROKE}
            strokeWidth="2.4"
          />
        );
      case 'triangle':
        return (
          <polygon
            points="40,17 62,58 18,58"
            fill={fill}
            stroke={STROKE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        );
      case 'diamond':
        return (
          <polygon
            points="40,16 64,40 40,64 16,40"
            fill={fill}
            stroke={STROKE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        );
      case 'pentagon':
        return (
          <polygon
            points="40,17 62,33 53,59 27,59 18,33"
            fill={fill}
            stroke={STROKE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        );
      case 'hexagon':
        return (
          <polygon
            points="40,17 60,28 60,52 40,63 20,52 20,28"
            fill={fill}
            stroke={STROKE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        );
      default:
        return null;
    }
  })();

  if (tile.outerFill === 'half-left' || tile.outerFill === 'half-top') {
    const clipId = tile.outerFill === 'half-left' ? clipLeftId : clipTopId;
    return (
      <g transform={transform}>
        {baseEl}
        <g clipPath={`url(#${clipId})`}>
          {shape === 'square' && (
            <rect x="20" y="20" width="40" height="40" rx="2" fill={FILL_DARK} />
          )}
          {shape === 'circle' && <circle cx="40" cy="40" r="21" fill={FILL_DARK} />}
          {shape === 'triangle' && (
            <polygon points="40,17 62,58 18,58" fill={FILL_DARK} />
          )}
          {shape === 'diamond' && (
            <polygon points="40,16 64,40 40,64 16,40" fill={FILL_DARK} />
          )}
          {shape === 'pentagon' && (
            <polygon points="40,17 62,33 53,59 27,59 18,33" fill={FILL_DARK} />
          )}
          {shape === 'hexagon' && (
            <polygon points="40,17 60,28 60,52 40,63 20,52 20,28" fill={FILL_DARK} />
          )}
        </g>
        {baseEl &&
          React.cloneElement(baseEl as React.ReactElement<{ fill?: string }>, {
            fill: 'none'
          })}
      </g>
    );
  }

  return <g transform={transform}>{baseEl}</g>;
}

function renderInnerElements(tile: FiguralTileSpec) {
  const strokeColor = tile.outerFill === 'solid' ? FILL_LIGHT : STROKE;
  const fillSolid = tile.outerFill === 'solid' ? FILL_LIGHT : FILL_DARK;
  const fillHollow = tile.outerFill === 'solid' ? FILL_DARK : FILL_LIGHT;

  const nodes: React.ReactNode[] = [];

  if (tile.lines) {
    if (tile.lines === 'h' || tile.lines === 'plus') {
      nodes.push(
        <line
          key="lh"
          x1="12"
          y1="40"
          x2="68"
          y2="40"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeDasharray="3 2"
        />
      );
    }
    if (tile.lines === 'v' || tile.lines === 'plus') {
      nodes.push(
        <line
          key="lv"
          x1="40"
          y1="12"
          x2="40"
          y2="68"
          stroke={strokeColor}
          strokeWidth="1.8"
          strokeDasharray="3 2"
        />
      );
    }
    if (tile.lines === 'diag1' || tile.lines === 'x') {
      nodes.push(
        <line
          key="ld1"
          x1="14"
          y1="14"
          x2="66"
          y2="66"
          stroke={strokeColor}
          strokeWidth="1.8"
        />
      );
    }
    if (tile.lines === 'diag2' || tile.lines === 'x') {
      nodes.push(
        <line
          key="ld2"
          x1="66"
          y1="14"
          x2="14"
          y2="66"
          stroke={strokeColor}
          strokeWidth="1.8"
        />
      );
    }
  }

  if (typeof tile.arrowAngle === 'number') {
    const style = tile.arrowStyle || 'pointer';
    nodes.push(
      <g key="arrow" transform={`rotate(${tile.arrowAngle} 40 40)`}>
        {style === 'pointer' && (
          <>
            <line
              x1="40"
              y1="57"
              x2="40"
              y2="21"
              stroke={strokeColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <polygon points="40,15 32,27 48,27" fill={fillSolid} />
            <circle cx="40" cy="57" r="3.5" fill={fillSolid} />
          </>
        )}
        {style === 'chevron' && (
          <>
            <line
              x1="40"
              y1="58"
              x2="40"
              y2="20"
              stroke={strokeColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <polyline
              points="30,30 40,18 50,30"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {style === 'l-bar' && (
          <>
            <polyline
              points="28,56 28,22 52,22"
              fill="none"
              stroke={strokeColor}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="58,22 47,16 47,28" fill={fillSolid} />
            <circle cx="28" cy="56" r="4.5" fill={fillSolid} />
          </>
        )}
        {style === 'double' && (
          <>
            <line
              x1="40"
              y1="58"
              x2="40"
              y2="22"
              stroke={strokeColor}
              strokeWidth="2.4"
            />
            <polygon points="40,16 33,26 47,26" fill={fillSolid} />
            <rect
              x="35"
              y="54"
              width="10"
              height="6"
              fill={fillHollow}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </>
        )}
      </g>
    );
  }

  if (tile.innerShape) {
    const count = Math.max(1, Math.min(4, tile.innerCount || 1));
    const fill = tile.innerFill === 'hollow' ? fillHollow : fillSolid;
    if (tile.innerShape === 'bars') {
      const startX = 40 - ((count - 1) * 9) / 2;
      for (let i = 0; i < count; i += 1) {
        const x = startX + i * 9;
        nodes.push(
          <line
            key={`bar-${i}`}
            x1={x}
            y1="28"
            x2={x}
            y2="52"
            stroke={strokeColor}
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      }
    } else if (count === 1) {
      if (tile.innerShape === 'circle') {
        nodes.push(
          <circle
            key="ic"
            cx="40"
            cy="40"
            r="8.5"
            fill={fill}
            stroke={strokeColor}
            strokeWidth="2.2"
          />
        );
      } else if (tile.innerShape === 'square') {
        nodes.push(
          <rect
            key="is"
            x="32"
            y="32"
            width="16"
            height="16"
            fill={fill}
            stroke={strokeColor}
            strokeWidth="2.2"
          />
        );
      } else if (tile.innerShape === 'triangle') {
        nodes.push(
          <polygon
            key="it"
            points="40,30 50,49 30,49"
            fill={fill}
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        );
      } else if (tile.innerShape === 'diamond') {
        nodes.push(
          <polygon
            key="id"
            points="40,29 51,40 40,51 29,40"
            fill={fill}
            stroke={strokeColor}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        );
      } else if (tile.innerShape === 'cross') {
        nodes.push(
          <g key="ix">
            <line
              x1="40"
              y1="29"
              x2="40"
              y2="51"
              stroke={strokeColor}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="29"
              y1="40"
              x2="51"
              y2="40"
              stroke={strokeColor}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        );
      }
    } else {
      const positions: Array<[number, number]> =
        count === 2
          ? [
              [31, 40],
              [49, 40]
            ]
          : count === 3
            ? [
                [40, 31],
                [30, 48],
                [50, 48]
              ]
            : [
                [31, 31],
                [49, 31],
                [31, 49],
                [49, 49]
              ];

      positions.forEach(([cx, cy], idx) => {
        if (tile.innerShape === 'circle') {
          nodes.push(
            <circle
              key={`mc-${idx}`}
              cx={cx}
              cy={cy}
              r="5.5"
              fill={fill}
              stroke={strokeColor}
              strokeWidth="2"
            />
          );
        } else if (tile.innerShape === 'square') {
          nodes.push(
            <rect
              key={`ms-${idx}`}
              x={cx - 5}
              y={cy - 5}
              width="10"
              height="10"
              fill={fill}
              stroke={strokeColor}
              strokeWidth="2"
            />
          );
        } else {
          nodes.push(
            <polygon
              key={`mt-${idx}`}
              points={`${cx},${cy - 6} ${cx + 6},${cy + 5} ${cx - 6},${cy + 5}`}
              fill={fill}
              stroke={strokeColor}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          );
        }
      });
    }
  }

  if (tile.dotPos) {
    const [dx, dy] = getDotCoords(tile.dotPos);
    nodes.push(
      <circle
        key="dot1"
        cx={dx}
        cy={dy}
        r="5.2"
        fill={tile.dotFill === 'hollow' ? FILL_LIGHT : FILL_DARK}
        stroke={STROKE}
        strokeWidth="2.2"
      />
    );
  }

  if (tile.dot2Pos) {
    const [dx, dy] = getDotCoords(tile.dot2Pos);
    nodes.push(
      <circle
        key="dot2"
        cx={dx}
        cy={dy}
        r="4.6"
        fill={tile.dot2Fill === 'hollow' ? FILL_LIGHT : ACCENT}
        stroke={STROKE}
        strokeWidth="2"
      />
    );
  }

  return nodes;
}

export function FiguralTileSvg({
  tile,
  size = 76,
  label
}: {
  tile: FiguralTileSpec;
  size?: number;
  label?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const stripeId = `fig-stripe-${uid}`;
  const clipLeftId = `fig-left-${uid}`;
  const clipTopId = `fig-top-${uid}`;

  if (tile.isUnknown) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        className="figural-tile-svg is-unknown"
        role="img"
        aria-label={label || 'Kotak tanda tanya'}
      >
        <rect
          x="3"
          y="3"
          width="74"
          height="74"
          rx="10"
          fill="#eff6ff"
          stroke="#1d4ed8"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <text
          x="40"
          y="50"
          textAnchor="middle"
          fontSize="30"
          fontWeight="800"
          fill="#1d4ed8"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
        >
          ?
        </text>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className="figural-tile-svg"
      role="img"
      aria-label={label || 'Diagram figural TIU'}
    >
      <defs>
        <pattern
          id={stripeId}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke={STROKE} strokeWidth="2.4" />
        </pattern>
        <clipPath id={clipLeftId}>
          <rect x="0" y="0" width="40" height="80" />
        </clipPath>
        <clipPath id={clipTopId}>
          <rect x="0" y="0" width="80" height="40" />
        </clipPath>
      </defs>
      <rect
        x="2"
        y="2"
        width="76"
        height="76"
        rx="10"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.6"
      />
      <g transform={tile.flipX ? 'translate(80 0) scale(-1 1)' : undefined}>
        {renderOuterShape(tile, stripeId, clipLeftId, clipTopId)}
        {renderInnerElements(tile)}
      </g>
    </svg>
  );
}

export default function FiguralDiagram({
  visual
}: {
  visual: FiguralVisualSpec;
}) {
  if (visual.kind === 'single') {
    return (
      <div className="figural-stage is-single" data-testid="figural-diagram">
        <FiguralTileSvg tile={visual.tile} size={82} />
      </div>
    );
  }

  if (visual.kind === 'sequence') {
    return (
      <figure
        className="figural-stage is-sequence"
        data-testid="figural-diagram"
        aria-label={visual.caption || 'Deret gambar TIU Figural'}
      >
        <div className="figural-row">
          {visual.tiles.map((tile, idx) => (
            <React.Fragment key={idx}>
              <div className="figural-cell-wrap">
                <FiguralTileSvg
                  tile={tile}
                  size={74}
                  label={
                    tile.isUnknown
                      ? 'Gambar yang ditanyakan'
                      : `Gambar urutan ${idx + 1}`
                  }
                />
                <span className="figural-step-idx tabular-num">
                  {tile.isUnknown ? '?' : idx + 1}
                </span>
              </div>
              {idx < visual.tiles.length - 1 && (
                <span className="figural-arrow-sep" aria-hidden="true">
                  →
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
        {visual.caption && (
          <figcaption className="figural-caption">{visual.caption}</figcaption>
        )}
      </figure>
    );
  }

  if (visual.kind === 'analogy') {
    return (
      <figure
        className="figural-stage is-analogy"
        data-testid="figural-diagram"
        aria-label={visual.caption || 'Analogi gambar TIU Figural'}
      >
        <div className="figural-row">
          <FiguralTileSvg tile={visual.a} size={74} label="Gambar pertama" />
          <span className="figural-op-sep" aria-hidden="true">
            :
          </span>
          <FiguralTileSvg tile={visual.b} size={74} label="Gambar kedua" />
          <span className="figural-op-sep is-major" aria-hidden="true">
            ::
          </span>
          <FiguralTileSvg tile={visual.c} size={74} label="Gambar ketiga" />
          <span className="figural-op-sep" aria-hidden="true">
            :
          </span>
          <FiguralTileSvg
            tile={{ isUnknown: true }}
            size={74}
            label="Gambar pasangan yang dicari"
          />
        </div>
        {visual.caption && (
          <figcaption className="figural-caption">{visual.caption}</figcaption>
        )}
      </figure>
    );
  }

  // matrix3x3 (9-box CAT 2026-2027 reasoning)
  return (
    <figure
      className="figural-stage is-matrix"
      data-testid="figural-diagram"
      aria-label={visual.caption || 'Penalaran matriks 3x3 TIU Figural'}
    >
      <div className="figural-matrix-grid">
        {visual.cells.slice(0, 9).map((cell, idx) => (
          <FiguralTileSvg
            key={idx}
            tile={cell}
            size={70}
            label={
              cell.isUnknown
                ? 'Sel matriks tanda tanya'
                : `Sel matriks ${idx + 1}`
            }
          />
        ))}
      </div>
      {visual.caption && (
        <figcaption className="figural-caption">{visual.caption}</figcaption>
      )}
    </figure>
  );
}

export { FiguralDiagram };
