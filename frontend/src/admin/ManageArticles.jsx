import { useEffect, useState, useCallback } from 'react';
import { Link }                             from 'react-router-dom';
import AdminLayout                          from '../components/AdminLayout';
import { fetchArticles, deleteArticle }     from '../api/articles';
import { colors }                           from '../styles/shared';
import Pagination   from '../components/Pagination';
import SearchBar    from '../components/SearchBar';
import useDebounce  from '../hooks/useDebounce';

export default function ManageArticles() {
    const [articles, setArticles] = useState([]);

    const [pagination, setPagination] = useState({
      current_page: 1,
      last_page: 1,
      total: 0,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deleteLoading, setDeleteLoading] = useState(null);

    const [searchInput, setSearchInput] = useState('');
    const [page, setPage] = useState(1);

    const debouncedSearch = useDebounce(searchInput, 400);

const load = useCallback(async () => {
  setLoading(true);
  setError('');

  try {
    const data = await fetchArticles({
      search: debouncedSearch || undefined,
      page,
      per_page: 10,
    });

    setArticles(data.data);

    setPagination({
      current_page: data.current_page,
      last_page: data.last_page,
      total: data.total,
      from: data.from,
      to: data.to,
    });

  } catch {
    setError('Failed to load articles.');
  } finally {
    setLoading(false);
  }
}, [debouncedSearch, page]);

useEffect(() => {
  load();
}, [load]);

useEffect(() => {
  setPage(1);
}, [debouncedSearch]);

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleteLoading(id);
    try {
      await deleteArticle(id);
      setArticles((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      setError('Failed to delete article.');
    } finally {
      setDeleteLoading(null);
    }
  }


  return (
  <AdminLayout title="إدارة المقالات">

    {/* Toolbar */}
    <div style={styles.toolbar}>
  <SearchBar
    value={searchInput}
    onChange={setSearchInput}
    placeholder="Search articles…"
    loading={loading && !!searchInput}
  />
  <Link to="/admin/articles/create" style={styles.createBtn}>
    + New Article
  </Link>
</div>

    {error && (
      <div style={styles.errorBox}>{error}</div>
    )}

    {/* Table */}
    <div style={styles.tableCard}>
      {loading ? (
        <div style={styles.state}>
          جاري تحميل المقالات…
        </div>
      ) : articles.length === 0 ? (
        <div style={styles.state}>
          {searchInput
            ? 'لا توجد مقالات مطابقة لبحثك.'
            : 'لا توجد مقالات بعد.'}
        </div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>العنوان</th>
              <th style={styles.th}>الفئة</th>
              <th style={styles.th}>التاريخ</th>

              <th
                style={{
                  ...styles.th,
                  textAlign: 'right',
                }}
              >
                الإجراءات
              </th>
            </tr>
          </thead>

          <tbody>
            {articles.map((article, i) => (
              <tr key={article.id} style={styles.tr}>

                <td
                  style={{
                    ...styles.td,
                    color: '#94a3b8',
                    width: '40px',
                  }}
                >
                  {i + 1}
                </td>

                <td style={styles.td}>
                  <div style={styles.articleTitle}>
                    {article.title}
                  </div>

                  <div style={styles.articlePreview}>
                    {article.content.slice(0, 60)}…
                  </div>
                </td>

                <td style={styles.td}>
                  <span style={styles.categoryBadge}>
                    {article.category?.name ?? '—'}
                  </span>
                </td>

                <td
                  style={{
                    ...styles.td,
                    color: '#94a3b8',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {new Date(article.created_at).toLocaleDateString('ar-MA', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>

                <td
                  style={{
                    ...styles.td,
                    textAlign: 'right',
                  }}
                >
                  <div style={styles.rowActions}>

                    <a
                      href={`/articles/${article.id}`}
                      target="_blank"
                      rel="noreferrer"
                      style={styles.viewBtn}
                    >
                      عرض
                    </a>

                    <Link
                      to={`/admin/articles/edit/${article.id}`}
                      style={styles.editBtn}
                    >
                      تعديل
                    </Link>

                    <button
                      onClick={() =>
                        handleDelete(article.id, article.title)
                      }
                      disabled={deleteLoading === article.id}
                      style={styles.deleteBtn}
                    >
                      {deleteLoading === article.id
                        ? '…'
                        : 'حذف'}
                    </button>

                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>

    {/* Summary */}
    {!loading && (
      <p style={styles.summary}>
        عرض {pagination.from || 0} - {pagination.to || 0} من أصل {pagination.total} مقال
      </p>
    )}

    <Pagination
      page={pagination.current_page}
      lastPage={pagination.last_page}
      total={pagination.total}
      from={pagination.from}
      to={pagination.to}
      onPage={setPage}
      loading={loading}
    />

  </AdminLayout>
);
}

const styles = buildTableStyles();

function buildTableStyles() {
  return {
    toolbar: {
      display:        'flex',
      justifyContent: 'space-between',
      alignItems:     'center',
      marginBottom:   '20px',
      gap:            '12px',
      flexWrap:       'wrap',
    },
    searchInput: {
      padding:      '9px 14px',
      borderRadius: '6px',
      border:       '1px solid #e2e8f0',
      fontSize:     '14px',
      width:        '260px',
      outline:      'none',
      background:   '#fff',
    },
    createBtn: {
      padding:        '9px 20px',
      borderRadius:   '6px',
      border:         'none',
      background:     colors.primary,
      color:          '#fff',
      fontSize:       '14px',
      fontWeight:     '600',
      textDecoration: 'none',
      whiteSpace:     'nowrap',
    },
    errorBox: {
      background:   '#fef2f2',
      border:       '1px solid #fca5a5',
      borderRadius: '6px',
      padding:      '12px 16px',
      fontSize:     '14px',
      color:        '#dc2626',
      marginBottom: '16px',
    },
    tableCard: {
      background:   '#fff',
      borderRadius: '8px',
      border:       '1px solid #e2e8f0',
      overflow:     'hidden',
    },
    state: {
      padding:   '48px',
      textAlign: 'center',
      color:     '#94a3b8',
      fontSize:  '14px',
    },
    table: {
      width:           '100%',
      borderCollapse:  'collapse',
    },
    theadRow: {
      background: '#f8fafc',
      borderBottom: '1px solid #e2e8f0',
    },
    th: {
      padding:    '12px 16px',
      textAlign:  'left',
      fontSize:   '11px',
      fontWeight: '700',
      color:      '#64748b',
      letterSpacing: '0.5px',
    },
    tr: {
      borderBottom: '1px solid #f1f5f9',
    },
    td: {
      padding:    '14px 16px',
      fontSize:   '13px',
      color:      '#334155',
      verticalAlign: 'middle',
    },
    articleTitle: {
      fontWeight: '600',
      color:      '#0f172a',
      fontSize:   '13px',
      marginBottom: '2px',
    },
    articlePreview: {
      fontSize: '12px',
      color:    '#94a3b8',
    },
    categoryBadge: {
      background:   '#eff6ff',
      color:        '#1d4ed8',
      border:       '1px solid #bfdbfe',
      borderRadius: '999px',
      padding:      '2px 10px',
      fontSize:     '11px',
      fontWeight:   '600',
    },
    rowActions: {
      display:    'flex',
      gap:        '6px',
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    viewBtn: {
      padding:        '5px 10px',
      borderRadius:   '4px',
      border:         '1px solid #e2e8f0',
      background:     'transparent',
      color:          '#64748b',
      fontSize:       '12px',
      fontWeight:     '500',
      textDecoration: 'none',
      cursor:         'pointer',
    },
    editBtn: {
      padding:        '5px 10px',
      borderRadius:   '4px',
      border:         '1px solid #e2e8f0',
      background:     'transparent',
      color:          '#334155',
      fontSize:       '12px',
      fontWeight:     '600',
      textDecoration: 'none',
    },
    deleteBtn: {
      padding:      '5px 10px',
      borderRadius: '4px',
      border:       '1px solid #fca5a5',
      background:   '#fef2f2',
      color:        '#dc2626',
      fontSize:     '12px',
      fontWeight:   '600',
      cursor:       'pointer',
    },
    summary: {
      fontSize:  '12px',
      color:     '#94a3b8',
      marginTop: '10px',
    },
  };
}