import {
  SEO_PACKAGE_ROUTES,
  SEO_PILLAR_ROUTES,
  SEO_SITE_ORIGIN,
  WEBSUB_HUB_URL,
  buildQuestionPath,
  getPillarByDomainId,
  getPillarBySlug,
  type SeoBidangSlug
} from '../../src/engine/seoCatalog';

export const INDEXNOW_ENDPOINT = 'https://www.bing.com/indexnow';
export const INDEXNOW_FALLBACK_ENDPOINT = 'https://api.indexnow.org/indexnow';
export const INDEXNOW_WAVE_SIZE = 200;
export const INDEXNOW_MAX_BATCH = 10_000;
export const URL_COOLDOWN_MS = 10 * 60 * 1000;
export const WEBSUB_COOLDOWN_MS = 2 * 60 * 1000;
export const MAX_AUTO_INDEX_LOGS = 20;

export interface AutoIndexLogEntry {
  id: string;
  at: string;
  trigger: string;
  deltaCount: number;
  skippedCooldownCount: number;
  rejectedCount: number;
  indexNowStatus: number | 'SKIPPED' | 'ERROR';
  webSubStatus: number | 'SKIPPED' | 'ERROR';
  note: string;
}

export interface AutoIndexState {
  enabled: boolean;
  lastWebSubAt: number;
  urlCooldownMap: Record<string, number>;
  logs: AutoIndexLogEntry[];
  retryAfterUntil: number;
}

export interface AutoIndexPushResult {
  ok: boolean;
  deltaCount: number;
  sentCount: number;
  skippedCooldownCount: number;
  rejectedCount: number;
  indexNowRequests: number;
  indexNowStatus: number | 'SKIPPED' | 'ERROR';
  webSubRequests: number;
  webSubStatus: number | 'SKIPPED' | 'ERROR';
  retryAfterSeconds?: number;
  logEntry: AutoIndexLogEntry;
}

export interface AutoIndexEnvLike {
  INDEXNOW_KEY?: string;
  SITE_URL?: string;
  VITE_SITE_URL?: string;
  SUPABASE_URL?: string;
  VITE_SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  VITE_API_FUNCTION_URL?: string;
}

export interface DeltaQuestionInput {
  code: string;
  bidangSlug?: SeoBidangSlug | string;
  domainId?: string;
  packageCode?: string;
  category?: string;
}

export function createDefaultAutoIndexState(): AutoIndexState {
  return {
    enabled: true,
    lastWebSubAt: 0,
    urlCooldownMap: {},
    logs: [],
    retryAfterUntil: 0
  };
}

let memoryState: AutoIndexState = createDefaultAutoIndexState();

export function getAutoIndexMemoryState(): AutoIndexState {
  return memoryState;
}

export function setAutoIndexMemoryState(next: AutoIndexState): void {
  memoryState = next;
}

export function resetAutoIndexMemoryState(): void {
  memoryState = createDefaultAutoIndexState();
}

export function validateAllowlistedSeoUrl(
  rawUrl: string,
  allowedOrigin = SEO_SITE_ORIGIN
): string | null {
  try {
    const allowed = new URL(allowedOrigin);
    const parsed = new URL(String(rawUrl || '').trim());
    if (parsed.protocol !== 'https:') return null;
    if (parsed.hostname.toLowerCase() !== allowed.hostname.toLowerCase()) return null;
    if (parsed.search || parsed.hash) return null;

    const p = parsed.pathname.toLowerCase();
    if (
      p === '/admin' ||
      p.startsWith('/admin/') ||
      p === '/api' ||
      p.startsWith('/api/') ||
      p === '/member' ||
      p.startsWith('/member/') ||
      p === '/ujian' ||
      p.startsWith('/ujian/') ||
      p === '/reset-password' ||
      p.startsWith('/reset-password/')
    ) {
      return null;
    }
    return `${allowed.origin}${parsed.pathname === '/' ? '/' : parsed.pathname.replace(/\/+$/, '')}`;
  } catch {
    return null;
  }
}

