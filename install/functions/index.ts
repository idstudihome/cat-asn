import { createClient } from 'npm:@supabase/supabase-js@2';

const headers = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
  Vary: 'Origin'
};

// Lightweight per-IP rate limiter for public order submission
const orderRateMap = new Map<string, { count: number; resetAt: number }>();
const ORDER_RATE_LIMIT = 15;
const ORDER_RATE_WINDOW_MS = 10 * 60_000;

function checkPublicOrderRate(ip: string): boolean {
  const now = Date.now();
  if (orderRateMap.size > 1000) {
    for (const [k, v] of orderRateMap.entries()) {
      if (v.resetAt <= now) orderRateMap.delete(k);
    }
  }
  const cur = orderRateMap.get(ip);
  if (!cur || cur.resetAt <= now) {
    orderRateMap.set(ip, { count: 1, resetAt: now + ORDER_RATE_WINDOW_MS });
    return true;
  }
  if (cur.count >= ORDER_RATE_LIMIT) return false;
  cur.count += 1;
  return true;
}

function normalizeWa(raw: string): string {
  const digits = (raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

function generateSecure8DigitCode(): string {
  const bytes = new Uint32Array(1);
  crypto.getRandomValues(bytes);
  return String(10000000 + (bytes[0] % 90000000));
}

function isValidEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
}

// =============================================================================
// ZERO-TRUST RBAC HELPERS (Baca role & enabled dinamis dari cat_private.users)
// DILARANG hardcode email atau User UID di repo publik.
// =============================================================================
type VerifiedActorRole = 'owner' | 'admin' | 'participant';

interface VerifiedActor {
  role: VerifiedActorRole;
  enabled: boolean;
}

const ORDER_MANAGER_ACTIONS = new Set<string>([
  'admin_orders_sync',
  'admin_approve_order',
  'admin_reject_order',
  'admin_delete_rejected_order'
]);

function normalizeVerifiedRole(rawRole: unknown): VerifiedActorRole {
  const clean = String(rawRole ?? '')
    .trim()
    .toLowerCase();
  if (clean === 'owner') return 'owner';
  if (clean === 'admin') return 'admin';
  return 'participant';
}

async function resolveVerifiedActorRole(
  // deno-lint-ignore no-explicit-any
  client: any,
  userId: string
): Promise<VerifiedActor | null> {
  try {
    const { data: verifiedProfile, error: vpErr } = await client.rpc(
      'cat_orders_rpc',
      {
        p_actor: userId,
        p_action: 'get_verified_profile',
        p_data: {}
      }
    );
    if (!vpErr && verifiedProfile && typeof verifiedProfile === 'object') {
      const vp = verifiedProfile as { role?: unknown; enabled?: unknown };
      return {
        role: normalizeVerifiedRole(vp.role),
        enabled: vp.enabled === true
      };
    }
    const { data: basicProfile, error: bpErr } = await client.rpc('cat_api', {
      p_actor: userId,
      p_action: 'profile',
      p_data: {}
    });
    if (!bpErr && basicProfile && typeof basicProfile === 'object') {
      const bp = basicProfile as { role?: unknown; enabled?: unknown };
      return {
        role: normalizeVerifiedRole(bp.role),
        enabled: bp.enabled === true
      };
    }
  } catch {
    return null;
  }
  return null;
}

function isOrderManagerAllowed(actor: VerifiedActor | null): boolean {
  return Boolean(
    actor &&
      actor.enabled === true &&
      (actor.role === 'owner' || actor.role === 'admin')
  );
}

function isOwnerAllowed(actor: VerifiedActor | null): boolean {
  return Boolean(actor && actor.enabled === true && actor.role === 'owner');
}

function isPrivilegedAction(action: string): boolean {
  return String(action || '').trim().startsWith('admin_');
}

async function ensureSupabaseParticipantAuth(
  // deno-lint-ignore no-explicit-any
  adminClient: any,
  params: { email: string; password?: string; fullName: string }
): Promise<{ userId: string; authProvider: 'google' | 'email'; isExisting: boolean } | null> {
  const cleanEmail = params.email.trim().toLowerCase();

  // Cari dulu apakah pengguna sudah terdaftar (misalnya sudah login via Google OAuth)
  let existingUser: {
    id: string;
    email?: string;
    app_metadata?: { provider?: string; providers?: string[] };
  } | null = null;

  for (let page = 1; page <= 10; page += 1) {
    const { data: listed, error: listErr } =
      await adminClient.auth.admin.listUsers({ page, perPage: 200 });
    if (listErr || !listed?.users?.length) break;
    const match = listed.users.find(
      (u: { email?: string; id: string }) =>
        (u.email || '').toLowerCase() === cleanEmail
    );
    if (match) {
      existingUser = match;
      break;
    }
    if (listed.users.length < 200) break;
  }

  if (existingUser) {
    const providers = Array.isArray(existingUser.app_metadata?.providers)
      ? existingUser.app_metadata.providers
      : [];
    const isGoogle =
      existingUser.app_metadata?.provider === 'google' ||
      providers.includes('google');

    // JANGAN menimpa password / identitas pengguna yang login via Google OAuth!
    if (!isGoogle && params.password) {
      await adminClient.auth.admin.updateUserById(existingUser.id, {
        password: params.password,
        email_confirm: true,
        user_metadata: { full_name: params.fullName }
      });
    }
    return {
      userId: existingUser.id,
      authProvider: isGoogle ? 'google' : 'email',
      isExisting: true
    };
  }

  // Jika belum pernah login Google, buat akun Auth terkonfirmasi
  // (ketika pengguna nanti login dengan Gmail yang sama, Supabase akan menautkan identitasnya).
  const initialPassword =
    params.password || `${crypto.randomUUID()}-${crypto.randomUUID()}`;
  const { data: created, error: createErr } =
    await adminClient.auth.admin.createUser({
      email: cleanEmail,
      password: initialPassword,
      email_confirm: true,
      user_metadata: { full_name: params.fullName }
    });
  if (!createErr && created?.user?.id) {
    return {
      userId: created.user.id as string,
      authProvider: 'google',
      isExisting: false
    };
  }

  return null;
}

function mapRpcError(
  errorMessage: string,
  pgCode?: string
): { code: string; status: number } {
  const raw = String(errorMessage || '');
  const pg = String(pgCode || '').toUpperCase();
  const code = raw.split(':')[0].trim();

  // Detect missing migration / schema cache mismatch cleanly instead of opaque SERVER_ERROR
  if (
    pg === 'PGRST202' ||
    pg === '42883' ||
    pg === '42P01' ||
    pg === '42703' ||
    /could not find the function|function .* does not exist|relation .* does not exist/i.test(raw)
  ) {
    return { code: 'MIGRATION_REQUIRED', status: 503 };
  }
  if (pg === '57014' || /statement timeout/i.test(raw)) {
    return { code: 'DB_TIMEOUT', status: 504 };
  }
  if (pg === '42501' || /permission denied/i.test(raw)) {
    return { code: 'FORBIDDEN', status: 403 };
  }
  if (pg === '22P02' || pg === '23502' || pg === '23514' || pg === '22001') {
    return { code: 'INVALID_CATALOG_PAYLOAD', status: 422 };
  }

  const known = [
    'ACCESS_PENDING',
    'AUTH_REQUIRED',
    'FORBIDDEN',
    'NOT_FOUND',
    'ACTIVE_EXISTS',
    'REVISION_CONFLICT',
    'WRITER_CONFLICT',
    'REQUEST_CONFLICT',
    'ORDER_NOT_REJECTED',
    'ANSWER_LOCKED',
    'INVALID_OPTION',
    'INVALID_REQUEST',
    'INVALID_WRITER',
    'INVALID_BATCH',
    'INVALID_QUESTION',
    'INVALID_PACKAGE',
    'INVALID_CODES',
    'INVALID_OFFICIAL_FORMAT',
    'INVALID_CATALOG_PAYLOAD',
    'INVALID_PRICE_RANGE',
    'PAYLOAD_TOO_LARGE',
    'PACKAGE_INCOMPLETE',
    'PACKAGE_UNAVAILABLE',
    'PROTECTED_USER',
    'UNKNOWN_ACTION',
    'MIGRATION_REQUIRED',
    'RATE_LIMIT',
    'LOGIN_LOCKED',
    'EXAM_TIME_EXCEEDED',
    'BLOCK_LOCKED',
    'DEVICE_LIMIT_REACHED',
    'SESSION_REVOKED_OTHER_DEVICE'
  ];
  if (code === 'AUTH_REQUIRED' || code === 'SESSION_REVOKED_OTHER_DEVICE')
    return { code, status: 401 };
  if (code === 'RATE_LIMIT' || code === 'LOGIN_LOCKED')
    return { code, status: 429 };
  if (
    code === 'ACCESS_PENDING' ||
    code === 'FORBIDDEN' ||
    code === 'DEVICE_LIMIT_REACHED'
  )
    return { code, status: 403 };
  if (code === 'NOT_FOUND') return { code, status: 404 };
  if (code === 'PAYLOAD_TOO_LARGE' || code === 'BODY_TOO_LARGE')
    return { code: 'PAYLOAD_TOO_LARGE', status: 413 };
  if (code === 'MIGRATION_REQUIRED') return { code, status: 503 };
  if (
    code.includes('CONFLICT') ||
    code === 'ACTIVE_EXISTS' ||
    code === 'BLOCK_LOCKED' ||
    code === 'ORDER_NOT_REJECTED'
  ) {
    return { code, status: 409 };
  }
  if (known.includes(code)) return { code, status: 422 };
  return { code: 'SERVER_ERROR', status: 500 };
}

function isSafeServerImageUrl(raw: unknown): boolean {
  if (typeof raw !== 'string') return true;
  const val = raw.trim();
  if (!val) return true;
  if (val.length > 550_000) return false;
  if (val.startsWith('/') && !val.startsWith('//')) return true;
  if (/^data:image\/svg\+xml/i.test(val)) return false;
  if (/^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i.test(val)) {
    return true;
  }
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeDeviceLabel(raw: string): string {
  const cleaned = raw
    .replace(/(\s*(?:Ã¯Â¿Â½|ï¿½|Â·|\uFFFD)+\s*)+/g, ' · ')
    .replace(/\s+-\s+/g, ' · ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return cleaned.slice(0, 120) || 'Perangkat Web';
}

function extractDeviceContext(
  req: Request,
  data: Record<string, unknown>
): { deviceId: string; deviceLabel: string; sessionToken: string } {
  const rawId =
    req.headers.get('x-device-id') ||
    (typeof data.device_id === 'string' ? data.device_id : '');
  // Utamakan payload JSON UTF-8 (data.device_label) agar karakter non-ASCII seperti '·'
  // tidak pernah rusak oleh batas Latin-1 pada HTTP request header.
  const rawLabel =
    (typeof data.device_label === 'string' && data.device_label.trim()
      ? data.device_label
      : '') ||
    req.headers.get('x-device-label') ||
    '';
  const rawTok =
    req.headers.get('x-session-token') ||
    (typeof data.session_token === 'string' ? data.session_token : '');
  return {
    deviceId: rawId.trim().slice(0, 120),
    deviceLabel: sanitizeDeviceLabel(rawLabel),
    sessionToken: rawTok.trim().slice(0, 128)
  };
}

function isOriginAllowed(origin: string, allowList: string[]): boolean {
  if (!origin) return true;
  if (allowList.includes(origin)) return true;
  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(origin);
  } catch {
    return false;
  }
  return allowList.some(pattern => {
    if (!pattern.includes('*')) return false;
    try {
      const hasProto = pattern.includes('://');
      const [patProto, patRest] = hasProto
        ? pattern.split('://')
        : ['', pattern];
      if (patProto && `${parsedOrigin.protocol.replace(/:$/, '')}` !== patProto) {
        return false;
      }
      const [patHost, patPort] = patRest.split(':');
      if (patPort && patPort !== '*' && parsedOrigin.port !== patPort) {
        return false;
      }
      if (patHost.startsWith('*.')) {
        const suffix = patHost.slice(1).toLowerCase();
        return parsedOrigin.hostname.toLowerCase().endsWith(suffix);
      }
      return parsedOrigin.hostname.toLowerCase() === patHost.toLowerCase();
    } catch {
      return false;
    }
  });
}

Deno.serve(async (req: Request) => {
  const origin = (req.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  const allow = (Deno.env.get('ALLOWED_ORIGINS') || '')
    .split(',')
    .map(x => x.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  const originAllowed = isOriginAllowed(origin, allow);
  const cors =
    origin && originAllowed
      ? {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Headers':
            'authorization, apikey, content-type, x-client-info, x-supabase-api-version, x-device-id, x-device-label, x-session-token',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Max-Age': '86400'
        }
      : {};
  const reply = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...headers, ...cors }
    });

  if (req.method === 'OPTIONS') {
    if (origin && !originAllowed) {
      return reply({ error: 'ORIGIN_NOT_ALLOWED' }, 403);
    }
    return new Response(null, { status: 204, headers: { ...headers, ...cors } });
  }
  if (req.method !== 'POST') return reply({ error: 'METHOD_NOT_ALLOWED' }, 405);
  if (origin && !originAllowed)
    return reply({ error: 'ORIGIN_NOT_ALLOWED' }, 403);

  try {
    const contentLen = Number(req.headers.get('content-length') || 0);
    if (contentLen > 2_050_000)
      return reply({ error: 'PAYLOAD_TOO_LARGE' }, 413);
    const raw = await req.text();
    if (raw.length > 2_050_000) return reply({ error: 'PAYLOAD_TOO_LARGE' }, 413);

    const body = JSON.parse(raw);
    if (
      typeof body.action !== 'string' ||
      !body.data ||
      typeof body.data !== 'object' ||
      Array.isArray(body.data)
    ) {
      return reply({ error: 'INVALID_REQUEST' }, 422);
    }

    if (body.action !== 'admin_save_public_catalog' && raw.length > 850_000) {
      return reply({ error: 'PAYLOAD_TOO_LARGE' }, 413);
    }

    const supabaseUrl = (Deno.env.get('SUPABASE_URL') || '').trim();
    const serviceRoleKey = (Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '').trim();
    if (!supabaseUrl || !serviceRoleKey) {
      return reply({ error: 'AUTH_MISCONFIGURED' }, 503);
    }
    const client = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });

    const clientIp =
      req.headers.get('cf-connecting-ip') ||
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    // =========================================================================
    // 1. PUBLIC ORDER SUBMISSION (Realtime masuk ke Dashboard Admin)
    // =========================================================================
    if (body.action === 'public_order') {
      if (!checkPublicOrderRate(clientIp)) {
        return reply({ error: 'RATE_LIMIT' }, 429);
      }
      const buyerName = String(body.data.buyerName || '').trim().slice(0, 120);
      const buyerEmail = String(body.data.buyerEmail || '')
        .trim()
        .toLowerCase()
        .slice(0, 160);
      const buyerWhatsapp = normalizeWa(String(body.data.buyerWhatsapp || ''));
      const packageId = String(body.data.packageId || '').trim().slice(0, 80);
      const packageTitle = String(body.data.packageTitle || '')
        .trim()
        .slice(0, 160);
      const amount = Math.max(0, Math.round(Number(body.data.amount || 0)));

      if (
        buyerName.length < 2 ||
        !isValidEmail(buyerEmail) ||
        buyerWhatsapp.length < 9 ||
        !packageId ||
        !packageTitle
      ) {
        return reply({ error: 'INVALID_REQUEST' }, 422);
      }

      // Opsional: bila pembeli sudah login dengan Google, tautkan user_id terverifikasi ke order
      let verifiedBuyerUserId: string | null = null;
      const optAuth = req.headers.get('Authorization')?.replace(/^Bearer /, '');
      if (optAuth && optAuth.split('.').length === 3) {
        try {
          const { data: buyerAuth } = await client.auth.getUser(optAuth);
          verifiedBuyerUserId = buyerAuth?.user?.id ?? null;
        } catch {
          verifiedBuyerUserId = null;
        }
      }

      const orderId = `ORD-${crypto.randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`;

      const { data: orderData, error: orderErr } = await client.rpc(
        'cat_orders_rpc',
        {
          p_actor: null,
          p_action: 'public_order',
          p_data: {
            id: orderId,
            buyerName,
            buyerEmail,
            buyerWhatsapp,
            packageId,
            packageTitle,
            amount,
            user_id: verifiedBuyerUserId
          }
        }
      );

      if (orderErr || !orderData) {
        const mapped = mapRpcError(orderErr?.message || 'SERVER_ERROR');
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: orderData });
    }

    // =========================================================================
    // 1B. PUBLIC CATALOG READ (Judul, harga, deskripsi, QRIS, Merchant & NMID)
    // =========================================================================
    if (body.action === 'public_get_catalog') {
      const { data: catData, error: catErr } = await client.rpc(
        'cat_public_catalog_rpc',
        {
          p_actor: null,
          p_action: 'public_get_catalog',
          p_data: {}
        }
      );
      if (catErr) {
        const mapped = mapRpcError(catErr.message, catErr.code);
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: catData ?? { catalog: null } });
    }

    // =========================================================================
    // 2. SERVER-VERIFIED LOGIN (Mendukung Email ATAU Nomor HP/WA + Kode/Sandi)
    // =========================================================================
    if (body.action === 'auth_login') {
      const rawIdentifier = String(
        body.data.identifier || body.data.email || ''
      )
        .trim()
        .slice(0, 160);
      const password = String(body.data.password || '').trim().slice(0, 200);
      if (!rawIdentifier || !password) {
        return reply({ error: 'INVALID_REQUEST' }, 422);
      }

      const anonKey = (
        Deno.env.get('SUPABASE_ANON_KEY') ||
        Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ||
        ''
      ).trim();
      if (!anonKey) {
        return reply({ error: 'AUTH_MISCONFIGURED' }, 503);
      }

      // Persistent IP rate-limit across Edge Function isolates
      if (clientIp && clientIp !== 'unknown') {
        const { error: ipRateErr } = await client.rpc('cat_api', {
          p_actor: null,
          p_action: 'ip_rate_check',
          p_data: { key: `auth_login:${clientIp}`, limit: 25, window_seconds: 600 }
        });
        if (ipRateErr?.message.startsWith('RATE_LIMIT')) {
          return reply({ error: 'LOGIN_LOCKED' }, 429);
        }
      }

      let resolvedEmail = rawIdentifier.toLowerCase();
      if (!isValidEmail(resolvedEmail)) {
        const wa = normalizeWa(rawIdentifier);
        if (wa.length < 9) {
          return reply({ error: 'INVALID_CREDENTIALS' }, 401);
        }
        const { data: waLookup } = await client.rpc('cat_orders_rpc', {
          p_actor: null,
          p_action: 'resolve_wa_email',
          p_data: { whatsapp: wa }
        });
        const matchedEmail = (waLookup as { email?: string | null } | null)?.email;
        if (!matchedEmail || !isValidEmail(matchedEmail)) {
          return reply({ error: 'INVALID_CREDENTIALS' }, 401);
        }
        resolvedEmail = matchedEmail.trim().toLowerCase();
      }

      const { data: guardData, error: guardErr } = await client.rpc('cat_api', {
        p_actor: null,
        p_action: 'login_guard',
        p_data: {
          identifier: resolvedEmail,
          record_failure: false,
          reset: false
        }
      });
      if (guardErr) {
        const code = guardErr.message.split(':')[0];
        return reply(
          { error: code === 'LOGIN_LOCKED' ? 'LOGIN_LOCKED' : 'INVALID_REQUEST' },
          code === 'LOGIN_LOCKED' ? 429 : 422
        );
      }
      if (
        guardData &&
        typeof guardData === 'object' &&
        (guardData as { locked?: boolean }).locked
      ) {
        return reply({ error: 'LOGIN_LOCKED', data: guardData }, 429);
      }

      const authClient = createClient(supabaseUrl, anonKey, {
        auth: { persistSession: false, autoRefreshToken: false }
      });
      const { data: signInData, error: signInErr } =
        await authClient.auth.signInWithPassword({
          email: resolvedEmail,
          password
        });

      if (signInErr || !signInData.session || !signInData.user) {
        const { data: failData, error: failErr } = await client.rpc('cat_api', {
          p_actor: null,
          p_action: 'login_guard',
          p_data: {
            identifier: resolvedEmail,
            record_failure: true,
            reset: false,
            client_ip: clientIp
          }
        });
        const lockedNow =
          failErr?.message.startsWith('LOGIN_LOCKED') ||
          Boolean((failData as { locked?: boolean } | null)?.locked);
        return reply(
          { error: lockedNow ? 'LOGIN_LOCKED' : 'INVALID_CREDENTIALS' },
          lockedNow ? 429 : 401
        );
      }

      await client.rpc('cat_api', {
        p_actor: signInData.user.id,
        p_action: 'login_guard',
        p_data: {
          identifier: resolvedEmail,
          record_failure: false,
          reset: true
        }
      });

      const deviceCtx = extractDeviceContext(
        req,
        body.data as Record<string, unknown>
      );
      const effectiveDeviceId =
        deviceCtx.deviceId || `web-${crypto.randomUUID().slice(0, 16)}`;
      const loginSessionToken = crypto.randomUUID();

      const { data: deviceData, error: deviceErr } = await client.rpc(
        'cat_api',
        {
          p_actor: signInData.user.id,
          p_action: 'register_device_login',
          p_data: {
            device_id: effectiveDeviceId,
            device_label: deviceCtx.deviceLabel,
            session_token: loginSessionToken
          }
        }
      );

      if (deviceErr) {
        const mapped = mapRpcError(deviceErr.message);
        if (mapped.code === 'DEVICE_LIMIT_REACHED') {
          return reply(
            {
              error: 'DEVICE_LIMIT_REACHED',
              message:
                'Kuota pindah perangkat (3x dalam 30 hari) untuk akun ini sudah habis. Silakan hubungi Admin melalui WhatsApp untuk reset perangkat.'
            },
            403
          );
        }
        if (mapped.code !== 'UNKNOWN_ACTION') {
          return reply({ error: mapped.code }, mapped.status);
        }
      }

      return reply({
        data: {
          session: {
            access_token: signInData.session.access_token,
            refresh_token: signInData.session.refresh_token
          },
          session_token: loginSessionToken,
          device_status: deviceData ?? null
        }
      });
    }

    // =========================================================================
    // 3. LEGACY LOGIN_GUARD (Read-only tanpa token)
    // =========================================================================
    if (body.action === 'login_guard') {
      const authToken = req.headers.get('Authorization')?.replace(/^Bearer /, '');
      let actorId: string | null = null;
      if (authToken) {
        const { data: authData } = await client.auth.getUser(authToken);
        actorId = authData?.user?.id ?? null;
      }
      const safeData = {
        identifier:
          typeof body.data.identifier === 'string'
            ? body.data.identifier.slice(0, 160)
            : '',
        record_failure: false,
        reset: actorId ? Boolean(body.data.reset) : false
      };
      const { data, error } = await client.rpc('cat_api', {
        p_actor: actorId,
        p_action: 'login_guard',
        p_data: safeData
      });
      if (error) {
        const code = error.message.split(':')[0];
        return reply(
          { error: code === 'LOGIN_LOCKED' ? 'LOGIN_LOCKED' : 'INVALID_REQUEST' },
          code === 'LOGIN_LOCKED' ? 429 : 422
        );
      }
      if (
        data &&
        typeof data === 'object' &&
        (data as { locked?: boolean }).locked
      ) {
        return reply({ error: 'LOGIN_LOCKED', data }, 429);
      }
      return reply({ data });
    }

    // =========================================================================
    // 4. AUTHENTICATED ACTIONS (Wajib Bearer JWT valid)
    // =========================================================================
    const token = req.headers.get('Authorization')?.replace(/^Bearer /, '');
    if (!token) return reply({ error: 'AUTH_REQUIRED' }, 401);

    const {
      data: { user },
      error: authError
    } = await client.auth.getUser(token);
    if (authError || !user) return reply({ error: 'AUTH_REQUIRED' }, 401);

    const deviceCtx = extractDeviceContext(
      req,
      body.data as Record<string, unknown>
    );

    // 4.0 Penyelesaian login Google OAuth (mendaftarkan perangkat & mengembalikan profil terverifikasi)
    if (body.action === 'oauth_complete_login') {
      const effectiveDeviceId =
        deviceCtx.deviceId || `web-${crypto.randomUUID().slice(0, 16)}`;
      const loginSessionToken = crypto.randomUUID();

      // Pastikan baris profil ada (user baru otomatis role='participant', enabled=true, 0 paket).
      // Anti-bypass ban: jika akun sudah ada & dinonaktifkan Owner (enabled=false), status tetap false.
      const { data: profileData, error: profErr } = await client.rpc(
        'cat_orders_rpc',
        {
          p_actor: user.id,
          p_action: 'get_verified_profile',
          p_data: {}
        }
      );
      if (profErr || !profileData) {
        const { data: basicProfile, error: basicErr } = await client.rpc(
          'cat_api',
          {
            p_actor: user.id,
            p_action: 'profile',
            p_data: {}
          }
        );
        if (basicErr) return reply({ error: 'SERVER_ERROR' }, 500);
        return reply({
          data: {
            profile: basicProfile,
            session_token: loginSessionToken,
            device_status: null
          }
        });
      }

      const profObj = profileData as { enabled?: boolean; role?: string };
      let deviceData: unknown = null;

      // Kunci perangkat tunggal hanya diikat saat akun aktif (enabled === true).
      // Akun yang dinonaktifkan Owner (enabled === false) TIDAK mengikat sesi & tetap diblokir.
      if (profObj.enabled === true) {
        const { data: devRes, error: devErr } = await client.rpc('cat_api', {
          p_actor: user.id,
          p_action: 'register_device_login',
          p_data: {
            device_id: effectiveDeviceId,
            device_label: deviceCtx.deviceLabel,
            session_token: loginSessionToken
          }
        });
        if (devErr) {
          const mapped = mapRpcError(devErr.message);
          if (mapped.code === 'DEVICE_LIMIT_REACHED') {
            return reply(
              {
                error: 'DEVICE_LIMIT_REACHED',
                message:
                  'Kuota pindah perangkat (3x dalam 30 hari) untuk akun ini sudah habis. Silakan hubungi Admin melalui WhatsApp untuk reset perangkat.'
              },
              403
            );
          }
          if (mapped.code !== 'UNKNOWN_ACTION') {
            return reply({ error: mapped.code }, mapped.status);
          }
        }
        deviceData = devRes ?? null;
      }

      return reply({
        data: {
          profile: profileData,
          session_token: loginSessionToken,
          device_status: deviceData
        }
      });
    }

    // Cek sesi perangkat tunggal untuk seluruh aksi terproteksi selain pembacaan profil
    if (body.action !== 'profile') {
      const { error: devCheckErr } = await client.rpc('cat_api', {
        p_actor: user.id,
        p_action: 'check_device_session',
        p_data: {
          device_id: deviceCtx.deviceId,
          session_token: deviceCtx.sessionToken
        }
      });
      if (devCheckErr) {
        const mapped = mapRpcError(devCheckErr.message);
        if (mapped.code === 'SESSION_REVOKED_OTHER_DEVICE') {
          return reply(
            {
              error: 'SESSION_REVOKED_OTHER_DEVICE',
              message:
                'Sesi Anda dihentikan karena akun ini baru saja masuk dari perangkat lain.'
            },
            401
          );
        }
        if (mapped.code !== 'UNKNOWN_ACTION') {
          return reply({ error: mapped.code }, mapped.status);
        }
      }
    }

    // 4A. Enhanced profile returning verified_package_ids + pending_orders + package info
    if (body.action === 'profile') {
      const { data: verifiedProfile, error: vpErr } = await client.rpc(
        'cat_orders_rpc',
        {
          p_actor: user.id,
          p_action: 'get_verified_profile',
          p_data: {}
        }
      );
      if (!vpErr && verifiedProfile) {
        return reply({ data: verifiedProfile });
      }
      // Fallback ke cat_api('profile') bila 05-orders-realtime.sql belum dijalankan
      const { data: basicProfile, error: basicErr } = await client.rpc(
        'cat_api',
        {
          p_actor: user.id,
          p_action: 'profile',
          p_data: {}
        }
      );
      if (basicErr) return reply({ error: 'SERVER_ERROR' }, 500);
      return reply({ data: basicProfile });
    }

    // 4A.2 Update nama lengkap & nomor WhatsApp member tahap lanjutan setelah login Google
    if (body.action === 'update_member_contact') {
      const fullName = String(body.data.fullName || '').trim().slice(0, 120);
      const whatsapp = normalizeWa(String(body.data.whatsapp || ''));
      if (fullName.length < 2 || whatsapp.length < 9) {
        return reply({ error: 'INVALID_REQUEST' }, 422);
      }
      const { data: updatedProf, error: updErr } = await client.rpc(
        'cat_member_contact_rpc',
        {
          p_actor: user.id,
          p_full_name: fullName,
          p_whatsapp: whatsapp
        }
      );
      if (updErr || !updatedProf) {
        const mapped = mapRpcError(updErr?.message || 'SERVER_ERROR');
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: updatedProf });
    }

    // Zero-Trust Server-Side RBAC Gate untuk seluruh aksi admin_*
    let verifiedActor: VerifiedActor | null = null;
    if (isPrivilegedAction(body.action)) {
      verifiedActor = await resolveVerifiedActorRole(client, user.id);
      if (ORDER_MANAGER_ACTIONS.has(body.action)) {
        if (!isOrderManagerAllowed(verifiedActor)) {
          return reply(
            {
              error: 'FORBIDDEN',
              code: 'FORBIDDEN',
              message: 'Akses ditolak: akun Anda tidak memiliki izin pengelola order.'
            },
            403
          );
        }
      } else if (!isOwnerAllowed(verifiedActor)) {
        return reply(
          {
            error: 'FORBIDDEN',
            code: 'FORBIDDEN',
            message: 'Akses ditolak: fitur ini khusus Owner.'
          },
          403
        );
      }
    }

    // 4B. Admin Realtime Orders Sync (owner menerima orders + users; admin hanya orders)
    if (body.action === 'admin_orders_sync') {
      const { data: syncData, error: syncErr } = await client.rpc(
        'cat_orders_rpc',
        {
          p_actor: user.id,
          p_action: 'admin_orders_sync',
          p_data: {}
        }
      );
      if (syncErr || !syncData) {
        const mapped = mapRpcError(syncErr?.message || 'SERVER_ERROR');
        return reply({ error: mapped.code }, mapped.status);
      }
      if (verifiedActor?.role === 'admin' && typeof syncData === 'object') {
        const payloadObj = syncData as Record<string, unknown>;
        return reply({
          data: {
            ...payloadObj,
            orders: Array.isArray(payloadObj.orders) ? payloadObj.orders : [],
            users: []
          }
        });
      }
      return reply({ data: syncData });
    }

    // 4C. Admin Approve Order -> Provision Auth User + Activate Verified Product
    if (body.action === 'admin_approve_order') {
      const orderId = String(body.data.order_id || '').trim();
      if (!orderId) return reply({ error: 'INVALID_REQUEST' }, 422);

      const { data: ord, error: ordErr } = await client.rpc('cat_orders_rpc', {
        p_actor: user.id,
        p_action: 'admin_get_order',
        p_data: { order_id: orderId }
      });
      if (ordErr || !ord) {
        const mapped = mapRpcError(ordErr?.message || 'NOT_FOUND');
        return reply({ error: mapped.code }, mapped.status);
      }

      const row = ord as {
        buyer_email: string;
        buyer_name: string;
      };
      const authRes = await ensureSupabaseParticipantAuth(client, {
        email: row.buyer_email,
        fullName: row.buyer_name
      });
      if (!authRes) {
        return reply({ error: 'SERVER_ERROR' }, 500);
      }

      const { data: finalized, error: finErr } = await client.rpc(
        'cat_orders_rpc',
        {
          p_actor: user.id,
          p_action: 'admin_finalize_approve_order',
          p_data: {
            order_id: orderId,
            user_id: authRes.userId,
            login_code: '',
            auth_provider: authRes.authProvider
          }
        }
      );
      if (finErr || !finalized) {
        const mapped = mapRpcError(finErr?.message || 'SERVER_ERROR', finErr?.code);
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: finalized });
    }

    // 4D. Admin Reject Order -> Revoke participant access if no other approved order
    if (body.action === 'admin_reject_order') {
      const orderId = String(body.data.order_id || '').trim();
      if (!orderId) return reply({ error: 'INVALID_REQUEST' }, 422);

      const { data: rejData, error: rejErr } = await client.rpc(
        'cat_orders_rpc',
        {
          p_actor: user.id,
          p_action: 'admin_reject_order',
          p_data: { order_id: orderId }
        }
      );
      if (rejErr) {
        const mapped = mapRpcError(rejErr.message);
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: rejData });
    }

    // 4D2. Admin/Owner Delete Rejected Order Permanently (HTTP 409 bila bukan rejected)
    if (body.action === 'admin_delete_rejected_order') {
      const orderId = String(
        body.data.order_id || body.data.orderId || body.data.orderCode || ''
      ).trim();
      if (!orderId) return reply({ error: 'INVALID_REQUEST' }, 422);

      const { data: ord, error: ordErr } = await client.rpc('cat_orders_rpc', {
        p_actor: user.id,
        p_action: 'admin_get_order',
        p_data: { order_id: orderId }
      });
      if (ordErr || !ord) {
        const mapped = mapRpcError(ordErr?.message || 'NOT_FOUND', ordErr?.code);
        return reply({ error: mapped.code }, mapped.status);
      }

      const row = ord as { id?: string; status?: string };
      const resolvedId = String(row.id || orderId).trim();
      const liveStatus = String(row.status || '').trim().toLowerCase();
      if (liveStatus !== 'rejected') {
        return reply(
          {
            error: 'ORDER_NOT_REJECTED',
            code: 'ORDER_NOT_REJECTED',
            message: 'Hanya order berstatus ditolak yang dapat dihapus.'
          },
          409
        );
      }

      const { data: delData, error: delErr } = await client.rpc(
        'cat_delete_rejected_order',
        {
          p_actor: user.id,
          p_order_id: resolvedId
        }
      );
      if (delErr) {
        const mapped = mapRpcError(delErr.message, delErr.code);
        return reply(
          {
            error: mapped.code,
            code: mapped.code,
            ...(mapped.code === 'ORDER_NOT_REJECTED'
              ? { message: 'Hanya order berstatus ditolak yang dapat dihapus.' }
              : {})
          },
          mapped.status
        );
      }
      const payload =
        delData && typeof delData === 'object'
          ? (delData as Record<string, unknown>)
          : {};
      return reply({
        data: {
          ok: true,
          deletedOrderId: String(payload.deletedOrderId || resolvedId),
          deletedOrderCode: String(payload.deletedOrderCode || resolvedId)
        }
      });
    }

    // 4E. Admin Manual Create Approved Member (langsung aktif + kode 8 angka)
    if (body.action === 'admin_create_member') {
      const buyerName = String(body.data.buyerName || '').trim().slice(0, 120);
      const buyerEmail = String(body.data.buyerEmail || '')
        .trim()
        .toLowerCase()
        .slice(0, 160);
      const buyerWhatsapp = normalizeWa(String(body.data.buyerWhatsapp || ''));
      const packageId = String(body.data.packageId || '').trim().slice(0, 80);
      const packageTitle = String(body.data.packageTitle || '')
        .trim()
        .slice(0, 160);
      const amount = Math.max(0, Math.round(Number(body.data.amount || 0)));

      if (
        buyerName.length < 2 ||
        !isValidEmail(buyerEmail) ||
        buyerWhatsapp.length < 9 ||
        !packageId
      ) {
        return reply({ error: 'INVALID_REQUEST' }, 422);
      }

      // Pastikan actor adalah admin sebelum membuat akun Auth
      const { error: permErr } = await client.rpc('cat_orders_rpc', {
        p_actor: user.id,
        p_action: 'admin_orders_sync',
        p_data: {}
      });
      if (permErr) {
        const mapped = mapRpcError(permErr.message);
        return reply({ error: mapped.code }, mapped.status);
      }

      const orderId = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

      const authRes = await ensureSupabaseParticipantAuth(client, {
        email: buyerEmail,
        fullName: buyerName
      });
      if (!authRes) return reply({ error: 'SERVER_ERROR' }, 500);

      const { data: created, error: createErr } = await client.rpc(
        'cat_orders_rpc',
        {
          p_actor: user.id,
          p_action: 'admin_finalize_create_member',
          p_data: {
            order_id: orderId,
            user_id: authRes.userId,
            buyerName,
            buyerEmail,
            buyerWhatsapp,
            packageId,
            packageTitle,
            amount,
            login_code: '',
            auth_provider: authRes.authProvider
          }
        }
      );
      if (createErr || !created) {
        const mapped = mapRpcError(createErr?.message || 'SERVER_ERROR');
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: created });
    }

    // 4F2. Admin Dynamic Package Entitlements (Whitelist paket 100% dari Dashboard Admin)
    if (
      body.action === 'admin_list_package_entitlements' ||
      body.action === 'admin_save_package_entitlements' ||
      body.action === 'admin_delete_package_entitlements'
    ) {
      const { data: entData, error: entErr } = await client.rpc(
        'cat_entitlements_rpc',
        {
          p_actor: user.id,
          p_action: body.action,
          p_data: body.data
        }
      );
      if (entErr) {
        const mapped = mapRpcError(entErr.message, entErr.code);
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: entData });
    }

    // 4F2b. Admin Save Full Public Catalog Snapshot (nama, harga, QRIS, merchant, NMID, hero, testimoni, FAQ)
    if (body.action === 'admin_save_public_catalog') {
      const rawPkgs = (body.data as Record<string, unknown>).salesPackages;
      if (!Array.isArray(rawPkgs) || rawPkgs.length < 1 || rawPkgs.length > 40) {
        return reply({ error: 'INVALID_CATALOG_PAYLOAD' }, 422);
      }
      for (const item of rawPkgs) {
        if (!item || typeof item !== 'object') {
          return reply({ error: 'INVALID_CATALOG_PAYLOAD' }, 422);
        }
        const p = item as Record<string, unknown>;
        const orig = Number(p.originalPrice);
        const disc = Number(p.discountPrice);
        if (!Number.isFinite(orig) || !Number.isFinite(disc) || orig < 1000 || disc < 1000 || disc > orig) {
          return reply({ error: 'INVALID_PRICE_RANGE' }, 422);
        }
        if (!isSafeServerImageUrl(p.qrisImageUrl)) {
          return reply({ error: 'INVALID_CATALOG_PAYLOAD' }, 422);
        }
      }
      const rawPromo = (body.data as Record<string, unknown>).promoConfig;
      if (rawPromo && typeof rawPromo === 'object' && !isSafeServerImageUrl((rawPromo as Record<string, unknown>).qrisImageUrl)) {
        return reply({ error: 'INVALID_CATALOG_PAYLOAD' }, 422);
      }
      const rawSlides = (body.data as Record<string, unknown>).heroSlides;
      if (Array.isArray(rawSlides)) {
        for (const s of rawSlides) {
          if (s && typeof s === 'object' && !isSafeServerImageUrl((s as Record<string, unknown>).imageSrc)) {
            return reply({ error: 'INVALID_CATALOG_PAYLOAD' }, 422);
          }
        }
      }

      const { data: catSaveData, error: catSaveErr } = await client.rpc(
        'cat_public_catalog_rpc',
        {
          p_actor: user.id,
          p_action: 'admin_save_public_catalog',
          p_data: body.data
        }
      );
      if (catSaveErr) {
        const mapped = mapRpcError(catSaveErr.message, catSaveErr.code);
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: catSaveData });
    }

    // 4F3. Live Chatbox Member <-> Admin (Realtime, aman & terisolasi)
    if (
      body.action === 'chat_list_mine' ||
      body.action === 'chat_send_member' ||
      body.action === 'admin_chat_threads' ||
      body.action === 'admin_chat_messages' ||
      body.action === 'admin_chat_reply'
    ) {
      const { data: chatData, error: chatErr } = await client.rpc(
        'cat_chat_rpc',
        {
          p_actor: user.id,
          p_action: body.action,
          p_data: body.data
        }
      );
      if (chatErr) {
        const mapped = mapRpcError(chatErr.message);
        return reply({ error: mapped.code }, mapped.status);
      }
      return reply({ data: chatData });
    }

    // 4G. Default RPC pass-through to public.cat_api
    const rpcData = {
      ...(body.data as Record<string, unknown>),
      device_id:
        (typeof body.data.device_id === 'string' && body.data.device_id.trim()) ||
        deviceCtx.deviceId,
      device_label:
        (typeof body.data.device_label === 'string' &&
          body.data.device_label.trim()) ||
        deviceCtx.deviceLabel,
      session_token:
        (typeof body.data.session_token === 'string' &&
          body.data.session_token.trim()) ||
        deviceCtx.sessionToken
    };

    const { data, error } = await client.rpc('cat_api', {
      p_actor: user.id,
      p_action: body.action,
      p_data: rpcData
    });

    if (error) {
      const mapped = mapRpcError(error.message, error.code);
      return reply({ error: mapped.code }, mapped.status);
    }
    return reply({ data });
  } catch (err) {
    if (err instanceof SyntaxError) {
      return reply({ error: 'INVALID_REQUEST' }, 422);
    }
    return reply({ error: 'SERVER_ERROR' }, 500);
  }
});
