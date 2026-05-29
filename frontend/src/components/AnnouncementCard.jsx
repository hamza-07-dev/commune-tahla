import { Link }     from 'react-router-dom';
import { truncate } from '../utils/format';
import Badge        from './ui/Badge';

export default function AnnouncementCard({
  announcement,
  isAdmin      = false,
  onDelete,
  onTogglePin,
  deleteLoading,
  pinLoading,
}) {
  const isDeleting = deleteLoading === announcement.id;
  const isToggling = pinLoading    === announcement.id;
  const isPinned   = announcement.is_pinned;

  return (
  <div
    className="card card-lift animate-slide-up"
    style={{
      ...styles.card,
      ...(isPinned ? styles.cardPinned : {}),
    }}
  >

    {/* Top row */}
    <div style={styles.topRow}>
      {isPinned ? (
        <Badge variant="pinned" icon="📌">
          مثبت
        </Badge>
      ) : (
        <Badge variant="neutral">
          إعلان
        </Badge>
      )}

      <span style={styles.date}>
        {new Date(announcement.created_at).toLocaleDateString('ar-MA', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })}
      </span>
    </div>

    {/* Title */}
    <h3 style={styles.title}>
      <Link
        to={`/announcements/${announcement.id}`}
        style={styles.titleLink}
      >
        {announcement.title}
      </Link>
    </h3>

    {/* Preview */}
    <p style={styles.preview}>
      {truncate(announcement.content, 120)}
    </p>

    {/* Footer */}
    <div style={styles.footer}>

      <Link
        to={`/announcements/${announcement.id}`}
        style={styles.readMore}
      >
        اقرأ المزيد ←
      </Link>

      {isAdmin && (
        <div style={styles.adminActions}>

          <button
            onClick={() =>
              onTogglePin(announcement.id, isPinned)
            }
            disabled={isToggling}
            className={`btn btn-sm ${
              isPinned ? 'btn-ghost' : 'btn-ghost'
            }`}
            style={isPinned ? styles.unpinBtn : styles.pinBtn}
          >
            {isToggling ? (
              <span className="spinner spinner-sm" />
            ) : isPinned ? (
              'إلغاء التثبيت'
            ) : (
              '📌 تثبيت'
            )}
          </button>

          <Link
            to={`/admin/announcements/edit/${announcement.id}`}
            className="btn btn-ghost btn-sm"
          >
            تعديل
          </Link>

          <button
            onClick={() => {
              if (
                window.confirm(
                  `حذف "${announcement.title}" ؟`
                )
              ) {
                onDelete(announcement.id);
              }
            }}
            disabled={isDeleting}
            className="btn btn-danger btn-sm"
          >
            {isDeleting ? (
              <span className="spinner spinner-sm" />
            ) : (
              'حذف'
            )}
          </button>

        </div>
      )}
    </div>

  </div>
);
}

const styles = {
  card:        { display: 'flex', flexDirection: 'column', gap: '10px' },
  cardPinned:  { borderLeft: '3px solid var(--color-warning)', background: 'var(--color-warning-light)' },
  topRow:      { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  date:        { fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' },
  title:       { fontSize: 'var(--text-md)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text-primary)', margin: 0, lineHeight: '1.35' },
  titleLink:   { color: 'inherit', textDecoration: 'none' },
  preview:     { fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: '1.6', flex: 1 },
  footer:      { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px', flexWrap: 'wrap', gap: '8px' },
  readMore:    { fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semi)', color: 'var(--color-primary)', textDecoration: 'none' },
  adminActions:{ display: 'flex', gap: '6px', flexWrap: 'wrap' },
  pinBtn:      { color: 'var(--color-warning)', borderColor: 'var(--color-warning-border)' },
  unpinBtn:    { color: 'var(--color-text-muted)' },
};