import { useEffect, useState }                      from 'react';
import AdminLayout                                  from '../components/AdminLayout';
import { fetchAllRequests, updateRequestStatus }    from '../api/services';
import { colors, radius }                           from '../styles/shared';

/*
|--------------------------------------------------------------------------
| Status config
|--------------------------------------------------------------------------
*/
const STATUS_CFG = {
  pending:  { bg: '#fefce8', color: '#854d0e', border: '#fde047', label: 'Pending'  },
  approved: { bg: '#f0fdf4', color: '#166534', border: '#86efac', label: 'Approved' },
  rejected: { bg: '#fef2f2', color: '#991b1b', border: '#fca5a5', label: 'Rejected' },
};

function StatusBadge({ status }) {
  const cfg = STATUS_CFG[status] ?? STATUS_CFG.pending;
  return (
    <span style={{
      background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`,
      borderRadius: '999px', padding: '3px 10px',
      fontSize: '11px', fontWeight: '700',
    }}>
      {cfg.label}
    </span>
  );
}

/*
|--------------------------------------------------------------------------
| Inline Status Selector
|--------------------------------------------------------------------------
*/
function StatusSelector({ requestId, currentStatus, onUpdate, updatingId }) {
  const isUpdating = updatingId === requestId;

  return (
  <div style={selector.wrapper}>
    {(['pending', 'approved', 'rejected']).map((status) => {
      const cfg = STATUS_CFG[status];
      const isActive = currentStatus === status;

      return (
        <button
          key={status}
          disabled={isActive || isUpdating}
          onClick={() => onUpdate(requestId, status)}
          style={{
            ...selector.btn,
            background: isActive ? cfg.bg : 'transparent',
            color: isActive ? cfg.color : colors.textMuted,
            border: `1px solid ${
              isActive ? cfg.border : colors.border
            }`,
            fontWeight: isActive ? '700' : '500',
            cursor: isActive ? 'default' : 'pointer',
            opacity: isUpdating ? 0.6 : 1,
          }}
        >
          {isUpdating && !isActive
            ? '…'
            : status === 'pending'
              ? 'قيد الانتظار'
              : status === 'approved'
                ? 'مقبول'
                : 'مرفوض'}
        </button>
      );
    })}
  </div>
);
}

const selector = {
  wrapper: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
  btn: {
    padding: '4px 10px', borderRadius: '999px',
    fontSize: '11px', transition: 'all 0.1s',
  },
};

/*
|--------------------------------------------------------------------------
| Manage Requests Page
|--------------------------------------------------------------------------
*/
export default function ManageRequests() {
  const [requests,    setRequests]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState('');
  const [updatingId,  setUpdatingId]  = useState(null);
  const [filterStatus,setFilterStatus]= useState('all');
  const [search,      setSearch]      = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAllRequests();
      setRequests(data.requests);
    } catch {
      setError('Failed to load requests.');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(id, status) {
    setUpdatingId(id);
    setError('');
    try {
      const data = await updateRequestStatus(id, status);
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? data.service_request : r))
      );
    } catch {
      setError('Failed to update status. Please try again.');
    } finally {
      setUpdatingId(null);
    }
  }

  /* Filter + search */
  const filtered = requests
    .filter((r) => filterStatus === 'all' || r.status === filterStatus)
    .filter((r) => {
      const q = search.toLowerCase();
      return (
        (r.user?.name  ?? '').toLowerCase().includes(q) ||
        (r.service?.title ?? '').toLowerCase().includes(q) ||
        (r.message     ?? '').toLowerCase().includes(q)
      );
    });

  const counts = {
    all:      requests.length,
    pending:  requests.filter((r) => r.status === 'pending').length,
    approved: requests.filter((r) => r.status === 'approved').length,
    rejected: requests.filter((r) => r.status === 'rejected').length,
  };

  return (
  <AdminLayout title="إدارة طلبات الخدمات">

    {/* Toolbar */}
    <div style={styles.toolbar}>

      {/* Filter tabs */}
      <div style={styles.tabs}>
        {(['all', 'pending', 'approved', 'rejected']).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilterStatus(tab)}
            style={{
              ...styles.tab,
              ...(filterStatus === tab ? styles.tabActive : {}),
            }}
          >
            {tab === 'all'
              ? 'الكل'
              : tab === 'pending'
                ? 'قيد الانتظار'
                : tab === 'approved'
                  ? 'مقبول'
                  : 'مرفوض'}

            <span
              style={{
                ...styles.tabCount,
                ...(filterStatus === tab
                  ? styles.tabCountActive
                  : {}),
              }}
            >
              {counts[tab]}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="ابحث بالمستخدم أو الخدمة أو الرسالة…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.searchInput}
      />
    </div>

    {error && (
      <div style={styles.errorBox}>{error}</div>
    )}

    {/* Table */}
    <div style={styles.tableCard}>
      {loading ? (
        <div style={styles.state}>
          جاري تحميل الطلبات…
        </div>
      ) : filtered.length === 0 ? (
        <div style={styles.state}>
          {search || filterStatus !== 'all'
            ? 'لا توجد طلبات مطابقة للفلاتر.'
            : 'لا توجد طلبات خدمات بعد.'}
        </div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>المواطن</th>
              <th style={styles.th}>الخدمة</th>
              <th style={styles.th}>الرسالة</th>
              <th style={styles.th}>التاريخ</th>
              <th style={styles.th}>الحالة</th>

              <th
                style={{
                  ...styles.th,
                  minWidth: '240px',
                }}
              >
                تحديث الحالة
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((req, i) => (
              <tr
                key={req.id}
                style={{
                  ...styles.tr,
                  ...(req.status === 'pending'
                    ? styles.trPending
                    : {}),
                }}
              >
                <td
                  style={{
                    ...styles.td,
                    color: colors.textMuted,
                    width: '36px',
                  }}
                >
                  {i + 1}
                </td>

                {/* Citizen */}
                <td style={styles.td}>
                  <div style={styles.userCell}>
                    <div style={styles.avatar}>
                      {(req.user?.name ?? '?')[0].toUpperCase()}
                    </div>

                    <div>
                      <div style={styles.userName}>
                        {req.user?.name ?? '—'}
                      </div>

                      <div style={styles.userEmail}>
                        {req.user?.email ?? ''}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Service */}
                <td style={styles.td}>
                  <span style={styles.serviceTag}>
                    {req.service?.title ?? '—'}
                  </span>
                </td>

                {/* Message */}
                <td
                  style={{
                    ...styles.td,
                    maxWidth: '220px',
                  }}
                >
                  {req.message ? (
                    <span
                      style={styles.messageText}
                      title={req.message}
                    >
                      {req.message.length > 80
                        ? req.message.slice(0, 80) + '…'
                        : req.message}
                    </span>
                  ) : (
                    <span style={styles.noMessage}>
                      لا توجد رسالة
                    </span>
                  )}
                </td>

                {/* Date */}
                <td
                  style={{
                    ...styles.td,
                    whiteSpace: 'nowrap',
                    color: colors.textMuted,
                  }}
                >
                  {new Date(req.created_at).toLocaleDateString('ar-MA', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>

                {/* Current status */}
                <td style={styles.td}>
                  <StatusBadge status={req.status} />
                </td>

                {/* Status selector */}
                <td style={styles.td}>
                  <StatusSelector
                    requestId={req.id}
                    currentStatus={req.status}
                    onUpdate={handleStatusUpdate}
                    updatingId={updatingId}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>

    {!loading && (
      <p style={styles.summary}>
        عرض {filtered.length} من أصل {requests.length} طلب
      </p>
    )}

  </AdminLayout>
);
}

const styles = {
  toolbar: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: '20px',
    gap: '12px', flexWrap: 'wrap',
  },
  tabs: {
    display: 'flex', gap: '4px',
    background: '#f1f5f9', borderRadius: radius.sm,
    padding: '4px',
  },
  tab: {
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '6px 14px', borderRadius: '4px',
    border: 'none', background: 'transparent',
    fontSize: '13px', fontWeight: '500',
    color: colors.textSecondary, cursor: 'pointer',
  },
  tabActive: {
    background: '#fff', color: colors.textPrimary,
    fontWeight: '700', boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
  },
  tabCount: {
    background: '#e2e8f0', color: colors.textMuted,
    borderRadius: '999px', padding: '1px 7px', fontSize: '11px', fontWeight: '600',
  },
  tabCountActive: { background: colors.primary, color: '#fff' },
  searchInput: {
    padding: '8px 14px', borderRadius: radius.sm,
    border: `1px solid ${colors.border}`, fontSize: '13px',
    width: '260px', outline: 'none', background: '#fff',
  },
  errorBox: {
    background: '#fef2f2', border: '1px solid #fca5a5',
    borderRadius: radius.sm, padding: '12px 16px',
    fontSize: '14px', color: colors.danger, marginBottom: '16px',
  },
  tableCard: {
    background: '#fff', borderRadius: radius.md,
    border: `1px solid ${colors.border}`, overflow: 'auto',
  },
  state: { padding: '48px', textAlign: 'center', color: colors.textMuted, fontSize: '14px' },
  table: { width: '100%', borderCollapse: 'collapse', minWidth: '900px' },
  theadRow: { background: '#f8fafc', borderBottom: `1px solid ${colors.border}` },
  th: {
    padding: '12px 14px', textAlign: 'left', fontSize: '11px',
    fontWeight: '700', color: '#64748b', letterSpacing: '0.5px', whiteSpace: 'nowrap',
  },
  tr: { borderBottom: `1px solid #f1f5f9` },
  trPending: { background: '#fffef5' },
  td: { padding: '14px 14px', fontSize: '13px', color: '#334155', verticalAlign: 'middle' },
  userCell: { display: 'flex', alignItems: 'center', gap: '8px' },
  avatar: {
    width: '30px', height: '30px', borderRadius: '50%',
    background: colors.primary, color: '#fff', fontSize: '12px',
    fontWeight: '700', display: 'flex', alignItems: 'center',
    justifyContent: 'center', flexShrink: 0,
  },
  userName: { fontWeight: '600', color: colors.textPrimary, fontSize: '13px' },
  userEmail: { fontSize: '11px', color: colors.textMuted },
  serviceTag: {
    background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe',
    borderRadius: '999px', padding: '3px 10px',
    fontSize: '11px', fontWeight: '600',
  },
  messageText: { fontSize: '12px', color: colors.textSecondary, lineHeight: '1.45' },
  noMessage: { fontSize: '12px', color: colors.textMuted, fontStyle: 'italic' },
  summary: { fontSize: '12px', color: colors.textMuted, marginTop: '10px' },
};