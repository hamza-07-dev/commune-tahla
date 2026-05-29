import { useEffect, useState }  from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchArticle, deleteArticle }  from '../api/articles';
import { useAuth }              from '../context/AuthContext';
import Navbar                   from '../components/Navbar';
import { sharedStyles, colors, radius } from '../styles/shared';
import ArticleImage from '../components/ArticleImage';

export default function ArticleDetail() {
  const { id }           = useParams();
  const navigate         = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const isAdmin          = isAuthenticated && user?.role === 'admin';

  const [article,  setArticle]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function loadArticle() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchArticle(id);
        setArticle(data.article);
      } catch (err) {
        console.error('Failed to load article:', err);
        setError(err.message === 'Article not found.'
          ? 'This article does not exist or has been removed.'
          : 'Failed to load article. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    loadArticle();
  }, [id]);

  async function handleDelete() {
    if (!window.confirm(`Delete "${article.title}"? This cannot be undone.`)) return;

    setDeleting(true);
    try {
      await deleteArticle(id);
      navigate('/articles');
    } catch (err) {
      console.error('Delete failed:', err);
      setError('Failed to delete this article.');
      setDeleting(false);
    }
  }

return (
  <>
    <Navbar />

    <div style={sharedStyles.pageWrapper}>
      <div style={{ ...sharedStyles.container, maxWidth: '720px' }}>

        {/* Back link */}
        <Link to="/articles" style={styles.backLink}>
          ← العودة إلى المقالات
        </Link>

        {/* Loading */}
        {loading && (
          <div style={sharedStyles.loadingState}>جاري تحميل المقال…</div>
        )}

        {/* Error */}
        {!loading && error && (
          <div style={sharedStyles.errorBox}>{error}</div>
        )}

        {/* Article body */}
        {!loading && article && (
          <article style={styles.article}>

            {/* Category */}
            <span style={styles.badge}>
              {article.category?.name ?? 'بدون تصنيف'}
            </span>

            {/* Title */}
            <h1 style={styles.title}>{article.title}</h1>

            {/* Meta */}
            <div style={styles.meta}>
              <span>
                تم النشر{' '}
                {new Date(article.created_at).toLocaleDateString('ar-MA', {
                  day: '2-digit', month: 'long', year: 'numeric',
                })}
              </span>

              {article.updated_at !== article.created_at && (
                <span style={styles.updated}>
                  · تم التحديث{' '}
                  {new Date(article.updated_at).toLocaleDateString('ar-MA', {
                    day: '2-digit', month: 'long', year: 'numeric',
                  })}
                </span>
              )}
            </div>

            <hr style={styles.divider} />

            {/* Content */}
            <div style={styles.content}>
              {article.content.split('\n').map((paragraph, i) =>
                paragraph.trim()
                  ? <p key={i} style={styles.paragraph}>{paragraph}</p>
                  : null
              )}
            </div>

            {/* Inside the article render, add this BEFORE the title: */}

            {article.image_url && (
              <ArticleImage
                src={article.image_url}
                alt={article.title}
                variant="detail"
              />
            )}

            {/* Admin controls */}
            {isAdmin && (
              <div style={styles.adminBar}>
                <span style={styles.adminLabel}>أدوات الإدارة</span>

                <div style={styles.adminActions}>
                  <Link
                    to={`/admin/articles/edit/${article.id}`}
                    style={styles.editBtn}
                  >
                    تعديل المقال
                  </Link>

                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    style={styles.deleteBtn}
                  >
                    {deleting ? 'جاري الحذف…' : 'حذف المقال'}
                  </button>
                </div>
              </div>
            )}

          </article>
        )}

      </div>
    </div>
  </>
);
}

const styles = {
  backLink: {
    display:        'inline-block',
    marginBottom:   '24px',
    fontSize:       '14px',
    fontWeight:     '500',
    color:          colors.textSecondary,
    textDecoration: 'none',
  },
  article: {
    background:   '#fff',
    borderRadius: radius.md,
    border:       `1px solid ${colors.border}`,
    padding:      '40px',
  },
  badge: {
    display:       'inline-block',
    background:    '#eff6ff',
    color:         '#1d4ed8',
    border:        '1px solid #bfdbfe',
    borderRadius:  '999px',
    padding:       '3px 12px',
    fontSize:      '11px',
    fontWeight:    '700',
    letterSpacing: '0.4px',
    marginBottom:  '16px',
  },
  title: {
    fontSize:     '28px',
    fontWeight:   '800',
    color:        colors.textPrimary,
    margin:       '0 0 12px',
    lineHeight:   '1.3',
  },
  meta: {
    fontSize: '13px',
    color:    colors.textMuted,
    display:  'flex',
    gap:      '6px',
  },
  updated: {
    color: colors.textMuted,
  },
  divider: {
    border:    'none',
    borderTop: `1px solid ${colors.border}`,
    margin:    '24px 0',
  },
  content: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '4px',
  },
  paragraph: {
    margin:     '0 0 12px',
    fontSize:   '15px',
    lineHeight: '1.75',
    color:      '#334155',
  },
  adminBar: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginTop:      '36px',
    paddingTop:     '20px',
    borderTop:      `1px solid ${colors.border}`,
    flexWrap:       'wrap',
    gap:            '12px',
  },
  adminLabel: {
    fontSize:   '12px',
    fontWeight: '600',
    color:      colors.textMuted,
    letterSpacing: '0.5px',
  },
  adminActions: {
    display: 'flex',
    gap:     '10px',
  },
  editBtn: {
    padding:        '8px 18px',
    borderRadius:   '6px',
    border:         `1px solid ${colors.border}`,
    background:     'transparent',
    color:          colors.textSecondary,
    fontSize:       '13px',
    fontWeight:     '600',
    textDecoration: 'none',
    cursor:         'pointer',
  },
  deleteBtn: {
    padding:      '8px 18px',
    borderRadius: '6px',
    border:       '1px solid #fca5a5',
    background:   '#fef2f2',
    color:        colors.danger,
    fontSize:     '13px',
    fontWeight:   '600',
    cursor:       'pointer',
  },
};