import { useEffect, useState }    from 'react';
import { Link }                   from 'react-router-dom';
import { fetchMyRequests }        from '../api/services';
import Navbar                     from '../components/Navbar';
import { sharedStyles, colors, radius } from '../styles/shared';

/*
|--------------------------------------------------------------------------
| Status config map
|--------------------------------------------------------------------------
*/
const STATUS_MAP = {
  pending:  {
    label: 'Pending',  icon: '⏳',
    bg: '#fefce8', color: '#854d0e', border: '#fde047',
  },
  approved: {
    label: 'Approved', icon: '✅',
    bg: '#f0fdf4', color: '#166534', border: '#86efac',
  },
  rejected: {
    label: 'Rejected', icon: '❌',
    bg: '#fef2f2', color: '#991b1b', border: '#fca5a5',
  },
};

function StatusBadge({ status }) {
  const cfg = STATUS_MAP[status] ?? STATUS_MAP.pending;
  return (
    <span style={{
      background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`,
      borderRadius: '999px', padding: '4px 12px',
      fontSize: '12px', fontWeight: '700',
    }}>
      {cfg.icon} {cfg.label}
    </span>
  );
}

function RequestCard({ request }) {
  const cfg = STATUS_MAP[request.status] ?? STATUS_MAP.pending;

  return (
    <div style={{
      ...styles.card,
      borderLeft: `4px solid ${cfg.border}`,
    }}>
      <div style={styles.cardHeader}>
        <div>
          <h3 style={styles.serviceTitle}>
            🏛️ {request.service?.title ?? 'Unknown Service'}
          </h3>
          <span style={styles.dateText}>
            Submitted on{' '}
            {new Date(request.created_at).toLocaleDateString('en-GB', {
              day: '2-digit', month: 'long', year: 'numeric',
            })}
          </span>
        </div>
        <StatusBadge status={request.status} />
      </div>

      {request.message && (
        <div style={styles.messageBox}>
          <span style={styles.messageLabel}>Your message</span>
          <p style={styles.messageText}>{request.message}</p>
        </div>
      )}

      {/* Status-specific guidance */}
      {request.status === 'pending' && (
        <p style={styles.guidanceText}>
          Your request is under review. You will be notified once it is processed.
        </p>
      )}
      {request.status === 'approved' && (
        <p style={{ ...styles.guidanceText, color: colors.success }}>
          Your request has been approved. Our team will contact you shortly.
        </p>
      )}
      {request.status === 'rejected' && (
        <p style={{ ...styles.guidanceText, color: colors.danger }}>
          Your request was not approved at this time. Please contact the commune office for more information.
        </p>
      )}
    </div>
  );
}

export default function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchMyRequests();
        setRequests(data.requests);
      } catch (err) {
        setError('Failed to load your requests. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  /* Summary counts */
  const pending  = requests.filter((r) => r.status === 'pending').length;
  const approved = requests.filter((r) => r.status === 'approved').length;
  const rejected = requests.filter((r) => r.status === 'rejected').length;

  return (
  <>
    <Navbar />

    <div style={sharedStyles.pageWrapper}>
      <div style={{ ...sharedStyles.container, maxWidth: '760px' }}>

        {/* Header */}
        <div style={sharedStyles.pageHeader}>
          <h1 style={sharedStyles.pageTitle}>طلباتي للخدمات</h1>

          <Link to="/services" style={styles.servicesLink}>
            ← تصفح الخدمات
          </Link>
        </div>

        {/* Summary pills */}
        {!loading && requests.length > 0 && (
          <div style={styles.summaryRow}>
            {[
              { label: 'قيد الانتظار', count: pending, color: '#854d0e', bg: '#fefce8' },
              { label: 'مقبول', count: approved, color: '#166534', bg: '#f0fdf4' },
              { label: 'مرفوض', count: rejected, color: '#991b1b', bg: '#fef2f2' },
            ].map(({ label, count, color, bg }) => (
              <div
                key={label}
                style={{ ...styles.summaryPill, background: bg, color }}
              >
                <strong>{count}</strong> {label}
              </div>
            ))}
          </div>
        )}

        {/* States */}
        {loading && (
          <div style={sharedStyles.loadingState}>
            جاري تحميل طلباتك…
          </div>
        )}

        {!loading && error && (
          <div style={sharedStyles.errorBox}>{error}</div>
        )}

        {!loading && !error && requests.length === 0 && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📋</div>

            <h3 style={styles.emptyTitle}>لا توجد طلبات بعد</h3>

            <p style={styles.emptyDesc}>
              لم تقم بإرسال أي طلبات خدمات حتى الآن.
            </p>

            <Link to="/services" style={styles.browseBtn}>
              تصفح الخدمات
            </Link>
          </div>
        )}

        {/* List */}
        {!loading && !error && requests.length > 0 && (
          <div style={styles.list}>
            {requests.map((r) => (
              <RequestCard key={r.id} request={r} />
            ))}
          </div>
        )}

      </div>
    </div>
  </>
);
}

const styles = {
  servicesLink: {
    fontSize: '14px', fontWeight: '500',
    color: colors.textSecondary, textDecoration: 'none',
  },
  summaryRow: {
    display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap',
  },
  summaryPill: {
    borderRadius: '999px', padding: '6px 16px',
    fontSize: '13px', fontWeight: '500', border: '1px solid transparent',
  },
  list: { display: 'flex', flexDirection: 'column', gap: '16px' },
  card: {
    background: '#fff', borderRadius: radius.md,
    border: `1px solid ${colors.border}`, padding: '24px',
    display: 'flex', flexDirection: 'column', gap: '12px',
  },
  cardHeader: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap',
  },
  serviceTitle: {
    fontSize: '16px', fontWeight: '700',
    color: colors.textPrimary, margin: '0 0 4px',
  },
  dateText: { fontSize: '12px', color: colors.textMuted },
  messageBox: {
    background: '#f8fafc', border: `1px solid ${colors.border}`,
    borderRadius: radius.sm, padding: '12px 14px',
  },
  messageLabel: {
    display: 'block', fontSize: '11px', fontWeight: '700',
    color: colors.textMuted, marginBottom: '4px', letterSpacing: '0.4px',
  },
  messageText: {
    fontSize: '13px', color: colors.textSecondary,
    margin: 0, lineHeight: '1.5',
  },
  guidanceText: {
    fontSize: '12px', color: colors.textMuted,
    margin: 0, fontStyle: 'italic',
  },
  emptyState: {
    textAlign: 'center', padding: '60px 20px',
    background: '#fff', borderRadius: radius.md,
    border: `1px solid ${colors.border}`,
  },
  emptyIcon: { fontSize: '48px', marginBottom: '16px' },
  emptyTitle: {
    fontSize: '18px', fontWeight: '700',
    color: colors.textPrimary, margin: '0 0 8px',
  },
  emptyDesc: {
    fontSize: '14px', color: colors.textSecondary,
    margin: '0 0 24px',
  },
  browseBtn: {
    display: 'inline-block', padding: '10px 24px',
    borderRadius: radius.sm, background: colors.primary,
    color: '#fff', fontWeight: '600', fontSize: '14px',
    textDecoration: 'none',
  },
};