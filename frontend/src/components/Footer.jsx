import { Link } from 'react-router-dom';
import logo from "../assets/logo.png";


export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>

        {/* Brand + tagline */}
        <div style={styles.col}>
          <div style={styles.brand}>
      <img src={logo} alt="Commune Tahla" style={styles.logo} />      
          </div>
          <p style={styles.tagline}>
            مجتمعك متصل ومطّلع دائمًا.
          </p>
        </div>

        {/* Quick links */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>روابط سريعة</h4>
          <nav style={styles.navLinks}>
            {[
              { to: '/articles',      label: 'المقالات'   },
              { to: '/announcements', label: 'الإعلانات'  },
              { to: '/services',      label: 'الخدمات'    },
            ].map(({ to, label }) => (
              <Link key={to} to={to} style={styles.link}>{label}</Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>التواصل</h4>
          <p style={styles.contactLine}>📍 مكتب إدارة البلدية</p>
          <p style={styles.contactLine}>📞 +1 (555) 000-0000</p>
          <p style={styles.contactLine}>✉️ contact@commune.local</p>
        </div>

      </div>

      {/* Bottom bar */}
      <div style={styles.bottom}>
        <span>© {year} CommuneApp. جميع الحقوق محفوظة.</span>
        <span>مبني باستخدام Laravel وReact</span>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background:  '#0f172a',
    borderTop:   '1px solid #1e293b',
    marginTop:   'auto',
  },
  inner: {
    maxWidth:   '1000px',
    margin:     '0 auto',
    padding:    '48px 20px 32px',
    display:    'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap:        '32px',
  },

  logo: {
    width: '150px', 
    height: 'auto',
    objectFit: 'contain',
  },


  col: {},
  brand: {
    color:        '#f8fafc',
    fontWeight:   '700',
    fontSize:     '17px',
    marginBottom: '8px',
  },
  tagline: {
    color:      '#475569',
    fontSize:   '13px',
    lineHeight: '1.55',
    maxWidth:   '220px',
  },
  colTitle: {
    color:        '#94a3b8',
    fontSize:     '11px',
    fontWeight:   '700',
    letterSpacing:'0.8px',
    marginBottom: '12px',
  },
  navLinks: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '8px',
  },
  link: {
    color:          '#475569',
    fontSize:       '13px',
    textDecoration: 'none',
    fontWeight:     '500',
  },
  contactLine: {
    color:    '#475569',
    fontSize: '13px',
    margin:   '0 0 6px',
  },
  bottom: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'center',
    flexWrap:       'wrap',
    gap:            '8px',
    maxWidth:       '1000px',
    margin:         '0 auto',
    padding:        '16px 20px',
    borderTop:      '1px solid #1e293b',
    fontSize:       '12px',
    color:          '#334155',
  },
};
