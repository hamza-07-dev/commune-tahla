import { useEffect, useState, useCallback } from 'react';
import { Link }                              from 'react-router-dom';
import { fetchAnnouncements }                from '../api/articles';
import { deleteAnnouncement, togglePin }     from '../api/announcements';
import { useAuth }                           from '../context/AuthContext';
import { useToast }                          from '../context/ToastContext';
import useDebounce                           from '../hooks/useDebounce';
import Navbar                                from '../components/Navbar';
import Footer                                from '../components/Footer';
import AnnouncementCard                      from '../components/AnnouncementCard';
import SearchBar                             from '../components/SearchBar';
import Pagination                            from '../components/Pagination';

export default function Announcements() {
  const { user, isAuthenticated } = useAuth();
  const { toast }                 = useToast();
  const isAdmin                   = isAuthenticated && user?.role === 'admin';

  /* ── Filter state ──────────────────────────────────────────────── */
  const [searchInput,   setSearchInput]   = useState('');
  const [page,          setPage]          = useState(1);
  const debouncedSearch                   = useDebounce(searchInput, 400);

  /* ── Data state ────────────────────────────────────────────────── */
  const [announcements, setAnnouncements] = useState([]);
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
  const [pinLoading,    setPinLoading]    = useState(null);

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAnnouncements({
        search: debouncedSearch || undefined,
        page,
      });
      setAnnouncements(data.data);
      setPagination({
        current_page: data.current_page,
        last_page:    data.last_page,
        total:        data.total,
        from:         data.from,
        to:           data.to,
      });
    } catch {
      setError('Failed to load announcements. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, page]);

  useEffect(() => {
    loadAnnouncements();
  }, [loadAnnouncements]);

  useEffect(() => { setPage(1); }, [debouncedSearch]);

  async function handleDelete(id) {
    setDeleteLoading(id);
    try {
      await deleteAnnouncement(id);
      toast.success('Announcement deleted.');
      loadAnnouncements();
    } catch {
      toast.error('Failed to delete announcement.');
    } finally {
      setDeleteLoading(null);
    }
  }

  async function handleTogglePin(id, currentStatus) {
    setPinLoading(id);
    try {
      await togglePin(id, currentStatus);
      toast.success(currentStatus ? 'Announcement unpinned.' : 'Announcement pinned.');
      loadAnnouncements();
    } catch {
      toast.error('Failed to update pin status.');
    } finally {
      setPinLoading(null);
    }
  }

  const pinnedCount = announcements.filter((a) => a.is_pinned).length;

  return (
    <>
      <Navbar />

      <div className="page-wrapper">
        <div className="container">

          {/* ── Header ───────────────────────────────────────────── */}
          <div className="page-header">
            <div>
              <h1 className="page-title">Announcements</h1>
              {!loading && (
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                  {pagination.total} total
                  {pinnedCount > 0 && ` · ${pinnedCount} pinned`}
                </p>
              )}
            </div>
            {isAdmin && (
              <Link to="/admin/announcements/create" className="btn btn-primary">
                + New Announcement
              </Link>
            )}
          </div>

          {/* ── Search toolbar ───────────────────────────────────── */}
          <div className="search-toolbar">
            <div className="search-toolbar-left">
              <SearchBar
                value={searchInput}
                onChange={setSearchInput}
                placeholder="Search announcements by title or content…"
                loading={loading && !!searchInput}
              />
            </div>
            <div className="search-toolbar-right">
              {searchInput && (
                <button onClick={() => setSearchInput('')} className="btn btn-ghost btn-sm">
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* ── Active filter chip ──────────────────────────────── */}
          {debouncedSearch && (
            <div className="active-filters animate-fade-in">
              <span className="filter-chip">
                🔍 "{debouncedSearch}"
                <button onClick={() => setSearchInput('')}>✕</button>
              </span>
            </div>
          )}

          {/* ── Result bar ───────────────────────────────────────── */}
          {!loading && !error && (
            <div className="result-bar">
              <span className="result-count">
                {debouncedSearch
                  ? <><strong>{pagination.total}</strong> result{pagination.total !== 1 ? 's' : ''}</>
                  : pagination.from && pagination.to
                    ? <>Showing <strong>{pagination.from}–{pagination.to}</strong> of <strong>{pagination.total}</strong></>
                    : <strong>{pagination.total} total</strong>
                }
              </span>
            </div>
          )}

          {/* ── Loading ──────────────────────────────────────────── */}
          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[1, 2, 3, 4].map((n) => <div key={n} className="skeleton" style={{ height: '130px' }} />)}
            </div>
          )}

          {/* ── Error ────────────────────────────────────────────── */}
          {!loading && error && (
            <div className="alert alert-error">
              <span className="alert-icon">⚠️</span>
              <span>{error}</span>
              <button onClick={loadAnnouncements} className="btn btn-ghost btn-sm">Retry</button>
            </div>
          )}

          {/* ── Empty ────────────────────────────────────────────── */}
          {!loading && !error && announcements.length === 0 && (
            <div className="no-results animate-scale-in">
              <div className="no-results-icon">📢</div>
              <h3 className="no-results-title">
                {debouncedSearch ? 'No announcements found' : 'No announcements yet'}
              </h3>
              <p className="no-results-desc">
                {debouncedSearch
                  ? `No announcements match "${debouncedSearch}".`
                  : 'Announcements will appear here once posted.'}
              </p>
              {debouncedSearch && (
                <div className="no-results-clear">
                  <button onClick={() => setSearchInput('')} className="btn btn-primary btn-sm">
                    Clear search
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── List ─────────────────────────────────────────────── */}
          {!loading && !error && announcements.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              className="stagger animate-fade-in">
              {announcements.map((ann) => (
                <AnnouncementCard
                  key={ann.id}
                  announcement={ann}
                  isAdmin={isAdmin}
                  onDelete={handleDelete}
                  onTogglePin={handleTogglePin}
                  deleteLoading={deleteLoading}
                  pinLoading={pinLoading}
                />
              ))}
            </div>
          )}

          {/* ── Pagination ───────────────────────────────────────── */}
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