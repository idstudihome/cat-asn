import { useEffect, type RefObject } from 'react';
import {
  computeSpotlightCoords,
  getRuntimeMotionEnvironment,
  shouldEnableSmoothMotion
} from '../../engine/motionCapabilities';

/**
 * Orchestrates Landing Page motion ONLY when `active === true`:
 * 1. Lenis smooth wheel scrolling (`smoothWheel: true, syncTouch: false`) synced with GSAP ScrollTrigger & ticker.
 * 2. GSAP Text Mask Reveal (`clip-path` + `y` translation) & card stagger (`expo.out` / `power4.out`, `once: true`)
 *    wrapped in `gsap.context()` + `gsap.matchMedia()` with full `ctx.revert()` on cleanup.
 * 3. Subtle Spotlight Glare (`--mx`, `--my` CSS custom properties) throttled via `requestAnimationFrame`
 *    on `pointer: fine` devices with ZERO React state re-renders.
 * 4. 100% destroyed when entering Ruang Ujian, Login Modal, or Admin Panel.
 */
export function useLandingMotion(
  rootRef: RefObject<HTMLElement | null>,
  active: boolean
): void {
  useEffect(() => {
    const rootEl = rootRef.current;
    if (!active || !rootEl) return;

    const env = getRuntimeMotionEnvironment();
    const allowMotion = shouldEnableSmoothMotion(env);

    // 1. Subtle Spotlight Glare (pointer: fine only, rAF-throttled, zero React re-renders)
    let pointerRafId: number | null = null;
    let lastEvent: PointerEvent | null = null;
    const isFinePointer = Boolean(
      typeof window !== 'undefined' &&
        window.matchMedia?.('(pointer: fine)')?.matches
    );

    const handlePointerMove = (e: PointerEvent) => {
      lastEvent = e;
      if (pointerRafId !== null) return;
      pointerRafId = requestAnimationFrame(() => {
        pointerRafId = null;
        if (!lastEvent || !rootRef.current) return;
        const target = (lastEvent.target as HTMLElement | null)?.closest<HTMLElement>(
          '.spotlight-surface'
        );
        if (!target) return;
        const rect = target.getBoundingClientRect();
        const { xPx, yPx } = computeSpotlightCoords(
          lastEvent.clientX,
          lastEvent.clientY,
          rect
        );
        target.style.setProperty('--mx', `${xPx}px`);
        target.style.setProperty('--my', `${yPx}px`);
      });
    };

    if (isFinePointer && allowMotion) {
      rootEl.addEventListener('pointermove', handlePointerMove, {
        passive: true
      });
    }

    if (!allowMotion) {
      return () => {
        if (pointerRafId !== null) cancelAnimationFrame(pointerRafId);
        rootEl.removeEventListener('pointermove', handlePointerMove);
      };
    }

    let cancelled = false;
    let cleanupMotion: (() => void) | null = null;

    const initTimer = window.setTimeout(async () => {
      if (cancelled || !rootRef.current) return;
      try {
        const [gsapMod, scrollTriggerMod, lenisMod] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
          import('lenis')
        ]);
        if (cancelled || !rootRef.current) return;

        const gsap = gsapMod.gsap || gsapMod.default;
        const ScrollTrigger =
          scrollTriggerMod.ScrollTrigger || scrollTriggerMod.default;
        const LenisClass = lenisMod.default;

        gsap.registerPlugin(ScrollTrigger);

        // Initialize Lenis only on Landing Page with native mobile touch preserved
        const lenis = new LenisClass({
          smoothWheel: true,
          syncTouch: false,
          lerp: 0.11
        });

        lenis.on('scroll', ScrollTrigger.update);

        const tickerFn = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);

        const mm = gsap.matchMedia();
        const ctx = gsap.context(() => {
          mm.add('(prefers-reduced-motion: no-preference)', () => {
            const headlines = gsap.utils.toArray<HTMLElement>(
              '.gsap-mask-reveal'
            );
            headlines.forEach(el => {
              gsap.from(el, {
                y: 10,
                duration: 0.48,
                ease: 'power3.out',
                immediateRender: false,
                clearProps: 'transform,opacity,clipPath',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 95%',
                  once: true
                }
              });
            });

            const pkgCards = gsap.utils.toArray<HTMLElement>(
              '.sales-package-card'
            );
            if (pkgCards.length > 0) {
              gsap.from(pkgCards, {
                y: 14,
                duration: 0.5,
                stagger: 0.05,
                ease: 'power3.out',
                immediateRender: false,
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: pkgCards[0],
                  start: 'top 93%',
                  once: true
                }
              });
            }

            const stepCards = gsap.utils.toArray<HTMLElement>(
              '.seamless-step-card'
            );
            if (stepCards.length > 0) {
              gsap.from(stepCards, {
                y: 12,
                duration: 0.46,
                stagger: 0.04,
                ease: 'power3.out',
                immediateRender: false,
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: stepCards[0],
                  start: 'top 94%',
                  once: true
                }
              });
            }
          });
        }, rootRef.current);

        ScrollTrigger.refresh();

        cleanupMotion = () => {
          try {
            mm.revert();
            ctx.revert();
            gsap.ticker.remove(tickerFn);
            lenis.destroy();
          } catch {
            // Ignore teardown errors
          }
        };
      } catch {
        // Graceful no-op if motion modules fail to load in headless/JSDOM test env
      }
    }, 45);

    return () => {
      cancelled = true;
      window.clearTimeout(initTimer);
      if (pointerRafId !== null) {
        cancelAnimationFrame(pointerRafId);
        pointerRafId = null;
      }
      rootEl.removeEventListener('pointermove', handlePointerMove);
      if (cleanupMotion) {
        cleanupMotion();
        cleanupMotion = null;
      }
    };
  }, [rootRef, active]);
}
