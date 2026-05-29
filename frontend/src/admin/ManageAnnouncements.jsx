import { useEffect, useState }                          from 'react';
import { Link }                                         from 'react-router-dom';
import AdminLayout                                      from '../components/AdminLayout';
import { fetchAnnouncements, deleteAnnouncement, togglePin } from '../api/announcements';
import { colors }                                       from '../styles/shared';

export default function ManageAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [pinLoading,    setPinLoading]    = useState(null);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAnnouncements();
      setAnnouncements(data.announcements);
    } catch (err) {
      setError('Failed to load announcements.');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}"?`)) return;
    setDeleteLoading(id);
    try {
      await deleteAnnouncement(id);
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    } catch {
      setError('Delete failed.');
    } finally {
      setDeleteLoading(null);
    }
  }

  async function handleTogglePin(id, currentStatus) {
    setPinLoading(id);
    try {
      const data = await togglePin(id, currentStatus);
      setAnnouncements((prev) =>
        prev
          .map((a) => (a.id === id ? data.announcement : a))
          .sort((a, b) => {
            if (b.is_pinned !== a.is_pinned) return b.is_pinned - a.is_pinned;
            return new Date(b.created_at) - new Date(a.created_at);
          })
      );
    } catch {
      setError('Failed to update pin status.');
    } finally {
      setPinLoading(null);
    }
  }

  return (
  <AdminLayout title="إدارة الإعلانات">

    <div style={styles.toolbar}>
      <p style={styles.count}>
        {announcements.length} إجمالي ·{' '}
        {announcements.filter((a) => a.is_pinned).length} مثبت
      </p>

      <Link to="/admin/announcements/create" style={styles.createBtn}>
        + إعلان جديد
      </Link>
    </div>

    {error && (
      <div style={styles.errorBox}>{error}</div>
    )}

    <div style={styles.tableCard}>
      {loading ? (
        <div style={styles.state}>
          جاري تحميل الإعلانات…
        </div>
      ) : announcements.length === 0 ? (
        <div style={styles.state}>
          لا توجد إعلانات بعد.
        </div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>العنوان</th>
              <th style={styles.th}>الحالة</th>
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
            {announcements.map((ann) => (
              <tr
                key={ann.id}
                style={{
                  ...styles.tr,
                  ...(ann.is_pinned ? styles.trPinned : {}),
                }}
              >
                <td style={styles.td}>
                  <div style={styles.annTitle}>
                    {ann.title}
                  </div>

                  <div style={styles.annPreview}>
                    {ann.content.slice(0, 70)}…
                  </div>
                </td>

                <td style={styles.td}>
                  {ann.is_pinned ? (
                    <span style={styles.pinnedBadge}>
                      📌 مثبت
                    </span>
                  ) : (
                    <span style={styles.regularBadge}>
                      عادي
                    </span>
                  )}
                </td>

                <td
                  style={{
                    ...styles.td,
                    color: '#94a3b8',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {new Date(ann.created_at).toLocaleDateString('ar-MA', {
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

                    <button
                      onClick={() =>
                        handleTogglePin(ann.id, ann.is_pinned)
                      }
                      disabled={pinLoading === ann.id}
                      style={
                        ann.is_pinned
                          ? styles.unpinBtn
                          : styles.pinBtn
                      }
                    >
                      {pinLoading === ann.id
                        ? '…'
                        : ann.is_pinned
                          ? 'إلغاء التثبيت'
                          : 'تثبيت'}
                    </button>

                    <Link
                      to={`/admin/announcements/edit/${ann.id}`}
                      style={styles.editBtn}
                    >
                      تعديل
                    </Link>

                    <button
                      onClick={() =>
                        handleDelete(ann.id, ann.title)
                      }
                      disabled={deleteLoading === ann.id}
                      style={styles.deleteBtn}
                    >
                      {deleteLoading === ann.id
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

  </AdminLayout>
);
}

const styles = {
  toolbar: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: '20px', gap: '12px',
  },
  count: { fontSize: '13px', color: '#64748b', margin: 0 },
  createBtn: {
    padding: '9px 20px', borderRadius: '6px', border: 'none',
    background: colors.primary, color: '#fff', fontSize: '14px',
    fontWeight: '600', textDecoration: 'none',
  },
  errorBox: {
    background: '#fef2f2', border: '1px solid #fca5a5',
    borderRadius: '6px', padding: '12px 16px',
    fontSize: '14px', color: '#dc2626', marginBottom: '16px',
  },
  tableCard: {
    background: '#fff', borderRadius: '8px',
    border: '1px solid #e2e8f0', overflow: 'hidden',
  },
  state: { padding: '48px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  theadRow: { background: '#f8fafc', borderBottom: '1px solid #e2e8f0' },
  th: {
    padding: '12px 16px', textAlign: 'left', fontSize: '11px',
    fontWeight: '700', color: '#64748b', letterSpacing: '0.5px',
  },
  tr: { borderBottom: '1px solid #f1f5f9' },
  trPinned: { background: '#fffdf5' },
  td: { padding: '14px 16px', fontSize: '13px', color: '#334155', verticalAlign: 'middle' },
  annTitle: { fontWeight: '600', color: '#0f172a', fontSize: '13px', marginBottom: '2px' },
  annPreview: { fontSize: '12px', color: '#94a3b8' },
  pinnedBadge: {
    background: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d',
    borderRadius: '999px', padding: '2px 10px', fontSize: '11px', fontWeight: '700',
  },
  regularBadge: {
    background: '#f1f5f9', color: '#64748b', border: '1px solid #e2e8f0',
    borderRadius: '999px', padding: '2px 10px', fontSize: '11px', fontWeight: '600',
  },
  rowActions: { display: 'flex', gap: '6px', justifyContent: 'flex-end', alignItems: 'center' },
  pinBtn: {
    padding: '5px 10px', borderRadius: '4px', border: '1px solid #fcd34d',
    background: '#fffbeb', color: '#92400e', fontSize: '12px', fontWeight: '600', cursor: 'pointer',
  },
  unpinBtn: {
    padding: '5px 10px', borderRadius: '4px', border: '1px solid #e2e8f0',
    background: 'transparent', color: '#64748b', fontSize: '12px', fontWeight: '600', cursor: 'pointer',
  },
  editBtn: {
    padding: '5px 10px', borderRadius: '4px', border: '1px solid #e2e8f0',
    background: 'transparent', color: '#334155', fontSize: '12px',
    fontWeight: '600', textDecoration: 'none',
  },
  deleteBtn: {
    padding: '5px 10px', borderRadius: '4px', border: '1px solid #fca5a5',
    background: '#fef2f2', color: '#dc2626', fontSize: '12px', fontWeight: '600', cursor: 'pointer',
  },
};