function inferBidangSlug(item: DeltaQuestionInput): SeoBidangSlug {
  if (item.bidangSlug) {
    const found = getPillarBySlug(item.bidangSlug);
    if (found) return found.slug;
  }
  const pkg = String(item.packageCode || '').toUpperCase();
  if (pkg === 'PKG-02') return 'pppk-guru';
  if (pkg === 'PKG-03') return 'cpns-pppk-nakes';
  if (pkg === 'PKG-04') return 'pppk-teknis';
  if (pkg === 'PKG-05') return 'ukom-nakes';
  if (pkg === 'PKG-06') return 'sekolah-kedinasan';
  if (item.domainId) {
    return getPillarByDomainId(item.domainId).slug;
  }
  const upperCode = String(item.code || '').toUpperCase();
  if (upperCode.startsWith('UKOM')) return 'ukom-nakes';
  if (upperCode.startsWith('KED') || upperCode.startsWith('DIKDIN')) return 'sekolah-kedinasan';
  if (upperCode.includes('GURU')) return 'pppk-guru';
  if (upperCode.includes('NAKES') || upperCode.includes('BIDAN') || upperCode.includes('PERAWAT')) {
    return 'cpns-pppk-nakes';
  }
  if (upperCode.includes('TEK') || upperCode.includes('NONGURU')) return 'pppk-teknis';
  return 'skd-cpns';
}

export function buildDeltaUrlsForQuestions(
  items: readonly DeltaQuestionInput[],
  origin = SEO_SITE_ORIGIN
): string[] {
  const base = origin.replace(/\/+$/, '');
  const urls = new Set<string>();
  const touchedBidangs = new Set<SeoBidangSlug>();

  for (const item of items) {
    const code = String(item?.code || '').trim();
    if (!code) continue;
    const slug = inferBidangSlug(item);
    touchedBidangs.add(slug);
    urls.add(`${base}${buildQuestionPath(slug, code)}`);
  }

  if (touchedBidangs.size > 0) {
    urls.add(`${base}/`);
    for (const slug of touchedBidangs) {
      const pillar = getPillarBySlug(slug);
      if (pillar) {
        urls.add(`${base}/kisi-kisi/${pillar.slug}`);
        urls.add(`${base}/paket/${pillar.packageSlug}`);
      }
    }
  }

  return Array.from(urls);
}

export function buildDeltaUrlsForCatalog(origin = SEO_SITE_ORIGIN): string[] {
  const base = origin.replace(/\/+$/, '');
  return [
    `${base}/`,
    `${base}/paket`,
    `${base}/kisi-kisi`,
    `${base}/soal`,
    ...SEO_PACKAGE_ROUTES.map(p => `${base}/paket/${p.slug}`),
    ...SEO_PILLAR_ROUTES.map(p => `${base}/kisi-kisi/${p.slug}`)
  ];
}

function pruneCooldownMap(map: Record<string, number>, nowMs: number): Record<string, number> {
  const entries = Object.entries(map).filter(([, ts]) => nowMs - ts < URL_COOLDOWN_MS);
  if (entries.length <= 5000) {
    return Object.fromEntries(entries);
  }
  entries.sort((a, b) => b[1] - a[1]);
  return Object.fromEntries(entries.slice(0, 5000));
}

function appendLog(state: AutoIndexState, entry: AutoIndexLogEntry): AutoIndexState {
  return {
    ...state,
    logs: [entry, ...state.logs].slice(0, MAX_AUTO_INDEX_LOGS)
  };
}

export interface RunAutoIndexOptions {
  rawUrls: readonly string[];
  trigger: string;
  env: AutoIndexEnvLike;
  state?: AutoIndexState;
  saveState?: (next: AutoIndexState) => void | Promise<void>;
  force?: boolean;
  publishWebSub?: boolean;
  fetchImpl?: typeof fetch;
  nowMs?: number;
}

