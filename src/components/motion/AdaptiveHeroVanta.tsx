import React, { useEffect, useRef } from 'react';
import {
  getRuntimeMotionEnvironment,
  shouldEnableVantaWebGL
} from '../../engine/motionCapabilities';

interface VantaEffectInstance {
  destroy?: () => void;
  resize?: () => void;
  req?: number;
  renderer?: {
    dispose?: () => void;
    forceContextLoss?: () => void;
  };
}

interface AdaptiveHeroVantaProps {
  active: boolean;
}

/**
 * Adaptive Hero Background:
 * - Always renders a 0-KB CSS Mesh Aurora + ultra-lightweight SVG micro-grain immediately.
 * - On capable desktop GPUs (width >= 768, not saveData, not reduced-motion, hardware WebGL),
 *   lazy-loads Three.js + Vanta FOG after first paint inside try/catch.
 * - Automatically pauses rendering when scrolled out of viewport via IntersectionObserver.
 * - Fully disposes WebGL resources and destroys the Vanta instance on unmount or when leaving Home.
 */
export default function AdaptiveHeroVanta({ active }: AdaptiveHeroVantaProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!active || !container) return;

    const env = getRuntimeMotionEnvironment();
    if (!shouldEnableVantaWebGL(env)) {
      return;
    }

    let cancelled = false;
    let effect: VantaEffectInstance | null = null;
    let observer: IntersectionObserver | null = null;

    const timerId = window.setTimeout(async () => {
      if (cancelled || !mountRef.current) return;
      try {
        const [threeMod, vantaMod] = await Promise.all([
          import('three'),
          import('vanta/dist/vanta.fog.min')
        ]);
        if (cancelled || !mountRef.current) return;

        const THREE = (threeMod as unknown as { default?: unknown }).default || threeMod;
        const win = window as Window & { THREE?: unknown };
        if (!win.THREE) {
          win.THREE = THREE;
        }
        const vantaFactory =
          (vantaMod as unknown as { default?: (opts: Record<string, unknown>) => VantaEffectInstance })
            .default ||
          (vantaMod as unknown as (opts: Record<string, unknown>) => VantaEffectInstance);

        if (typeof vantaFactory !== 'function') return;

        effect = vantaFactory({
          el: mountRef.current,
          THREE,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          highlightColor: 0xffb020,
          midtoneColor: 0x152e69,
          lowlightColor: 0x0a193d,
          baseColor: 0x07122b,
          blurFactor: 0.64,
          speed: 0.55,
          zoom: 0.9
        });

        if (typeof IntersectionObserver !== 'undefined' && mountRef.current) {
          observer = new IntersectionObserver(
            entries => {
              const entry = entries[0];
              if (!entry || !effect) return;
              const canvasEl = mountRef.current?.querySelector('canvas');
              if (!entry.isIntersecting) {
                if (effect.req) {
                  cancelAnimationFrame(effect.req);
                  effect.req = undefined;
                }
                if (canvasEl) {
                  canvasEl.style.visibility = 'hidden';
                }
              } else {
                if (canvasEl) {
                  canvasEl.style.visibility = 'visible';
                }
                try {
                  effect.resize?.();
                } catch {
                  // Ignore transient resize errors during layout transition
                }
              }
            },
            { threshold: 0.02 }
          );
          observer.observe(mountRef.current);
        }
      } catch {
        // Graceful fallback to CSS Mesh Aurora if WebGL initialization fails
      }
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (effect) {
        try {
          if (effect.req) cancelAnimationFrame(effect.req);
          if (typeof effect.destroy === 'function') {
            effect.destroy();
          } else {
            effect.renderer?.dispose?.();
          }
        } catch {
          // Ignore teardown errors
        }
        effect = null;
      }
      if (container) {
        container.querySelectorAll('canvas').forEach(c => c.remove());
      }
    };
  }, [active]);

  return (
    <div
      className="hero-adaptive-backdrop"
      aria-hidden="true"
      data-testid="hero-adaptive-backdrop"
    >
      <div className="hero-mesh-aurora" />
      <div ref={mountRef} className="hero-vanta-canvas-layer" />
      <div className="hero-micro-grain" />
    </div>
  );
}
