const SUPABASE_CAT_FN_RE =
  /^https:\/\/[a-z0-9-]{8,40}\.supabase\.co\/functions\/v1\/[a-z0-9_-]{1,64}$/i;

export function normalizeSupabaseFunctionUrl(rawUrl?: string): string {
  const clean = (rawUrl || '').trim();
  if (!clean) return '';
  try {
    const parsed = new URL(clean);
    const cleanPath = parsed.pathname.replace(/\/+$/, '');
    if (!cleanPath || cleanPath === '/functions/v1') {
      return `${parsed.origin}/functions/v1/cat-api`;
    }
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return '';
  }
}

export function isAllowedSupabaseFunctionUrl(rawUrl?: string): boolean {
  const normalized = normalizeSupabaseFunctionUrl(rawUrl);
  if (!normalized) return false;
  return SUPABASE_CAT_FN_RE.test(normalized);
}

export function resolveConfiguredCatFunctionUrl(params: {
  envFunctionUrl?: string;
  envSupabaseUrl?: string;
  headerFunctionUrl?: string;
}): string {
  const envFn = normalizeSupabaseFunctionUrl(params.envFunctionUrl);
  const envBase = (params.envSupabaseUrl || '').trim().replace(/\/+$/, '');
  const fromBase = envBase
    ? normalizeSupabaseFunctionUrl(`${envBase}/functions/v1/cat-api`)
    : '';
  const configuredUrl = envFn || fromBase;
  if (configuredUrl) {
    return isAllowedSupabaseFunctionUrl(configuredUrl) ? configuredUrl : '';
  }

  const headerUrl = normalizeSupabaseFunctionUrl(params.headerFunctionUrl);
  return isAllowedSupabaseFunctionUrl(headerUrl) ? headerUrl : '';
}

export function isAllowedCatProxyOrigin(params: {
  origin?: string;
  host?: string;
  allowedOriginsEnv?: string;
}): boolean {
  const origin = (params.origin || '').trim().replace(/\/+$/, '');
  if (!origin) return true;

  let parsed: URL;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return false;
  }

  const hostHeader = (params.host || '').split(':')[0].trim().toLowerCase();
  const originHost = parsed.hostname.toLowerCase();

  if (hostHeader && originHost === hostHeader) {
    return true;
  }

  if (
    originHost === 'localhost' ||
    originHost === '127.0.0.1' ||
    originHost.endsWith('.run.app') ||
    originHost.endsWith('.pages.dev') ||
    originHost === 'studihome.id' ||
    originHost.endsWith('.studihome.id')
  ) {
    return true;
  }

  const extraAllowed = (params.allowedOriginsEnv || '')
    .split(',')
    .map(item => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  return extraAllowed.some(pattern => {
    if (pattern === origin) return true;
    if (!pattern.includes('*')) return false;
    try {
      const hasProto = pattern.includes('://');
      const [patProto, patRest] = hasProto
        ? pattern.split('://')
        : ['', pattern];
      if (
        patProto &&
        parsed.protocol.replace(/:$/, '').toLowerCase() !== patProto.toLowerCase()
      ) {
        return false;
      }
      const [patHost, patPort] = patRest.split(':');
      if (patPort && patPort !== '*' && parsed.port !== patPort) {
        return false;
      }
      if (patHost.startsWith('*.')) {
        return originHost.endsWith(patHost.slice(1).toLowerCase());
      }
      return originHost === patHost.toLowerCase();
    } catch {
      return false;
    }
  });
}
