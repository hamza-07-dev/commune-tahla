import { useEffect, useState }         from 'react';
import { useNavigate, Link }           from 'react-router-dom';
import { createArticle, fetchCategories } from '../api/articles';
import { useToast }                    from '../context/ToastContext';
import Navbar                          from '../components/Navbar';
import Footer                          from '../components/Footer';
import ImageUpload                     from '../components/ImageUpload';
import { sharedStyles, colors }        from '../styles/shared';

export default function CreateArticle() {
  const navigate     = useNavigate();
  const { toast }    = useToast();

  const [form, setForm] = useState({
    title:       '',
    content:     '',
    category_id: '',
  });
  const [imageFile,  setImageFile]  = useState(null);
  const [categories, setCategories] = useState([]);
  const [errors,     setErrors]     = useState({});
  const [loading,    setLoading]    = useState(false);
  const [catLoading, setCatLoading] = useState(true);

  useEffect(() => {
    fetchCategories()
      .then((d) => setCategories(d.categories))
      .finally(() => setCatLoading(false));
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await createArticle({
        title:       form.title,
        content:     form.content,
        category_id: Number(form.category_id),
        image:       imageFile,          // File object or null
      });

      toast.success('Article published successfully!');
      navigate('/articles');
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors);
      } else {
        toast.error(err.message || 'Failed to create article.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <div className="container-narrow">

          <div className="page-header">
            <h1 className="page-title">New Article</h1>
            <Link to="/articles" className="btn btn-ghost btn-sm">← Cancel</Link>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Title */}
              <div className="form-group">
                <label className="form-label" htmlFor="title">
                  Title <span className="required">*</span>
                </label>
                <input
                  id="title" name="title" type="text"
                  className={`form-control${errors.title ? ' has-error' : ''}`}
                  value={form.title} onChange={handleChange}
                  placeholder="Enter article title" required
                />
                {errors.title && <span className="form-error">{errors.title[0]}</span>}
              </div>

              {/* Category */}
              <div className="form-group">
                <label className="form-label" htmlFor="category_id">
                  Category <span className="required">*</span>
                </label>
                <select
                  id="category_id" name="category_id"
                  className={`form-control${errors.category_id ? ' has-error' : ''}`}
                  value={form.category_id} onChange={handleChange}
                  required disabled={catLoading}
                >
                  <option value="">{catLoading ? 'Loading…' : '— Select a category —'}</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                {errors.category_id && <span className="form-error">{errors.category_id[0]}</span>}
              </div>

              {/* Content */}
              <div className="form-group">
                <label className="form-label" htmlFor="content">
                  Content <span className="required">*</span>
                </label>
                <textarea
                  id="content" name="content"
                  className={`form-control${errors.content ? ' has-error' : ''}`}
                  value={form.content} onChange={handleChange}
                  placeholder="Write your article content here…"
                  required
                />
                {errors.content && <span className="form-error">{errors.content[0]}</span>}
                <span className="form-hint">{form.content.length} characters</span>
              </div>

              {/* Image upload */}
              <ImageUpload
                value={imageFile}
                onChange={setImageFile}
                label="Cover Image (optional)"
              />
              {errors.image && <span className="form-error">{errors.image[0]}</span>}

              {/* Actions */}
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <><span className="spinner spinner-sm" /> Publishing…</> : 'Publish Article'}
                </button>
                <Link to="/articles" className="btn btn-ghost">Cancel</Link>
              </div>

            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}