export type VisitPageType =
  | 'beranda'
  | 'modul'
  | 'uji-coba'
  | 'kisi-kisi'
  | 'paket'
  | 'soal'
  | 'lainnya';

export type VisitTrackSlug =
  | 'skd-cpns'
  | 'pppk-guru'
  | 'pppk-nakes'
  | 'pppk-teknis'
  | 'ukom-nakes'
  | 'sekolah-kedinasan';

export type VisitSourceChannel =
  | 'Google'
  | 'Bing'
  | 'AI Search'
  | 'WhatsApp'
  | 'Media Sosial'
  | 'Studihome'
  | 'UTM Kampanye'
  | 'Langsung'
  | 'Lainnya';

export type VisitIntentEvent =
  | 'trial_start'
  | 'audio_play'
  | 'package_view'
  | 'buy_click'
  | 'qris_open'
  | 'login_open';

export const ALLOWED_INTENT_EVENTS: ReadonlySet<VisitIntentEvent> = new Set<VisitIntentEvent>([
  'trial_start',
  'audio_play',
  'package_view',
  'buy_click',
  'qris_open',
  'login_open'
]);

const BOT_UA_RE =
  /googlebot|bingbot|gptbot|oai-searchbot|chatgpt-user|perplexitybot|perplexity-user|claudebot|claude-searchbot|claude-user|petalbot|headlesschrome|yandexbot|baiduspider|duckduckbot|slurp|applebot|google-extended|facebookexternalhit|bytespider|ahrefsbot|semrushbot|mj12bot|curl\/|wget\/|python-requests|go-http-client|httpclient|uptime/i;

const AI_SEARCH_HOST_RE =
  /(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com|perplexity\.ai|gemini\.google\.com|claude\.ai|copilot\.microsoft\.com|you\.com|phind\.com)$/i;

const SOCIAL_HOST_RE =
  /(^|\.)(instagram\.com|facebook\.com|fb\.com|m\.facebook\.com|tiktok\.com|twitter\.com|x\.com|t\.co|youtube\.com|youtu\.be|threads\.net|linkedin\.com|t\.me|telegram\.org)$/i;

export function isBotUserAgent(userAgent: string): boolean {
  const ua = String(userAgent || '').trim();
  if (!ua) return true;
  return BOT_UA_RE.test(ua);
}

export function sanitizeVisitPath(rawPath: string): string {
  const clean = String(rawPath || '')
    .split('?')[0]
    .split('#')[0]
    .trim();
  if (!clean) return '/';
  const withSlash = clean.startsWith('/') ? clean : `/${clean}`;
  return withSlash.replace(/\/{2,}/g, '/').slice(0, 200) || '/';
}

export function isExcludedVisitPath(rawPath: string): boolean {
  const path = sanitizeVisitPath(rawPath).toLowerCase();
  return path.startsWith('/admin') || path.startsWith('/api/');
}

export function classifyPageType(rawPath: string): VisitPageType {
  const path = sanitizeVisitPath(rawPath).toLowerCase();
  if (path === '/' || path === '/beranda' || path === '/home') return 'beranda';
  if (path === '/modul' || path.startsWith('/modul/') || path === '/bank2027') return 'modul';
  if (path === '/uji-coba' || path.startsWith('/uji-coba/') || path === '/demo') return 'uji-coba';
  if (path === '/kisi-kisi' || path.startsWith('/kisi-kisi/')) return 'kisi-kisi';
  if (path === '/paket' || path.startsWith('/paket/')) return 'paket';
  if (path === '/soal' || path.startsWith('/soal/')) return 'soal';
  return 'lainnya';
}

export function classifyTrackSlug(rawPath: string): VisitTrackSlug | null {
  const path = sanitizeVisitPath(rawPath).toLowerCase();
  if (path.includes('skd-cpns') || path.includes('cpns-umum')) return 'skd-cpns';
  if (path.includes('pppk-guru')) return 'pppk-guru';
  if (path.includes('cpns-pppk-nakes') || path.includes('pppk-nakes')) return 'pppk-nakes';
  if (path.includes('pppk-teknis')) return 'pppk-teknis';
  if (path.includes('ukom-nakes')) return 'ukom-nakes';
  if (path.includes('sekolah-kedinasan') || path.includes('kedinasan')) return 'sekolah-kedinasan';
  return null;
}

export function extractReferrerHost(rawReferrer: string): string | null {
  const clean = String(rawReferrer || '').trim();
  if (!clean) return null;
  try {
    const u = new URL(clean);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    if (!host || host === 'cat.studihome.id') return null;
    return host.slice(0, 120);
  } catch {
    return null;
  }
}

