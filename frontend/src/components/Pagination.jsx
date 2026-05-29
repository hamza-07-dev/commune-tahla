/*
|--------------------------------------------------------------------------
| Pagination
|--------------------------------------------------------------------------
| Props:
|   page       — current page number
|   lastPage   — total number of pages
|   total      — total record count
|   from       — first item on current page
|   to         — last item on current page
|   onPage     — (page: number) => void — called when user changes page
|   loading    — disables controls during fetch
*/

export default function Pagination({
  page,
  lastPage,
  total,
  from,
  to,
  onPage,
  loading = false,
}) {
  if (lastPage <= 1) return null;

  const isFirst = page <= 1;
  const isLast  = page >= lastPage;

  /* Build visible page numbers: always show first, last, current ± 1 */
  function getPageNumbers() {
    const pages = new Set();
    pages.add(1);
    pages.add(lastPage);
    pages.add(page);
    if (page > 1) pages.add(page - 1);
    if (page < lastPage) pages.add(page + 1);
    return Array.from(pages).sort((a, b) => a - b);
  }

  const pageNumbers = getPageNumbers();

  return (
    <div style={styles.wrapper} role="navigation" aria-label="Pagination">

      {/* Summary */}
      {(from && to && total) ? (
        <span style={styles.summary}>
          Showing {from}–{to} of {total}
        </span>
      ) : (
        <span style={styles.summary}>Page {page} of {lastPage}</span>
      )}

      {/* Controls */}
      <div style={styles.controls}>

        {/* Previous */}
        <button
          onClick={() => onPage(page - 1)}
          disabled={isFirst || loading}
          style={{ ...styles.btn, ...(isFirst || loading ? styles.btnDisabled : {}) }}
          aria-label="Previous page"
        >
          ← Prev
        </button>

        {/* Page number buttons */}
        <div style={styles.pages}>
          {pageNumbers.map((num, i) => {
            const prev = pageNumbers[i - 1];
            const showEllipsis = prev && num - prev > 1;

            return (
              <span key={num} style={styles.pageGroup}>
                {showEllipsis && (
                  <span style={styles.ellipsis}>…</span>
                )}
                <button
                  onClick={() => onPage(num)}
                  disabled={loading}
                  aria-current={num === page ? 'page' : undefined}
                  style={{
                    ...styles.pageBtn,
                    ...(num === page ? styles.pageBtnActive : {}),
                    ...(loading ? styles.btnDisabled : {}),
                  }}
                >
                  {num}
                </button>
              </span>
            );
          })}
        </div>

        {/* Next */}
        <button
          onClick={() => onPage(page + 1)}
          disabled={isLast || loading}
          style={{ ...styles.btn, ...(isLast || loading ? styles.btnDisabled : {}) }}
          aria-label="Next page"
        >
          Next →
        </button>

      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginTop:      '28px',
    flexWrap:       'wrap',
    gap:            '12px',
  },
  summary: {
    fontSize: 'var(--text-sm)',
    color:    'var(--color-text-muted)',
  },
  controls: {
    display:    'flex',
    alignItems: 'center',
    gap:        '6px',
    flexWrap:   'wrap',
  },
  btn: {
    padding:      '7px 14px',
    borderRadius: 'var(--radius-sm)',
    border:       '1px solid var(--color-border)',
    background:   'var(--color-surface)',
    color:        'var(--color-text-secondary)',
    fontSize:     'var(--text-sm)',
    fontWeight:   '600',
    cursor:       'pointer',
    transition:   'all var(--transition-fast)',
    whiteSpace:   'nowrap',
  },
  btnDisabled: {
    opacity: 0.4,
    cursor:  'not-allowed',
  },
  pages: {
    display:    'flex',
    alignItems: 'center',
    gap:        '4px',
  },
  pageGroup: {
    display:    'flex',
    alignItems: 'center',
    gap:        '4px',
  },
  ellipsis: {
    padding:  '0 4px',
    color:    'var(--color-text-muted)',
    fontSize: 'var(--text-sm)',
    userSelect: 'none',
  },
  pageBtn: {
    width:        '34px',
    height:       '34px',
    borderRadius: 'var(--radius-sm)',
    border:       '1px solid var(--color-border)',
    background:   'var(--color-surface)',
    color:        'var(--color-text-secondary)',
    fontSize:     'var(--text-sm)',
    fontWeight:   '500',
    cursor:       'pointer',
    transition:   'all var(--transition-fast)',
    display:      'flex',
    alignItems:   'center',
    justifyContent:'center',
  },
  pageBtnActive: {
    background:  'var(--color-primary)',
    color:       '#fff',
    borderColor: 'var(--color-primary)',
    fontWeight:  '700',
  },
};