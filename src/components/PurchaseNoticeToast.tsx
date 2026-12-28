import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { PurchaseNoticeItem, PurchaseNoticeMode } from '../types';
import {
  buildShuffledNoticeQueue,
  getNextNoticeTiming
} from '../engine/purchaseNotices';

export interface PurchaseNoticeToastProps {
  items: PurchaseNoticeItem[];
  visible: boolean;
  mode?: PurchaseNoticeMode;
}

const DISMISS_COOLDOWN_MS = 90_000;

/**
 * Floating social-proof purchase notification toast.
 * - Desktop: bottom-right corner cleanly above the Back-to-Top button.
 * - Mobile: bottom, cleanly above the mobile bottom navigation dock.
 * - Randomized non-repeating queue and realistic randomized show/gap durations.
 * - Pauses auto-hide on hover/focus and honors prefers-reduced-motion in CSS.
 */
export default function PurchaseNoticeToast({
  items,
  visible,
  mode
}: PurchaseNoticeToastProps) {
  const isDisabledByMode = mode === 'off';
  const effectiveVisible = visible && !isDisabledByMode;
  const [activeNotice, setActiveNotice] = useState<PurchaseNoticeItem | null>(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const itemsRef = useRef<PurchaseNoticeItem[]>(isDisabledByMode ? [] : items);
  const queueRef = useRef<PurchaseNoticeItem[]>([]);
  const showTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const isInitialRef = useRef(true);
  const isPausedRef = useRef(false);
  const dismissedUntilRef = useRef(0);

  useEffect(() => {
    const activePool = isDisabledByMode ? [] : items;
    itemsRef.current = activePool;
    // Rebuild queue cleanly when admin updates names/packages or mode
    queueRef.current = buildShuffledNoticeQueue(activePool);
  }, [items, isDisabledByMode]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const clearAllTimers = () => {
    if (showTimerRef.current !== null) {
      window.clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!effectiveVisible || itemsRef.current.length === 0) {
      clearAllTimers();
      setActiveNotice(null);
      setIsLeaving(false);
      isInitialRef.current = true;
      return;
    }

    let cancelled = false;

    const scheduleNextShow = (customDelayMs?: number) => {
      if (cancelled) return;
      const now = Date.now();
      const cooldownRemaining = Math.max(0, dismissedUntilRef.current - now);
      const timing = getNextNoticeTiming(isInitialRef.current);
      isInitialRef.current = false;
      const delayMs = Math.max(customDelayMs ?? timing.delayBeforeShowMs, cooldownRemaining);

      showTimerRef.current = window.setTimeout(() => {
        if (cancelled) return;
        if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
          scheduleNextShow(4000);
          return;
        }
        const currentPool = itemsRef.current;
        if (currentPool.length === 0) return;
        if (queueRef.current.length === 0) {
          queueRef.current = buildShuffledNoticeQueue(currentPool);
        }
        const nextItem = queueRef.current.shift() ?? null;
        if (!nextItem) return;

        setIsLeaving(false);
        setActiveNotice(nextItem);
        scheduleHide(timing.visibleDurationMs);
      }, delayMs);
    };

    const scheduleHide = (durationMs: number) => {
      if (cancelled) return;
      hideTimerRef.current = window.setTimeout(() => {
        if (cancelled) return;
        if (isPausedRef.current) {
          scheduleHide(1200);
          return;
        }
        setIsLeaving(true);
        exitTimerRef.current = window.setTimeout(() => {
          if (cancelled) return;
          setActiveNotice(null);
          setIsLeaving(false);
          scheduleNextShow();
        }, 360);
      }, durationMs);
    };

    scheduleNextShow();

    return () => {
      cancelled = true;
      clearAllTimers();
    };
  }, [effectiveVisible, items.length, isDisabledByMode]);

  const handleDismiss = () => {
    clearAllTimers();
    dismissedUntilRef.current = Date.now() + DISMISS_COOLDOWN_MS;
    setIsLeaving(true);
    exitTimerRef.current = window.setTimeout(() => {
      setActiveNotice(null);
      setIsLeaving(false);
      // Re-schedule after cooldown if still visible
      if (effectiveVisible && itemsRef.current.length > 0) {
        const timing = getNextNoticeTiming(false);
        showTimerRef.current = window.setTimeout(() => {
          if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
          if (queueRef.current.length === 0) {
            queueRef.current = buildShuffledNoticeQueue(itemsRef.current);
          }
          const nextItem = queueRef.current.shift() ?? null;
          if (nextItem) {
            setIsLeaving(false);
            setActiveNotice(nextItem);
            hideTimerRef.current = window.setTimeout(() => {
              setIsLeaving(true);
              exitTimerRef.current = window.setTimeout(() => {
                setActiveNotice(null);
                setIsLeaving(false);
              }, 360);
            }, timing.visibleDurationMs);
          }
        }, DISMISS_COOLDOWN_MS);
      }
    }, 280);
  };

  if (!effectiveVisible || !activeNotice) return null;

  return (
    <aside
      key={activeNotice.id}
      className={`purchase-notice-toast ${isLeaving ? 'is-leaving' : 'is-entering'}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      data-testid="purchase-notice-toast"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <span className="purchase-notice-shimmer" aria-hidden="true" />
      <div className="purchase-notice-icon" aria-hidden="true">
        <CheckCircle2 size={18} strokeWidth={2.3} />
        <span className="purchase-notice-live-dot" />
      </div>
      <div className="purchase-notice-body">
        <p className="purchase-notice-line">
          <strong className="purchase-notice-name">{activeNotice.buyerName}</strong>{' '}
          <span className="purchase-notice-verb">telah membeli paket</span>
        </p>
        <p className="purchase-notice-package">{activeNotice.packageName}</p>
      </div>
      <button
        type="button"
        className="purchase-notice-close"
        aria-label="Tutup pemberitahuan"
        onClick={handleDismiss}
      >
        <X size={14} aria-hidden="true" />
      </button>
    </aside>
  );
}
