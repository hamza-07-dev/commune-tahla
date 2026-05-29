import { useNavigate }          from 'react-router-dom';
import { useAuth }              from '../context/AuthContext';
import { useNotifications }     from '../context/NotificationContext';
import Navbar                   from '../components/Navbar';
import { sharedStyles, colors, radius } from '../styles/shared';

/*
|--------------------------------------------------------------------------
| Time-ago helper
|--------------------------------------------------------------------------
*/
function timeAgo(dateStr) {
  const diff    = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60_000);
  const hours   = Math.floor(diff / 3_600_000);
  const days    = Math.floor(diff / 86_400_000);

  if (minutes < 1)  return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours   < 24) return `${hours}h ago`;
  if (days    < 7)  return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

/*
|--------------------------------------------------------------------------
| Single notification row
|--------------------------------------------------------------------------
*/
function NotificationRow({ notification, onMarkRead }) {
  const isUnread = !notification.is_read;

  return (
    <div style={{
      ...styles.row,
      ...(isUnread ? styles.rowUnread : styles.rowRead),
    }}>
      {/* Indicator dot */}
      <div style={styles.dotCol}>
        {isUnread && <span style={styles.dot} />}
      </div>

      {/* Content */}
      <div style={styles.rowBody}>
        <div style={styles.rowTop}>
          <span style={{
            ...styles.rowTitle,
            fontWeight: isUnread ? '700' : '500',
            color: isUnread ? colors.textPrimary : colors.textSecondary,
          }}>
            {notification.title}
          </span>
          <span style={styles.timeAgo}>{timeAgo(notification.created_at)}</span>
        </div>
        <p style={styles.rowMessage}>{notification.message}</p>
      </div>

      {/* Action */}
      <div style={styles.rowAction}>
        {isUnread ? (
          <button
            onClick={() => onMarkRead(notification.id)}
            style={styles.markReadBtn}
            title="Mark as read"
          >
            ✓ Mark read
          </button>
        ) : (
          <span style={styles.readTag}>Read</span>
        )}
      </div>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| Notifications Page
|--------------------------------------------------------------------------
*/
export default function Notifications() {
  const navigate                  = useNavigate();
  const { isAuthenticated }       = useAuth();
  const {
    notifications,
    unreadCount,
    loading,
    markOneAsRead,
    markAllRead,
  } = useNotifications();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const unread = notifications.filter((n) => !n.is_read);
  const read   = notifications.filter((n) =>  n.is_read);

  return (
  <>
    <Navbar />

    <div style={sharedStyles.pageWrapper}>
      <div style={{ ...sharedStyles.container, maxWidth: '720px' }}>

        {/* Header */}
        <div style={sharedStyles.pageHeader}>
          <div>
            <h1 style={sharedStyles.pageTitle}>الإشعارات</h1>

            {unreadCount > 0 && (
              <p style={styles.subtitle}>
                {unreadCount} غير مقروءة
              </p>
            )}
          </div>

          {unreadCount > 0 && (
            <button onClick={markAllRead} style={styles.markAllBtn}>
              ✓ تحديد الكل كمقروء
            </button>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div style={sharedStyles.loadingState}>
            جاري تحميل الإشعارات…
          </div>
        )}

        {/* Empty state */}
        {!loading && notifications.length === 0 && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🔔</div>

            <h3 style={styles.emptyTitle}>
              أنت مطّلع على كل شيء
            </h3>

            <p style={styles.emptyDesc}>
              لا توجد إشعارات حالياً. ستظهر هنا عند قيام الإدارة
              بنشر مقالات أو إعلانات جديدة.
            </p>
          </div>
        )}

        {/* Unread section */}
        {!loading && unread.length > 0 && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>
              جديدة <span style={styles.sectionCount}>{unread.length}</span>
            </h2>

            <div style={styles.list}>
              {unread.map((n) => (
                <NotificationRow
                  key={n.id}
                  notification={n}
                  onMarkRead={markOneAsRead}
                />
              ))}
            </div>
          </div>
        )}

        {/* Read section */}
        {!loading && read.length > 0 && (
          <div style={styles.section}>
            <h2
              style={{
                ...styles.sectionTitle,
                color: colors.textMuted,
              }}
            >
              السابقة
            </h2>

            <div style={styles.list}>
              {read.map((n) => (
                <NotificationRow
                  key={n.id}
                  notification={n}
                  onMarkRead={markOneAsRead}
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  </>
);
}

const styles = {
  subtitle: { fontSize: '13px', color: colors.textMuted, margin: '4px 0 0' },
  markAllBtn: {
    padding: '8px 18px', borderRadius: radius.sm,
    border: `1px solid ${colors.border}`, background: '#fff',
    color: colors.textSecondary, fontSize: '13px',
    fontWeight: '600', cursor: 'pointer',
  },
  section: { marginBottom: '28px' },
  sectionTitle: {
    fontSize: '13px', fontWeight: '700', color: colors.textSecondary,
    letterSpacing: '0.5px', margin: '0 0 10px',
    display: 'flex', alignItems: 'center', gap: '8px',
  },
  sectionCount: {
    background: colors.primary, color: '#fff',
    borderRadius: '999px', padding: '1px 8px',
    fontSize: '11px', fontWeight: '700',
  },
  list: {
    background: '#fff', borderRadius: radius.md,
    border: `1px solid ${colors.border}`, overflow: 'hidden',
  },
  row: {
    display: 'flex', alignItems: 'flex-start', gap: '12px',
    padding: '16px 20px', borderBottom: `1px solid ${colors.border}`,
  },
  rowUnread: { background: '#f0f7ff' },
  rowRead:   { background: '#fff' },
  dotCol: { paddingTop: '5px', width: '10px', flexShrink: 0 },
  dot: {
    display: 'block', width: '8px', height: '8px',
    borderRadius: '50%', background: colors.primary,
  },
  rowBody: { flex: 1, minWidth: 0 },
  rowTop: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', gap: '8px', marginBottom: '4px',
  },
  rowTitle: { fontSize: '14px', lineHeight: '1.35', flex: 1 },
  timeAgo: { fontSize: '11px', color: colors.textMuted, whiteSpace: 'nowrap', flexShrink: 0 },
  rowMessage: {
    fontSize: '13px', color: colors.textSecondary,
    margin: 0, lineHeight: '1.5',
  },
  rowAction: { flexShrink: 0, paddingTop: '2px' },
  markReadBtn: {
    padding: '4px 10px', borderRadius: '4px',
    border: `1px solid ${colors.border}`, background: 'transparent',
    color: colors.primary, fontSize: '11px', fontWeight: '700', cursor: 'pointer',
  },
  readTag: {
    fontSize: '11px', color: colors.textMuted, fontWeight: '500',
  },
  emptyState: {
    background: '#fff', borderRadius: radius.md,
    border: `1px solid ${colors.border}`,
    padding: '60px 20px', textAlign: 'center',
  },
  emptyIcon:  { fontSize: '48px', marginBottom: '16px' },
  emptyTitle: {
    fontSize: '18px', fontWeight: '700',
    color: colors.textPrimary, margin: '0 0 8px',
  },
  emptyDesc: {
    fontSize: '14px', color: colors.textSecondary,
    margin: 0, maxWidth: '360px', marginInline: 'auto', lineHeight: '1.6',
  },
};