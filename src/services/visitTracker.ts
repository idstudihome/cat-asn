export type VisitIntentTag =
  | 'trial_start'
  | 'audio_play'
  | 'package_view'
  | 'buy_click'
  | 'qris_open'
  | 'login_open';

const SESSION_KEY = 'cat_v_sid';
const RETURNING_FLAG_KEY = 'cat_v_seen';
const DEDUPE_WINDOW_MS = 25_000;
const TRACK_ENDPOINT = '/api/track-visit';

interface ActiveVisitState {
  visitKey: string;
  path: string;
  startedAt: number;
  visibleAccumMs: number;
  visibleSinceMs: number | null;
  maxScrollPct: number;
  intents: Set<VisitIntentTag>;
  engagementSent: boolean;
}

let activeVisit: ActiveVisitState | null = null;
let lastSentPath = '';
let lastSentAt = 0;
let trackerSuppressed = false;
let listenersBound = false;
let idleTimerId: number | null = null;
let scrollThrottleAt = 0;

function makeShortId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID().replace(/-/g, '').slice(0, 20);
    }
  } catch {
    // Fallback below
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
}

function getOrCreateSessionId(): string {
  try {
    if (typeof sessionStorage === 'undefined') return makeShortId();
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing && existing.length >= 8) return existing.slice(0, 64);
    const created = makeShortId();
    sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return makeShortId();
  }
}

function readAndMarkReturning(): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    const seen = localStorage.getItem(RETURNING_FLAG_KEY) === '1';
    if (!seen) {
      localStorage.setItem(RETURNING_FLAG_KEY, '1');
    }
    return seen;
  } catch {
    return false;
  }
}

function detectIsPwa(): boolean {
  try {
    if (typeof window === 'undefined') return false;
    const nav = window.navigator as Navigator & { standalone?: boolean };
    if (nav.standalone === true) return true;
    return Boolean(window.matchMedia?.('(display-mode: standalone)').matches);
  } catch {
    return false;
  }
}

function readConnectionType(): string | null {
  try {
    const nav = navigator as Navigator & {
      connection?: { effectiveType?: string };
    };
    const raw = nav.connection?.effectiveType;
    return typeof raw === 'string' && raw.trim() ? raw.trim().slice(0, 24) : null;
  } catch {
    return null;
  }
}

function readViewport(): string | null {
  try {
    if (typeof window === 'undefined') return null;
    const w = Math.max(0, Math.round(window.innerWidth || 0));
    const h = Math.max(0, Math.round(window.innerHeight || 0));
    return w > 0 && h > 0 ? `${w}x${h}` : null;
  } catch {
    return null;
  }
}

function readCurrentScrollPct(): number {
  try {
    const doc = document.documentElement;
    const body = document.body;
    const scrollTop = window.scrollY || doc.scrollTop || body?.scrollTop || 0;
    const scrollHeight = Math.max(doc.scrollHeight || 0, body?.scrollHeight || 0);
    const viewHeight = window.innerHeight || doc.clientHeight || 0;
    if (scrollHeight <= viewHeight) return scrollTop > 0 ? 100 : 0;
    const pct = Math.round(((scrollTop + viewHeight) / scrollHeight) * 100);
    return Math.min(100, Math.max(0, pct));
  } catch {
    return 0;
  }
}

function sendBeaconSafe(payload: Record<string, unknown>): void {
  try {
    const body = JSON.stringify(payload);
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.sendBeacon === 'function'
    ) {
      const blob = new Blob([body], { type: 'application/json' });
      if (navigator.sendBeacon(TRACK_ENDPOINT, blob)) {
        return;
      }
    }
    if (typeof fetch === 'function') {
      void fetch(TRACK_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
        credentials: 'same-origin'
      }).catch(() => undefined);
    }
  } catch {
    // Silent zero-error guarantee
  }
}

function computeDwellSeconds(visit: ActiveVisitState): number {
  let totalMs = visit.visibleAccumMs;
  if (visit.visibleSinceMs !== null) {
    totalMs += Math.max(0, Date.now() - visit.visibleSinceMs);
  }
  return Math.min(3600, Math.max(0, Math.round(totalMs / 1000)));
}

function handleVisibilityChange(): void {
  try {
    if (!activeVisit) return;
    if (document.visibilityState === 'hidden') {
      if (activeVisit.visibleSinceMs !== null) {
        activeVisit.visibleAccumMs += Math.max(0, Date.now() - activeVisit.visibleSinceMs);
        activeVisit.visibleSinceMs = null;
      }
      flushPendingEngagement();
    } else if (document.visibilityState === 'visible' && activeVisit.visibleSinceMs === null) {
      activeVisit.visibleSinceMs = Date.now();
    }
  } catch {
    // Silent
  }
}

