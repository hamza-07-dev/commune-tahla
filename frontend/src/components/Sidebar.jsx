import { NavLink, useNavigate } from 'react-router-dom';
import { logoutUser }           from '../api/auth';
import { useAuth }              from '../context/AuthContext';
import { adminColors, adminLayout } from '../styles/shared';

/*
|--------------------------------------------------------------------------
| Navigation items
|--------------------------------------------------------------------------
*/
const NAV_ITEMS = [
  { to: '/admin',               label: 'Dashboard',     icon: '🏠' },
  { to: '/admin/articles',      label: 'Articles',      icon: '📰' },
  { to: '/admin/announcements', label: 'Announcements', icon: '📢' },
  { to: '/admin/categories',    label: 'Categories',    icon: '🏷️'  },
  { to: '/admin/users',         label: 'Users',         icon: '👥' },
  { to: '/admin/requests',      label: 'Requests',      icon: '📂' }, // ← ADD
];

export default function Sidebar() {
  const navigate    = useNavigate();
  const { user, clearAuth } = useAuth();

  async function handleLogout() {
    try   { await logoutUser(); }
    catch { /* token may already be gone */ }
    finally { clearAuth(); navigate('/login'); }
  }

  return (
  <aside style={styles.sidebar}>

    {/* Brand */}
    <div style={styles.brand}>
      <span style={styles.brandIcon}>🏘</span>

      <div>
        <div style={styles.brandName}>Commune Tahla</div>
        <div style={styles.brandSub}>لوحة الإدارة</div>
      </div>
    </div>

    {/* Navigation */}
    <nav style={styles.nav}>
      <p style={styles.navSection}>القائمة الرئيسية</p>

      {NAV_ITEMS.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/admin'} // exact match for Dashboard only
          style={({ isActive }) => ({
            ...styles.navItem,
            ...(isActive ? styles.navItemActive : {}),
          })}
        >
          <span style={styles.navIcon}>{icon}</span>

          {label === 'Dashboard'
            ? 'لوحة التحكم'
            : label === 'Users'
              ? 'المستخدمون'
              : label === 'Articles'
                ? 'المقالات'
                : label === 'Categories'
                  ? 'الفئات'
                  : label === 'Announcements'
                    ? 'الإعلانات'
                    : label === 'Requests'
                      ? 'الطلبات'
                      : label}

          {/* Active indicator dot */}
        </NavLink>
      ))}
    </nav>

    {/* Footer: user info + logout */}
    <div style={styles.footer}>

      <div style={styles.userInfo}>
        <div style={styles.userAvatar}>
          {user?.name?.[0]?.toUpperCase() ?? 'A'}
        </div>

        <div style={styles.userText}>
          <div style={styles.userName}>
            {user?.name}
          </div>

          <div style={styles.userRole}>
            مدير النظام
          </div>
        </div>
      </div>

      <button
        onClick={handleLogout}
        style={styles.logoutBtn}
      >
        ↩ تسجيل الخروج
      </button>

    </div>

  </aside>
);
}

const styles = {
  sidebar: {
    width:          adminLayout.sidebarWidth,
    minWidth:       adminLayout.sidebarWidth,
    height:         '100vh',
    background:     adminColors.sidebarBg,
    display:        'flex',
    flexDirection:  'column',
    position:       'sticky',
    top:            0,
    overflowY:      'auto',
    flexShrink:     0,
  },
  brand: {
    display:    'flex',
    alignItems: 'center',
    gap:        '12px',
    padding:    '24px 20px',
    borderBottom: `1px solid ${adminColors.sidebarBorder}`,
  },
  brandIcon: {
    fontSize:   '24px',
    lineHeight: 1,
  },
  brandName: {
    color:      '#f8fafc',
    fontWeight: '700',
    fontSize:   '15px',
  },
  brandSub: {
    color:    '#475569',
    fontSize: '11px',
    marginTop:'2px',
  },
  nav: {
    flex:    1,
    padding: '16px 0',
  },
  navSection: {
    fontSize:      '10px',
    fontWeight:    '700',
    letterSpacing: '1.2px',
    color:         '#475569',
    padding:       '0 20px',
    margin:        '0 0 8px',
  },
  navItem: {
    display:        'flex',
    alignItems:     'center',
    gap:            '10px',
    padding:        '10px 20px',
    color:          adminColors.sidebarText,
    textDecoration: 'none',
    fontSize:       '14px',
    fontWeight:     '500',
    borderRadius:   '0',
    transition:     'background 0.1s',
    margin:         '1px 0',
    borderLeft:     '3px solid transparent',
  },
  navItemActive: {
    background:  adminColors.sidebarHover,
    color:       adminColors.sidebarActive,
    borderLeft:  `3px solid ${adminColors.sidebarAccent}`,
  },
  navIcon: {
    fontSize: '16px',
    width:    '20px',
    display:  'flex',
  },
  footer: {
    padding:      '16px',
    borderTop:    `1px solid ${adminColors.sidebarBorder}`,
    display:      'flex',
    flexDirection:'column',
    gap:          '12px',
  },
  userInfo: {
    display:    'flex',
    alignItems: 'center',
    gap:        '10px',
  },
  userAvatar: {
    width:          '34px',
    height:         '34px',
    borderRadius:   '50%',
    background:     adminColors.sidebarAccent,
    color:          '#fff',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    fontSize:       '14px',
    fontWeight:     '700',
    flexShrink:     0,
  },
  userText: {
    overflow: 'hidden',
  },
  userName: {
    color:        '#e2e8f0',
    fontSize:     '13px',
    fontWeight:   '600',
    whiteSpace:   'nowrap',
    overflow:     'hidden',
    textOverflow: 'ellipsis',
  },
  userRole: {
    color:    '#475569',
    fontSize: '11px',
    marginTop:'1px',
  },
  logoutBtn: {
    width:        '100%',
    padding:      '8px',
    borderRadius: '6px',
    border:       `1px solid #1e293b`,
    background:   'transparent',
    color:        '#64748b',
    fontSize:     '13px',
    cursor:       'pointer',
    textAlign:    'left',
    fontWeight:   '500',
  },
};