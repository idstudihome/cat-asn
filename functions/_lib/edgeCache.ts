/**
 * Shared Cloudflare Edge Data Cache (`caches.default`) with in-memory fallback
 * for Node.js/dev/Vitest environments.
 *
 * IMPORTANT: Only cache structured JSON data fetched from Supabase RPCs here.
 * Never cache HTML documents through this helper — HTML must always serve
 * `Cache-Control: no-cache, no-store, must-revalidate` (anti-stale bundle v10).
 */

export const EDGE_CACHE_TTL_SECONDS = {
  QUESTION_BY_CODE: 21_600, // 6 hours
  SEO_SUMMARY: 3_600, // 1 hour
  SITEMAP_AND_FEED: 21_600, // 6 hours
  PUBLIC_CATALOG: 600 // 10 minutes
} as const;

const EDGE_CACHE_HOST = 'https://edge-cache.internal';
const MAX_MEMORY_CACHE_ENTRIES = 1_500;

interface MemoryCacheEntry {
  value: unknown;
  expiresAt: number;
}

const memoryCache = new Map<string, MemoryCacheEntry>();
let activeCacheVersion = 1;

function getCfDefaultCache(): Cache | null {
  try {
    const maybeCaches = (globalThis as { caches?: { default?: Cache } }).caches;
    if (
      maybeCaches?.default &&
      typeof maybeCaches.default.match === 'function' &&
      typeof maybeCaches.default.put === 'function'
    ) {
      return maybeCaches.default;
    }
  } catch {
    // Ignore environments where caches API is unavailable
  }
  return null;
}

function buildCacheRequest(key: string): Request {
  const safeKey = encodeURIComponent(key).replace(/%2F/g, '/');
  return new Request(`${EDGE_CACHE_HOST}/v${activeCacheVersion}/${safeKey}`, {
    method: 'GET'
  });
}

function setMemoryEntry(key: string, value: unknown, ttlSeconds: number): void {
  const expiresAt = Date.now() + Math.max(1, ttlSeconds) * 1_000;
  if (memoryCache.size >= MAX_MEMORY_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) memoryCache.delete(oldestKey);
  }
  memoryCache.set(`${activeCacheVersion}:${key}`, { value, expiresAt });
}

function getMemoryEntry<T>(key: string): { hit: boolean; value: T | null } {
  const fullKey = `${activeCacheVersion}:${key}`;
  const entry = memoryCache.get(fullKey);
  if (!entry) return { hit: false, value: null };
  if (Date.now() >= entry.expiresAt) {
    memoryCache.delete(fullKey);
    return { hit: false, value: null };
  }
  return { hit: true, value: entry.value as T };
}

export async function getOrSetEdgeJsonCache<T>(
  cacheKey: string,
  ttlSeconds: number,
  fetcher: () => Promise<T | null>
): Promise<{ data: T | null; cacheStatus: 'HIT' | 'MISS' | 'BYPASS' }> {
  if (!cacheKey || ttlSeconds <= 0) {
    const data = await fetcher();
    return { data, cacheStatus: 'BYPASS' };
  }

  const cfCache = getCfDefaultCache();
  if (cfCache) {
    try {
      const req = buildCacheRequest(cacheKey);
      const matched = await cfCache.match(req);
      if (matched) {
        const parsed = (await matched.json().catch(() => undefined)) as T | undefined;
        if (parsed !== undefined) {
          return { data: parsed, cacheStatus: 'HIT' };
        }
      }
      const fresh = await fetcher();
      if (fresh !== null && fresh !== undefined) {
        const response = new Response(JSON.stringify(fresh), {
          status: 200,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': `public, max-age=${Math.max(1, Math.floor(ttlSeconds))}, s-maxage=${Math.max(1, Math.floor(ttlSeconds))}`
          }
        });
        await cfCache.put(req, response).catch(() => undefined);
        return { data: fresh, cacheStatus: 'MISS' };
      }
      return { data: null, cacheStatus: 'MISS' };
    } catch {
      // Fall through to in-memory cache / direct fetch if Edge Cache fails transiently
    }
  }

  const mem = getMemoryEntry<T>(cacheKey);
  if (mem.hit) {
    return { data: mem.value, cacheStatus: 'HIT' };
  }

  const fresh = await fetcher();
  if (fresh !== null && fresh !== undefined) {
    setMemoryEntry(cacheKey, fresh, ttlSeconds);
  }
  return { data: fresh, cacheStatus: 'MISS' };
}

export async function purgeEdgeCacheKeys(keys: readonly string[]): Promise<void> {
  const cfCache = getCfDefaultCache();
  for (const rawKey of keys) {
    const key = String(rawKey || '').trim();
    if (!key) continue;
    memoryCache.delete(`${activeCacheVersion}:${key}`);
    if (cfCache && typeof cfCache.delete === 'function') {
      try {
        await cfCache.delete(buildCacheRequest(key));
      } catch {
        // Best-effort purge
      }
    }
  }
}

export function bumpEdgeCacheVersion(): number {
  activeCacheVersion += 1;
  memoryCache.clear();
  return activeCacheVersion;
}

export function resetEdgeCacheForTesting(): void {
  activeCacheVersion = 1;
  memoryCache.clear();
}

export async function fetchRpcWithRetry(
  url: string,
  init: RequestInit,
  timeoutMs = 12_000,
  retries = 1
): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const res = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (res.status >= 500 && attempt < retries) {
        continue;
      }
      return res;
    } catch (err) {
      lastError = err;
      if (attempt >= retries) {
        throw err;
      }
    }
  }
  throw lastError instanceof Error ? lastError : new Error('RPC network error');
}
