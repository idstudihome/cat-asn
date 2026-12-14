import { createClient } from 'npm:@supabase/supabase-js@2.117.2';

const headers = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
  Vary: 'Origin'
};

Deno.serve(async (req: Request) => {
  const origin = (req.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  const allow = (Deno.env.get('ALLOWED_ORIGINS') || '')
    .split(',')
    .map(x => x.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  const cors = origin && allow.includes(origin)
    ? {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Headers':
          'authorization, apikey, content-type, x-client-info, x-supabase-api-version',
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
    if (origin && !allow.includes(origin)) {
      return reply({ error: 'ORIGIN_NOT_ALLOWED' }, 403);
    }
    return new Response(null, { status: 204, headers: { ...headers, ...cors } });
  }
  if (req.method !== 'POST') return reply({ error: 'METHOD_NOT_ALLOWED' }, 405);
  if (origin && !allow.includes(origin))
    return reply({ error: 'ORIGIN_NOT_ALLOWED' }, 403);

  try {
    if (Number(req.headers.get('content-length') || 0) > 800000)
      return reply({ error: 'BODY_TOO_LARGE' }, 413);
    const raw = await req.text();
    if (raw.length > 800000) return reply({ error: 'BODY_TOO_LARGE' }, 413);

    const body = JSON.parse(raw);
    if (
      typeof body.action !== 'string' ||
      !body.data ||
      typeof body.data !== 'object' ||
      Array.isArray(body.data)
    ) {
      return reply({ error: 'INVALID_REQUEST' }, 422);
    }

    const client = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );

    const clientIp =
      req.headers.get('cf-connecting-ip') ||
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    // Server-verified login action: pencatatan gagal login & reset lockout HANYA dilakukan
    // di sisi server berdasarkan hasil nyata Supabase Auth (mencegah Lockout DoS tanpa autentikasi).
    if (body.action === 'auth_login') {
      const email =
        typeof body.data.email === 'string'
          ? body.data.email.trim().toLowerCase().slice(0, 160)
          : '';
      const password =
        typeof body.data.password === 'string' ? body.data.password.slice(0, 200) : '';
      if (!email || !password) {
        return reply({ error: 'INVALID_REQUEST' }, 422);
      }

      // 1. Cek status lockout di database (read-only)
      const { data: guardData, error: guardErr } = await client.rpc('cat_api', {
        p_actor: null,
        p_action: 'login_guard',
        p_data: { identifier: email, record_failure: false, reset: false }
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

      // 2. Verifikasi kredensial secara resmi ke Supabase Auth dari server
      const anonKey =
        Deno.env.get('SUPABASE_ANON_KEY') ||
        Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ||
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
      const authClient = createClient(Deno.env.get('SUPABASE_URL')!, anonKey, {
        auth: { persistSession: false, autoRefreshToken: false }
      });
      const { data: signInData, error: signInErr } =
        await authClient.auth.signInWithPassword({ email, password });

      if (signInErr || !signInData.session || !signInData.user) {
        // Hanya catat kegagalan setelah Supabase Auth benar-benar menolak kredensial
        const { data: failData, error: failErr } = await client.rpc('cat_api', {
          p_actor: null,
          p_action: 'login_guard',
          p_data: {
            identifier: email,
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

      // 3. Login berhasil -> reset penghitung gagal secara terautentikasi
      await client.rpc('cat_api', {
        p_actor: signInData.user.id,
        p_action: 'login_guard',
        p_data: { identifier: email, record_failure: false, reset: true }
      });

      return reply({
        data: {
          session: {
            access_token: signInData.session.access_token,
            refresh_token: signInData.session.refresh_token
          }
        }
      });
    }

    // Legacy login_guard: panggilan tanpa token sesi HANYA boleh membaca status lockout
    // (record_failure & reset dipaksa false agar pihak luar tidak bisa mengunci akun target).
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
      if (data && typeof data === 'object' && (data as { locked?: boolean }).locked) {
        return reply({ error: 'LOGIN_LOCKED', data }, 429);
      }
      return reply({ data });
    }

    const token = req.headers.get('Authorization')?.replace(/^Bearer /, '');
    if (!token) return reply({ error: 'AUTH_REQUIRED' }, 401);

    const {
      data: { user },
      error: authError
    } = await client.auth.getUser(token);
    if (authError || !user) return reply({ error: 'AUTH_REQUIRED' }, 401);

    const { data, error } = await client.rpc('cat_api', {
      p_actor: user.id,
      p_action: body.action,
      p_data: body.data
    });

    if (error) {
      const code = error.message.split(':')[0];
      const known = [
        'ACCESS_PENDING',
        'FORBIDDEN',
        'NOT_FOUND',
        'ACTIVE_EXISTS',
        'REVISION_CONFLICT',
        'WRITER_CONFLICT',
        'REQUEST_CONFLICT',
        'ANSWER_LOCKED',
        'INVALID_OPTION',
        'INVALID_REQUEST',
        'INVALID_WRITER',
        'INVALID_BATCH',
        'INVALID_QUESTION',
        'INVALID_PACKAGE',
        'INVALID_CODES',
        'INVALID_OFFICIAL_FORMAT',
        'PACKAGE_INCOMPLETE',
        'PACKAGE_UNAVAILABLE',
        'PROTECTED_USER',
        'UNKNOWN_ACTION',
        'RATE_LIMIT',
        'LOGIN_LOCKED',
        'EXAM_TIME_EXCEEDED',
        'BLOCK_LOCKED'
      ];
      return reply(
        { error: known.includes(code) ? code : 'SERVER_ERROR' },
        code === 'RATE_LIMIT' || code === 'LOGIN_LOCKED'
          ? 429
          : code === 'ACCESS_PENDING' || code === 'FORBIDDEN'
            ? 403
            : code.includes('CONFLICT') || code === 'ACTIVE_EXISTS' || code === 'BLOCK_LOCKED'
              ? 409
              : known.includes(code)
                ? 422
                : 500
      );
    }
    return reply({ data });
  } catch {
    return reply({ error: 'INVALID_REQUEST' }, 422);
  }
});
