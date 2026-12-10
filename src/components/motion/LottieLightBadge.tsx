import React, { useEffect, useRef } from 'react';
import {
  getRuntimeMotionEnvironment,
  shouldEnableSmoothMotion
} from '../../engine/motionCapabilities';
import diagnosticPulseData from '../../assets/lottie/diagnostic-pulse.json';
import celebrationBadgeData from '../../assets/lottie/celebration-badge.json';

interface LottieLightBadgeProps {
  variant: 'diagnostic-pulse' | 'celebration-badge';
  loop?: boolean;
  size?: number;
  className?: string;
}

/**
 * Ultra-lightweight Lottie SVG micro-illustration using `lottie-web/build/player/lottie_light`
 * loaded dynamically after first paint and playing local JSON vector assets (< 3 KB).
 */
export default function LottieLightBadge({
  variant,
  loop = true,
  size = 28,
  className = ''
}: LottieLightBadgeProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const env = getRuntimeMotionEnvironment();
    const allowMotion = shouldEnableSmoothMotion(env);

    let cancelled = false;
    let animInstance: {
      destroy?: () => void;
      goToAndStop?: (value: number, isFrame?: boolean) => void;
    } | null = null;

    const timerId = window.setTimeout(async () => {
      if (cancelled || !containerRef.current) return;
      try {
        const lottieMod = await import(
          'lottie-web/build/player/lottie_light'
        );
        if (cancelled || !containerRef.current) return;
        type LottieLoader = {
          loadAnimation?: (opts: Record<string, unknown>) => typeof animInstance;
        };
        const rawMod = lottieMod as unknown as {
          default?: LottieLoader;
        } & LottieLoader;
        const lottie: LottieLoader = rawMod.default || rawMod;

        if (typeof lottie.loadAnimation !== 'function') return;

        const animationData =
          variant === 'celebration-badge'
            ? celebrationBadgeData
            : diagnosticPulseData;

        animInstance = lottie.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: allowMotion ? loop : false,
          autoplay: allowMotion,
          animationData
        });

        if (!allowMotion && animInstance?.goToAndStop) {
          animInstance.goToAndStop(25, true);
        }
      } catch {
        // Graceful fallback if lottie_light fails in non-browser test env
      }
    }, 40);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (animInstance) {
        try {
          animInstance.destroy?.();
        } catch {
          // Ignore teardown errors
        }
        animInstance = null;
      }
      if (el) {
        el.innerHTML = '';
      }
    };
  }, [variant, loop]);

  return (
    <span
      ref={containerRef}
      className={`lottie-light-badge ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
      data-testid={`lottie-${variant}`}
    />
  );
}
