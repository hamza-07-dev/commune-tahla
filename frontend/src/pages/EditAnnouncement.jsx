import { useEffect, useState }            from 'react';
import { useParams, useNavigate, Link }   from 'react-router-dom';
import { fetchAnnouncement, updateAnnouncement } from '../api/announcements';
import Navbar                             from '../components/Navbar';
import { sharedStyles, colors }           from '../styles/shared';

export default function EditAnnouncement() {
  const { id }   = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title:     '',
    content:   '',
    is_pinned: false,
  });

  const [errors,      setErrors]      = useState({});
  const [loading,     setLoading]     = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [pageError,   setPageError]   = useState('');
  const [success,     setSuccess]     = useState('');

  useEffect(() => {
    async function load() {
      setPageLoading(true);
      setPageError('');
      try {
        const data = await fetchAnnouncement(id);
        const a    = data.announcement;
        setForm({
          title:     a.title,
          content:   a.content,
          is_pinned: a.is_pinned,
        });
      } catch (err) {
        console.error('Load failed:', err);
        setPageError('Failed to load announcement. It may have been deleted.');
      } finally {
        setPageLoading(false);
      }
    }
    load();
  }, [id]);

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
      const data = await updateAnnouncement(id, form);
      setSuccess('Announcement updated successfully!');
      console.log('Updated:', data.announcement);
      setTimeout(() => navigate(`/announcements/${id}`), 1200);
    } catch (err) {
      console.error('Update failed:', err);
      if (err.errors) {
        setErrors(err.errors);
      } else {
        setErrors({ general: err.message || 'Failed to update announcement.' });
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
          <h1 style={sharedStyles.pageTitle}>تعديل الإعلان</h1>

          <Link to={`/announcements/${id}`} style={styles.cancelLink}>
            ← رجوع
          </Link>
        </div>

        {pageLoading && (
          <div style={sharedStyles.loadingState}>جاري التحميل…</div>
        )}

        {!pageLoading && pageError && (
          <div style={sharedStyles.errorBox}>{pageError}</div>
        )}

        {!pageLoading && !pageError && (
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
                  style={{
                    ...sharedStyles.input,
                    ...(errors.title ? styles.inputError : {}),
                  }}
                  required
                />

                {errors.title && (
                  <span style={styles.fieldError}>
                    {errors.title[0]}
                  </span>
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
                  style={{
                    ...sharedStyles.textarea,
                    ...(errors.content ? styles.inputError : {}),
                  }}
                  required
                />

                {errors.content && (
                  <span style={styles.fieldError}>
                    {errors.content[0]}
                  </span>
                )}

                <span style={styles.charCount}>
                  {form.content.length} حرف
                </span>
              </div>

              {/* In EditAnnouncement.jsx — after the content textarea */}
              <ImageUpload
                value={imageFile}
                onChange={setImageFile}
                existingUrl={existingImageUrl}
                label="Announcement Image"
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
                      {' '}— الإعلانات المثبتة تظهر في أعلى القائمة
                    </span>
                  </span>
                </label>
              </div>

              {/* Actions */}
              <div style={styles.formActions}>
                <button
                  type="submit"
                  style={sharedStyles.btnPrimary}
                  disabled={loading}
                >
                  {loading ? 'جاري الحفظ…' : 'حفظ التعديلات'}
                </button>

                <Link to={`/announcements/${id}`} style={styles.cancelBtn}>
                  إلغاء
                </Link>
              </div>

            </form>
          </div>
        )}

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