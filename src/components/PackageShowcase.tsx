import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseMedical,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  GraduationCap,
  Landmark,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  TrendingUp,
  X
} from 'lucide-react';
import { formatRupiah, formatRupiahDot, isPackagePromoActive } from '../engine/localCatStorage';
import {
  formatShareCountId,
  getPackageShareCount,
  sharePackageLink
} from '../engine/packageShare';
import type { SalesPackage2027, TrialTrackId } from '../types';

export const PROMO_COUNTDOWN_SECONDS = 4 * 3600 + 21 * 60 + 54; // 04:21:54 (15714 detik)
const PROMO_DEADLINE_STORAGE_KEY = 'cat_promo_countdown_deadline_v2';
const CLONE_EDGE_COUNT = 3;

export function getCircularOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 0) return 0;
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

export function formatPromoCountdown(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) ? Math.max(0, Math.floor(totalSeconds)) : 0;
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getOrInitPromoDeadline(nowMs: number = Date.now()): number {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(PROMO_DEADLINE_STORAGE_KEY);
      if (raw) {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed > nowMs - 60_000) {
          return parsed;
        }
      }
      const next = nowMs + PROMO_COUNTDOWN_SECONDS * 1000;
      window.sessionStorage.setItem(PROMO_DEADLINE_STORAGE_KEY, String(next));
      return next;
    }
  } catch {
    // Abaikan jika storage diblokir (mode privat ketat)
  }
  return nowMs + PROMO_COUNTDOWN_SECONDS * 1000;
}

export interface PackageShowcaseProps {
  packages: SalesPackage2027[];
  highlightedPkgId?: string | null;
  onBuyPackage: (pkgId: string) => void;
  onTryFreeDemo?: (trackId: TrialTrackId) => void;
}

function getPackageIcon(trackType: SalesPackage2027['trackType']) {
  switch (trackType) {
    case 'cpns_teknis':
      return ShieldCheck;
    case 'pppk_guru_bidang':
      return GraduationCap;
    case 'pppk_nakes':
      return Stethoscope;
    case 'non_guru':
      return Building2;
    case 'ukom_nakes':
      return BriefcaseMedical;
    case 'kedinasan':
      return Landmark;
    default:
      return Award;
  }
}

function getBadgeMeta(pkg: SalesPackage2027): {
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  toneClass: string;
} {
  switch (pkg.trackType) {
    case 'cpns_teknis':
      return { Icon: Flame, toneClass: 'is-hot' };
    case 'pppk_guru_bidang':
      return { Icon: Sparkles, toneClass: 'is-fav' };
    case 'pppk_nakes':
      return { Icon: BadgeCheck, toneClass: 'is-complete' };
    case 'non_guru':
      return { Icon: TrendingUp, toneClass: 'is-grow' };
    case 'ukom_nakes':
      return { Icon: ShieldCheck, toneClass: 'is-trust' };
    case 'kedinasan':
      return { Icon: Flame, toneClass: 'is-pop' };
    default:
      return { Icon: Award, toneClass: 'is-hot' };
  }
}

function calcSavePercent(original: number, current: number): number {
  if (!Number.isFinite(original) || !Number.isFinite(current) || original <= current || original <= 0) {
    return 0;
  }
  return Math.round(((original - current) / original) * 100);
}

function isFeaturedPackage(pkg: SalesPackage2027): boolean {
  return /laris|favorit|unggulan|terbaik/i.test(pkg.badge || '');
}

function getPackageHighlights(pkg: SalesPackage2027): string[] {
  if (Array.isArray(pkg.highlights) && pkg.highlights.length >= 5) {
    return pkg.highlights.slice(0, 5);
  }
  const commonTail = [
    'Update soal realtime kisi-kisi terbaru',
    'Sekali bayar, akses materi selamanya',
    'Simulasi CAT standar BKN & bobot akurat',
    'Pembahasan lengkap & evaluasi skor otomatis'
  ];
  switch (pkg.trackType) {
    case 'cpns_teknis':
      return ['Bank soal TWK, TIU, TKP & SKB terkurasi', ...commonTail];
    case 'pppk_guru_bidang':
      return ['SJT Pedagogik 1–5, Manajerial & Wawancara', ...commonTail];
    case 'pppk_nakes':
      return ['Kompetensi Nakes, Manajerial & Wawancara', ...commonTail];
    case 'non_guru':
      return ['Teknis Jabatan, Administrasi & Sosial Kultural', ...commonTail];
    case 'ukom_nakes':
      return ['Bank kasus UKOM Perawat, Bidan & Apoteker', ...commonTail];
    case 'kedinasan':
      return ['SKD Kedinasan TWK, TIU, TKP berwaktu nyata', ...commonTail];
    default:
      return ['Bank soal lengkap sesuai formasi resmi', ...commonTail];
  }
}

interface SlideEntry {
  key: string;
  pkg: SalesPackage2027;
  realIndex: number;
  isClone: boolean;
}

