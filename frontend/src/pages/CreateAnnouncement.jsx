import { useState }              from 'react';
import { useNavigate, Link }     from 'react-router-dom';
import { createAnnouncement }    from '../api/announcements';
import Navbar                    from '../components/Navbar';
import { sharedStyles, colors }  from '../styles/shared';
import ImageUpload from '../components/ImageUpload';

export default function CreateAnnouncement() {
  const navigate = useNavigate();
  const [imageFile, setImageFile] = useState(null);

  const [form, setForm] = useState({
    title:     '',
    content:   '',
    is_pinned: false,
  });

  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    setErrors({ ...errors, [name]: '' });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    setSuccess('');

    try {
      const data = await createAnnouncement(form);
      setSuccess('Announcement published successfully!');
      console.log('Created:', data.announcement);
      setTimeout(() => navigate('/announcements'), 1200);
    } catch (err) {
      console.error('Create failed:', err);
      if (err.errors) {
        setErrors(err.errors);
      } else {
        setErrors({ general: err.message || 'Failed to create announcement.' });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
  <>
    <Navbar />

    <div style={sharedStyles.pageWrapper}>
      <div style={{ ...sharedStyles.container, maxWidth: '640px' }}>

        <div style={sharedStyles.pageHeader}>
          <h1 style={sharedStyles.pageTitle}>إعلان جديد</h1>

          <Link to="/announcements" style={styles.cancelLink}>
            ← إلغاء
          </Link>
        </div>

        <div style={sharedStyles.card}>

          {errors.general && (
            <div style={sharedStyles.errorBox}>{errors.general}</div>
          )}

          {success && (
            <div style={sharedStyles.successBox}>{success}</div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>

            {/* Title */}
            <div style={styles.field}>
              <label style={sharedStyles.label} htmlFor="title">
                العنوان <span style={styles.required}>*</span>
              </label>

              <input
                id="title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                placeholder="أدخل عنوان الإعلان"
                style={{
                  ...sharedStyles.input,
                  ...(errors.title ? styles.inputError : {}),
                }}
                required
              />

              {errors.title && (
                <span style={styles.fieldError}>{errors.title[0]}</span>
              )}
            </div>

            {/* Content */}
            <div style={styles.field}>
              <label style={sharedStyles.label} htmlFor="content">
                المحتوى <span style={styles.required}>*</span>
              </label>

              <textarea
                id="content"
                name="content"
                value={form.content}
                onChange={handleChange}
                placeholder="اكتب إعلانك هنا…"
                style={{
                  ...sharedStyles.textarea,
                  ...(errors.content ? styles.inputError : {}),
                }}
                required
              />

              {errors.content && (
                <span style={styles.fieldError}>{errors.content[0]}</span>
              )}

              <span style={styles.charCount}>
                {form.content.length} حرف
              </span>
            </div>

            {/* In CreateAnnouncement.jsx — after the content textarea */}
            <ImageUpload
              value={imageFile}
              onChange={setImageFile}
              label="Announcement Image (optional)"
            />
            {errors.image && <span className="form-error">{errors.image[0]}</span>}

            {/* Pin toggle */}
            <div style={styles.checkboxField}>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="is_pinned"
                  checked={form.is_pinned}
                  onChange={handleChange}
                  style={styles.checkbox}
                />

                <span>
                  <strong>📌 تثبيت هذا الإعلان</strong>

                  <span style={styles.checkboxHint}>
                    {' '}— الإعلانات المثبتة تظهر دائماً في الأعلى
                  </span>
                </span>
              </label>

              {/* Live preview of pin state */}
              {form.is_pinned && (
                <div style={styles.pinPreview}>
                  سيتم عرض هذا الإعلان مثبتاً في أعلى القائمة.
                </div>
              )}
            </div>

            {/* Actions */}
            <div style={styles.formActions}>
              <button
                type="submit"
                style={sharedStyles.btnPrimary}
                disabled={loading}
              >
                {loading ? 'جاري النشر…' : 'نشر الإعلان'}
              </button>

              <Link to="/announcements" style={styles.cancelBtn}>
                إلغاء
              </Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  </>
);
}

const styles = {
  form: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '20px',
  },
  field: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '6px',
  },
  required: {
    color: colors.danger,
  },
  inputError: {
    borderColor: colors.danger,
  },
  fieldError: {
    fontSize: '12px',
    color:    colors.danger,
  },
  charCount: {
    fontSize: '12px',
    color:    colors.textMuted,
  },
  checkboxField: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '8px',
    padding:       '16px',
    background:    '#f8fafc',
    borderRadius:  '6px',
    border:        `1px solid ${colors.border}`,
  },
  checkboxLabel: {
    display:    'flex',
    alignItems: 'flex-start',
    gap:        '10px',
    cursor:     'pointer',
    fontSize:   '14px',
    color:      colors.textPrimary,
  },
  checkbox: {
    marginTop:  '2px',
    width:      '16px',
    height:     '16px',
    cursor:     'pointer',
    flexShrink: 0,
  },
  checkboxHint: {
    color:    colors.textSecondary,
    fontSize: '13px',
  },
  pinPreview: {
    background:   '#fffbeb',
    border:       '1px solid #fcd34d',
    borderRadius: '4px',
    padding:      '8px 12px',
    fontSize:     '12px',
    color:        '#92400e',
  },
  formActions: {
    display:    'flex',
    alignItems: 'center',
    gap:        '14px',
    marginTop:  '8px',
  },
  cancelBtn: {
    fontSize:       '14px',
    color:          colors.textSecondary,
    textDecoration: 'none',
    fontWeight:     '500',
  },
  cancelLink: {
    fontSize:       '14px',
    color:          colors.textSecondary,
    textDecoration: 'none',
    fontWeight:     '500',
  },
};