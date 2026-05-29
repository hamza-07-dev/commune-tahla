import { useState }             from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { logoutUser }           from '../api/auth';
import { useAuth }              from '../context/AuthContext';
import { useNotifications }     from '../context/NotificationContext';
import logo from "../assets/logo.png";

const PUBLIC_LINKS = [
  { to: '/',              label: 'Home',          end: true },
  { to: '/articles',      label: 'Articles'       },
  { to: '/announcements', label: 'Announcements'  },
  { to: '/services',      label: 'Services'       },
];

export default function Navbar() {
  const navigate                               = useNavigate();
  const { user, isAuthenticated, clearAuth }   = useAuth();
  const { unreadCount }                        = useNotifications();
  const [menuOpen, setMenuOpen]                = useState(false);

  async function handleLogout() {
    try   { await logoutUser(); }
    catch { /* token may already be invalid */ }
    finally {
      clearAuth();
      navigate('/login');
      setMenuOpen(false);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  /* NavLink active style helper */
  function linkStyle({ isActive }) {
    return {
      ...nav.link,
      ...(isActive ? nav.linkActive : {}),
    };
  }

  return (
  <header style={nav.header}>
    <div style={nav.inner}>

      {/* ── Brand ──────────────────────────────────────────── */}
      <NavLink
        to="/"
        style={nav.brand}
        onClick={closeMenu}
      >
      
      <img src={logo} alt="Commune Tahla" style={nav.logo} />      
      
      </NavLink>

      {/* ── Desktop nav links ──────────────────────────────── */}
      {/*
        Class "navbar-desktop-links" is targeted by responsive.css
        to hide this block on mobile viewports.
        DO NOT add display:flex here as an inline style — the CSS controls it.
      */}
      <nav
        className="navbar-desktop-links"
        style={nav.desktopLinks}
      >
        {PUBLIC_LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            style={linkStyle}
          >
            {label === 'Home'
              ? 'الرئيسية'
              : label === 'Articles'
                ? 'المقالات'
                : label === 'Announcements'
                  ? 'الإعلانات'
                  : label === 'Services'
                    ? 'الخدمات'
                    : label}
          </NavLink>
        ))}

        {isAuthenticated && user?.role === 'admin' && (
          <NavLink to="/admin" style={linkStyle}>
            ⚙ الإدارة
          </NavLink>
        )}
      </nav>

      {/* ── Desktop right-side controls ────────────────────── */}
      {/*
        Class "navbar-desktop-right" hides this on mobile.
        Same rule: no inline display — CSS owns it.
      */}
      <div
        className="navbar-desktop-right"
        style={nav.rightDesk}
      >
        {isAuthenticated ? (
          <>
            <NavLink
              to="/notifications"
              style={nav.bellWrap}
              title="الإشعارات"
            >
              <span style={nav.bellIcon}>🔔</span>

              {unreadCount > 0 && (
                <span style={nav.badge}>
                  {unreadCount > 99
                    ? '99+'
                    : unreadCount}
                </span>
              )}
            </NavLink>

            <span style={nav.userName}>
              {user?.name}
            </span>

            <button
              onClick={handleLogout}
              style={nav.logoutBtn}
            >
              تسجيل الخروج
            </button>
          </>
        ) : (
          <>
            <NavLink
              to="/login"
              style={linkStyle}
            >
              تسجيل الدخول
            </NavLink>

            <NavLink
              to="/register"
              style={nav.registerBtn}
            >
              إنشاء حساب
            </NavLink>
          </>
        )}
      </div>

      {/* ── Hamburger button ───────────────────────────────── */}
      {/*
        Class "navbar-hamburger" is:
          - display:none  on desktop  (≥769px in responsive.css)
          - display:flex  on mobile   (<768px in responsive.css)
        The inline style here sets ONLY structural/visual properties —
        NOT display, because that must be owned by the media query.
      */}
      <button
        className="navbar-hamburger"
        onClick={toggleMenu}
        style={nav.hamburger}
        aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
        aria-expanded={menuOpen}
        aria-controls="navbar-mobile-menu"
      >
        <span style={nav.hamburgerLine} />
        <span style={nav.hamburgerLine} />
        <span style={nav.hamburgerLine} />
      </button>

    </div>

    {/* ── Mobile menu ──────────────────────────────────────── */}
    <div
      id="navbar-mobile-menu"
      className="navbar-mobile-menu"
      style={{
        ...nav.mobileMenu,
        display: menuOpen ? 'flex' : 'none',
      }}
      aria-hidden={!menuOpen}
    >

      {PUBLIC_LINKS.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          style={linkStyle}
          onClick={closeMenu}
        >
          {label === 'Home'
            ? 'الرئيسية'
            : label === 'Articles'
              ? 'المقالات'
              : label === 'Announcements'
                ? 'الإعلانات'
                : label === 'Services'
                  ? 'الخدمات'
                  : label}
        </NavLink>
      ))}

      {isAuthenticated && user?.role === 'admin' && (
        <NavLink
          to="/admin"
          style={linkStyle}
          onClick={closeMenu}
        >
          ⚙ الإدارة
        </NavLink>
      )}

      <div style={nav.mobileDivider} />

      {isAuthenticated ? (
        <>
          <NavLink
            to="/notifications"
            style={linkStyle}
            onClick={closeMenu}
          >
            🔔 الإشعارات

            {unreadCount > 0 && (
              <span style={nav.mobileBadge}>
                {unreadCount}
              </span>
            )}
          </NavLink>

          <span style={nav.mobileUserName}>
            {user?.name}
          </span>

          <button
            onClick={handleLogout}
            style={nav.mobileLogout}
          >
            تسجيل الخروج
          </button>
        </>
      ) : (
        <>
          <NavLink
            to="/login"
            style={linkStyle}
            onClick={closeMenu}
          >
            تسجيل الدخول
          </NavLink>

          <NavLink
            to="/register"
            style={linkStyle}
            onClick={closeMenu}
          >
            إنشاء حساب
          </NavLink>
        </>
      )}

    </div>
  </header>
);
}