export async function runAutoIndexPush(
  options: RunAutoIndexOptions
): Promise<AutoIndexPushResult> {
  const nowMs = options.nowMs ?? Date.now();
  const fetchFn = options.fetchImpl ?? fetch;
  const origin = (options.env.SITE_URL || options.env.VITE_SITE_URL || SEO_SITE_ORIGIN)
    .trim()
    .replace(/\/+$/, '');
  const indexNowKey = (options.env.INDEXNOW_KEY || '').trim();
  const host = (() => {
    try {
      return new URL(origin).hostname;
    } catch {
      return 'cat.studihome.id';
    }
  })();

  let state: AutoIndexState = {
    ...(options.state ?? memoryState),
    urlCooldownMap: pruneCooldownMap((options.state ?? memoryState).urlCooldownMap || {}, nowMs)
  };

  const makeEntry = (
    partial: Omit<AutoIndexLogEntry, 'id' | 'at' | 'trigger'>
  ): AutoIndexLogEntry => ({
    id: `idx-${nowMs}-${Math.random().toString(36).slice(2, 7)}`,
    at: new Date(nowMs).toISOString(),
    trigger: options.trigger,
    ...partial
  });

  if (!state.enabled && !options.force) {
    const entry = makeEntry({
      deltaCount: 0,
      skippedCooldownCount: 0,
      rejectedCount: 0,
      indexNowStatus: 'SKIPPED',
      webSubStatus: 'SKIPPED',
      note: 'Auto-Push Indexing sedang dinonaktifkan admin.'
    });
    state = appendLog(state, entry);
    await (options.saveState ? options.saveState(state) : setAutoIndexMemoryState(state));
    return {
      ok: true,
      deltaCount: 0,
      sentCount: 0,
      skippedCooldownCount: 0,
      rejectedCount: 0,
      indexNowRequests: 0,
      indexNowStatus: 'SKIPPED',
      webSubRequests: 0,
      webSubStatus: 'SKIPPED',
      logEntry: entry
    };
  }

  // Strictly validate & deduplicate URLs
  let rejectedCount = 0;
  let skippedCooldownCount = 0;
  const uniqueValid = new Set<string>();
  for (const raw of options.rawUrls) {
    const valid = validateAllowlistedSeoUrl(raw, origin);
    if (!valid) {
      rejectedCount += 1;
      continue;
    }
    uniqueValid.add(valid);
  }

  const eligibleUrls: string[] = [];
  for (const url of uniqueValid) {
    const lastSent = state.urlCooldownMap[url] || 0;
    if (!options.force && nowMs - lastSent < URL_COOLDOWN_MS) {
      skippedCooldownCount += 1;
      continue;
    }
    eligibleUrls.push(url);
  }

  let indexNowRequests = 0;
  let indexNowStatus: number | 'SKIPPED' | 'ERROR' = 'SKIPPED';
  let retryAfterSeconds: number | undefined;
  let sentCount = 0;
  let webSubRequests = 0;
  let webSubStatus: number | 'SKIPPED' | 'ERROR' = 'SKIPPED';
  const notes: string[] = [];

  if (eligibleUrls.length > 0 && !indexNowKey) {
    notes.push('INDEXNOW_KEY belum diset di environment server.');
  } else if (eligibleUrls.length > 0 && nowMs < state.retryAfterUntil && !options.force) {
    retryAfterSeconds = Math.max(1, Math.ceil((state.retryAfterUntil - nowMs) / 1000));
    indexNowStatus = 429;
    notes.push(`Ditahan sementara mengikuti header Retry-After IndexNow (${retryAfterSeconds} detik).`);
  } else if (eligibleUrls.length > 0) {
    const keyLocation = `${origin}/indexnow-key.txt`;
    for (let i = 0; i < eligibleUrls.length; i += INDEXNOW_MAX_BATCH) {
      const chunk = eligibleUrls.slice(i, i + INDEXNOW_MAX_BATCH);
      const payload = JSON.stringify({
        host,
        key: indexNowKey,
        keyLocation,
        urlList: chunk
      });
      const postChunk = async (endpoint: string) =>
        fetchFn(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body: payload,
          signal: AbortSignal.timeout(10_000)
        });

      let res: Response | null = null;
      let usedFallback = false;
      indexNowRequests += 1;
      try {
        res = await postChunk(INDEXNOW_ENDPOINT);
        // Never double-fire on HTTP 429; only fall back once on 5xx server failure
        if (res.status >= 500) {
          usedFallback = true;
          indexNowRequests += 1;
          res = await postChunk(INDEXNOW_FALLBACK_ENDPOINT);
        }
      } catch {
        // Primary network failure: try fallback endpoint exactly once
        usedFallback = true;
        indexNowRequests += 1;
        try {
          res = await postChunk(INDEXNOW_FALLBACK_ENDPOINT);
        } catch {
          res = null;
        }
      }

      if (!res) {
        indexNowStatus = 'ERROR';
        notes.push('Gagal menghubungi endpoint IndexNow (Bing & fallback).');
        break;
      }

      indexNowStatus = res.status;
      if (res.status === 429) {
        const retryHeader = Number(res.headers.get('retry-after') || '600');
        const waitMs = Number.isFinite(retryHeader) && retryHeader > 0 ? retryHeader * 1000 : URL_COOLDOWN_MS;
        retryAfterSeconds = Math.max(1, Math.round(waitMs / 1000));
        state.retryAfterUntil = nowMs + waitMs;
        notes.push(`IndexNow HTTP 429; jeda ${retryAfterSeconds} detik.`);
        break;
      }
      if (res.ok || res.status === 202) {
        sentCount += chunk.length;
        for (const url of chunk) {
          state.urlCooldownMap[url] = nowMs;
        }
        notes.push(
          `IndexNow${usedFallback ? ' Fallback' : ' Bing'} OK (${res.status}) · ${chunk.length} URL.`
        );
      } else {
        notes.push(`IndexNow${usedFallback ? ' Fallback' : ''} HTTP ${res.status}.`);
      }
    }
  } else {
    notes.push(
      skippedCooldownCount > 0
        ? `Semua ${skippedCooldownCount} URL masih dalam cooldown 10 menit.`
        : 'Tidak ada URL delta baru yang valid untuk dikirim.'
    );
  }

  // WebSub Google Hub publish (debounced 2 min)
  const shouldWebSub = options.publishWebSub !== false;
  if (shouldWebSub && (eligibleUrls.length > 0 || options.force)) {
    if (!options.force && nowMs - state.lastWebSubAt < WEBSUB_COOLDOWN_MS) {
      webSubStatus = 'SKIPPED';
      notes.push('WebSub Google dalam debounce 2 menit.');
    } else {
      webSubRequests = 1;
      try {
        const body = new URLSearchParams({
          'hub.mode': 'publish',
          'hub.url': `${origin}/feed-soal.xml`
        });
        const wsRes = await fetchFn(WEBSUB_HUB_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
          signal: AbortSignal.timeout(8_000)
        });
        webSubStatus = wsRes.status;
        if (wsRes.ok || wsRes.status === 204) {
          state.lastWebSubAt = nowMs;
          notes.push(`WebSub Google OK (${wsRes.status}).`);
        } else {
          notes.push(`WebSub HTTP ${wsRes.status}.`);
        }
      } catch {
        webSubStatus = 'ERROR';
        notes.push('Gagal menghubungi Hub WebSub Google.');
      }
    }
  }

  const entry = makeEntry({
    deltaCount: eligibleUrls.length,
    skippedCooldownCount,
    rejectedCount,
    indexNowStatus,
    webSubStatus,
    note: notes.join(' ')
  });
  state = appendLog(state, entry);
  await (options.saveState ? options.saveState(state) : setAutoIndexMemoryState(state));

  return {
    ok:
      indexNowStatus !== 'ERROR' &&
      indexNowStatus !== 429 &&
      !(typeof indexNowStatus === 'number' && indexNowStatus >= 400) &&
      webSubStatus !== 'ERROR',
    deltaCount: eligibleUrls.length,
    sentCount,
    skippedCooldownCount,
    rejectedCount,
    indexNowRequests,
    indexNowStatus,
    webSubRequests,
    webSubStatus,
    ...(retryAfterSeconds !== undefined ? { retryAfterSeconds } : {}),
    logEntry: entry
  };
}

