import type React from 'react';

export type AdminNavGroupId =
  | 'Operasional Harian'
  | 'Konten Publik & Katalog'
  | 'Akademik & Bank Soal'
  | 'Sistem & Sinkronisasi';

export type AdminTabId =
  | 'orders'
  | 'members'
  | 'chat'
  | 'reports'
  | 'traffic'
  | 'sales_packages'
  | 'qris_settings'
  | 'public_cms'
  | 'testimonials'
  | 'packages'
  | 'questions'
  | 'system_health';

export interface AdminNavItem {
  id: AdminTabId;
  group: AdminNavGroupId;
  label: string;
  shortTitle: string;
  subLabel: string;
  badge?: string;
  highlightPending?: boolean;
  icon: React.ReactNode;
}

export const ADMIN_NAV_GROUPS: AdminNavGroupId[] = [
  'Operasional Harian',
  'Konten Publik & Katalog',
  'Akademik & Bank Soal',
  'Sistem & Sinkronisasi'
];

export type PublicSyncVisualState =
  | 'idle'
  | 'syncing'
  | 'synced'
  | 'partial'
  | 'error';

export type EntitlementsSyncVisualState = 'local' | 'synced' | 'migration_needed';

export function getAdminTabCategoryKey(tabId: string): string {
  if (tabId === 'orders' || tabId === 'members' || tabId === 'reports' || tabId === 'chat' || tabId === 'traffic') {
    return 'orders';
  }
  if (tabId === 'sales_packages' || tabId === 'qris_settings') return 'sales';
  if (tabId === 'public_cms') return 'hero';
  if (tabId === 'testimonials') return 'testimonials';
  if (tabId === 'system_health') return 'system';
  return 'bank';
}
