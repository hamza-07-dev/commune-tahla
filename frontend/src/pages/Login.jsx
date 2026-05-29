import { useState }             from 'react';
import { useNavigate, Link }    from 'react-router-dom';
import { loginUser }            from '../api/auth';
import { useAuth }              from '../context/AuthContext';
import { useToast }             from '../context/ToastContext';
import Button                   from '../components/ui/Button';

export default function Login() {
  const navigate     = useNavigate();
  const { saveAuth } = useAuth();
  const { toast }    = useToast();

  const [form,    setForm]    = useState({ email: '', password: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await loginUser(form);
      saveAuth(data.user, data.token);
      toast.success(`Welcome back, ${data.user.name}!`);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
  <div style={styles.page}>
    <div
      style={styles.card}
      className="animate-scale-in auth-card"
    >

      {/* Logo mark */}
      <div style={styles.logoArea}>
        <div style={styles.logo}>🏘</div>

        <h1 style={styles.heading}>
          مرحباً بعودتك
        </h1>

        <p style={styles.sub}>
          سجّل الدخول إلى حسابك في Commune Tahla
        </p>
      </div>

      {/* Error alert */}
      {error && (
        <div
          className="alert alert-error animate-slide-up"
          style={{ marginBottom: '20px' }}
        >
          <span className="alert-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label
            className="form-label"
            htmlFor="email"
          >
            البريد الإلكتروني
          </label>

          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="form-group">
          <label
            className="form-label"
            htmlFor="password"
          >
            كلمة المرور
          </label>

          <input
            id="password"
            name="password"
            type="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            placeholder="كلمة المرور الخاصة بك"
            autoComplete="current-password"
            required
          />
        </div>

        <Button
          type="submit"
          full
          loading={loading}
          size="lg"
          style={{ marginTop: '8px' }}
        >
          تسجيل الدخول
        </Button>

      </form>

      <p style={styles.footer}>
        ليس لديك حساب؟{' '}

        <Link
          to="/register"
          style={styles.link}
        >
          أنشئ حساباً مجانياً
        </Link>
      </p>

    </div>
  </div>
);
}

const styles = {
  page: {
    minHeight:      '100vh',
    background:     'linear-gradient(135deg, var(--color-dark-bg) 0%, #1e3a5f 100%)',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    padding:        '20px',
  },
  card: {
    background:   'var(--color-surface)',
    borderRadius: 'var(--radius-lg)',
    padding:      '40px',
    width:        '100%',
    maxWidth:     '440px',
    boxShadow:    'var(--shadow-xl)',
  },
  logoArea: {
    textAlign:    'center',
    marginBottom: '32px',
  },
  logo: {
    fontSize:     '40px',
    marginBottom: '12px',
    lineHeight:   1,
  },
  heading: {
    fontSize:     'var(--text-2xl)',
    fontWeight:   'var(--weight-black)',
    color:        'var(--color-text-primary)',
    margin:       '0 0 6px',
  },
  sub: {
    fontSize: 'var(--text-sm)',
    color:    'var(--color-text-muted)',
    margin:   0,
  },
  footer: {
    textAlign:  'center',
    marginTop:  '24px',
    fontSize:   'var(--text-sm)',
    color:      'var(--color-text-muted)',
  },
  link: {
    color:      'var(--color-primary)',
    fontWeight: 'var(--weight-semi)',
  },
};