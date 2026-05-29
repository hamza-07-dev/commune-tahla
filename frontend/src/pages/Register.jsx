import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate    = useNavigate();
  const { saveAuth } = useAuth();

  const [form, setForm] = useState({
    name:     '',
    email:    '',
    password: '',
  });

  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // clear field error on change
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const data = await registerUser(form);

      console.log('Register success:', data);

      saveAuth(data.user, data.token);
      navigate('/');

    } catch (err) {
      console.error('Register failed:', err);

      // Laravel returns validation errors under err.errors
      if (err.errors) {
        setErrors(err.errors);
      } else {
        setErrors({ general: err.message || 'فشل إنشاء الحساب. يرجى المحاولة مرة أخرى.' });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>إنشاء حساب</h2>

        {errors.general && <p style={styles.errorGeneral}>{errors.general}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>

          {/* Name */}
          <div style={styles.field}>
            <label style={styles.label}>الاسم</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="الاسم الكامل"
              style={styles.input}
              required
            />
            {errors.name && <span style={styles.errorField}>{errors.name[0]}</span>}
          </div>

          {/* Email */}
          <div style={styles.field}>
            <label style={styles.label}>البريد الإلكتروني</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
              style={styles.input}
              required
            />
            {errors.email && <span style={styles.errorField}>{errors.email[0]}</span>}
          </div>

          {/* Password */}
          <div style={styles.field}>
            <label style={styles.label}>كلمة المرور</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="6 أحرف على الأقل"
              style={styles.input}
              required
            />
            {errors.password && <span style={styles.errorField}>{errors.password[0]}</span>}
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'جاري إنشاء الحساب...' : 'إنشاء حساب'}
          </button>

        </form>

        <p style={styles.link}>
          لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| Inline Styles (minimal, no framework)
|--------------------------------------------------------------------------
*/
const styles = {
  container: {
    display:        'flex',
    justifyContent: 'center',
    alignItems:     'center',
    minHeight:      '100vh',
    background:     '#f4f4f4',
  },
  card: {
    background:   '#fff',
    padding:      '40px',
    borderRadius: '8px',
    boxShadow:    '0 2px 10px rgba(0,0,0,0.1)',
    width:        '100%',
    maxWidth:     '420px',
  },
  title: {
    marginBottom: '24px',
    textAlign:    'center',
    fontSize:     '22px',
    fontWeight:   '600',
    color:        '#222',
  },
  form: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '16px',
  },
  field: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '6px',
  },
  label: {
    fontSize:   '14px',
    fontWeight: '500',
    color:      '#444',
  },
  input: {
    padding:      '10px 12px',
    borderRadius: '6px',
    border:       '1px solid #ccc',
    fontSize:     '14px',
    outline:      'none',
  },
  button: {
    padding:      '12px',
    borderRadius: '6px',
    border:       'none',
    background:   '#2563eb',
    color:        '#fff',
    fontSize:     '15px',
    fontWeight:   '600',
    cursor:       'pointer',
    marginTop:    '8px',
  },
  link: {
    textAlign:  'center',
    marginTop:  '20px',
    fontSize:   '14px',
    color:      '#555',
  },
  errorGeneral: {
    background:   '#fef2f2',
    color:        '#dc2626',
    border:       '1px solid #fca5a5',
    borderRadius: '6px',
    padding:      '10px 14px',
    fontSize:     '14px',
    marginBottom: '12px',
  },
  errorField: {
    color:    '#dc2626',
    fontSize: '12px',
  },
};
