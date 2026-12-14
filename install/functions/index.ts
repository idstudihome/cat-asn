import { createClient } from 'npm:@supabase/supabase-js@2.117.2';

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

async function ensureSupabaseParticipantAuth(
  // deno-lint-ignore no-explicit-any
  adminClient: any,
  params: { email: string; password: string; fullName: string }
): Promise<string | null> {
  const cleanEmail = params.email.trim().toLowerCase();
  // 1. Try creating a new confirmed Auth user directly
  const { data: created, error: createErr } =
    await adminClient.auth.admin.createUser({
      email: cleanEmail,
      password: params.password,
      email_confirm: true,
      user_metadata: { full_name: params.fullName }
    });
  if (!createErr && created?.user?.id) {
    return created.user.id as string;
  }

  // 2. If user already exists, look up via paginated listUsers and update password/confirm
  let existingId: string | null = null;
  for (let page = 1; page <= 10; page += 1) {
    const { data: listed, error: listErr } =
      await adminClient.auth.admin.listUsers({ page, perPage: 200 });
    if (listErr || !listed?.users?.length) break;
    const match = listed.users.find(
      (u: { email?: string; id: string }) =>
        (u.email || '').toLowerCase() === cleanEmail
    );
    if (match) {
      existingId = match.id;
      break;
    }
    if (listed.users.length < 200) break;
  }

  if (existingId) {
    await adminClient.auth.admin.updateUserById(existingId, {
      password: params.password,
      email_confirm: true,
      user_metadata: { full_name: params.fullName }
    });
    return existingId;
  }
  return null;
}

