import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildScrambleFrame,
  getRuntimeMotionEnvironment,
  shouldEnableSmoothMotion
} from '../../engine/motionCapabilities';

interface TextScrambleProps {
  text: string;
  durationMs?: number;
  triggerOnHover?: boolean;
  className?: string;
}

/**
 * Fast, measured Text Scramble (280-360ms) with zero layout shift (CLS = 0).
 * Used strictly on high-impact badges, key metric numbers, or primary CTA hover.
 */
export default function TextScramble({
  text,
  durationMs = 320,
  triggerOnHover = false,
  className = ''
}: TextScrambleProps) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);

  const runScramble = useCallback(
    (target: string) => {
      const env = getRuntimeMotionEnvironment();
      if (!shouldEnableSmoothMotion(env)) {
        setDisplay(target);
        return;
      }
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        setDisplay(buildScrambleFrame(target, progress));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
        }
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [durationMs]
  );

  useEffect(() => {
    setDisplay(text);
    runScramble(text);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [text, runScramble]);

  return (
    <span
      className={`zero-cls-scramble ${className}`.trim()}
      onMouseEnter={triggerOnHover ? () => runScramble(text) : undefined}
    >
      {display}
    </span>
  );
}
