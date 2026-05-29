import { useRef } from 'react';

/*
|--------------------------------------------------------------------------
| SearchBar
|--------------------------------------------------------------------------
| Props:
|   value        — current search string
|   onChange     — (value: string) => void
|   placeholder  — input placeholder
|   loading      — shows spinner inside input
|   onClear      — optional clear handler (shows ✕ button when value set)
*/

export default function SearchBar({
  value       = '',
  onChange,
  placeholder = 'Search…',
  loading     = false,
  onClear,
}) {
  const inputRef = useRef(null);

  function handleClear() {
    onChange('');
    onClear?.();
    inputRef.current?.focus();
  }

  return (
    <div className="search-bar" style={styles.wrapper}>

      {/* Search icon */}
      <span style={styles.iconLeft} aria-hidden>
        {loading ? <span className="spinner spinner-sm" /> : '🔍'}
      </span>

      {/* Input */}
      <input
        ref={inputRef}
        type="search"
        className="form-control"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={styles.input}
        aria-label={placeholder}
        autoComplete="off"
      />

      {/* Clear button */}
      {value && !loading && (
        <button
          onClick={handleClear}
          style={styles.clearBtn}
          aria-label="Clear search"
          type="button"
        >
          ✕
        </button>
      )}

    </div>
  );
}

const styles = {
  wrapper: {
    position:   'relative',
    display:    'flex',
    alignItems: 'center',
    flex:       1,
    minWidth:   '220px',
    maxWidth:   '420px',
  },
  iconLeft: {
    position:      'absolute',
    left:          '14px',
    display:       'flex',
    alignItems:    'center',
    pointerEvents: 'none',
    fontSize:      '14px',
    color:         'var(--color-text-muted)',
  },
  input: {
    paddingLeft:  '42px',
    paddingRight: '36px',
    width:        '100%',
    /* override browser's native search input clear button */
  },
  clearBtn: {
    position:   'absolute',
    right:      '12px',
    background: 'transparent',
    border:     'none',
    cursor:     'pointer',
    fontSize:   '13px',
    color:      'var(--color-text-muted)',
    padding:    '4px',
    lineHeight: 1,
    display:    'flex',
    alignItems: 'center',
  },
};