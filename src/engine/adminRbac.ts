export type VerifiedAccountRole = 'owner' | 'admin' | 'participant';

export interface VerifiedActorIdentity {
  role: VerifiedAccountRole;
  enabled: boolean;
}

/**
 * Daftar aksi backend yang boleh dijalankan oleh role `admin` (Order Manager)
 * maupun `owner`. Seluruh aksi `admin_*` lain WAJIB khusus `owner`.
 */
export const ORDER_MANAGER_ACTIONS: ReadonlySet<string> = new Set<string>([
  'admin_orders_sync',
  'admin_approve_order',
  'admin_reject_order',
  'admin_delete_rejected_order'
]);

/**
 * Daftar tab UI Dashboard Admin yang boleh diakses oleh `admin` (Order Manager).
 * `owner` tetap memiliki akses penuh ke seluruh tab pengelola.
 */
export const ORDER_MANAGER_TABS: ReadonlySet<string> = new Set<string>([
  'orders'
]);

export const FORBIDDEN_OWNER_ONLY_MESSAGE =
  'Akses ditolak: fitur ini khusus Owner.';
export const FORBIDDEN_ORDER_MANAGER_MESSAGE =
  'Akses ditolak: akun Anda tidak memiliki izin pengelola order.';

export function normalizeAccountRole(rawRole: unknown): VerifiedAccountRole {
  const clean = String(rawRole ?? '')
    .trim()
    .toLowerCase();
  if (clean === 'owner') return 'owner';
  if (clean === 'admin') return 'admin';
  return 'participant';
}

export function isOrderManagerAction(action: string): boolean {
  return ORDER_MANAGER_ACTIONS.has(String(action ?? '').trim());
}

export function isPrivilegedAdminAction(action: string): boolean {
  const clean = String(action ?? '').trim();
  return clean.startsWith('admin_') || clean === 'seo_admin';
}

export function canAccessOrderManager(
  actor: VerifiedActorIdentity | null | undefined
): boolean {
  if (!actor || actor.enabled !== true) return false;
  return actor.role === 'owner' || actor.role === 'admin';
}

export function canAccessOwner(
  actor: VerifiedActorIdentity | null | undefined
): boolean {
  if (!actor || actor.enabled !== true) return false;
  return actor.role === 'owner';
}

export function authorizeAdminAction(
  action: string,
  actor: VerifiedActorIdentity | null | undefined
):
  | { allowed: true }
  | { allowed: false; status: 403; code: 'FORBIDDEN'; message: string } {
  const cleanAction = String(action ?? '').trim();
  if (!isPrivilegedAdminAction(cleanAction)) {
    return { allowed: true };
  }
  if (isOrderManagerAction(cleanAction)) {
    if (canAccessOrderManager(actor)) {
      return { allowed: true };
    }
    return {
      allowed: false,
      status: 403,
      code: 'FORBIDDEN',
      message: FORBIDDEN_ORDER_MANAGER_MESSAGE
    };
  }
  if (canAccessOwner(actor)) {
    return { allowed: true };
  }
  return {
    allowed: false,
    status: 403,
    code: 'FORBIDDEN',
    message: FORBIDDEN_OWNER_ONLY_MESSAGE
  };
}

export function resolveEffectiveAdminRole(params: {
  profileRole?: string | null;
  profileEnabled?: boolean | null;
  prodMode: boolean;
  localRole?: 'participant' | 'admin' | null;
}): 'owner' | 'admin' | null {
  if (params.profileRole !== undefined && params.profileRole !== null && params.profileRole !== '') {
    if (params.profileEnabled !== true) return null;
    const normalized = normalizeAccountRole(params.profileRole);
    return normalized === 'owner' || normalized === 'admin' ? normalized : null;
  }
  if (!params.prodMode && params.localRole === 'admin') {
    return 'owner';
  }
  return null;
}

export function isTabAllowedForRole(
  tabId: string,
  role: 'owner' | 'admin'
): boolean {
  if (role === 'owner') return true;
  return ORDER_MANAGER_TABS.has(String(tabId ?? '').trim());
}

export function clampAdminTabForRole(
  requestedTab: string,
  role: 'owner' | 'admin'
): string {
  return isTabAllowedForRole(requestedTab, role) ? requestedTab : 'orders';
}
