import { useEffect, useState }                   from 'react';
import { useParams, useNavigate, Link }          from 'react-router-dom';
import { fetchArticle, updateArticle, fetchCategories } from '../api/articles';
import { useToast }                              from '../context/ToastContext';
import Navbar                                    from '../components/Navbar';
import Footer                                    from '../components/Footer';
import ImageUpload                               from '../components/ImageUpload';

export default function EditArticle() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const { toast } = useToast();

  const [form, setForm] = useState({ title: '', content: '', category_id: '' });
  const [existingImageUrl, setExistingImageUrl] = useState(null);
  const [imageFile,        setImageFile]        = useState(null);
  const [categories,       setCategories]       = useState([]);
  const [errors,           setErrors]           = useState({});
  const [loading,          setLoading]          = useState(false);
  const [pageLoading,      setPageLoading]      = useState(true);
  const [pageError,        setPageError]        = useState('');

  useEffect(() => {
    Promise.all([fetchArticle(id), fetchCategories()])
      .then(([articleData, catData]) => {
        const a = articleData.article;
        setForm({
          title:       a.title,
          content:     a.content,
          category_id: String(a.category_id),
        });
        setExistingImageUrl(a.image_url);   // from the accessor
        setCategories(catData.categories);
      })
      .catch(() => setPageError('Failed to load article data.'))
      .finally(() => setPageLoading(false));
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await updateArticle(id, {
        title:       form.title,
        content:     form.content,
        category_id: Number(form.category_id),
        image:       imageFile,   // File if new, null to keep existing
      });

      toast.success('Article updated successfully!');
      navigate(`/articles/${id}`);
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors);
      } else {
        toast.error(err.message || 'Failed to update article.');
      }
    } finally {
      setLoading(false);
    }
  }

  if (pageLoading) {
    return (
      <>
        <Navbar />
        <div className="page-wrapper">
          <div className="container-narrow">
            <div style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
              <span className="spinner spinner-lg" />
            </div>
          </div>
        </div>
      </>
    );
  }

  if (pageError) {
    return (
      <>
        <Navbar />
        <div className="page-wrapper">
          <div className="container-narrow">
            <div className="alert alert-error">{pageError}</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container-narrow">

          <div className="page-header">
            <h1 className="page-title">Edit Article</h1>
            <Link to={`/articles/${id}`} className="btn btn-ghost btn-sm">← Back</Link>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              <div className="form-group">
                <label className="form-label" htmlFor="title">Title <span className="required">*</span></label>
                <input id="title" name="title" type="text"
                  className={`form-control${errors.title ? ' has-error' : ''}`}
                  value={form.title} onChange={handleChange} required />
                {errors.title && <span className="form-error">{errors.title[0]}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="category_id">Category <span className="required">*</span></label>
                <select id="category_id" name="category_id"
                  className={`form-control${errors.category_id ? ' has-error' : ''}`}
                  value={form.category_id} onChange={handleChange} required>
                  <option value="">— Select —</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {errors.category_id && <span className="form-error">{errors.category_id[0]}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="content">Content <span className="required">*</span></label>
                <textarea id="content" name="content"
                  className={`form-control${errors.content ? ' has-error' : ''}`}
                  value={form.content} onChange={handleChange} required />
                {errors.content && <span className="form-error">{errors.content[0]}</span>}
              </div>

              {/* Image upload — shows existing image if any */}
              <ImageUpload
                value={imageFile}
                onChange={setImageFile}
                existingUrl={existingImageUrl}
                label="Cover Image"
              />
              {errors.image && <span className="form-error">{errors.image[0]}</span>}

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <><span className="spinner spinner-sm" /> Saving…</> : 'Save Changes'}
                </button>
                <Link to={`/articles/${id}`} className="btn btn-ghost">Cancel</Link>
              </div>

            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}