import Sidebar                          from './Sidebar';
import { useAuth }                      from '../context/AuthContext';
import { adminColors, adminLayout }     from '../styles/shared';

/*
|--------------------------------------------------------------------------
| AdminLayout
|--------------------------------------------------------------------------
| Two-column layout: fixed sidebar on the left, scrollable content on right.
| Also handles the access-denied guard at the layout level — any page
| wrapped in <AdminLayout> is automatically protected.
*/

export default function AdminLayout({ title, children }) {
  const { isAuthenticated, user } = useAuth();

  /*
  |--------------------------------------------------------------------------
  | Access guard
  |--------------------------------------------------------------------------
  */
  if (!isAuthenticated || user?.role !== 'admin') {
    return (
  <div style={styles.denied}>
    <div style={styles.deniedCard}>

      <div style={styles.deniedIcon}>🔒</div>

      <h2 style={styles.deniedTitle}>
        تم رفض الوصول
      </h2>

      <p style={styles.deniedText}>
        ليست لديك صلاحية لعرض هذه الصفحة.
        هذه المنطقة مخصصة للمسؤولين فقط.
      </p>

      <a href="/" style={styles.deniedLink}>
        ← العودة إلى الرئيسية
      </a>

    </div>
  </div>
);
  }

  return (
    <div style={styles.root}>

      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div style={styles.main}>

        {/* Top header bar */}
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <h1 style={styles.headerTitle}>{title}</h1>
          </div>
          <div style={styles.headerRight}>
            <span style={styles.headerMeta}>
              Logged in as <strong>{user?.name}</strong>
            </span>
          </div>
        </header>

        {/* Page content */}
        <div style={styles.content}>
          {children}
        </div>

      </div>
    </div>
  );
}

const styles = {
  root: {
    display:   'flex',
    minHeight: '100vh',
    background: adminColors.contentBg,
  },
  main: {
    flex:      1,
    display:   'flex',
    flexDirection: 'column',
    minWidth:  0, // prevent flex overflow
    overflow:  'auto',
  },
  header: {
    height:         adminLayout.headerHeight,
    background:     adminColors.headerBg,
    borderBottom:   '1px solid #e2e8f0',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'space-between',
    padding:        '0 28px',
    flexShrink:     0,
    position:       'sticky',
    top:            0,
    zIndex:         10,
  },
  headerLeft: {},
  headerTitle: {
    fontSize:   '17px',
    fontWeight: '700',
    color:      '#0f172a',
    margin:     0,
  },
  headerRight: {},
  headerMeta: {
    fontSize: '13px',
    color:    '#64748b',
  },
  content: {
    padding: '28px',
    flex:    1,
  },

  /* Access denied screen */
  denied: {
    minHeight:      '100vh',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    background:     '#f1f5f9',
    padding:        '20px',
  },
  deniedCard: {
    background:   '#fff',
    borderRadius: '10px',
    border:       '1px solid #e2e8f0',
    padding:      '48px 40px',
    textAlign:    'center',
    maxWidth:     '400px',
    width:        '100%',
  },
  deniedIcon: {
    fontSize:     '48px',
    marginBottom: '16px',
  },
  deniedTitle: {
    fontSize:     '22px',
    fontWeight:   '700',
    color:        '#0f172a',
    margin:       '0 0 12px',
  },
  deniedText: {
    fontSize:     '14px',
    color:        '#64748b',
    lineHeight:   '1.6',
    margin:       '0 0 24px',
  },
  deniedLink: {
    color:          '#2563eb',
    fontWeight:     '600',
    textDecoration: 'none',
    fontSize:       '14px',
  },
};