import { useEffect, useState }  from 'react';
import AdminLayout              from '../components/AdminLayout';
import { fetchUsers }           from '../api/users';

export default function ManageUsers() {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');
  const [search,  setSearch]  = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await fetchUsers();
      setUsers(data.users);
    } catch (err) {
      setError('Failed to load users. Ensure you are logged in as admin.');
    } finally {
      setLoading(false);
    }
  }

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  const adminCount = users.filter((u) => u.role === 'admin').length;
  const userCount  = users.filter((u) => u.role === 'user').length;

  return (
  <AdminLayout title="إدارة المستخدمين">

    {/* Summary row */}
    <div style={styles.summaryRow}>
      <div style={styles.summaryChip}>
        <span style={styles.summaryDot('#8b5cf6')} />
        {users.length} إجمالي
      </div>

      <div style={styles.summaryChip}>
        <span style={styles.summaryDot('#f59e0b')} />
        {adminCount} مدير
        {adminCount !== 1 ? 'ين' : ''}
      </div>

      <div style={styles.summaryChip}>
        <span style={styles.summaryDot('#10b981')} />
        {userCount} مستخدم
        {userCount !== 1 ? 'ين' : ''}
      </div>

      <div style={{ marginLeft: 'auto' }}>
        <input
          type="text"
          placeholder="ابحث عن مستخدم…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchInput}
        />
      </div>
    </div>

    {error && (
      <div style={styles.errorBox}>{error}</div>
    )}

    <div style={styles.tableCard}>
      {loading ? (
        <div style={styles.state}>
          جاري تحميل المستخدمين…
        </div>
      ) : filtered.length === 0 ? (
        <div style={styles.state}>
          {search
            ? 'لا يوجد مستخدمون مطابقون لبحثك.'
            : 'لم يتم العثور على مستخدمين.'}
        </div>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.theadRow}>
              <th style={styles.th}>#</th>
              <th style={styles.th}>المستخدم</th>
              <th style={styles.th}>البريد الإلكتروني</th>
              <th style={styles.th}>الدور</th>
              <th style={styles.th}>تاريخ الانضمام</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((user, i) => (
              <tr key={user.id} style={styles.tr}>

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
                  <div style={styles.userCell}>
                    <div
                      style={{
                        ...styles.avatar,
                        background:
                          user.role === 'admin'
                            ? '#7c3aed'
                            : '#2563eb',
                      }}
                    >
                      {user.name[0].toUpperCase()}
                    </div>

                    <span style={styles.userName}>
                      {user.name}
                    </span>
                  </div>
                </td>

                <td
                  style={{
                    ...styles.td,
                    color: '#64748b',
                  }}
                >
                  {user.email}
                </td>

                <td style={styles.td}>
                  <span
                    style={
                      user.role === 'admin'
                        ? styles.roleAdmin
                        : styles.roleUser
                    }
                  >
                    {user.role === 'admin'
                      ? 'مدير'
                      : 'مستخدم'}
                  </span>
                </td>

                <td
                  style={{
                    ...styles.td,
                    color: '#94a3b8',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {new Date(user.created_at).toLocaleDateString('ar-MA', {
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
      <p style={styles.footNote}>
        عرض {filtered.length} من أصل {users.length} مستخدم
        {search && ` مطابق لـ "${search}"`}
      </p>
    )}

  </AdminLayout>
);
}

const styles = {
  summaryRow: {
    display: 'flex', alignItems: 'center', gap: '12px',
    marginBottom: '20px', flexWrap: 'wrap',
  },
  summaryChip: {
    display: 'flex', alignItems: 'center', gap: '6px',
    background: '#fff', border: '1px solid #e2e8f0',
    borderRadius: '999px', padding: '5px 14px',
    fontSize: '13px', fontWeight: '500', color: '#334155',
  },
  summaryDot: (color) => ({
    width: '8px', height: '8px', borderRadius: '50%',
    background: color, display: 'inline-block', flexShrink: 0,
  }),
  searchInput: {
    padding: '8px 14px', borderRadius: '6px',
    border: '1px solid #e2e8f0', fontSize: '13px',
    width: '220px', outline: 'none', background: '#fff',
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
  td: { padding: '13px 16px', fontSize: '13px', color: '#334155', verticalAlign: 'middle' },
  userCell: { display: 'flex', alignItems: 'center', gap: '10px' },
  avatar: {
    width: '30px', height: '30px', borderRadius: '50%',
    color: '#fff', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: '12px', fontWeight: '700', flexShrink: 0,
  },
  userName: { fontWeight: '600', color: '#0f172a', fontSize: '13px' },
  roleAdmin: {
    background: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d',
    borderRadius: '999px', padding: '3px 10px', fontSize: '11px', fontWeight: '700',
  },
  roleUser: {
    background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe',
    borderRadius: '999px', padding: '3px 10px', fontSize: '11px', fontWeight: '700',
  },
  footNote: { fontSize: '12px', color: '#94a3b8', marginTop: '10px' },
};