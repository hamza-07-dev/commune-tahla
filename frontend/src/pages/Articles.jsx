import { useEffect, useState, useCallback } from 'react';
import { Link }                              from 'react-router-dom';
import { fetchArticles, fetchCategories, deleteArticle } from '../api/articles';
import { useAuth }                           from '../context/AuthContext';
import { useToast }                          from '../context/ToastContext';
import useDebounce                           from '../hooks/useDebounce';
import Navbar                                from '../components/Navbar';
import Footer                                from '../components/Footer';
import ArticleCard                           from '../components/ArticleCard';
import SearchBar                             from '../components/SearchBar';
import FilterSelect                          from '../components/FilterSelect';
import Pagination                            from '../components/Pagination';

export default function Articles() {
  const { user, isAuthenticated } = useAuth();
  const { toast }                 = useToast();
  const isAdmin                   = isAuthenticated && user?.role === 'admin';

  /* ── Filter state ──────────────────────────────────────────────── */
  const [searchInput,   setSearchInput]   = useState('');
  const [categoryId,    setCategoryId]    = useState('');
  const [page,          setPage]          = useState(1);

  /* ── Data state ────────────────────────────────────────────────── */
  const [articles,      setArticles]      = useState([]);
  const [categories,    setCategories]    = useState([]);
  const [pagination,    setPagination]    = useState({
    current_page: 1,
    last_page:    1,
    total:        0,
    from:         null,
    to:           null,
  });

  /* ── UI state ──────────────────────────────────────────────────── */
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);

  /* Debounce the raw search input — API only called after 400ms pause */
  const debouncedSearch = useDebounce(searchInput, 400);

  /*
  |------------------------------------------------------------------------
  | Load categories once on mount (for the filter dropdown)
  |------------------------------------------------------------------------
  */
  useEffect(() => {
    fetchCategories()
      .then((data) => setCategories(data.categories))
      .catch(() => { /* non-critical */ });
  }, []);

  /*
  |------------------------------------------------------------------------
  | Fetch articles whenever filters or page change
  |------------------------------------------------------------------------
  | debouncedSearch (not searchInput) — avoids firing on every keystroke.
  | When search/category changes, reset to page 1.
  */
  const loadArticles = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchArticles({
        search:      debouncedSearch || undefined,
        category_id: categoryId      || undefined,
        page,
      });
      setArticles(data.data);
      setPagination({
        current_page: data.current_page,
        last_page:    data.last_page,
        total:        data.total,
        from:         data.from,
        to:           data.to,
      });
    } catch (err) {
      setError('Failed to load articles. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, categoryId, page]);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, categoryId]);

  /*
  |------------------------------------------------------------------------
  | Delete handler
  |------------------------------------------------------------------------
  */
  async function handleDelete(id) {
    setDeleteLoading(id);
    try {
      await deleteArticle(id);
      toast.success('Article deleted.');
      loadArticles();
    } catch {
      toast.error('Failed to delete article.');
    } finally {
      setDeleteLoading(null);
    }
  }

  /*
  |------------------------------------------------------------------------
  | Clear all filters
  |------------------------------------------------------------------------
  */
  function clearFilters() {
    setSearchInput('');
    setCategoryId('');
    setPage(1);
  }

  const hasActiveFilters = debouncedSearch || categoryId;

  /* Category options for FilterSelect */
  const categoryOptions = categories.map((c) => ({
    value: String(c.id),
    label: `${c.name}${c.articles_count ? ` (${c.articles_count})` : ''}`,
  }));

  return (
    <>
      <Navbar />

      <div className="page-wrapper">
        <div className="container">

          {/* ── Page header ──────────────────────────────────────── */}
          <div className="page-header">
            <div>
              <h1 className="page-title">Articles</h1>
              {!loading && (
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                  {pagination.total} article{pagination.total !== 1 ? 's' : ''} published
                </p>
              )}
            </div>
            {isAdmin && (
              <Link to="/admin/articles/create" className="btn btn-primary">
                + New Article
              </Link>
            )}
          </div>

          {/* ── Search toolbar ───────────────────────────────────── */}
          <div className="search-toolbar">
            <div className="search-toolbar-left">
              <SearchBar
                value={searchInput}
                onChange={setSearchInput}
                placeholder="Search articles by title or content…"
                loading={loading && !!searchInput}
              />
              <FilterSelect
                options={categoryOptions}
                value={categoryId}
                onChange={setCategoryId}
                placeholder="All Categories"
                label="Category"
                disabled={categories.length === 0}
              />
            </div>
            <div className="search-toolbar-right">
              {hasActiveFilters && (
                <button onClick={clearFilters} className="btn btn-ghost btn-sm">
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* ── Active filter chips ──────────────────────────────── */}
          {hasActiveFilters && (
            <div className="active-filters animate-fade-in">
              {debouncedSearch && (
                <span className="filter-chip">
                  🔍 "{debouncedSearch}"
                  <button onClick={() => setSearchInput('')} aria-label="Remove search">✕</button>
                </span>
              )}
              {categoryId && (
                <span className="filter-chip">
                  🏷️ {categories.find((c) => String(c.id) === categoryId)?.name ?? 'Category'}
                  <button onClick={() => setCategoryId('')} aria-label="Remove category filter">✕</button>
                </span>
              )}
            </div>
          )}

          {/* ── Result summary ───────────────────────────────────── */}
          {!loading && !error && (
            <div className="result-bar">
              <span className="result-count">
                {hasActiveFilters ? (
                  <>Showing <strong>{pagination.total}</strong> result{pagination.total !== 1 ? 's' : ''}</>
                ) : (
                  <>
                    {pagination.from && pagination.to
                      ? <>Showing <strong>{pagination.from}–{pagination.to}</strong> of <strong>{pagination.total}</strong></>
                      : <strong>{pagination.total} total</strong>
                    }
                  </>
                )}
              </span>
            </div>
          )}

          {/* ── Loading skeletons ─────────────────────────────────── */}
          {loading && (
            <div className="grid-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="skeleton skeleton-card" />
              ))}
            </div>
          )}

          {/* ── Error ─────────────────────────────────────────────── */}
          {!loading && error && (
            <div className="alert alert-error animate-fade-in">
              <span className="alert-icon">⚠️</span>
              <div>
                <div className="alert-title">Failed to load articles</div>
                <span>{error}</span>
              </div>
              <button onClick={loadArticles} className="btn btn-ghost btn-sm">
                Retry
              </button>
            </div>
          )}

          {/* ── Empty state ───────────────────────────────────────── */}
          {!loading && !error && articles.length === 0 && (
            <div className="no-results animate-scale-in">
              <div className="no-results-icon">📰</div>
              <h3 className="no-results-title">
                {hasActiveFilters ? 'No articles found' : 'No articles yet'}
              </h3>
              <p className="no-results-desc">
                {hasActiveFilters
                  ? `Your search "${debouncedSearch || ''}" didn't match any articles.`
                  : 'Check back soon for new content.'}
              </p>
              {hasActiveFilters && (
                <div className="no-results-clear">
                  <button onClick={clearFilters} className="btn btn-primary btn-sm">
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── Article grid ──────────────────────────────────────── */}
          {!loading && !error && articles.length > 0 && (
            <div className="grid-3 stagger animate-fade-in">
              {articles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  isAdmin={isAdmin}
                  onDelete={handleDelete}
                  deleteLoading={deleteLoading}
                />
              ))}
            </div>
          )}

          {/* ── Pagination ────────────────────────────────────────── */}
          {!loading && !error && (
            <Pagination
              page={pagination.current_page}
              lastPage={pagination.last_page}
              total={pagination.total}
              from={pagination.from}
              to={pagination.to}
              onPage={(p) => {
                setPage(p);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              loading={loading}
            />
          )}

        </div>
      </div>

      <Footer />
    </>
  );
}