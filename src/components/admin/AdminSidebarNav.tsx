import React from 'react';
import {
  ChevronDown,
  ChevronRight,
  Database,
  LayoutTemplate,
  Menu,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Tag,
  X
} from 'lucide-react';
import {
  ADMIN_NAV_GROUPS,
  getAdminTabCategoryKey,
  type AdminNavGroupId,
  type AdminNavItem
} from './adminTypes';

export interface AdminSidebarNavProps {
  activeTab: string;
  items: AdminNavItem[];
  expandedGroups: Record<string, boolean>;
  mobileMenuOpen: boolean;
  pendingOrdersCount: number;
  useRemoteAdminApi: boolean;
  busy?: boolean;
  onSelectTab: (tabId: string) => void;
  onToggleGroup: (group: AdminNavGroupId) => void;
  onSetMobileMenuOpen: (open: boolean) => void;
  onQuickPendingOrders: () => void;
  onSyncOrders: () => void;
}

export const AdminSidebarNav: React.FC<AdminSidebarNavProps> = ({
  activeTab,
  items,
  expandedGroups,
  mobileMenuOpen,
  pendingOrdersCount,
  useRemoteAdminApi,
  busy = false,
  onSelectTab,
  onToggleGroup,
  onSetMobileMenuOpen,
  onQuickPendingOrders,
  onSyncOrders
}) => {
  const activeItem = items.find(i => i.id === activeTab) || items[0];

  return (
    <>
      <div className="admin-mobile-topbar">
        <button
          type="button"
          className="admin-mobile-menu-btn"
          aria-label={
            mobileMenuOpen
              ? 'Tutup menu navigasi admin'
              : 'Buka menu navigasi admin'
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="admin-mobile-nav-drawer"
          data-testid="admin-mobile-menu-btn"
          onClick={() => onSetMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          <span>Menu</span>
        </button>
        <div className="admin-mobile-topbar-title">
          <strong>{activeItem?.shortTitle || 'Pengelola'}</strong>
          <small>{activeItem?.subLabel || 'Ruang kerja admin'}</small>
        </div>
        {pendingOrdersCount > 0 && (
          <button
            type="button"
            className="admin-mobile-pending-pill tabular-num"
            aria-label={`${pendingOrdersCount} order menunggu konfirmasi`}
            onClick={onQuickPendingOrders}
          >
            {pendingOrdersCount} Pending
          </button>
        )}
      </div>

      {mobileMenuOpen && (
        <div
          className="admin-mobile-drawer-overlay"
          role="presentation"
          onClick={e => {
            if (e.target === e.currentTarget) onSetMobileMenuOpen(false);
          }}
        >
          <aside
            id="admin-mobile-nav-drawer"
            className="admin-mobile-drawer adm2-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Navigasi Panel Pengelola"
            data-testid="admin-mobile-nav-drawer"
          >
            <div className="admin-mobile-drawer-head">
              <div className="admin-sidebar-brand-title">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Panel Pengelola</span>
              </div>
              <button
                type="button"
                className="btn ghost small admin-mobile-drawer-close"
                aria-label="Tutup menu navigasi admin"
                onClick={() => onSetMobileMenuOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <nav
              className="admin-mobile-drawer-nav"
              aria-label="Daftar menu pengelola"
            >
              {ADMIN_NAV_GROUPS.map(groupName => (
                <div className="admin-sidebar-group" key={`m-${groupName}`}>
                  <span className="admin-sidebar-group-label">{groupName}</span>
                  <div className="admin-sidebar-group-list">
                    {items
                      .filter(item => item.group === groupName)
                      .map(item => (
                        <button
                          type="button"
                          aria-current={activeTab === item.id ? 'page' : undefined}
                          className={`admin-nav-item ${activeTab === item.id ? 'active' : ''}`}
                          key={`m-${item.id}`}
                          onClick={() => onSelectTab(item.id)}
                        >
                          <span className="admin-nav-item-main">
                            <span className="admin-nav-icon" aria-hidden="true">
                              {item.icon}
                            </span>
                            <span className="admin-nav-label">{item.shortTitle}</span>
                          </span>
                          {item.badge && (
                            <span
                              className={`admin-nav-count tabular-num ${
                                item.highlightPending ? 'is-alert' : ''
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </nav>

            {useRemoteAdminApi && (
              <div className="admin-mobile-drawer-foot">
                <button
                  type="button"
                  className="btn secondary small admin-sidebar-util-btn"
                  disabled={busy}
                  onClick={() => {
                    onSetMobileMenuOpen(false);
                    onSyncOrders();
                  }}
                >
                  <RefreshCw size={14} /> Sinkronkan Order
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      <aside
        className="admin-workspace-sidebar adm2-sidebar"
        aria-label="Navigasi panel pengelola"
      >
        <div className="admin-sidebar-brand">
          <div className="admin-sidebar-brand-title">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>Panel Pengelola</span>
          </div>
          <span className="admin-sidebar-env-caption">
            {useRemoteAdminApi ? 'Tersambung Supabase' : 'Ruang Kerja Lokal'}
          </span>
        </div>

        <nav
          className="admin-sidebar-nav"
          role="tablist"
          aria-label="Menu fitur pengelola"
        >
          {ADMIN_NAV_GROUPS.map(groupName => {
            const isExpanded = expandedGroups[groupName] !== false;
            const groupItems = items.filter(item => item.group === groupName);
            return (
              <div className="admin-sidebar-group" key={groupName}>
                <button
                  type="button"
                  className={`admin-sidebar-group-toggle${isExpanded ? ' is-open' : ''}`}
                  aria-expanded={isExpanded}
                  onClick={() => onToggleGroup(groupName)}
                >
                  <span className="admin-sidebar-group-label">{groupName}</span>
                  <span className="admin-sidebar-group-chevron" aria-hidden="true">
                    {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  </span>
                </button>
                {isExpanded && (
                  <div className="admin-sidebar-group-list">
                    {groupItems.map(item => (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === item.id}
                        aria-label={item.label}
                        className={`admin-nav-item ${activeTab === item.id ? 'active' : ''}`}
                        data-admin-cat={getAdminTabCategoryKey(item.id)}
                        key={item.id}
                        onClick={() => onSelectTab(item.id)}
                      >
                        <span className="admin-nav-item-main">
                          <span className="admin-nav-icon" aria-hidden="true">
                            {item.icon}
                          </span>
                          <span className="admin-nav-label">{item.shortTitle}</span>
                        </span>
                        {item.badge && (
                          <span
                            className={`admin-nav-count tabular-num ${
                              item.highlightPending ? 'is-alert' : ''
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {useRemoteAdminApi && (
          <div className="admin-sidebar-footer">
            <button
              type="button"
              className="btn ghost small admin-sidebar-util-btn"
              disabled={busy}
              onClick={onSyncOrders}
            >
              <RefreshCw size={14} /> Sinkronkan Order
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export interface AdminMobileBottomNavProps {
  activeTab: string;
  mobileMenuOpen: boolean;
  pendingOrdersCount: number;
  onSelectTab: (tabId: string) => void;
  onToggleMenu: () => void;
}

export const AdminMobileBottomNav: React.FC<AdminMobileBottomNavProps> = ({
  activeTab,
  mobileMenuOpen,
  pendingOrdersCount,
  onSelectTab,
  onToggleMenu
}) => {
  const quickItems = [
    {
      id: 'orders',
      label: 'Order',
      icon: <ShoppingBag size={18} />,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : 0
    },
    { id: 'questions', label: 'Soal', icon: <Database size={18} />, badge: 0 },
    { id: 'sales_packages', label: 'Paket', icon: <Tag size={18} />, badge: 0 },
    { id: 'public_cms', label: 'Konten', icon: <LayoutTemplate size={18} />, badge: 0 }
  ];

  const isDrawerTab = ['members', 'reports', 'traffic', 'chat', 'qris_settings', 'packages', 'testimonials', 'system_health'].includes(
    activeTab
  );

  return (
    <nav
      className="admin-mobile-bottom-nav"
      aria-label="Navigasi cepat pengelola"
      data-testid="admin-mobile-bottom-nav"
    >
      {quickItems.map(navItem => {
        const isActive = activeTab === navItem.id;
        return (
          <button
            key={`bnav-${navItem.id}`}
            type="button"
            className={`admin-bnav-btn${isActive ? ' is-active' : ''}`}
            data-admin-cat={getAdminTabCategoryKey(navItem.id)}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelectTab(navItem.id)}
          >
            <span className="admin-bnav-icon-wrap" aria-hidden="true">
              {navItem.icon}
              {navItem.badge > 0 && (
                <span className="admin-bnav-badge tabular-num">
                  {navItem.badge}
                </span>
              )}
            </span>
            <span className="admin-bnav-label">{navItem.label}</span>
          </button>
        );
      })}
      <button
        type="button"
        className={`admin-bnav-btn${mobileMenuOpen || isDrawerTab ? ' is-active' : ''}`}
        data-admin-cat={isDrawerTab ? getAdminTabCategoryKey(activeTab) : 'orders'}
        aria-expanded={mobileMenuOpen}
        aria-controls="admin-mobile-nav-drawer"
        onClick={onToggleMenu}
      >
        <span className="admin-bnav-icon-wrap" aria-hidden="true">
          <Menu size={18} />
        </span>
        <span className="admin-bnav-label">Menu</span>
      </button>
    </nav>
  );
};

export default AdminSidebarNav;
