-- =============================================================================
-- 25-delete-rejected-order.sql
-- Fungsi RPC terisolasi (ZERO REGRESSION terhadap cat_orders_rpc) untuk
-- menghapus permanen SATU baris order berstatus 'rejected' dari cat_private.orders.
--
-- KEAMANAN ZERO-TRUST:
-- 1. Hanya role 'owner' atau 'admin' dengan enabled = true di cat_private.users.
-- 2. Hanya menerima status 'rejected' (status lain melempar ORDER_NOT_REJECTED -> 409).
-- 3. Mengunci baris (FOR UPDATE) agar bebas race condition saat verifikasi.
-- 4. Tidak menyentuh cat_private.users maupun order lain milik member.
-- 5. Idempotent & hanya bisa dipanggil oleh service_role (Edge Function cat-api).
-- =============================================================================

create or replace function public.cat_delete_rejected_order(
  p_actor uuid,
  p_order_id text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor record;
  v_ord record;
  v_clean_id text := trim(coalesce(p_order_id, ''));
begin
  -- Validasi aktor dari cat_private.users (tanpa hardcode email/UID)
  select role, enabled
    into v_actor
  from cat_private.users
  where id = p_actor;

  if v_actor.role is null
     or v_actor.enabled is not true
     or v_actor.role not in ('owner', 'admin') then
    raise exception 'FORBIDDEN';
  end if;

  if v_clean_id = '' then
    raise exception 'INVALID_REQUEST';
  end if;

  -- Kunci baris agar tidak berbenturan dengan aksi approve/reject paralel
  select id, status
    into v_ord
  from cat_private.orders
  where id = v_clean_id
  for update;

  if v_ord.id is null then
    raise exception 'NOT_FOUND';
  end if;

  -- Tolak keras bila status bukan 'rejected' (pending/waiting/approved/paid/active)
  if lower(coalesce(v_ord.status, '')) <> 'rejected' then
    raise exception 'ORDER_NOT_REJECTED';
  end if;

  -- Hapus permanen hanya baris order yang ditolak tersebut
  delete from cat_private.orders
  where id = v_ord.id;

  return jsonb_build_object(
    'ok', true,
    'deletedOrderId', v_ord.id,
    'deletedOrderCode', v_ord.id
  );
end;
$$;

revoke all on function public.cat_delete_rejected_order(uuid, text) from public, anon, authenticated;
grant execute on function public.cat_delete_rejected_order(uuid, text) to service_role;

-- Cek kesiapan fungsi
select exists(
  select 1
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public'
    and p.proname = 'cat_delete_rejected_order'
) as delete_rejected_order_rpc_ready;
