import { useEffect, useState } from 'react';
import { useAuth }             from '../context/AuthContext';
import { testAdminAccess }     from '../api/admin';
import Navbar                  from '../components/Navbar';

export default function AdminDashboard() {
  const { user } = useAuth();

  const [apiMessage, setApiMessage]   = useState('');
  const [apiStatus,  setApiStatus]    = useState('idle'); 
  const [apiError,   setApiError]     = useState('');

  async function handleTestAdminApi() {
    setApiStatus('loading');
    setApiError('');

    try {
      const data = await testAdminAccess();
      setApiMessage(data.message);
      setApiStatus('success');
    } catch (err) {
      console.error('Admin API error:', err);
      setApiError(err.message || 'Something went wrong.');
      setApiStatus('error');
    }
  }

  return (
  <>
    <Navbar />

    <div style={styles.container}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.badge}>الإدارة</div>

          <h1 style={styles.title}>لوحة الإدارة</h1>

          <p style={styles.subtitle}>
            تم تسجيل الدخول باسم <strong>{user?.name}</strong>
          </p>
        </div>

        <hr style={styles.divider} />

        {/* Stats Row */}
        <div style={styles.statsRow}>
          <div style={styles.statCard}>
            <span style={styles.statValue}>—</span>
            <span style={styles.statLabel}>إجمالي المستخدمين</span>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statValue}>—</span>
            <span style={styles.statLabel}>إجمالي الأعضاء</span>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statValue}>—</span>
            <span style={styles.statLabel}>الطلبات المعلقة</span>
          </div>
        </div>

        <hr style={styles.divider} />

        {/* API Access Test */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>اختبار الوصول إلى الـ API</h2>

          <p style={styles.sectionDesc}>
            اضغط على الزر للتحقق من أن رمز الإدارة (Admin Token)
            مقبول من طرف الـ Backend.
          </p>

          <button
            onClick={handleTestAdminApi}
            disabled={apiStatus === 'loading'}
            style={styles.testButton}
          >
            {apiStatus === 'loading'
              ? 'جاري الاختبار...'
              : 'اختبار API الإدارة'}
          </button>

          {apiStatus === 'success' && (
            <div style={styles.successBox}>
              ✅ <strong>{apiMessage}</strong>
            </div>
          )}

          {apiStatus === 'error' && (
            <div style={styles.errorBox}>
              ❌ {apiError}
            </div>
          )}
        </div>

      </div>
    </div>
  </>
);
}

/*
|--------------------------------------------------------------------------
| Inline Styles
|--------------------------------------------------------------------------
*/
const styles = {
  container: {
    display:        'flex',
    justifyContent: 'center',
    alignItems:     'flex-start',
    minHeight:      '100vh',
    background:     '#f1f5f9',
    padding:        '40px 20px',
  },
  card: {
    background:   '#fff',
    borderRadius: '10px',
    boxShadow:    '0 2px 12px rgba(0,0,0,0.08)',
    padding:      '40px',
    width:        '100%',
    maxWidth:     '700px',
  },
  header: {
    textAlign:    'center',
    marginBottom: '8px',
  },
  badge: {
    display:        'inline-block',
    background:     '#fef3c7',
    color:          '#92400e',
    border:         '1px solid #fcd34d',
    borderRadius:   '999px',
    padding:        '4px 14px',
    fontSize:       '11px',
    fontWeight:     '700',
    letterSpacing:  '1px',
    marginBottom:   '12px',
  },
  title: {
    fontSize:     '24px',
    fontWeight:   '700',
    color:        '#0f172a',
    margin:       '0 0 6px',
  },
  subtitle: {
    fontSize: '14px',
    color:    '#64748b',
    margin:   0,
  },
  divider: {
    border:     'none',
    borderTop:  '1px solid #e2e8f0',
    margin:     '28px 0',
  },
  statsRow: {
    display:        'flex',
    justifyContent: 'space-around',
    gap:            '16px',
    flexWrap:       'wrap',
  },
  statCard: {
    display:       'flex',
    flexDirection: 'column',
    alignItems:    'center',
    background:    '#f8fafc',
    border:        '1px solid #e2e8f0',
    borderRadius:  '8px',
    padding:       '20px 32px',
    minWidth:      '140px',
    gap:           '6px',
  },
  statValue: {
    fontSize:   '28px',
    fontWeight: '700',
    color:      '#1e293b',
  },
  statLabel: {
    fontSize: '12px',
    color:    '#94a3b8',
    fontWeight: '500',
  },
  section: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '12px',
  },
  sectionTitle: {
    fontSize:   '16px',
    fontWeight: '600',
    color:      '#1e293b',
    margin:     0,
  },
  sectionDesc: {
    fontSize: '14px',
    color:    '#64748b',
    margin:   0,
  },
  testButton: {
    padding:      '10px 24px',
    borderRadius: '6px',
    border:       'none',
    background:   '#7c3aed',
    color:        '#fff',
    fontSize:     '14px',
    fontWeight:   '600',
    cursor:       'pointer',
    width:        'fit-content',
  },
  successBox: {
    background:   '#f0fdf4',
    border:       '1px solid #86efac',
    borderRadius: '6px',
    padding:      '12px 16px',
    fontSize:     '14px',
    color:        '#166534',
  },
  errorBox: {
    background:   '#fef2f2',
    border:       '1px solid #fca5a5',
    borderRadius: '6px',
    padding:      '12px 16px',
    fontSize:     '14px',
    color:        '#dc2626',
  },
};