Deno.serve(async (req: Request) => {
  const origin = (req.headers.get('Origin') || '').trim().replace(/\/+$/, '');
  const allow = (Deno.env.get('ALLOWED_ORIGINS') || '')
    .split(',')
    .map(x => x.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  const cors =
    origin && allow.includes(origin)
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

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const client = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
    const privateDb = createClient(supabaseUrl, serviceRoleKey, {
      db: { schema: 'cat_private' },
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

      const orderId =
        typeof body.data.id === 'string' &&
        /^ORD-[A-Za-z0-9_-]{4,40}$/.test(body.data.id)
          ? body.data.id
          : `ORD-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

      const createdAt = new Date().toISOString();
      const { data: inserted, error: insertErr } = await privateDb
        .from('orders')
        .upsert(
          {
            id: orderId,
            buyer_name: buyerName,
            buyer_email: buyerEmail,
            buyer_whatsapp: buyerWhatsapp,
            package_id: packageId,
            package_title: packageTitle,
            amount,
            status: 'pending',
            login_code: '',
            created_at: createdAt
          },
          { onConflict: 'id' }
        )
        .select('*')
        .single();

      if (insertErr || !inserted) {
        return reply({ error: 'SERVER_ERROR' }, 500);
      }

      return reply({
        data: {
          id: inserted.id,
          buyerName: inserted.buyer_name,
          buyerEmail: inserted.buyer_email,
          buyerWhatsapp: inserted.buyer_whatsapp,
          packageId: inserted.package_id,
          packageTitle: inserted.package_title,
          amount: inserted.amount,
          status: inserted.status,
          loginCode: inserted.login_code || '',
          createdAt: inserted.created_at,
          approvedAt: inserted.approved_at || undefined
        }
      });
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

      let resolvedEmail = rawIdentifier.toLowerCase();
      if (!isValidEmail(resolvedEmail)) {
        const wa = normalizeWa(rawIdentifier);
        if (wa.length < 9) {
          return reply({ error: 'INVALID_CREDENTIALS' }, 401);
        }
        // Cari email peserta aktif berdasarkan nomor WA di orders (approved) atau users (enabled)
        const { data: approvedOrders } = await privateDb
          .from('orders')
          .select('buyer_email, buyer_whatsapp, status')
          .eq('status', 'approved')
          .order('approved_at', { ascending: false })
          .limit(500);
        const orderMatch = (approvedOrders || []).find(
          (o: { buyer_whatsapp?: string }) =>
            normalizeWa(o.buyer_whatsapp || '') === wa
        );
        if (orderMatch?.buyer_email) {
          resolvedEmail = String(orderMatch.buyer_email).trim().toLowerCase();
        } else {
          const { data: activeUsers } = await privateDb
            .from('users')
            .select('email, whatsapp, enabled')
            .eq('enabled', true)
            .limit(500);
          const userMatch = (activeUsers || []).find(
            (u: { whatsapp?: string }) =>
              normalizeWa(u.whatsapp || '') === wa
          );
          if (userMatch?.email) {
            resolvedEmail = String(userMatch.email).trim().toLowerCase();
          } else {
            return reply({ error: 'INVALID_CREDENTIALS' }, 401);
          }
        }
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

      const anonKey =
        Deno.env.get('SUPABASE_ANON_KEY') ||
        Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ||
        serviceRoleKey;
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

      return reply({
        data: {
          session: {
            access_token: signInData.session.access_token,
            refresh_token: signInData.session.refresh_token
          }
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

    // 4A. Enhanced profile returning verified_package_ids + package info
    if (body.action === 'profile') {
      const { data: verifiedProfile, error: vpErr } = await privateDb.rpc(
        'get_verified_profile',
        { p_actor: user.id }
      );
      if (!vpErr && verifiedProfile) {
        return reply({ data: verifiedProfile });
      }
      // Fallback ke cat_api('profile') jika 05-orders-realtime.sql belum dijalankan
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

    // Helper: cek izin Owner/Admin untuk aksi manajemen order & member
    const requireAdminActor = async (): Promise<boolean> => {
      const { data: actorRow } = await privateDb
        .from('users')
        .select('role, enabled')
        .eq('id', user.id)
        .single();
      return Boolean(
        actorRow?.enabled &&
          (actorRow.role === 'owner' || actorRow.role === 'admin')
      );
    };

    // 4B. Admin Realtime Orders & Managed Users Sync
    if (body.action === 'admin_orders_sync') {
      if (!(await requireAdminActor())) return reply({ error: 'FORBIDDEN' }, 403);
      const [{ data: ordersRows, error: ordErr }, { data: usersRows, error: usrErr }] =
        await Promise.all([
          privateDb
            .from('orders')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(300),
          privateDb
            .from('users')
            .select('id, role, enabled, full_name, email, whatsapp, package_id, package_title, login_code, approved_at, created_at')
            .order('created_at', { ascending: false })
            .limit(300)
        ]);
      if (ordErr || usrErr) {
        return reply({ error: 'SERVER_ERROR' }, 500);
      }

      const orders = (ordersRows || []).map(
        // deno-lint-ignore no-explicit-any
        (o: any) => ({
          id: o.id,
          buyerName: o.buyer_name,
          buyerEmail: o.buyer_email,
          buyerWhatsapp: o.buyer_whatsapp,
          packageId: o.package_id,
          packageTitle: o.package_title,
          amount: o.amount,
          status: o.status,
          loginCode: o.login_code || '',
          createdAt: o.created_at,
          approvedAt: o.approved_at || undefined
        })
      );

      const users = (usersRows || []).map(
        // deno-lint-ignore no-explicit-any
        (u: any) => ({
          id: u.id,
          name: u.full_name || u.email || 'Peserta ASN',
          email: u.email || '',
          whatsapp: u.whatsapp || '',
          role: u.role === 'owner' || u.role === 'admin' ? 'admin' : 'participant',
          packageId: u.package_id || '',
          packageTitle: u.package_title || (u.role === 'participant' ? 'Belum diverifikasi' : 'Akses Penuh Administrator'),
          loginCode: u.login_code || '',
          enabled: Boolean(u.enabled),
          approvedAt: u.approved_at || ''
        })
      );

      return reply({ data: { orders, users } });
    }

    // 4C. Admin Approve Order -> Provision Auth User + Activate Verified Product
    if (body.action === 'admin_approve_order') {
      if (!(await requireAdminActor())) return reply({ error: 'FORBIDDEN' }, 403);
      const orderId = String(body.data.order_id || '').trim();
      if (!orderId) return reply({ error: 'INVALID_REQUEST' }, 422);

      const { data: ord, error: ordErr } = await privateDb
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .single();
      if (ordErr || !ord) return reply({ error: 'NOT_FOUND' }, 404);

      const code =
        typeof ord.login_code === 'string' && /^\d{8}$/.test(ord.login_code)
          ? ord.login_code
          : generateSecure8DigitCode();
      const nowIso = new Date().toISOString();

      const authUserId = await ensureSupabaseParticipantAuth(client, {
        email: ord.buyer_email,
        password: code,
        fullName: ord.buyer_name
      });
      if (!authUserId) {
        return reply({ error: 'SERVER_ERROR' }, 500);
      }

      await privateDb
        .from('orders')
        .update({
          status: 'approved',
          login_code: code,
          approved_at: nowIso,
          user_id: authUserId
        })
        .eq('id', orderId);

      // Jangan menurunkan role bila akun yang sama adalah owner/admin
      const { data: existingUser } = await privateDb
        .from('users')
        .select('role')
        .eq('id', authUserId)
        .maybeSingle();

      const preservedRole =
        existingUser?.role === 'owner' || existingUser?.role === 'admin'
          ? existingUser.role
          : 'participant';

      await privateDb.from('users').upsert(
        {
          id: authUserId,
          role: preservedRole,
          enabled: true,
          full_name: ord.buyer_name,
          email: ord.buyer_email.toLowerCase(),
          whatsapp: normalizeWa(ord.buyer_whatsapp),
          package_id: ord.package_id,
          package_title: ord.package_title,
          login_code: code,
          approved_at: nowIso
        },
        { onConflict: 'id' }
      );

      return reply({
        data: {
          order: {
            id: ord.id,
            buyerName: ord.buyer_name,
            buyerEmail: ord.buyer_email,
            buyerWhatsapp: ord.buyer_whatsapp,
            packageId: ord.package_id,
            packageTitle: ord.package_title,
            amount: ord.amount,
            status: 'approved',
            loginCode: code,
            createdAt: ord.created_at,
            approvedAt: nowIso
          }
        }
      });
    }

    // 4D. Admin Reject Order -> Revoke participant access if no other approved order
    if (body.action === 'admin_reject_order') {
      if (!(await requireAdminActor())) return reply({ error: 'FORBIDDEN' }, 403);
      const orderId = String(body.data.order_id || '').trim();
      if (!orderId) return reply({ error: 'INVALID_REQUEST' }, 422);

      const { data: ord } = await privateDb
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .single();
      if (!ord) return reply({ error: 'NOT_FOUND' }, 404);

      await privateDb
        .from('orders')
        .update({ status: 'rejected', login_code: '' })
        .eq('id', orderId);

      if (ord.user_id) {
        const { data: otherApproved } = await privateDb
          .from('orders')
          .select('id, package_id, package_title')
          .eq('user_id', ord.user_id)
          .eq('status', 'approved')
          .limit(1);
        if (!otherApproved || otherApproved.length === 0) {
          await privateDb
            .from('users')
            .update({ enabled: false, login_code: '' })
            .eq('id', ord.user_id)
            .eq('role', 'participant');
        }
      }
      return reply({ data: { ok: true } });
    }

    // 4E. Admin Manual Create Approved Member (langsung aktif + kode 8 angka)
    if (body.action === 'admin_create_member') {
      if (!(await requireAdminActor())) return reply({ error: 'FORBIDDEN' }, 403);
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

      const code = generateSecure8DigitCode();
      const nowIso = new Date().toISOString();
      const orderId = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

      const authUserId = await ensureSupabaseParticipantAuth(client, {
        email: buyerEmail,
        password: code,
        fullName: buyerName
      });
      if (!authUserId) return reply({ error: 'SERVER_ERROR' }, 500);

      await privateDb.from('orders').insert({
        id: orderId,
        buyer_name: buyerName,
        buyer_email: buyerEmail,
        buyer_whatsapp: buyerWhatsapp,
        package_id: packageId,
        package_title: packageTitle,
        amount,
        status: 'approved',
        login_code: code,
        user_id: authUserId,
        created_at: nowIso,
        approved_at: nowIso
      });

      const { data: existingUser } = await privateDb
        .from('users')
        .select('role')
        .eq('id', authUserId)
        .maybeSingle();
      const preservedRole =
        existingUser?.role === 'owner' || existingUser?.role === 'admin'
          ? existingUser.role
          : 'participant';

      await privateDb.from('users').upsert(
        {
          id: authUserId,
          role: preservedRole,
          enabled: true,
          full_name: buyerName,
          email: buyerEmail,
          whatsapp: buyerWhatsapp,
          package_id: packageId,
          package_title: packageTitle,
          login_code: code,
          approved_at: nowIso
        },
        { onConflict: 'id' }
      );

      return reply({
        data: {
          order: {
            id: orderId,
            buyerName,
            buyerEmail,
            buyerWhatsapp,
            packageId,
            packageTitle,
            amount,
            status: 'approved',
            loginCode: code,
            createdAt: nowIso,
            approvedAt: nowIso
          }
        }
      });
    }

    // 4F. Admin Regenerate 8-Digit Login Code
    if (body.action === 'admin_regenerate_code') {
      if (!(await requireAdminActor())) return reply({ error: 'FORBIDDEN' }, 403);
      const targetUserId = String(body.data.user_id || '').trim();
      if (!targetUserId) return reply({ error: 'INVALID_REQUEST' }, 422);

      const { data: targetUser } = await privateDb
        .from('users')
        .select('id, role, full_name, email')
        .eq('id', targetUserId)
        .single();
      if (!targetUser || targetUser.role !== 'participant') {
        return reply({ error: 'PROTECTED_USER' }, 422);
      }

      const newCode = generateSecure8DigitCode();
      await client.auth.admin.updateUserById(targetUserId, {
        password: newCode,
        email_confirm: true
      });
      await privateDb
        .from('users')
        .update({ login_code: newCode, enabled: true })
        .eq('id', targetUserId);
      await privateDb
        .from('orders')
        .update({ login_code: newCode })
        .eq('user_id', targetUserId)
        .eq('status', 'approved');

      return reply({ data: { loginCode: newCode } });
    }

    // 4G. Default RPC pass-through to public.cat_api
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
            : code.includes('CONFLICT') ||
                code === 'ACTIVE_EXISTS' ||
                code === 'BLOCK_LOCKED'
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
