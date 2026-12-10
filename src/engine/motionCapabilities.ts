export interface MotionEnvironmentInput {
  prefersReducedMotion: boolean;
  saveData: boolean;
  viewportWidth: number;
  isSoftwareGl: boolean;
}

const SCRAMBLE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

let cachedSoftwareGl: boolean | null = null;

/**
 * Probes WebGL renderer string once and immediately releases the probe context.
 * Detects software renderers (SwiftShader, llvmpipe, softpipe, Basic Render)
 * or missing WebGL support so we never stall CPU-bound devices.
 */
export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') {
    cachedSoftwareGl = true;
    return true;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export function getRuntimeMotionEnvironment(): MotionEnvironmentInput {
  if (typeof window === 'undefined') {
    return {
      prefersReducedMotion: true,
      saveData: false,
      viewportWidth: 0,
      isSoftwareGl: true
    };
  }
  const prefersReducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  );
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  const saveData = Boolean(nav.connection?.saveData);
  const viewportWidth = window.innerWidth || 0;
  return {
    prefersReducedMotion,
    saveData,
    viewportWidth,
    isSoftwareGl: detectSoftwareWebGL()
  };
}

export function shouldEnableVantaWebGL(env: MotionEnvironmentInput): boolean {
  if (env.prefersReducedMotion || env.saveData) return false;
  if (env.viewportWidth < 768) return false;
  if (env.isSoftwareGl) return false;
  return true;
}

export function shouldEnableSmoothMotion(
  env: Pick<MotionEnvironmentInput, 'prefersReducedMotion' | 'saveData'>
): boolean {
  return !env.prefersReducedMotion && !env.saveData;
}

/**
 * Produces a zero-layout-shift (CLS = 0) scrambled string for a given progress [0..1].
 * Preserves spaces, punctuation separators, and exact character length.
 */
export function buildScrambleFrame(
  targetText: string,
  progress: number
): string {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1) return targetText;
  const len = targetText.length;
  const revealCount = Math.floor(clamped * len);
  let out = '';
  for (let i = 0; i < len; i++) {
    const ch = targetText[i];
    if (i < revealCount || ch === ' ' || ch === '·' || ch === '/' || ch === '%') {
      out += ch;
    } else {
      const idx = (i * 7 + Math.floor(clamped * 19)) % SCRAMBLE_CHARS.length;
      out += SCRAMBLE_CHARS[idx];
    }
  }
  return out;
}

export function computeSpotlightCoords(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): { xPx: number; yPx: number } {
  const xPx = Math.max(0, Math.min(rect.width, Math.round(clientX - rect.left)));
  const yPx = Math.max(0, Math.min(rect.height, Math.round(clientY - rect.top)));
  return { xPx, yPx };
}
