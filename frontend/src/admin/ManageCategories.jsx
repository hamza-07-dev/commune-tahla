import { useEffect, useState }              from 'react';
import AdminLayout                          from '../components/AdminLayout';
import { fetchCategories, createCategory }  from '../api/articles';
import { colors }                           from '../styles/shared';

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState('');
  const [newName,    setNewName]    = useState('');
  const [creating,   setCreating]   = useState(false);
  const [formError,  setFormError]  = useState('');
  const [success,    setSuccess]    = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchCategories();
      setCategories(data.categories);
    } catch {
      setError('Failed to load categories.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!newName.trim()) return;

    setCreating(true);
    setFormError('');
    setSuccess('');

    try {
      const data = await createCategory({ name: newName.trim() });
      setCategories((prev) => [...prev, data.category]);
      setNewName('');
      setSuccess(`Category "${data.category.name}" created.`);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      if (err.errors?.name) {
        setFormError(err.errors.name[0]);
      } else {
        setFormError(err.message || 'Failed to create category.');
      }
    } finally {
      setCreating(false);
    }
  }

  return (
  <AdminLayout title="إدارة الفئات">

    {/* Create form */}
    <div style={styles.formCard}>
      <h3 style={styles.formTitle}>إضافة فئة جديدة</h3>

      {formError && (
        <div style={styles.errorBox}>{formError}</div>
      )}

      {success && (
        <div style={styles.successBox}>{success}</div>
      )}

      <form onSubmit={handleCreate} style={styles.form}>
        <input
          type="text"
          value={newName}
          onChange={(e) => {
            setNewName(e.target.value);
            setFormError('');
          }}
          placeholder="اسم الفئة (مثال: الأنشطة المجتمعية)"
          style={styles.nameInput}
          required
          maxLength={255}
        />

        <button
          type="submit"
          disabled={creating || !newName.trim()}
          style={styles.createBtn}
        >
          {creating ? 'جاري الإنشاء…' : '+ إنشاء فئة'}
        </button>
      </form>
    </div>

    {/* List */}
    {error && (
      <div style={styles.errorBox}>{error}</div>
    )}

    <div style={styles.tableCard}>
      {loading ? (
        <div style={styles.state}>
          جاري تحميل الفئات…
        </div>
      ) : categories.length === 0 ? (
        <div style={styles.state}>
          لا توجد فئات بعد. قم بإنشاء واحدة أعلاه.
        </div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>الاسم</th>
              <th style={styles.th}>المقالات</th>
              <th style={styles.th}>تاريخ الإنشاء</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((cat, i) => (
              <tr key={cat.id} style={styles.tr}>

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
                  <span style={styles.catName}>
                    {cat.name}
                  </span>
                </td>

                <td style={styles.td}>
                  <span style={styles.countBadge}>
                    {cat.articles_count ?? 0}
                  </span>
                </td>

                <td
                  style={{
                    ...styles.td,
                    color: '#94a3b8',
                  }}
                >
                  {new Date(cat.created_at).toLocaleDateString('ar-MA', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>

    {!loading && (
      <p style={styles.summary}>
        إجمالي الفئات: {categories.length}
      </p>
    )}

  </AdminLayout>
);
}

const styles = {
  formCard: {
    background: '#fff', borderRadius: '8px',
    border: '1px solid #e2e8f0', padding: '24px', marginBottom: '24px',
  },
  formTitle: {
    fontSize: '15px', fontWeight: '700', color: '#0f172a',
    margin: '0 0 16px',
  },
  form: { display: 'flex', gap: '10px', alignItems: 'flex-start', flexWrap: 'wrap' },
  nameInput: {
    flex: 1, minWidth: '220px', padding: '9px 14px',
    borderRadius: '6px', border: '1px solid #e2e8f0',
    fontSize: '14px', outline: 'none',
  },
  createBtn: {
    padding: '9px 20px', borderRadius: '6px', border: 'none',
    background: colors.primary, color: '#fff', fontSize: '14px',
    fontWeight: '600', cursor: 'pointer', whiteSpace: 'nowrap',
  },
  errorBox: {
    background: '#fef2f2', border: '1px solid #fca5a5',
    borderRadius: '6px', padding: '10px 14px',
    fontSize: '13px', color: '#dc2626', marginBottom: '12px',
  },
  successBox: {
    background: '#f0fdf4', border: '1px solid #86efac',
    borderRadius: '6px', padding: '10px 14px',
    fontSize: '13px', color: '#16a34a', marginBottom: '12px',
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
  td: { padding: '14px 16px', fontSize: '13px', color: '#334155', verticalAlign: 'middle' },
  catName: { fontWeight: '600', color: '#0f172a', fontSize: '14px' },
  countBadge: {
    background: '#f1f5f9', color: '#475569', borderRadius: '999px',
    padding: '2px 10px', fontSize: '12px', fontWeight: '600', border: '1px solid #e2e8f0',
  },
  summary: { fontSize: '12px', color: '#94a3b8', marginTop: '10px' },
};