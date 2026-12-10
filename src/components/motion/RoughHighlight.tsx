import React, { useEffect, useRef } from 'react';
import {
  getRuntimeMotionEnvironment,
  shouldEnableSmoothMotion
} from '../../engine/motionCapabilities';

interface RoughHighlightProps {
  children: React.ReactNode;
  type?: 'underline' | 'highlight' | 'box';
  color?: string;
  strokeWidth?: number;
  iterations?: number;
}

/**
 * Editorial Rough Notation annotation that triggers once when scrolled into view
 * via IntersectionObserver and cleans up its SVG overlay on unmount.
 */
export default function RoughHighlight({
  children,
  type = 'underline',
  color = 'rgba(255, 176, 32, 0.78)',
  strokeWidth = 2,
  iterations = 2
}: RoughHighlightProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    const env = getRuntimeMotionEnvironment();
    if (!shouldEnableSmoothMotion(env)) return;

    let cancelled = false;
    let annotation: { show: () => void; remove: () => void } | null = null;
    let observer: IntersectionObserver | null = null;

    const triggerAnnotation = async () => {
      try {
        const mod = await import('rough-notation');
        if (cancelled || !spanRef.current) return;
        annotation = mod.annotate(spanRef.current, {
          type,
          color,
          strokeWidth,
          iterations,
          padding: type === 'underline' ? 2 : 3,
          animationDuration: 520,
          multiline: true
        });
        annotation?.show();
      } catch {
        // Graceful no-op if dynamic import is unavailable
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        entries => {
          const entry = entries[0];
          if (entry?.isIntersecting) {
            observer?.disconnect();
            observer = null;
            void triggerAnnotation();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
    } else {
      void triggerAnnotation();
    }

    return () => {
      cancelled = true;
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (annotation) {
        try {
          annotation.remove();
        } catch {
          // Ignore teardown errors
        }
        annotation = null;
      }
    };
  }, [type, color, strokeWidth, iterations]);

  return (
    <span ref={spanRef} className="editorial-rough-highlight">
      {children}
    </span>
  );
}
