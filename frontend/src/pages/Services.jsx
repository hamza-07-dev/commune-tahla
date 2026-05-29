import { useEffect, useState }          from 'react';
import { useNavigate }                  from 'react-router-dom';
import { fetchServices, submitRequest } from '../api/services';
import { useAuth }                      from '../context/AuthContext';
import Navbar                           from '../components/Navbar';
import { sharedStyles, colors, radius } from '../styles/shared';

/*
|--------------------------------------------------------------------------
| Status badge helper
|--------------------------------------------------------------------------
*/
function StatusBadge({ status }) {
  const map = {
    pending:  { bg: '#fefce8', color: '#854d0e', border: '#fde047' },
    approved: { bg: '#f0fdf4', color: '#166534', border: '#86efac' },
    rejected: { bg: '#fef2f2', color: '#991b1b', border: '#fca5a5' },
  };
  const s = map[status] ?? map.pending;
  return (
    <span style={{
      background: s.bg, color: s.color,
      border: `1px solid ${s.border}`,
      borderRadius: '999px', padding: '3px 12px',
      fontSize: '11px', fontWeight: '700', letterSpacing: '0.3px',
    }}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

/*
|--------------------------------------------------------------------------
| Request Modal
|--------------------------------------------------------------------------
*/
function RequestModal({ service, onClose, onSubmitted }) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await submitRequest({
        service_id: service.id,
        message:    message.trim() || null,
      });
      onSubmitted(data.service_request);
    } catch (err) {
      setError(err.message || 'Failed to submit request.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={modal.overlay} onClick={onClose}>
      <div style={modal.box} onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div style={modal.header}>
          <h3 style={modal.title}>Request: {service.title}</h3>
          <button onClick={onClose} style={modal.closeBtn}>✕</button>
        </div>

        <p style={modal.desc}>{service.description}</p>

        {error && <div style={modal.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={modal.form}>
          <label style={sharedStyles.label} htmlFor="req-message">
            Message <span style={modal.optional}>(optional)</span>
          </label>
          <textarea
            id="req-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your issue or request in detail…"
            style={{ ...sharedStyles.textarea, minHeight: '120px' }}
          />
          <span style={modal.charCount}>{message.length} / 1000</span>

          <div style={modal.actions}>
            <button
              type="submit"
              style={sharedStyles.btnPrimary}
              disabled={loading}
            >
              {loading ? 'Submitting…' : 'Submit Request'}
            </button>
            <button type="button" onClick={onClose} style={sharedStyles.btnGhost}>
              Cancel
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

const modal = {
  overlay: {
    position:       'fixed', inset: 0,
    background:     'rgba(0,0,0,0.45)',
    display:        'flex', alignItems: 'center', justifyContent: 'center',
    zIndex:         1000, padding: '20px',
  },
  box: {
    background: '#fff', borderRadius: radius.lg,
    width: '100%', maxWidth: '520px',
    padding: '32px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  },
  header: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', marginBottom: '10px',
  },
  title: {
    fontSize: '17px', fontWeight: '700',
    color: colors.textPrimary, margin: 0, flex: 1,
  },
  closeBtn: {
    background: 'transparent', border: 'none',
    fontSize: '18px', cursor: 'pointer', color: colors.textMuted,
    padding: '0 0 0 12px',
  },
  desc: {
    fontSize: '13px', color: colors.textSecondary,
    marginBottom: '20px', lineHeight: '1.5',
  },
  errorBox: {
    background: '#fef2f2', border: '1px solid #fca5a5',
    borderRadius: radius.sm, padding: '10px 14px',
    fontSize: '13px', color: colors.danger, marginBottom: '14px',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '8px' },
  optional: { color: colors.textMuted, fontSize: '12px', fontWeight: '400' },
  charCount: { fontSize: '11px', color: colors.textMuted, textAlign: 'right' },
  actions: { display: 'flex', gap: '10px', marginTop: '8px' },
};

/*
|--------------------------------------------------------------------------
| Service Card
|--------------------------------------------------------------------------
*/
function ServiceCard({ service, isAuthenticated, onRequest, submittedIds }) {
  const alreadySubmitted = submittedIds.has(service.id);

  return (
    <div style={card.wrapper}>
      <div style={card.iconBox}>
        <span style={card.icon}>🏛️</span>
      </div>

      <div style={card.body}>
        <h3 style={card.title}>{service.title}</h3>
        <p style={card.desc}>{service.description}</p>
        {service.service_requests_count > 0 && (
          <span style={card.countTag}>
            {service.service_requests_count} requests submitted
          </span>
        )}
      </div>

      <div style={card.footer}>
        {isAuthenticated ? (
          alreadySubmitted ? (
            <span style={card.submittedTag}>✓ Request submitted</span>
          ) : (
            <button
              onClick={() => onRequest(service)}
              style={card.requestBtn}
            >
              Request Service →
            </button>
          )
        ) : (
          <span style={card.loginHint}>Login to request this service</span>
        )}
      </div>
    </div>
  );
}

const card = {
  wrapper: {
    background: '#fff', borderRadius: radius.md,
    border: `1px solid ${colors.border}`,
    padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px',
  },
  iconBox: {
    width: '44px', height: '44px', borderRadius: radius.sm,
    background: '#eff6ff', display: 'flex',
    alignItems: 'center', justifyContent: 'center',
  },
  icon: { fontSize: '22px' },
  body: { flex: 1 },
  title: {
    fontSize: '16px', fontWeight: '700',
    color: colors.textPrimary, margin: '0 0 6px',
  },
  desc: {
    fontSize: '13px', color: colors.textSecondary,
    margin: '0 0 8px', lineHeight: '1.55',
  },
  countTag: {
    fontSize: '11px', color: colors.textMuted,
    background: '#f8fafc', border: `1px solid ${colors.border}`,
    borderRadius: '999px', padding: '2px 10px',
  },
  footer: { marginTop: '4px' },
  requestBtn: {
    padding: '9px 18px', borderRadius: radius.sm,
    border: 'none', background: colors.primary,
    color: '#fff', fontSize: '13px', fontWeight: '600', cursor: 'pointer',
  },
  submittedTag: {
    fontSize: '13px', color: colors.success, fontWeight: '600',
  },
  loginHint: {
    fontSize: '12px', color: colors.textMuted, fontStyle: 'italic',
  },
};

/*
|--------------------------------------------------------------------------
| Services Page
|--------------------------------------------------------------------------
*/
export default function Services() {
  const navigate                      = useNavigate();
  const { isAuthenticated, user }     = useAuth();
  const isAdmin                       = isAuthenticated && user?.role === 'admin';

  const [services,     setServices]     = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState('');
  const [activeModal,  setActiveModal]  = useState(null); // service object
  const [submittedIds, setSubmittedIds] = useState(new Set());
  const [successMsg,   setSuccessMsg]   = useState('');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchServices();
      setServices(data.services);
    } catch {
      setError('Failed to load services. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleRequestClick(service) {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setActiveModal(service);
  }

  function handleSubmitted(serviceRequest) {
    setActiveModal(null);
    setSubmittedIds((prev) => new Set([...prev, serviceRequest.service_id]));
    setSuccessMsg(`Your request for "${serviceRequest.service.title}" was submitted!`);
    setTimeout(() => setSuccessMsg(''), 5000);
  }

  return (
  <>
    <Navbar />

    {/* Request modal */}
    {activeModal && (
      <RequestModal
        service={activeModal}
        onClose={() => setActiveModal(null)}
        onSubmitted={handleSubmitted}
      />
    )}

    <div style={sharedStyles.pageWrapper}>
      <div style={sharedStyles.container}>

        {/* Header */}
        <div style={sharedStyles.pageHeader}>
          <div>
            <h1 style={sharedStyles.pageTitle}>خدمات الجماعة</h1>

            <p style={styles.subtitle}>
              تصفح الخدمات المتاحة وقم بإرسال طلب إذا كنت بحاجة إلى المساعدة.
            </p>
          </div>

          {isAuthenticated && (
            <button
              onClick={() => navigate('/my-requests')}
              style={styles.myRequestsBtn}
            >
              📋 طلباتي
            </button>
          )}
        </div>

        {/* Success flash */}
        {successMsg && (
          <div style={sharedStyles.successBox}>{successMsg}</div>
        )}

        {/* States */}
        {loading && (
          <div style={sharedStyles.loadingState}>
            جاري تحميل الخدمات…
          </div>
        )}

        {!loading && error && (
          <div style={sharedStyles.errorBox}>{error}</div>
        )}

        {!loading && !error && services.length === 0 && (
          <div style={sharedStyles.emptyState}>
            لا توجد خدمات متاحة حالياً.
            {isAdmin && ' قم بإنشاء بعض الخدمات من لوحة الإدارة.'}
          </div>
        )}

        {/* Grid */}
        {!loading && !error && services.length > 0 && (
          <div style={styles.grid}>
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                isAuthenticated={isAuthenticated}
                onRequest={handleRequestClick}
                submittedIds={submittedIds}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  </>
);
}

const styles = {
  subtitle: {
    fontSize: '14px', color: colors.textSecondary,
    margin: '4px 0 0',
  },
  myRequestsBtn: {
    padding: '9px 18px', borderRadius: radius.sm,
    border: `1px solid ${colors.border}`, background: '#fff',
    color: colors.textSecondary, fontSize: '13px',
    fontWeight: '600', cursor: 'pointer', whiteSpace: 'nowrap',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
  },
};