function resolveLogSupabaseConfig(env: AutoIndexEnvLike): {
  supabaseUrl: string;
  anonKey: string;
} {
  let supabaseUrl = (env.SUPABASE_URL || env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const explicitFn = (env.VITE_API_FUNCTION_URL || '').trim().replace(/\/+$/, '');
  if (!supabaseUrl && explicitFn) {
    try {
      supabaseUrl = new URL(explicitFn).origin;
    } catch {
      supabaseUrl = '';
    }
  }
  const anonKey = (
    env.SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
  ).trim();
  return { supabaseUrl, anonKey };
}

function normalizeStatusCell(raw: unknown): number | 'SKIPPED' | 'ERROR' {
  const s = String(raw ?? '').trim().toUpperCase();
  if (s === 'SKIPPED') return 'SKIPPED';
  if (s === 'ERROR') return 'ERROR';
  const n = Number(s);
  return Number.isFinite(n) && n > 0 ? n : 'SKIPPED';
}

export async function loadAutoIndexLogsFromSupabase(
  env: AutoIndexEnvLike,
  accessToken: string,
  fetchImpl: typeof fetch = fetch
): Promise<AutoIndexLogEntry[] | null> {
  const token = String(accessToken || '').trim().replace(/^Bearer\s+/i, '');
  const { supabaseUrl, anonKey } = resolveLogSupabaseConfig(env);
  if (!token || !supabaseUrl || !anonKey) return null;
  try {
    const url = `${supabaseUrl}/rest/v1/cat_seo_auto_index_logs?select=id,created_at,trigger,delta_count,skipped_cooldown_count,rejected_count,indexnow_status,websub_status,note&order=created_at.desc&limit=${MAX_AUTO_INDEX_LOGS}`;
    const res = await fetchImpl(url, {
      method: 'GET',
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${token}`
      },
      signal: AbortSignal.timeout(4_500)
    });
    if (!res.ok) return null;
    const rows = (await res.json().catch(() => null)) as Array<Record<string, unknown>> | null;
    if (!Array.isArray(rows)) return null;
    return rows.map(r => ({
      id: String(r.id || ''),
      at: String(r.created_at || new Date().toISOString()),
      trigger: String(r.trigger || 'Auto-Push'),
      deltaCount: Number(r.delta_count || 0),
      skippedCooldownCount: Number(r.skipped_cooldown_count || 0),
      rejectedCount: Number(r.rejected_count || 0),
      indexNowStatus: normalizeStatusCell(r.indexnow_status),
      webSubStatus: normalizeStatusCell(r.websub_status),
      note: String(r.note || '')
    }));
  } catch {
    return null;
  }
}

export async function persistAutoIndexLogToSupabase(
  env: AutoIndexEnvLike,
  accessToken: string,
  entry: AutoIndexLogEntry,
  fetchImpl: typeof fetch = fetch
): Promise<boolean> {
  const token = String(accessToken || '').trim().replace(/^Bearer\s+/i, '');
  const { supabaseUrl, anonKey } = resolveLogSupabaseConfig(env);
  if (!token || !supabaseUrl || !anonKey) return false;
  try {
    const res = await fetchImpl(`${supabaseUrl}/rest/v1/cat_seo_auto_index_logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${token}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        id: entry.id,
        created_at: entry.at,
        trigger: entry.trigger,
        delta_count: entry.deltaCount,
        skipped_cooldown_count: entry.skippedCooldownCount,
        rejected_count: entry.rejectedCount,
        indexnow_status: String(entry.indexNowStatus),
        websub_status: String(entry.webSubStatus),
        note: entry.note
      }),
      signal: AbortSignal.timeout(4_500)
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function mergeAutoIndexLogs(
  primary: AutoIndexLogEntry[],
  secondary: AutoIndexLogEntry[]
): AutoIndexLogEntry[] {
  const byId = new Map<string, AutoIndexLogEntry>();
  for (const item of [...primary, ...secondary]) {
    if (!item?.id) continue;
    if (!byId.has(item.id)) byId.set(item.id, item);
  }
  return Array.from(byId.values())
    .sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')))
    .slice(0, MAX_AUTO_INDEX_LOGS);
}