export const PackageShowcase: React.FC<PackageShowcaseProps> = ({
  packages,
  highlightedPkgId,
  onBuyPackage,
  onTryFreeDemo
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());
  const rafMoveRef = useRef<number | null>(null);
  const rafScrollRef = useRef<number | null>(null);
  const rafDeckRef = useRef<number | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initializedRef = useRef(false);
  const isJumpingRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const currentSlotRef = useRef(CLONE_EDGE_COUNT);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchSwipedRef = useRef(false);

  const detailScrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailPkg, setDetailPkg] = useState<SalesPackage2027 | null>(null);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [shareCountMap, setShareCountMap] = useState<Record<string, number>>({});
  const [shareNotice, setShareNotice] = useState<{ pkgId: string; message: string } | null>(null);
  const [shareJustDoneId, setShareJustDoneId] = useState<string | null>(null);
  const shareResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(() => {
    const deadline = getOrInitPromoDeadline();
    return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  });

  const cloneCount = packages.length >= CLONE_EDGE_COUNT ? CLONE_EDGE_COUNT : packages.length;

  useEffect(() => {
    if (!initializedRef.current) {
      currentSlotRef.current = cloneCount;
    }
  }, [cloneCount]);

  // Seamless circular track: [tail clones] + [real 6 packages] + [head clones]
  // Clones sit immediately beside Card 1 & Card 6 so start and end connect side-by-side.
  const slides = useMemo<SlideEntry[]>(() => {
    if (packages.length === 0) return [];
    const total = packages.length;
    const tail: SlideEntry[] = packages.slice(total - cloneCount).map((pkg, i) => ({
      key: `clone-prev-${pkg.id}-${i}`,
      pkg,
      realIndex: total - cloneCount + i,
      isClone: true
    }));
    const real: SlideEntry[] = packages.map((pkg, i) => ({
      key: `real-${pkg.id}`,
      pkg,
      realIndex: i,
      isClone: false
    }));
    const head: SlideEntry[] = packages.slice(0, cloneCount).map((pkg, i) => ({
      key: `clone-next-${pkg.id}-${i}`,
      pkg,
      realIndex: i,
      isClone: true
    }));
    return [...tail, ...real, ...head];
  }, [packages, cloneCount]);

  // Countdown timer starting from 04:21:54 when user enters
  useEffect(() => {
    const deadline = getOrInitPromoDeadline();
    const syncRemaining = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemainingSeconds(left);
      return left;
    };
    syncRemaining();
    const intervalId = window.setInterval(() => {
      const left = syncRemaining();
      if (left <= 0) {
        window.clearInterval(intervalId);
      }
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      reducedMotionRef.current = mq.matches;
    };
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const syncDetailScrollHint = useCallback(() => {
    const el = detailScrollRef.current;
    if (!el) {
      setCanScrollDown(false);
      return;
    }
    const overflow = el.scrollHeight - el.clientHeight > 6;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 8;
    setCanScrollDown(overflow && !atBottom);
  }, []);

  useEffect(() => {
    if (!detailPkg) return;
    const scrollY =
      typeof window !== 'undefined'
        ? window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0
        : 0;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyLeft = document.body.style.left;
    const prevBodyRight = document.body.style.right;
    const prevBodyWidth = document.body.style.width;
    const prevBodyOverscroll = document.body.style.overscrollBehavior;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehavior;

    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overscrollBehavior = 'none';
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehavior = 'none';

    // Always start detail content from the very top
    if (detailScrollRef.current) {
      detailScrollRef.current.scrollTop = 0;
    }
    const rafId = window.requestAnimationFrame(() => {
      if (detailScrollRef.current) {
        detailScrollRef.current.scrollTop = 0;
      }
      syncDetailScrollHint();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailPkg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', syncDetailScrollHint);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', syncDetailScrollHint);
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.left = prevBodyLeft;
      document.body.style.right = prevBodyRight;
      document.body.style.width = prevBodyWidth;
      document.body.style.overscrollBehavior = prevBodyOverscroll;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.documentElement.style.overscrollBehavior = prevHtmlOverscroll;
      if (scrollY > 0) {
        try {
          window.scrollTo(0, scrollY);
        } catch {
          // Guard for non-browser test environments (jsdom)
        }
      }
    };
  }, [detailPkg, syncDetailScrollHint]);

  useEffect(() => {
    return () => {
      if (rafMoveRef.current !== null) cancelAnimationFrame(rafMoveRef.current);
      if (rafScrollRef.current !== null) cancelAnimationFrame(rafScrollRef.current);
      if (rafDeckRef.current !== null) cancelAnimationFrame(rafDeckRef.current);
      if (settleTimerRef.current !== null) clearTimeout(settleTimerRef.current);
      if (shareResetTimerRef.current !== null) clearTimeout(shareResetTimerRef.current);
    };
  }, []);

  const handleShareDetailPackage = useCallback(async (pkg: SalesPackage2027) => {
    const result = await sharePackageLink(pkg);
    setShareCountMap(prev => ({ ...prev, [pkg.id]: result.count }));
    if (result.status === 'cancelled') return;
    setShareJustDoneId(pkg.id);
    setShareNotice({ pkgId: pkg.id, message: result.message });
    if (shareResetTimerRef.current !== null) {
      clearTimeout(shareResetTimerRef.current);
    }
    shareResetTimerRef.current = setTimeout(() => {
      setShareJustDoneId(prev => (prev === pkg.id ? null : prev));
    }, 2400);
  }, []);

  // Helper: compute exact scrollLeft for any slide slot index
  const getScrollLeftForSlot = useCallback((slotIdx: number): number => {
    const container = gridRef.current;
    const slideEl = slideRefs.current[slotIdx];
    if (!container || !slideEl) return 0;
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    if (isMobile) {
      return slideEl.offsetLeft - (container.clientWidth - slideEl.offsetWidth) / 2;
    }
    return slideEl.offsetLeft - 4;
  }, []);

  // Helper: silently jump scrollLeft with no smooth animation
  const instantJumpToSlot = useCallback(
    (slotIdx: number) => {
      const container = gridRef.current;
      currentSlotRef.current = slotIdx;
      if (!container) return;
      isJumpingRef.current = true;
      const targetLeft = Math.max(0, getScrollLeftForSlot(slotIdx));
      const prevBehavior = container.style.scrollBehavior;
      const prevSnap = container.style.scrollSnapType;
      container.style.scrollBehavior = 'auto';
      container.style.scrollSnapType = 'none';
      container.scrollLeft = targetLeft;
      // Restore on next frame so transitions never flash
      requestAnimationFrame(() => {
        container.style.scrollBehavior = prevBehavior;
        container.style.scrollSnapType = prevSnap;
        isJumpingRef.current = false;
      });
    },
    [getScrollLeftForSlot]
  );

  // Subtle horizontal Deck Scale effect on desktop/tablet only (mobile uses 3D stacked CSS depth)
  const applyDeckScaleEffect = useCallback(() => {
    const container = gridRef.current;
    if (!container || reducedMotionRef.current) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    if (isMobile) {
      slideRefs.current.forEach(slideEl => {
        if (!slideEl) return;
        slideEl.style.removeProperty('--deck-scale');
        slideEl.style.removeProperty('--deck-opacity');
      });
      return;
    }
    const center = container.scrollLeft + container.clientWidth / 2;
    const halfSpan = Math.max(1, container.clientWidth / 2);

    slideRefs.current.forEach(slideEl => {
      if (!slideEl) return;
      const slideCenter = slideEl.offsetLeft + slideEl.offsetWidth / 2;
      const normDist = Math.min(1.4, Math.abs(slideCenter - center) / halfSpan);
      const scale = Math.max(0.945, 1 - Math.max(0, normDist - 0.35) * 0.058);
      const opacity = Math.max(0.84, 1 - Math.max(0, normDist - 0.45) * 0.16);
      slideEl.style.setProperty('--deck-scale', scale.toFixed(3));
      slideEl.style.setProperty('--deck-opacity', opacity.toFixed(3));
    });
  }, []);

  // Subtle vertical sticky Card Deck Scale-Down on page scroll
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateStickyDeck = () => {
      const section = sectionRef.current;
      if (!section) return;
      if (reducedMotionRef.current) {
        section.style.setProperty('--section-deck-scale', '1');
        return;
      }
      const rect = section.getBoundingClientRect();
      // Gently scales down as user scrolls section off the top edge
      if (rect.top < 0 && rect.bottom > 0) {
        const progress = Math.min(1, Math.abs(rect.top) / Math.max(1, rect.height * 1.15));
        const scale = 1 - progress * 0.032;
        section.style.setProperty('--section-deck-scale', scale.toFixed(4));
      } else {
        section.style.setProperty('--section-deck-scale', '1');
      }
    };
    const onScroll = () => {
      if (rafDeckRef.current !== null) cancelAnimationFrame(rafDeckRef.current);
      rafDeckRef.current = requestAnimationFrame(updateStickyDeck);
    };
    updateStickyDeck();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafDeckRef.current !== null) cancelAnimationFrame(rafDeckRef.current);
    };
  }, []);

  // Initialize starting position on real Card 1 (slot = cloneCount)
  useEffect(() => {
    if (initializedRef.current || packages.length === 0) return;
    const timer = requestAnimationFrame(() => {
      instantJumpToSlot(cloneCount);
      applyDeckScaleEffect();
      initializedRef.current = true;
    });
    return () => cancelAnimationFrame(timer);
  }, [packages.length, cloneCount, instantJumpToSlot, applyDeckScaleEffect]);

  // Keep seamless position aligned when resizing between desktop/tablet/mobile
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer !== null) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        instantJumpToSlot(currentSlotRef.current);
        applyDeckScaleEffect();
      }, 120);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (resizeTimer !== null) clearTimeout(resizeTimer);
    };
  }, [instantJumpToSlot, applyDeckScaleEffect]);

  const getClosestSlot = useCallback((): number => {
    const container = gridRef.current;
    if (!container || slides.length === 0) return currentSlotRef.current;
    // Fallback for non-laid-out environments (e.g., jsdom where offsetLeft/scrollWidth are 0)
    if (container.scrollWidth === 0 && container.clientWidth === 0) {
      return currentSlotRef.current;
    }
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    const targetRef = isMobile
      ? container.scrollLeft + container.clientWidth / 2
      : container.scrollLeft + 4;
    let bestSlot = cloneCount;
    let bestDist = Number.POSITIVE_INFINITY;
    slideRefs.current.forEach((slideEl, slotIdx) => {
      if (!slideEl) return;
      const anchor = isMobile
        ? slideEl.offsetLeft + slideEl.offsetWidth / 2
        : slideEl.offsetLeft;
      const dist = Math.abs(anchor - targetRef);
      if (dist < bestDist) {
        bestDist = dist;
        bestSlot = slotIdx;
      }
    });
    return bestSlot;
  }, [cloneCount, slides.length]);

  const smoothMoveToSlot = useCallback(
    (slotIdx: number, nextRealIdx: number) => {
      const container = gridRef.current;
      const total = packages.length;
      if (!container || total === 0) return;

      const wrappedReal = ((nextRealIdx % total) + total) % total;
      currentSlotRef.current = slotIdx;
      setActiveIndex(wrappedReal);

      isProgrammaticScrollRef.current = true;
      const targetLeft = Math.max(0, getScrollLeftForSlot(slotIdx));
      const behavior: ScrollBehavior = reducedMotionRef.current ? 'auto' : 'smooth';
      container.style.scrollSnapType = 'none';

      if (typeof container.scrollTo === 'function') {
        container.scrollTo({ left: targetLeft, behavior });
      } else {
        container.scrollLeft = targetLeft;
      }

      if (settleTimerRef.current !== null) clearTimeout(settleTimerRef.current);
      settleTimerRef.current = setTimeout(() => {
        container.style.scrollSnapType = '';
        // If we landed inside either clone edge, invisibly snap to the real twin
        if (slotIdx < cloneCount || slotIdx >= cloneCount + total) {
          instantJumpToSlot(cloneCount + wrappedReal);
        }
        isProgrammaticScrollRef.current = false;
        applyDeckScaleEffect();
      }, reducedMotionRef.current ? 40 : 560);
    },
    [packages.length, cloneCount, getScrollLeftForSlot, instantJumpToSlot, applyDeckScaleEffect]
  );

  // Scroll carousel horizontally to highlighted package if triggered from Hero Carousel
  useEffect(() => {
    if (!highlightedPkgId) return;
    const idx = packages.findIndex(p => p.id === highlightedPkgId);
    if (idx < 0) return;
    smoothMoveToSlot(cloneCount + idx, idx);
  }, [highlightedPkgId, packages, cloneCount, smoothMoveToSlot]);

  // Handle manual swipe/scroll syncing + invisible wrap when resting in clone zone (non-mobile)
  const handleCarouselScroll = useCallback(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    if (isMobile || isJumpingRef.current) return;
    if (rafScrollRef.current !== null) cancelAnimationFrame(rafScrollRef.current);
    rafScrollRef.current = requestAnimationFrame(() => {
      applyDeckScaleEffect();
      if (isProgrammaticScrollRef.current) return;
      const slot = getClosestSlot();
      currentSlotRef.current = slot;
      const total = packages.length;
      if (total > 0) {
        const realIdx = (((slot - cloneCount) % total) + total) % total;
        setActiveIndex(realIdx);
      }
    });

    if (isProgrammaticScrollRef.current) return;
    if (settleTimerRef.current !== null) clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      if (isJumpingRef.current || isProgrammaticScrollRef.current || packages.length === 0) return;
      const slot = getClosestSlot();
      const total = packages.length;
      if (slot < cloneCount || slot >= cloneCount + total) {
        const realIdx = (((slot - cloneCount) % total) + total) % total;
        instantJumpToSlot(cloneCount + realIdx);
        applyDeckScaleEffect();
      }
    }, 220);
  }, [applyDeckScaleEffect, getClosestSlot, packages.length, cloneCount, instantJumpToSlot]);

  const handlePrev = useCallback(() => {
    const total = packages.length;
    if (total === 0) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    if (isMobile) {
      setActiveIndex(prev => {
        const next = (prev - 1 + total) % total;
        currentSlotRef.current = cloneCount + next;
        return next;
      });
      return;
    }
    let curSlot = getClosestSlot();
    if (curSlot < cloneCount) {
      const container = gridRef.current;
      const jumpedSlot = curSlot + total;
      if (container) {
        const prevBehavior = container.style.scrollBehavior;
        container.style.scrollBehavior = 'auto';
        container.scrollLeft = Math.max(0, getScrollLeftForSlot(jumpedSlot));
        container.style.scrollBehavior = prevBehavior;
      }
      curSlot = jumpedSlot;
      currentSlotRef.current = jumpedSlot;
    }
    // Use clone directly left of real Card 1 so Card 6 glides in seamlessly!
    const targetSlot = Math.max(0, curSlot - 1);
    const nextReal = (((targetSlot - cloneCount) % total) + total) % total;
    smoothMoveToSlot(targetSlot, nextReal);
  }, [packages.length, cloneCount, getClosestSlot, getScrollLeftForSlot, smoothMoveToSlot]);

  const handleNext = useCallback(() => {
    const total = packages.length;
    if (total === 0) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    if (isMobile) {
      setActiveIndex(prev => {
        const next = (prev + 1) % total;
        currentSlotRef.current = cloneCount + next;
        return next;
      });
      return;
    }
    let curSlot = getClosestSlot();
    if (curSlot >= cloneCount + total) {
      const container = gridRef.current;
      const jumpedSlot = curSlot - total;
      if (container) {
        const prevBehavior = container.style.scrollBehavior;
        container.style.scrollBehavior = 'auto';
        container.scrollLeft = Math.max(0, getScrollLeftForSlot(jumpedSlot));
        container.style.scrollBehavior = prevBehavior;
      }
      curSlot = jumpedSlot;
      currentSlotRef.current = jumpedSlot;
    }
    // Use clone directly right of real Card 6 so Card 1 glides in seamlessly!
    const maxSlot = slides.length - 1;
    const targetSlot = Math.min(maxSlot, curSlot + 1);
    const nextReal = (((targetSlot - cloneCount) % total) + total) % total;
    smoothMoveToSlot(targetSlot, nextReal);
  }, [packages.length, slides.length, cloneCount, getClosestSlot, getScrollLeftForSlot, smoothMoveToSlot]);

  const handleDotClick = useCallback(
    (realIdx: number) => {
      const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
      if (isMobile) {
        currentSlotRef.current = cloneCount + realIdx;
        setActiveIndex(realIdx);
        return;
      }
      smoothMoveToSlot(cloneCount + realIdx, realIdx);
    },
    [cloneCount, smoothMoveToSlot]
  );

  // Mobile touch swipe gestures for 3D Stacked Depth Blur Carousel (never blocks vertical scroll)
  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (typeof window === 'undefined' || window.innerWidth > 768) return;
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    touchSwipedRef.current = false;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null || touchSwipedRef.current) {
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartXRef.current;
    const dy = touch.clientY - touchStartYRef.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) >= 42) {
      touchSwipedRef.current = true;
      if (dx < 0) handleNext();
      else handlePrev();
    }
  }, [handleNext, handlePrev]);

  const handleTouchEnd = useCallback(() => {
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    touchSwipedRef.current = false;
  }, []);

  // Desktop proximity border glow & gentle 3D tilt (max ±3.5°)
  const handlePointerMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === 'undefined' || window.innerWidth <= 768) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafMoveRef.current !== null) cancelAnimationFrame(rafMoveRef.current);
    rafMoveRef.current = requestAnimationFrame(() => {
      const disableTilt = reducedMotionRef.current;
      cardRefs.current.forEach(cardEl => {
        const rect = cardEl.getBoundingClientRect();
        const relX = clientX - rect.left;
        const relY = clientY - rect.top;
        cardEl.style.setProperty('--mouse-x', `${relX.toFixed(1)}px`);
        cardEl.style.setProperty('--mouse-y', `${relY.toFixed(1)}px`);

        const isInside =
          relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height;
        if (isInside && !disableTilt && rect.width > 0 && rect.height > 0) {
          const normX = relX / rect.width - 0.5;
          const normY = relY / rect.height - 0.5;
          const tiltY = Math.max(-2.4, Math.min(2.4, normX * 4.8));
          const tiltX = Math.max(-2.4, Math.min(2.4, -normY * 4.8));
          cardEl.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
          cardEl.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
        } else {
          cardEl.style.setProperty('--tilt-x', '0deg');
          cardEl.style.setProperty('--tilt-y', '0deg');
        }
      });
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (rafMoveRef.current !== null) cancelAnimationFrame(rafMoveRef.current);
    cardRefs.current.forEach(cardEl => {
      cardEl.style.setProperty('--tilt-x', '0deg');
      cardEl.style.setProperty('--tilt-y', '0deg');
      cardEl.style.setProperty('--mouse-x', '-999px');
      cardEl.style.setProperty('--mouse-y', '-999px');
    });
  }, []);

  const handleStageKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    },
    [handlePrev, handleNext]
  );

  const formattedCountdown = formatPromoCountdown(remainingSeconds);

  return (
    <section
      ref={sectionRef}
      className="pkg6-section pkg6-deck-sticky-section"
      aria-label="Pilihan paket belajar"
      data-testid="sales-packages-section"
    >
      <div className="pkg6-section-head">
        <h2>Pilih Paket Belajar</h2>
      </div>

      <div
        className="pkg6-carousel-stage"
        onKeyDown={handleStageKeyDown}
      >
        <button
          type="button"
          className="pkg6-nav-arrow is-prev"
          aria-label="Paket sebelumnya"
          data-testid="pkg-carousel-prev"
          onClick={handlePrev}
        >
          <ChevronLeft size={22} strokeWidth={2.2} className="pkg6-nav-icon" aria-hidden="true" />
        </button>

        <div
          ref={gridRef}
          className="pkg6-grid-carousel"
          data-testid="sales-packages-grid"
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          onScroll={handleCarouselScroll}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
        >
          {slides.map((entry, slotIdx) => {
            const { pkg: sp, realIndex, isClone, key } = entry;
            const IconComp = getPackageIcon(sp.trackType);
            const badgeMeta = getBadgeMeta(sp);
            const BadgeIcon = badgeMeta.Icon;
            const isActiveSlide = realIndex === activeIndex;
            const stackOffset = isClone ? 3 : getCircularOffset(realIndex, activeIndex, packages.length);
            const isHighlighted = !isClone && highlightedPkgId === sp.id;
            const isFeatured = isFeaturedPackage(sp);
            const promoActive = isPackagePromoActive(sp);
            const savePct = promoActive ? calcSavePercent(sp.originalPrice, sp.discountPrice) : 0;
            const displayPrice = promoActive ? sp.discountPrice : sp.originalPrice;
            const highlights = getPackageHighlights(sp);
            const demoTrack = sp.demoTrackId || sp.bankTrackId || 'CPNS_UMUM';

            // Keep exact 6 `.pkg6-card` / `.pkg6-card-top` DOM nodes for zero regression
            const articleClass = isClone
              ? `pkg6-deck-clone pkg6-track-${sp.trackType}${isFeatured ? ' is-featured' : ''}${isActiveSlide ? ' is-carousel-center' : ' is-carousel-peek'}`
              : `pkg6-card pkg6-track-${sp.trackType}${isFeatured ? ' is-featured' : ''}${isHighlighted ? ' is-hero-focused' : ''}${isActiveSlide ? ' is-carousel-center' : ' is-carousel-peek'}`;
            const topClass = isClone ? 'pkg6-deck-clone-top' : 'pkg6-card-top';

            return (
              <div
                key={key}
                ref={node => {
                  slideRefs.current[slotIdx] = node;
                }}
                aria-hidden={isClone ? true : undefined}
                data-clone={isClone ? 'true' : undefined}
                data-stack-offset={isClone ? undefined : String(stackOffset)}
                onClick={
                  !isClone && stackOffset !== 0
                    ? () => {
                        if (typeof window !== 'undefined' && window.innerWidth <= 768) {
                          handleDotClick(realIndex);
                        }
                      }
                    : undefined
                }
                className={`pkg6-card-perspective${isActiveSlide ? ' is-slide-active' : ' is-slide-side'}`}
              >
                <article
                  ref={node => {
                    if (isClone) return;
                    if (node) cardRefs.current.set(sp.id, node);
                    else cardRefs.current.delete(sp.id);
                  }}
                  id={isClone ? undefined : `pkg-card-${sp.id}`}
                  data-package-id={sp.id}
                  data-package-code={sp.packageCode || sp.id.toUpperCase()}
                  data-featured={isFeatured ? 'true' : undefined}
                  tabIndex={isClone ? -1 : 0}
                  className={articleClass}
                >
                  {/* Top border rail matching bottom lip gradient + Animated Conic Border Beam on hover */}
                  <div className="pkg6-border-beam" aria-hidden="true" />
                  <div className="pkg6-conic-beam" aria-hidden="true" />
                  {/* Proximity Border Glow Layer (masked subtle radial highlight on pointer move) */}
                  <div className="pkg6-proximity-glow" aria-hidden="true" />

                  <div className="pkg6-card-inner">
                    {/* Desktop-Only Clean Header: Single-Line Timer / Akses Permanen + Classic Top-Right Icon */}
                    <div className="pkg6-desktop-header">
                      <div
                        className={`pkg6-desktop-timer-box${promoActive && remainingSeconds > 0 ? ' is-live' : ' is-static'}`}
                        data-testid={isClone ? undefined : `pkg-desktop-timer-${sp.id}`}
                      >
                        {promoActive && remainingSeconds > 0 ? (
                          <>
                            <span className="pkg6-timer-pulse-dot" aria-hidden="true" />
                            <span className="pkg6-desktop-timer-label">Promo Berakhir</span>
                            <span className="pkg6-desktop-timer-value tabular-nums">
                              {formattedCountdown}
                            </span>
                          </>
                        ) : (
                          <span className="pkg6-desktop-timer-value is-permanent">
                            Akses Permanen
                          </span>
                        )}
                      </div>

                      <div className="pkg6-icon-badge pkg6-desktop-icon-badge" aria-hidden="true">
                        <IconComp size={19} strokeWidth={1.85} />
                      </div>
                    </div>

                    {/* Clean Editorial Masthead (Mobile View only via desktop CSS override) */}
                    <div className={topClass}>
                      <div className="pkg6-masthead-meta">
                        <span className={`pkg6-badge-chip ${badgeMeta.toneClass}`}>
                          <BadgeIcon size={12} strokeWidth={2.2} className="pkg6-badge-icon" />
                          <span className="pkg6-badge-label">{sp.badge}</span>
                        </span>
                        <span className="pkg6-code-kicker tabular-num" aria-hidden="true">
                          Seri {String(realIndex + 1).padStart(2, '0')} · Akses Penuh
                        </span>
                      </div>

                      <div className="pkg6-icon-badge" aria-hidden="true">
                        <IconComp size={19} strokeWidth={1.85} />
                      </div>
                    </div>

                    {/* Main Card Body */}
                    <div className="pkg6-card-body">
                      <h3 className="pkg6-title">{sp.title}</h3>
                      <p className="pkg6-summary">{sp.cardSummary || sp.subtitle}</p>

                      {/* Desktop-Only 5 Crisp Checkmark Highlights */}
                      <ul
                        className="pkg6-desktop-highlights"
                        aria-label={isClone ? undefined : `Keunggulan ${sp.title}`}
                      >
                        {highlights.map((item, hIdx) => (
                          <li key={hIdx}>
                            <span className="pkg6-check-bullet" aria-hidden="true">
                              <Check size={11} strokeWidth={3} />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Desktop-Only Machined Price Well (strict promo logic + Rp. format) */}
                      <div
                        className="pkg6-price-desktop"
                        data-testid={isClone ? undefined : `pkg-desktop-price-${sp.id}`}
                        data-promo-active={promoActive ? 'true' : 'false'}
                      >
                        {promoActive && (
                          <div className="pkg6-price-desktop-top">
                            <del className="tabular-nums">{formatRupiahDot(sp.originalPrice)}</del>
                            {savePct > 0 && (
                              <span className="pkg6-save-chip tabular-nums">Hemat {savePct}%</span>
                            )}
                          </div>
                        )}
                        <div className="pkg6-price-desktop-main">
                          <strong className="pkg6-price-desktop-value tabular-nums">
                            {formatRupiahDot(displayPrice)}
                          </strong>
                          <span className="pkg6-price-desktop-once">Sekali bayar</span>
                        </div>
                      </div>

                      {/* Clean Hairline-Separated Price Anchor with Live Countdown Timer (Mobile) */}
                      <div className="pkg6-price-block">
                        <div className="pkg6-price-strike-row">
                          {promoActive && <del className="tabular-num">{formatRupiah(sp.originalPrice)}</del>}
                          {promoActive && savePct > 0 && (
                            <span className="pkg6-save-text tabular-num">Hemat {savePct}%</span>
                          )}
                        </div>
                        <div className="pkg6-price-main-row">
                          <strong className="pkg6-price-normal tabular-num">
                            {formatRupiah(displayPrice)}
                          </strong>
                          <span className="pkg6-price-once">Sekali bayar</span>
                        </div>
                        <div className="pkg6-promo-line" data-testid={isClone ? undefined : `pkg-promo-timer-${sp.id}`}>
                          <Clock3 size={13} strokeWidth={2} aria-hidden="true" />
                          <span className="pkg6-promo-timer-copy">
                            {promoActive && remainingSeconds > 0 ? (
                              <>
                                Berakhir dalam{' '}
                                <span className="pkg6-countdown-pill tabular-num">
                                  {formattedCountdown}
                                </span>
                              </>
                            ) : (
                              <>Harga resmi aktif</>
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Mobile-Only Direct Touch Actions (44px+ comfortable thumb hitboxes) */}
                      <div className={isClone ? 'pkg6-clone-mobile-actions' : 'pkg6-mobile-actions'}>
                        <button
                          type="button"
                          tabIndex={isClone ? -1 : 0}
                          className={isClone ? 'pkg6-clone-btn-buy-mobile' : 'pkg6-btn-buy-mobile'}
                          onClick={() => onBuyPackage(sp.id)}
                        >
                          <ShoppingBag size={16} strokeWidth={2} aria-hidden="true" />
                          <span>Beli Paket Ini</span>
                        </button>
                        <button
                          type="button"
                          tabIndex={isClone ? -1 : 0}
                          className={isClone ? 'pkg6-clone-btn-detail-mobile' : 'pkg6-btn-detail-mobile'}
                          onClick={() => setDetailPkg(sp)}
                        >
                          <span>Detail Materi</span>
                        </button>
                      </div>
                    </div>

                    {/* Desktop Action Footer: Single-Row Beli Paket + Detail (both hover Gold Amber) */}
                    <div
                      className={isClone ? 'pkg6-clone-glass-overlay' : 'pkg6-glass-overlay'}
                      aria-label={isClone ? undefined : `Aksi cepat ${sp.title}`}
                    >
                      <button
                        type="button"
                        tabIndex={isClone ? -1 : 0}
                        className={isClone ? 'pkg6-clone-btn-overlay-primary' : 'pkg6-btn-overlay-primary'}
                        onClick={() => onBuyPackage(sp.id)}
                      >
                        <ShoppingBag size={15} strokeWidth={2.1} aria-hidden="true" />
                        <span>Beli Paket</span>
                      </button>
                      <button
                        type="button"
                        tabIndex={isClone ? -1 : 0}
                        className={isClone ? 'pkg6-clone-btn-overlay-secondary' : 'pkg6-btn-overlay-secondary'}
                        onClick={() => setDetailPkg(sp)}
                      >
                        <BookOpen size={14} strokeWidth={2} aria-hidden="true" />
                        <span>Detail</span>
                      </button>
                    </div>

                    {!isClone && <span className="sr-only">{demoTrack}</span>}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="pkg6-nav-arrow is-next"
          aria-label="Paket berikutnya"
          data-testid="pkg-carousel-next"
          onClick={handleNext}
        >
          <ChevronRight size={22} strokeWidth={2.2} className="pkg6-nav-icon" aria-hidden="true" />
        </button>
      </div>

      {/* Interactive Pagination Dots (Desktop & Mobile) */}
      <div
        className="pkg6-carousel-dots"
        role="tablist"
        aria-label="Navigasi kartu paket"
      >
        {packages.map((pkg, idx) => (
          <button
            key={pkg.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Lihat paket ${pkg.title}`}
            className={`pkg6-dot${idx === activeIndex ? ' is-active' : ''}`}
            onClick={() => handleDotClick(idx)}
          />
        ))}
      </div>

      {/* Full-Screen Package Detail & Free Trial Modal (portaled to body to escape transform ancestors) */}
      {(() => {
        const liveDetailPkg = detailPkg
          ? packages.find(p => p.id === detailPkg.id) || detailPkg
          : null;
        if (!liveDetailPkg || typeof document === 'undefined') return null;
        return createPortal(
          <div
            className="modal-overlay pkg6-detail-overlay"
            role="presentation"
            onClick={() => setDetailPkg(null)}
          >
            <section
              className="pkg6-detail-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="pkg6-detail-title"
              onClick={e => e.stopPropagation()}
            >
              <header className="pkg6-detail-topbar">
                <div className="pkg6-detail-topbar-inner">
                  <div className="pkg6-detail-topbar-meta">
                    <div className="pkg6-detail-kicker">{liveDetailPkg.badge}</div>
                    <h3 id="pkg6-detail-title">{liveDetailPkg.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="icon pkg6-detail-close-btn"
                    aria-label="Tutup rincian paket"
                    onClick={() => setDetailPkg(null)}
                  >
                    <X size={20} />
                  </button>
                </div>
              </header>

              <div className={`pkg6-detail-scroll-wrap${canScrollDown ? ' has-more-below' : ''}`}>
                <div
                  className="pkg6-detail-scroll-body"
                  ref={detailScrollRef}
                  tabIndex={0}
                  aria-label="Isi rincian materi paket"
                  onScroll={syncDetailScrollHint}
                >
                  <div className="pkg6-detail-content-wrap">
                    <p className="pkg6-detail-lead">
                      {liveDetailPkg.cardSummary || liveDetailPkg.subtitle}
                    </p>

                    {(() => {
                      const currentShareCount =
                        shareCountMap[liveDetailPkg.id] ?? getPackageShareCount(liveDetailPkg);
                      const isJustShared = shareJustDoneId === liveDetailPkg.id;
                      const activeNotice =
                        shareNotice && shareNotice.pkgId === liveDetailPkg.id
                          ? shareNotice.message
                          : '';
                      return (
                        <div className="pkg6-detail-share-wrap">
                          <div className="pkg6-detail-share-bar">
                            <div className="pkg6-detail-share-meta">
                              <span
                                className="pkg6-detail-share-count tabular-num"
                                data-testid="pkg-detail-share-count"
                              >
                                <TrendingUp size={14} strokeWidth={2.2} aria-hidden="true" />
                                <strong>{formatShareCountId(currentShareCount)}</strong>
                                <span>kali dibagikan</span>
                              </span>
                              <small>Bagikan ke rekan seperjuangan agar makin siap ujian</small>
                            </div>
                            <button
                              type="button"
                              className={`pkg6-detail-share-btn${isJustShared ? ' is-shared' : ''}`}
                              data-testid="pkg-detail-share-btn"
                              aria-label={`Bagikan paket ${liveDetailPkg.title}`}
                              onClick={() => void handleShareDetailPackage(liveDetailPkg)}
                            >
                              {isJustShared ? (
                                <>
                                  <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Share2 size={15} strokeWidth={2.1} aria-hidden="true" />
                                  <span>Bagikan</span>
                                </>
                              )}
                            </button>
                          </div>
                          {activeNotice && (
                            <div
                              className="pkg6-detail-share-notice"
                              role="status"
                              aria-live="polite"
                              data-testid="pkg-detail-share-notice"
                            >
                              <CheckCircle2 size={14} strokeWidth={2.1} aria-hidden="true" />
                              <span>{activeNotice}</span>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {Array.isArray(liveDetailPkg.folderSubtracks) &&
                      liveDetailPkg.folderSubtracks.length > 0 && (
                        <div className="pkg6-detail-section">
                          <h4>Materi di Dalam Paket</h4>
                          <ul className="pkg6-folder-list">
                            {liveDetailPkg.folderSubtracks.map((folder, i) => (
                              <li key={i}>{folder}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                    <div className="pkg6-detail-section">
                      <h4>Fasilitas &amp; Cakupan</h4>
                      <ul className="pkg6-detail-features">
                        {liveDetailPkg.features.map((feat, i) => (
                          <li key={i}>
                            <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {liveDetailPkg.passingGradeSummary && (
                      <p className="pkg6-detail-pg">{liveDetailPkg.passingGradeSummary}</p>
                    )}
                  </div>
                </div>
              </div>

              <footer className="pkg6-detail-footer">
                <div className="pkg6-detail-footer-inner">
                  {(() => {
                    const detailPromoOn = isPackagePromoActive(liveDetailPkg);
                    const detailPrice = detailPromoOn ? liveDetailPkg.discountPrice : liveDetailPkg.originalPrice;
                    return (
                      <div className="pkg6-detail-price">
                        <div className="pkg6-detail-price-top">
                          {detailPromoOn ? (
                            <>
                              <del className="tabular-num">{formatRupiahDot(liveDetailPkg.originalPrice)}</del>
                              <span className="pkg6-detail-timer tabular-num">
                                {remainingSeconds > 0
                                  ? `Berakhir ${formattedCountdown}`
                                  : 'Promo sesi selesai'}
                              </span>
                            </>
                          ) : (
                            <span className="pkg6-detail-timer">Harga resmi · Akses permanen</span>
                          )}
                        </div>
                        <strong className="tabular-num">{formatRupiahDot(detailPrice)}</strong>
                      </div>
                    );
                  })()}
                  <div className="pkg6-detail-actions">
                    {onTryFreeDemo && (
                      <button
                        type="button"
                        className="btn secondary pkg6-detail-btn-demo"
                        onClick={() => {
                          const track = liveDetailPkg.demoTrackId || liveDetailPkg.bankTrackId || 'CPNS_UMUM';
                          setDetailPkg(null);
                          onTryFreeDemo(track);
                        }}
                      >
                        Coba Gratis
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn pkg6-btn-gold pkg6-btn-shimmer pkg6-detail-btn-buy"
                      onClick={() => {
                        const id = liveDetailPkg.id;
                        setDetailPkg(null);
                        onBuyPackage(id);
                      }}
                    >
                      Aktifkan Paket
                    </button>
                  </div>
                </div>
              </footer>
            </section>
          </div>,
          document.body
        );
      })()}
    </section>
  );
};

export default PackageShowcase;