export function classifySourceChannel(params: {
  referrerHost: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
}): VisitSourceChannel {
  const host = String(params.referrerHost || '').toLowerCase();
  const utmSrc = String(params.utmSource || '').toLowerCase().trim();
  const utmMed = String(params.utmMedium || '').toLowerCase().trim();

  if (AI_SEARCH_HOST_RE.test(host) || /^(chatgpt|perplexity|gemini|claude|copilot)$/.test(utmSrc)) {
    return 'AI Search';
  }
  if (host === 'wa.me' || host.endsWith('.whatsapp.com') || host === 'whatsapp.com' || utmSrc === 'whatsapp' || utmSrc === 'wa') {
    return 'WhatsApp';
  }
  if (/(^|\.)google\./i.test(host) && !host.startsWith('gemini.')) {
    return 'Google';
  }
  if (/(^|\.)bing\.com$/i.test(host)) {
    return 'Bing';
  }
  if (SOCIAL_HOST_RE.test(host) || /^(ig|instagram|fb|facebook|tiktok|x|twitter|youtube|telegram)$/.test(utmSrc)) {
    return 'Media Sosial';
  }
  if (host === 'studihome.id' || host.endsWith('.studihome.id')) {
    return 'Studihome';
  }
  if (utmSrc || utmMed) {
    return 'UTM Kampanye';
  }
  if (!host) {
    return 'Langsung';
  }
  return 'Lainnya';
}

export function parseUserAgentTech(userAgent: string): {
  deviceType: 'Mobile' | 'Tablet' | 'Desktop';
  os: string;
  browser: string;
} {
  const ua = String(userAgent || '');

  let deviceType: 'Mobile' | 'Tablet' | 'Desktop' = 'Desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    deviceType = 'Tablet';
  } else if (/mobi|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) {
    deviceType = 'Mobile';
  }

  let os = 'Lainnya';
  if (/android/i.test(ua)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/windows/i.test(ua)) os = 'Windows';
  else if (/mac os x|macintosh/i.test(ua)) os = 'macOS';
  else if (/cros/i.test(ua)) os = 'ChromeOS';
  else if (/linux/i.test(ua)) os = 'Linux';

  let browser = 'Lainnya';
  if (/edg\//i.test(ua)) browser = 'Edge';
  else if (/opr\/|opera/i.test(ua)) browser = 'Opera';
  else if (/samsungbrowser/i.test(ua)) browser = 'Samsung';
  else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
  else if (/chrome|crios/i.test(ua)) browser = 'Chrome';
  else if (/safari/i.test(ua)) browser = 'Safari';

  return { deviceType, os, browser };
}

export async function hashVisitorAnon(
  clientIp: string,
  userAgent: string,
  utcDate = new Date().toISOString().slice(0, 10)
): Promise<string> {
  const raw = `${clientIp || '0.0.0.0'}|${userAgent || 'unknown'}|${utcDate}`;
  const data = new TextEncoder().encode(raw);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const bytes = new Uint8Array(digest);
  let hex = '';
  for (let i = 0; i < 8; i += 1) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

export function clampInt(raw: unknown, min: number, max: number): number {
  const num = Number(raw);
  if (!Number.isFinite(num)) return min;
  return Math.min(max, Math.max(min, Math.round(num)));
}

export function sanitizeIntentEvents(raw: unknown): VisitIntentEvent[] {
  if (!Array.isArray(raw)) return [];
  const out: VisitIntentEvent[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    const clean = String(item || '').trim().toLowerCase() as VisitIntentEvent;
    if (!ALLOWED_INTENT_EVENTS.has(clean) || seen.has(clean)) continue;
    seen.add(clean);
    out.push(clean);
    if (out.length >= 6) break;
  }
  return out;
}

export function sanitizeShortText(raw: unknown, maxLen: number): string | null {
  if (raw === null || raw === undefined) return null;
  const clean = String(raw).replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
  if (!clean) return null;
  return clean.slice(0, maxLen);
}

export interface CfGeoInfo {
  country?: string;
  region?: string;
  city?: string;
  timezone?: string;
  asOrganization?: string;
}

export function extractCfGeo(request: Request): {
  country: string | null;
  region: string | null;
  city: string | null;
  timezone: string | null;
  isp: string | null;
} {
  const cf = (request as Request & { cf?: CfGeoInfo }).cf;
  return {
    country: sanitizeShortText(cf?.country, 8)?.toUpperCase() || null,
    region: sanitizeShortText(cf?.region, 80) || null,
    city: sanitizeShortText(cf?.city, 80) || null,
    timezone: sanitizeShortText(cf?.timezone, 64) || null,
    isp: sanitizeShortText(cf?.asOrganization, 100) || null
  };
}
