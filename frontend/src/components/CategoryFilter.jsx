import { colors, radius } from '../styles/shared';

/*
|--------------------------------------------------------------------------
| CategoryFilter
|--------------------------------------------------------------------------
| Props:
|   categories        — array of category objects
|   selectedCategory  — currently selected category id (or '')
|   setSelectedCategory — state setter
|   articlesCount     — total visible articles (for display)
*/

export default function CategoryFilter({
  categories,
  selectedCategory,
  setSelectedCategory,
  articlesCount,
}) {
  return (
  <div style={styles.wrapper}>

    {/* Filter controls */}
    <div style={styles.controls}>
      <label style={styles.label} htmlFor="category-filter">
        تصفية حسب الفئة
      </label>

      <select
        id="category-filter"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={styles.select}
      >
        <option value="">جميع الفئات</option>

        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
            {cat.articles_count !== undefined
              ? ` (${cat.articles_count})`
              : ''}
          </option>
        ))}
      </select>

      {/* Clear button — only show when a filter is active */}
      {selectedCategory && (
        <button
          onClick={() => setSelectedCategory('')}
          style={styles.clearBtn}
        >
          ✕ مسح
        </button>
      )}
    </div>

    {/* Result count */}
    <p style={styles.count}>
      تم العثور على {articlesCount}{' '}
      {articlesCount === 1 ? 'مقال' : 'مقالات'}
    </p>

  </div>
);
}

const styles = {
  wrapper: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'center',
    background:     '#fff',
    border:         `1px solid ${colors.border}`,
    borderRadius:   radius.md,
    padding:        '14px 20px',
    marginBottom:   '24px',
    flexWrap:       'wrap',
    gap:            '12px',
  },
  controls: {
    display:    'flex',
    alignItems: 'center',
    gap:        '10px',
    flexWrap:   'wrap',
  },
  label: {
    fontSize:   '13px',
    fontWeight: '600',
    color:      colors.textSecondary,
    whiteSpace: 'nowrap',
  },
  select: {
    padding:      '8px 12px',
    borderRadius: radius.sm,
    border:       `1px solid ${colors.border}`,
    fontSize:     '13px',
    color:        colors.textPrimary,
    background:   '#fff',
    cursor:       'pointer',
    minWidth:     '180px',
    outline:      'none',
  },
  clearBtn: {
    padding:      '7px 12px',
    borderRadius: radius.sm,
    border:       `1px solid ${colors.border}`,
    background:   'transparent',
    color:        colors.textSecondary,
    fontSize:     '12px',
    fontWeight:   '600',
    cursor:       'pointer',
  },
  count: {
    fontSize: '13px',
    color:    colors.textMuted,
    margin:   0,
  },
};