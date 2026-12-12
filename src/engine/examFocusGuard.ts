/**
 * Exam Focus, Auto-Fullscreen, Auto-Pause & Last-Question Resume Engine
 * Zero-distraction full-screen CAT experience across desktop, tablet, and mobile.
 */

export const ACTIVE_EXAM_RESUME_KEY = 'cat_siap_asn_active_exam_resume_v1';

export interface ActiveExamResumeState {
  schemaVersion: 1;
  attemptId: string;
  packageId?: string;
  isLocal: boolean;
  lastQuestionIndex: number;
  remainingSeconds: number;
  paused: boolean;
  pausedAt: number | null;
  updatedAt: number;
}

type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
};

type FullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
};

export function isAppInNativeFullscreen(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as FullscreenDocument;
  return Boolean(
    doc.fullscreenElement ||
      doc.webkitFullscreenElement ||
      doc.msFullscreenElement
  );
}

export function setImmersiveExamChrome(active: boolean): void {
  if (typeof document === 'undefined') return;
  try {
    if (active) {
      document.documentElement.setAttribute('data-cat-fullscreen', 'true');
      document.body.classList.add('cat-exam-immersive-mode');
    } else {
      document.documentElement.removeAttribute('data-cat-fullscreen');
      document.body.classList.remove('cat-exam-immersive-mode');
    }
  } catch {
    // Ignore DOM manipulation issues in non-browser test runners
  }
}

export async function requestAppFullscreen(): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  setImmersiveExamChrome(true);
  if (isAppInNativeFullscreen()) return true;

  const nav =
    typeof navigator !== 'undefined'
      ? (navigator as Navigator & {
          userActivation?: { isActive?: boolean };
        })
      : undefined;
  if (nav?.userActivation && nav.userActivation.isActive === false) {
    return false;
  }

  const doc = document as FullscreenDocument & {
    webkitFullscreenEnabled?: boolean;
  };
  if (
    doc.fullscreenEnabled === false ||
    (typeof doc.fullscreenEnabled === 'undefined' &&
      doc.webkitFullscreenEnabled === false)
  ) {
    return false;
  }

  const el = document.documentElement as FullscreenElement;
  try {
    if (typeof el.requestFullscreen === 'function') {
      try {
        await el.requestFullscreen({ navigationUI: 'hide' });
      } catch (err) {
        if (err instanceof TypeError) {
          await el.requestFullscreen();
        } else {
          return false;
        }
      }
      return true;
    }
    if (typeof el.webkitRequestFullscreen === 'function') {
      await el.webkitRequestFullscreen();
      return true;
    }
    if (typeof el.msRequestFullscreen === 'function') {
      await el.msRequestFullscreen();
      return true;
    }
  } catch {
    // Some mobile browsers (e.g. iOS Safari or restricted iframes) block native Fullscreen API;
    // immersive CSS viewport mode remains active cleanly without throwing.
  }
  return false;
}

export async function exitAppFullscreen(): Promise<void> {
  if (typeof document === 'undefined') return;
  setImmersiveExamChrome(false);
  if (!isAppInNativeFullscreen()) return;

  const doc = document as FullscreenDocument;
  try {
    if (typeof doc.exitFullscreen === 'function') {
      await doc.exitFullscreen();
    } else if (typeof doc.webkitExitFullscreen === 'function') {
      await doc.webkitExitFullscreen();
    } else if (typeof doc.msExitFullscreen === 'function') {
      await doc.msExitFullscreen();
    }
  } catch {
    // Ignore exit errors
  }
}

export function saveActiveExamResume(
  state: Omit<ActiveExamResumeState, 'schemaVersion' | 'updatedAt'>
): ActiveExamResumeState {
  const payload: ActiveExamResumeState = {
    schemaVersion: 1,
    attemptId: state.attemptId,
    packageId: state.packageId,
    isLocal: state.isLocal,
    lastQuestionIndex: Math.max(0, Math.floor(state.lastQuestionIndex)),
    remainingSeconds: Math.max(0, Math.floor(state.remainingSeconds)),
    paused: Boolean(state.paused),
    pausedAt: state.pausedAt,
    updatedAt: Date.now()
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        ACTIVE_EXAM_RESUME_KEY,
        JSON.stringify(payload)
      );
    } catch {
      // Ignore quota / privacy mode storage errors
    }
  }
  return payload;
}

export function loadActiveExamResume(): ActiveExamResumeState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_EXAM_RESUME_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveExamResumeState>;
    if (
      !parsed ||
      typeof parsed.attemptId !== 'string' ||
      !parsed.attemptId ||
      typeof parsed.remainingSeconds !== 'number' ||
      !Number.isFinite(parsed.remainingSeconds)
    ) {
      return null;
    }
    return {
      schemaVersion: 1,
      attemptId: parsed.attemptId,
      packageId:
        typeof parsed.packageId === 'string' ? parsed.packageId : undefined,
      isLocal: Boolean(parsed.isLocal),
      lastQuestionIndex: Math.max(
        0,
        Math.floor(Number(parsed.lastQuestionIndex) || 0)
      ),
      remainingSeconds: Math.max(0, Math.floor(parsed.remainingSeconds)),
      paused: Boolean(parsed.paused),
      pausedAt:
        typeof parsed.pausedAt === 'number' && Number.isFinite(parsed.pausedAt)
          ? parsed.pausedAt
          : null,
      updatedAt:
        typeof parsed.updatedAt === 'number' &&
        Number.isFinite(parsed.updatedAt)
          ? parsed.updatedAt
          : Date.now()
    };
  } catch {
    return null;
  }
}

export function clearActiveExamResume(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ACTIVE_EXAM_RESUME_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Pure helper: computes updated ISO expires_at timestamp when resuming a paused exam
 * so zero seconds are lost while the participant was outside the browser/app.
 */
export function computeResumedExpiresAt(
  remainingSeconds: number,
  nowMs: number = Date.now(),
  clockOffsetMs: number = 0
): string {
  const safeRemaining = Math.max(0, Math.floor(remainingSeconds));
  const targetServerMs = nowMs + clockOffsetMs + safeRemaining * 1000;
  return new Date(targetServerMs).toISOString();
}
