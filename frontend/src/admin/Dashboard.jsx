import { useEffect, useState }  from 'react';
import { Link }                 from 'react-router-dom';
import AdminLayout              from '../components/AdminLayout';
import { fetchArticles }        from '../api/articles';
import { fetchAnnouncements }   from '../api/announcements';
import { fetchCategories }      from '../api/articles';
import { fetchUsers }           from '../api/users';
import { colors }               from '../styles/shared';
import ImageUpload from '../components/ImageUpload';

/*
|--------------------------------------------------------------------------
| Stat card data shape: { label, value, icon, to, color }
|--------------------------------------------------------------------------
*/

export default function Dashboard() {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [articles, announcements, categories, users] = await Promise.all([
          fetchArticles(),
          fetchAnnouncements(),
          fetchCategories(),
          fetchUsers(),
        ]);

        setStats({
          articles:      (articles.data || []).length,
          announcements: (announcements.data || announcements.announcements || []).length,

          pinned: (
            announcements.data ||
            announcements.announcements ||
            []
          ).filter((a) => a.is_pinned).length,

          categories:    (categories.categories || []).length,
          users:         (users.users || []).length,
        });
      } catch (err) {
        console.error('Failed to load dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  const statCards = stats
    ? [
        {
          label:   'Articles',
          value:   stats.articles,
          icon:    '📰',
          to:      '/admin/articles',
          accent:  '#3b82f6',
          bg:      '#eff6ff',
        },
        {
          label:   'Announcements',
          value:   stats.announcements,
          icon:    '📢',
          to:      '/admin/announcements',
          accent:  '#f59e0b',
          bg:      '#fffbeb',
          sub:     `${stats.pinned} pinned`,
        },
        {
          label:   'Categories',
          value:   stats.categories,
          icon:    '🏷️',
          to:      '/admin/categories',
          accent:  '#8b5cf6',
          bg:      '#f5f3ff',
        },
        {
          label:   'Users',
          value:   stats.users,
          icon:    '👥',
          to:      '/admin/users',
          accent:  '#10b981',
          bg:      '#f0fdf4',
        },
      ]
    : [];

  const quickActions = [
    { label: 'Write Article',       to: '/admin/articles/create',       icon: '✏️' },
    { label: 'New Announcement',    to: '/admin/announcements/create',   icon: '📣' },
    { label: 'Add Category',        to: '/admin/categories',             icon: '➕' },
  ];

  return (
  <AdminLayout title="لوحة التحكم">

    {/* Welcome banner */}
    <div style={styles.welcomeBanner}>
      <div>
        <h2 style={styles.welcomeTitle}>مرحباً بعودتك 👋</h2>

        <p style={styles.welcomeSub}>
          إليك آخر ما يحدث في جماعتك اليوم.
        </p>
      </div>
    </div>

    {/* Stats grid */}
    <div style={styles.statsGrid}>
      {loading
        ? [1, 2, 3, 4].map((n) => (
            <div key={n} style={styles.statCardSkeleton} />
          ))
        : statCards.map((card) => (
            <Link
              to={card.to}
              key={card.label}
              style={styles.statCardLink}
            >
              <div
                style={{
                  ...styles.statCard,
                  borderTop: `3px solid ${card.accent}`,
                }}
              >
                <div style={styles.statTop}>
                  <div
                    style={{
                      ...styles.statIconBox,
                      background: card.bg,
                    }}
                  >
                    <span style={styles.statIcon}>{card.icon}</span>
                  </div>

                  <span
                    style={{
                      ...styles.statValue,
                      color: card.accent,
                    }}
                  >
                    {card.value}
                  </span>
                </div>

                <div style={styles.statLabel}>
                  {card.label}
                </div>

                {card.sub && (
                  <div style={styles.statSub}>
                    {card.sub}
                  </div>
                )}
              </div>
            </Link>
          ))}
    </div>

    {/* Quick actions */}
    <div style={styles.section}>
      <h3 style={styles.sectionTitle}>إجراءات سريعة</h3>

      <div style={styles.quickGrid}>
        {quickActions.map((action) => (
          <Link
            key={action.label}
            to={action.to}
            style={styles.quickCard}
          >
            <span style={styles.quickIcon}>{action.icon}</span>

            <span style={styles.quickLabel}>
              {action.label}
            </span>

            <span style={styles.quickArrow}>→</span>
          </Link>
        ))}
      </div>
    </div>

  </AdminLayout>
);
}

const styles = {
  welcomeBanner: {
    background:   '#fff',
    borderRadius: '8px',
    border:       '1px solid #e2e8f0',
    padding:      '24px 28px',
    marginBottom: '24px',
    display:      'flex',
    alignItems:   'center',
    justifyContent: 'space-between',
  },
  welcomeTitle: {
    fontSize:   '20px',
    fontWeight: '700',
    color:      '#0f172a',
    margin:     '0 0 4px',
  },
  welcomeSub: {
    fontSize: '14px',
    color:    '#64748b',
    margin:   0,
  },
  statsGrid: {
    display:             'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap:                 '16px',
    marginBottom:        '28px',
  },
  statCardLink: {
    textDecoration: 'none',
  },
  statCard: {
    background:   '#fff',
    borderRadius: '8px',
    border:       '1px solid #e2e8f0',
    padding:      '20px',
    cursor:       'pointer',
    transition:   'box-shadow 0.15s',
  },
  statCardSkeleton: {
    background:   '#f1f5f9',
    borderRadius: '8px',
    height:       '110px',
    animation:    'pulse 1.5s infinite',
  },
  statTop: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginBottom:   '12px',
  },
  statIconBox: {
    width:          '40px',
    height:         '40px',
    borderRadius:   '8px',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
  },
  statIcon: {
    fontSize: '18px',
  },
  statValue: {
    fontSize:   '28px',
    fontWeight: '800',
  },
  statLabel: {
    fontSize:   '13px',
    fontWeight: '600',
    color:      '#334155',
  },
  statSub: {
    fontSize:  '11px',
    color:     '#94a3b8',
    marginTop: '3px',
  },
  section: {
    marginBottom: '28px',
  },
  sectionTitle: {
    fontSize:     '15px',
    fontWeight:   '700',
    color:        '#0f172a',
    margin:       '0 0 14px',
  },
  quickGrid: {
    display:             'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap:                 '12px',
  },
  quickCard: {
    display:        'flex',
    alignItems:     'center',
    gap:            '12px',
    background:     '#fff',
    border:         '1px solid #e2e8f0',
    borderRadius:   '8px',
    padding:        '16px 18px',
    textDecoration: 'none',
    cursor:         'pointer',
    transition:     'border-color 0.15s',
  },
  quickIcon: {
    fontSize: '20px',
  },
  quickLabel: {
    flex:       1,
    fontSize:   '14px',
    fontWeight: '600',
    color:      '#334155',
  },
  quickArrow: {
    fontSize: '16px',
    color:    '#94a3b8',
  },
};