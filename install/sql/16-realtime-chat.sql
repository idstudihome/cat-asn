-- ==============================================================================
-- CAT SIAP ASN — LIVE CHATBOX MEMBER <-> ADMIN (REALTIME & AMAN)
-- File: install/sql/16-realtime-chat.sql
--
-- Aman dijalankan ulang (100% idempoten & non-destruktif).
-- Seluruh baca/tulis chat terisolasi di schema cat_private & hanya bisa diakses
-- lewat public.cat_chat_rpc (khusus service_role dari Edge Function cat-api).
-- ==============================================================================

reset role;

create table if not exists cat_private.chat_messages (
  id text primary key,
  thread_email text not null,
  sender_role text not null check (sender_role in ('member', 'admin')),
  sender_name text not null,
  sender_user_id uuid references auth.users(id) on delete set null,
  package_title text not null default '',
  body text not null check (length(body) between 1 and 800),
  read_by_admin boolean not null default false,
  read_by_member boolean not null default false,
  created_at timestamptz not null default clock_timestamp()
);

create index if not exists idx_chat_messages_thread_created
  on cat_private.chat_messages (thread_email, created_at asc);

create index if not exists idx_chat_messages_unread_admin
  on cat_private.chat_messages (read_by_admin, created_at desc)
  where read_by_admin = false and sender_role = 'member';

alter table cat_private.chat_messages enable row level security;
revoke all on table cat_private.chat_messages from public, anon, authenticated;

