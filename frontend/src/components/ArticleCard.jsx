import { Link }        from 'react-router-dom';
import { truncate }    from '../utils/format';
import Badge           from './ui/Badge';
import Button          from './ui/Button';
import ArticleImage from './ArticleImage';


export default function ArticleCard({
  article,
  isAdmin      = false,
  onDelete,
  deleteLoading,
}) {
  const isDeleting = deleteLoading === article.id;

  function handleDelete(e) {
    e.preventDefault();
    if (window.confirm(`Delete "${article.title}"? This cannot be undone.`)) {
      onDelete(article.id);
    }
  }

  return (
  <div
    className="card card-lift card-with-image animate-slide-up"
    style={styles.card}
  >

    {/* Category + date */}
    <div style={styles.meta}>
      <Badge variant="primary">
        {article.category?.name ?? 'عام'}
      </Badge>

      <span style={styles.date}>
        {new Date(article.created_at).toLocaleDateString('ar-MA', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })}
      </span>
    </div>

    {/* Title */}
    <h3 style={styles.title}>
      <Link
        to={`/articles/${article.id}`}
        style={styles.titleLink}
      >
        {article.title}
      </Link>
    </h3>

    {/* Preview */}
    <p style={styles.preview}>
      {truncate(article.content, 130)}
    </p>

    <ArticleImage
      src={article.image_url}
      alt={article.title}
      variant="thumb"
    />

    {/* Footer */}
    <div style={styles.footer}>

      <Link
        to={`/articles/${article.id}`}
        style={styles.readMore}
      >
        اقرأ المقال ←
      </Link>

      {isAdmin && (
        <div style={styles.adminActions}>

          <Link
            to={`/admin/articles/edit/${article.id}`}
            className="btn btn-ghost btn-sm"
          >
            تعديل
          </Link>

          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="btn btn-danger btn-sm"
          >
            {isDeleting
              ? <span className="spinner spinner-sm" />
              : 'حذف'}
          </button>

        </div>
      )}
    </div>

  </div>
);
}

const styles = {
  card:         { display: 'flex', flexDirection: 'column', gap: '10px', height: '100%' },
  meta:         { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  date:         { fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' },
  title:        { fontSize: 'var(--text-md)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text-primary)', lineHeight: '1.35', margin: 0 },
  titleLink:    { color: 'inherit', textDecoration: 'none' },
  preview:      { fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: '1.6', margin: 0, flex: 1 },
  footer:       { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px', flexWrap: 'wrap', gap: '8px' },
  readMore:     { fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semi)', color: 'var(--color-primary)', textDecoration: 'none' },
  adminActions: { display: 'flex', gap: '6px' },
};