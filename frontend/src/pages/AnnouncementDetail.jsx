import { useEffect, useState }                          from 'react';
import { useParams, Link, useNavigate }                 from 'react-router-dom';
import { fetchAnnouncement, deleteAnnouncement, togglePin } from '../api/announcements';
import { useAuth }                                      from '../context/AuthContext';
import Navbar                                           from '../components/Navbar';
import { sharedStyles, colors, radius }                 from '../styles/shared';

export default function AnnouncementDetail() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const isAdmin    = isAuthenticated && user?.role === 'admin';

  const [announcement, setAnnouncement] = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState('');
  const [deleting,     setDeleting]     = useState(false);
  const [pinLoading,   setPinLoading]   = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchAnnouncement(id);
        setAnnouncement(data.announcement);
      } catch (err) {
        console.error('Failed to load:', err);
        setError(
          err.message === 'Announcement not found.'
            ? 'This announcement does not exist or has been removed.'
            : 'Failed to load announcement. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  async function handleDelete() {
    if (!window.confirm(`Delete "${announcement.title}"? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      await deleteAnnouncement(id);
      navigate('/announcements');
    } catch (err) {
      console.error('Delete failed:', err);
      setError('Failed to delete this announcement.');
      setDeleting(false);
    }
  }

  async function handleTogglePin() {
    setPinLoading(true);
    try {
      const data = await togglePin(id, announcement.is_pinned);
      setAnnouncement(data.announcement);
    } catch (err) {
      console.error('Pin toggle failed:', err);
      setError('Failed to update pin status.');
    } finally {
      setPinLoading(false);
    }
  }

  return (
  <>
    <Navbar />

    <div style={sharedStyles.pageWrapper}>
      <div style={{ ...sharedStyles.container, maxWidth: '720px' }}>

        {/* Back */}
        <Link to="/announcements" style={styles.backLink}>
          ← العودة إلى الإعلانات
        </Link>

        {/* Loading */}
        {loading && (
          <div style={sharedStyles.loadingState}>
            جاري التحميل…
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div style={sharedStyles.errorBox}>{error}</div>
        )}

        {/* Content */}
        {!loading && announcement && (
          <div
            style={{
              ...styles.card,
              ...(announcement.is_pinned ? styles.cardPinned : {}),
            }}
          >

            {/* Top meta */}
            <div style={styles.topMeta}>
              {announcement.is_pinned && (
                <span style={styles.pinnedBadge}>
                  📌 إعلان مثبت
                </span>
              )}

              <span style={styles.date}>
                {new Date(announcement.created_at).toLocaleDateString('ar-MA', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>

            {/* Title */}
            <h1 style={styles.title}>{announcement.title}</h1>

            <hr style={styles.divider} />

            {/* Body */}
            <div style={styles.body}>
              {announcement.content.split('\n').map((para, i) =>
                para.trim()
                  ? <p key={i} style={styles.paragraph}>{para}</p>
                  : null
              )}
            </div>

            {/* Admin controls */}
            {isAdmin && (
              <div style={styles.adminBar}>
                <span style={styles.adminLabel}>
                  أدوات الإدارة
                </span>

                <div style={styles.adminActions}>

                  <button
                    onClick={handleTogglePin}
                    disabled={pinLoading}
                    style={
                      announcement.is_pinned
                        ? styles.btnUnpin
                        : styles.btnPin
                    }
                  >
                    {pinLoading
                      ? '…'
                      : announcement.is_pinned
                        ? '📌 إلغاء التثبيت'
                        : '📌 تثبيت'}
                  </button>

                  <Link
                    to={`/admin/announcements/edit/${announcement.id}`}
                    style={styles.editBtn}
                  >
                    تعديل
                  </Link>

                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    style={styles.deleteBtn}
                  >
                    {deleting ? 'جاري الحذف…' : 'حذف'}
                  </button>

                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  </>
);
}

const styles = {
  backLink: {
    display:        'inline-block',
    marginBottom:   '20px',
    fontSize:       '14px',
    fontWeight:     '500',
    color:          colors.textSecondary,
    textDecoration: 'none',
  },
  card: {
    background:   '#fff',
    borderRadius: radius.md,
    border:       `1px solid ${colors.border}`,
    padding:      '40px',
  },
  cardPinned: {
    borderLeft:  '4px solid #f59e0b',
    background:  '#fffdf5',
  },
  topMeta: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginBottom:   '16px',
    flexWrap:       'wrap',
    gap:            '8px',
  },
  pinnedBadge: {
    background:    '#fef3c7',
    color:         '#92400e',
    border:        '1px solid #fcd34d',
    borderRadius:  '999px',
    padding:       '4px 12px',
    fontSize:      '11px',
    fontWeight:    '700',
    letterSpacing: '0.3px',
  },
  date: {
    fontSize: '13px',
    color:    colors.textMuted,
  },
  title: {
    fontSize:     '26px',
    fontWeight:   '800',
    color:        colors.textPrimary,
    margin:       '0 0 20px',
    lineHeight:   '1.3',
  },
  divider: {
    border:    'none',
    borderTop: `1px solid ${colors.border}`,
    margin:    '0 0 24px',
  },
  body: {
    display:       'flex',
    flexDirection: 'column',
  },
  paragraph: {
    margin:     '0 0 14px',
    fontSize:   '15px',
    lineHeight: '1.75',
    color:      '#334155',
  },
  adminBar: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginTop:      '32px',
    paddingTop:     '20px',
    borderTop:      `1px solid ${colors.border}`,
    flexWrap:       'wrap',
    gap:            '12px',
  },
  adminLabel: {
    fontSize:      '12px',
    fontWeight:    '600',
    color:         colors.textMuted,
    letterSpacing: '0.5px',
  },
  adminActions: {
    display:    'flex',
    alignItems: 'center',
    gap:        '8px',
  },
  btnPin: {
    padding:      '7px 14px',
    borderRadius: '6px',
    border:       '1px solid #fcd34d',
    background:   '#fffbeb',
    color:        '#92400e',
    fontSize:     '12px',
    fontWeight:   '600',
    cursor:       'pointer',
  },
  btnUnpin: {
    padding:      '7px 14px',
    borderRadius: '6px',
    border:       `1px solid ${colors.border}`,
    background:   'transparent',
    color:        colors.textSecondary,
    fontSize:     '12px',
    fontWeight:   '600',
    cursor:       'pointer',
  },
  editBtn: {
    padding:        '7px 14px',
    borderRadius:   '6px',
    border:         `1px solid ${colors.border}`,
    background:     'transparent',
    color:          colors.textSecondary,
    fontSize:       '13px',
    fontWeight:     '600',
    textDecoration: 'none',
  },
  deleteBtn: {
    padding:      '7px 14px',
    borderRadius: '6px',
    border:       '1px solid #fca5a5',
    background:   '#fef2f2',
    color:        colors.danger,
    fontSize:     '13px',
    fontWeight:   '600',
    cursor:       'pointer',
  },
};