function handleScrollPassive(): void {
  try {
    if (!activeVisit || activeVisit.engagementSent) return;
    const now = Date.now();
    if (now - scrollThrottleAt < 400) return;
    scrollThrottleAt = now;
    const pct = readCurrentScrollPct();
    if (pct > activeVisit.maxScrollPct) {
      activeVisit.maxScrollPct = pct;
    }
  } catch {
    // Silent
  }
}

function bindGlobalListenersOnce(): void {
  if (listenersBound || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  listenersBound = true;
  document.addEventListener('visibilitychange', handleVisibilityChange, { passive: true });
  window.addEventListener('pagehide', flushPendingEngagement, { passive: true });
  window.addEventListener('scroll', handleScrollPassive, { passive: true });
}

function scheduleIdle(fn: () => void): void {
  try {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof win.requestIdleCallback === 'function') {
      idleTimerId = win.requestIdleCallback(fn, { timeout: 1500 });
      return;
    }
  } catch {
    // Fallback to setTimeout
  }
  idleTimerId = window.setTimeout(fn, 700);
}

function clearPendingIdle(): void {
  if (idleTimerId === null || typeof window === 'undefined') return;
  try {
    const win = window as Window & { cancelIdleCallback?: (id: number) => void };
    if (typeof win.cancelIdleCallback === 'function') {
      win.cancelIdleCallback(idleTimerId);
    } else {
      window.clearTimeout(idleTimerId);
    }
  } catch {
    // Silent
  } finally {
    idleTimerId = null;
  }
}

export function setTrackerSuppressed(suppressed: boolean): void {
  trackerSuppressed = Boolean(suppressed);
  if (trackerSuppressed) {
    clearPendingIdle();
    activeVisit = null;
  }
}

export function flushPendingEngagement(): void {
  try {
    if (trackerSuppressed || !activeVisit || activeVisit.engagementSent) return;
    const visit = activeVisit;
    visit.engagementSent = true;
    const dwellSeconds = computeDwellSeconds(visit);
    const maxScrollPct = Math.max(visit.maxScrollPct, readCurrentScrollPct());
    const intentEvents = Array.from(visit.intents).slice(0, 6);

    sendBeaconSafe({
      kind: 'engagement',
      visitKey: visit.visitKey,
      dwellSeconds,
      maxScrollPct,
      intentEvents
    });
  } catch {
    // Silent
  }
}

export function recordVisitIntent(tag: VisitIntentTag): void {
  try {
    if (trackerSuppressed || !activeVisit || activeVisit.engagementSent) return;
    if (activeVisit.intents.size < 6) {
      activeVisit.intents.add(tag);
    }
  } catch {
    // Silent
  }
}

export function trackPublicPageview(rawPath?: string, searchStr?: string): void {
  try {
    if (trackerSuppressed || typeof window === 'undefined') return;
    const path = String(rawPath || window.location.pathname || '/').split('?')[0].split('#')[0] || '/';
    if (path.toLowerCase().startsWith('/admin')) {
      flushPendingEngagement();
      activeVisit = null;
      return;
    }

    const now = Date.now();
    if (path === lastSentPath && now - lastSentAt < DEDUPE_WINDOW_MS) {
      return;
    }

    // Flush previous pageview engagement once before switching route
    if (activeVisit && activeVisit.path !== path) {
      flushPendingEngagement();
    }

    clearPendingIdle();
    bindGlobalListenersOnce();

    const visitKey = makeShortId();
    const sessionId = getOrCreateSessionId();
    const isReturning = readAndMarkReturning();
    const isPwa = detectIsPwa();
    const sp = new URLSearchParams(searchStr ?? window.location.search ?? '');
    const utmSource = sp.get('utm_source') || null;
    const utmMedium = sp.get('utm_medium') || null;
    const utmCampaign = sp.get('utm_campaign') || null;
    const referrer = typeof document !== 'undefined' ? document.referrer || '' : '';

    lastSentPath = path;
    lastSentAt = now;

    activeVisit = {
      visitKey,
      path,
      startedAt: now,
      visibleAccumMs: 0,
      visibleSinceMs: document.visibilityState === 'visible' ? now : null,
      maxScrollPct: 0,
      intents: new Set<VisitIntentTag>(),
      engagementSent: false
    };

    scheduleIdle(() => {
      if (trackerSuppressed || activeVisit?.visitKey !== visitKey) return;
      sendBeaconSafe({
        kind: 'pageview',
        visitKey,
        sessionId,
        isReturning,
        isPwa,
        path,
        referrer,
        utmSource,
        utmMedium,
        utmCampaign,
        viewport: readViewport(),
        connectionType: readConnectionType()
      });
    });
  } catch {
    // Silent zero-error guarantee
  }
}

export function resetTrackerForTesting(): void {
  clearPendingIdle();
  activeVisit = null;
  lastSentPath = '';
  lastSentAt = 0;
  trackerSuppressed = false;
  scrollThrottleAt = 0;
}