/*
|--------------------------------------------------------------------------
| Inline styles
|--------------------------------------------------------------------------
| Rule: inline styles control STRUCTURE and APPEARANCE only.
| They must NEVER set `display` on elements whose visibility
| is managed by a CSS media query.
|
| The hamburger and desktop blocks are hidden/shown by responsive.css.
| The mobile menu open/close is driven by React state (see JSX above).
*/

const nav = {
  header: {
    background:  '#0f172a',
    borderBottom:'1px solid #1e293b',
    position:    'sticky',
    top:         0,
    zIndex:      200,
  },

  inner: {
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'space-between',
    maxWidth:       '1200px',
    margin:         '0 auto',
    padding:        '0 20px',
    height:         '60px',
  },

  logo: {
    width: '60px', 
    height: 'auto',
    objectFit: 'contain',
  },


  brand: {
    color:          '#f8fafc',
    fontWeight:     '700',
    fontSize:       '17px',
    textDecoration: 'none',
    flexShrink:     0,
  },

  /* Desktop links — NO display property here. CSS owns it. */
  desktopLinks: {
    alignItems: 'center',
    gap:        '8px',
    /* display is intentionally omitted — responsive.css sets it */
  },

  link: {
    color:          '#94a3b8',
    textDecoration: 'none',
    fontSize:       '14px',
    fontWeight:     '500',
    padding:        '6px 10px',
    borderRadius:   '6px',
    transition:     'color 0.1s',
  },

  linkActive: {
    color:      '#f8fafc',
    background: '#1e293b',
  },

  /* Desktop right — NO display property here. CSS owns it. */
  rightDesk: {
    alignItems: 'center',
    gap:        '12px',
    /* display is intentionally omitted — responsive.css sets it */
  },

  bellWrap: {
    position:       'relative',
    textDecoration: 'none',
    display:        'flex',
    alignItems:     'center',
  },

  bellIcon: { fontSize: '20px' },

  badge: {
    position:     'absolute',
    top:          '-6px',
    right:        '-8px',
    background:   '#ef4444',
    color:        '#fff',
    borderRadius: '999px',
    padding:      '1px 5px',
    fontSize:     '10px',
    fontWeight:   '700',
    lineHeight:   '14px',
    minWidth:     '16px',
    textAlign:    'center',
    border:       '1.5px solid #0f172a',
  },

  userName: {
    color:    '#e2e8f0',
    fontSize: '13px',
  },

  logoutBtn: {
    background:   'transparent',
    border:       '1px solid #475569',
    color:        '#cbd5e1',
    borderRadius: '6px',
    padding:      '6px 14px',
    fontSize:     '13px',
    cursor:       'pointer',
  },

  registerBtn: {
    background:     '#2563eb',
    color:          '#fff',
    borderRadius:   '6px',
    padding:        '6px 14px',
    fontSize:       '13px',
    textDecoration: 'none',
    fontWeight:     '600',
  },

  /*
  | Hamburger — NO display property here.
  | responsive.css sets display:none on desktop and display:flex on mobile.
  | Putting display:'none' here as a default would require !important in CSS
  | to override it, making specificity harder to reason about.
  */
  hamburger: {
    flexDirection: 'column',
    gap:           '5px',
    background:    'transparent',
    border:        'none',
    cursor:        'pointer',
    padding:       '6px',
  },

  hamburgerLine: {
    display:      'block',
    width:        '22px',
    height:       '2px',
    background:   '#94a3b8',
    borderRadius: '2px',
  },

  /*
  | Mobile menu — NO display here either.
  | display is injected inline from menuOpen state in the JSX:
  |   style={{ ...nav.mobileMenu, display: menuOpen ? 'flex' : 'none' }}
  |
  | This is the cleanest pattern: React state owns the toggle,
  | no CSS class toggling, no specificity battles.
  */
  mobileMenu: {
    flexDirection: 'column',
    gap:           '2px',
    padding:       '12px 20px 16px',
    borderTop:     '1px solid #1e293b',
    background:    '#0f172a',
  },

  mobileDivider: {
    height:     '1px',
    background: '#1e293b',
    margin:     '8px 0',
  },

  mobileUserName: {
    color:    '#64748b',
    fontSize: '12px',
    padding:  '4px 10px',
  },

  mobileBadge: {
    background:  '#ef4444',
    color:       '#fff',
    borderRadius:'999px',
    padding:     '1px 6px',
    fontSize:    '10px',
    fontWeight:  '700',
    marginLeft:  '6px',
  },

  mobileLogout: {
    background:   'transparent',
    border:       '1px solid #334155',
    color:        '#94a3b8',
    borderRadius: '6px',
    padding:      '8px 14px',
    fontSize:     '13px',
    cursor:       'pointer',
    textAlign:    'left',
    marginTop:    '4px',
    fontFamily:   'inherit',
  },
};