create or replace function cat_private.chat_rpc(
  p_actor uuid,
  p_action text,
  p_data jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user record;
  v_is_admin boolean := false;
  v_actor_email text := '';
  v_thread_email text := '';
  v_body text := '';
  v_msg_id text := '';
  v_sender_name text := '';
  v_pkg_title text := '';
  v_res jsonb;
begin
  if p_actor is null then
    raise exception 'AUTH_REQUIRED';
  end if;

  select u.id, u.email, u.full_name, u.role, u.enabled, u.package_title
    into v_user
  from cat_private.users u
  where u.id = p_actor;

  if not found then
    raise exception 'AUTH_REQUIRED';
  end if;

  v_is_admin := (v_user.enabled = true and v_user.role in ('owner', 'admin', 'editor'));
  v_actor_email := lower(trim(coalesce(v_user.email, '')));

  -- 1. Member melihat isi percakapan miliknya sendiri
  if p_action = 'chat_list_mine' then
    if v_actor_email = '' then
      return '[]'::jsonb;
    end if;

    update cat_private.chat_messages
      set read_by_member = true
    where thread_email = v_actor_email
      and sender_role = 'admin'
      and read_by_member = false;

    select coalesce(jsonb_agg(
      jsonb_build_object(
        'id', m.id,
        'thread_email', m.thread_email,
        'sender_role', m.sender_role,
        'sender_name', m.sender_name,
        'package_title', m.package_title,
        'body', m.body,
        'read_by_admin', m.read_by_admin,
        'read_by_member', m.read_by_member,
        'created_at', m.created_at
      ) order by m.created_at asc
    ), '[]'::jsonb)
      into v_res
    from cat_private.chat_messages m
    where m.thread_email = v_actor_email;

    return v_res;
  end if;

  -- 2. Member mengirim pesan baru ke Admin (idempoten berdasar id)
  if p_action = 'chat_send_member' then
    if v_actor_email = '' then
      raise exception 'INVALID_REQUEST';
    end if;
    v_body := left(trim(coalesce(p_data->>'body', '')), 600);
    if length(v_body) < 1 then
      raise exception 'INVALID_REQUEST';
    end if;
    v_msg_id := left(nullif(trim(coalesce(p_data->>'id', '')), ''), 80);
    if v_msg_id is null then
      v_msg_id := 'msg-' || extract(epoch from clock_timestamp())::bigint::text || '-' || substr(md5(random()::text), 1, 6);
    end if;
    v_sender_name := left(
      coalesce(
        nullif(trim(coalesce(p_data->>'sender_name', '')), ''),
        nullif(trim(coalesce(v_user.full_name, '')), ''),
        v_actor_email
      ),
      100
    );
    v_pkg_title := left(
      coalesce(
        nullif(trim(coalesce(p_data->>'package_title', '')), ''),
        nullif(trim(coalesce(v_user.package_title, '')), ''),
        ''
      ),
      120
    );

    insert into cat_private.chat_messages (
      id, thread_email, sender_role, sender_name, sender_user_id,
      package_title, body, read_by_admin, read_by_member
    )
    values (
      v_msg_id, v_actor_email, 'member', v_sender_name, p_actor,
      v_pkg_title, v_body, false, true
    )
    on conflict (id) do nothing;

    select jsonb_build_object(
      'id', m.id,
      'thread_email', m.thread_email,
      'sender_role', m.sender_role,
      'sender_name', m.sender_name,
      'package_title', m.package_title,
      'body', m.body,
      'read_by_admin', m.read_by_admin,
      'read_by_member', m.read_by_member,
      'created_at', m.created_at
    )
      into v_res
    from cat_private.chat_messages m
    where m.id = v_msg_id;

    return coalesce(v_res, '{}'::jsonb);
  end if;

  -- Aksi berikut khusus Admin/Owner
  if not v_is_admin then
    raise exception 'FORBIDDEN';
  end if;

  -- 3. Admin melihat daftar seluruh thread percakapan member
  if p_action = 'admin_chat_threads' then
    select coalesce(jsonb_agg(t.obj order by t.last_at desc), '[]'::jsonb)
      into v_res
    from (
      select
        m.thread_email,
        max(m.created_at) as last_at,
        jsonb_build_object(
          'thread_email', m.thread_email,
          'member_name', coalesce(
            (array_agg(m.sender_name order by m.created_at desc) filter (where m.sender_role = 'member'))[1],
            m.thread_email
          ),
          'package_title', coalesce(
            (array_agg(m.package_title order by m.created_at desc) filter (where m.package_title <> ''))[1],
            ''
          ),
          'last_message', (array_agg(m.body order by m.created_at desc))[1],
          'last_sender_role', (array_agg(m.sender_role order by m.created_at desc))[1],
          'last_created_at', max(m.created_at),
          'unread_count', count(*) filter (where m.sender_role = 'member' and m.read_by_admin = false),
          'total_messages', count(*)
        ) as obj
      from cat_private.chat_messages m
      group by m.thread_email
    ) t;

    return v_res;
  end if;

  -- 4. Admin membuka 1 thread percakapan & menandai sudah dibaca
  if p_action = 'admin_chat_messages' then
    v_thread_email := lower(trim(coalesce(p_data->>'thread_email', '')));
    if v_thread_email = '' then
      return '[]'::jsonb;
    end if;

    update cat_private.chat_messages
      set read_by_admin = true
    where thread_email = v_thread_email
      and sender_role = 'member'
      and read_by_admin = false;

    select coalesce(jsonb_agg(
      jsonb_build_object(
        'id', m.id,
        'thread_email', m.thread_email,
        'sender_role', m.sender_role,
        'sender_name', m.sender_name,
        'package_title', m.package_title,
        'body', m.body,
        'read_by_admin', m.read_by_admin,
        'read_by_member', m.read_by_member,
        'created_at', m.created_at
      ) order by m.created_at asc
    ), '[]'::jsonb)
      into v_res
    from cat_private.chat_messages m
    where m.thread_email = v_thread_email;

    return v_res;
  end if;

  -- 5. Admin membalas pesan member (idempoten berdasar id)
  if p_action = 'admin_chat_reply' then
    v_thread_email := lower(trim(coalesce(p_data->>'thread_email', '')));
    v_body := left(trim(coalesce(p_data->>'body', '')), 600);
    if v_thread_email = '' or length(v_body) < 1 then
      raise exception 'INVALID_REQUEST';
    end if;
    v_msg_id := left(nullif(trim(coalesce(p_data->>'id', '')), ''), 80);
    if v_msg_id is null then
      v_msg_id := 'adm-' || extract(epoch from clock_timestamp())::bigint::text || '-' || substr(md5(random()::text), 1, 6);
    end if;
    v_sender_name := left(
      coalesce(nullif(trim(coalesce(v_user.full_name, '')), ''), 'Admin CAT'),
      100
    );

    update cat_private.chat_messages
      set read_by_admin = true
    where thread_email = v_thread_email
      and sender_role = 'member'
      and read_by_admin = false;

    insert into cat_private.chat_messages (
      id, thread_email, sender_role, sender_name, sender_user_id,
      package_title, body, read_by_admin, read_by_member
    )
    values (
      v_msg_id, v_thread_email, 'admin', v_sender_name, p_actor,
      '', v_body, true, false
    )
    on conflict (id) do nothing;

    select jsonb_build_object(
      'id', m.id,
      'thread_email', m.thread_email,
      'sender_role', m.sender_role,
      'sender_name', m.sender_name,
      'package_title', m.package_title,
      'body', m.body,
      'read_by_admin', m.read_by_admin,
      'read_by_member', m.read_by_member,
      'created_at', m.created_at
    )
      into v_res
    from cat_private.chat_messages m
    where m.id = v_msg_id;

    return coalesce(v_res, '{}'::jsonb);
  end if;

  raise exception 'UNKNOWN_ACTION';
end $$;

revoke all on function cat_private.chat_rpc(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function cat_private.chat_rpc(uuid, text, jsonb) to service_role;

create or replace function public.cat_chat_rpc(
  p_actor uuid,
  p_action text,
  p_data jsonb default '{}'::jsonb
)
returns jsonb
language sql
security definer
set search_path = ''
as $$
  select cat_private.chat_rpc(p_actor, p_action, p_data);
$$;

revoke all on function public.cat_chat_rpc(uuid, text, jsonb) from public, anon, authenticated;
grant execute on function public.cat_chat_rpc(uuid, text, jsonb) to service_role;
