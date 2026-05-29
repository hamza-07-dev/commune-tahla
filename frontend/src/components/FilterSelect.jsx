/*
|--------------------------------------------------------------------------
| FilterSelect
|--------------------------------------------------------------------------
| Props:
|   options     — [{ value, label }]
|   value       — currently selected value ('' = all)
|   onChange    — (value: string) => void
|   placeholder — label for the "all" option
|   label       — visible label above the select (optional)
*/

export default function FilterSelect({
  options     = [],
  value       = '',
  onChange,
  placeholder = 'All',
  label,
  disabled    = false,
}) {
  return (
    <div style={styles.wrapper}>
      {label && <span style={styles.label}>{label}</span>}

      <div style={styles.selectWrap}>
        <select
          className="form-control"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          style={styles.select}
          aria-label={label || placeholder}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Clear indicator */}
        {value && (
          <button
            onClick={() => onChange('')}
            style={styles.clearDot}
            aria-label="Clear filter"
            type="button"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper:    { display: 'flex', flexDirection: 'column', gap: '4px' },
  label:      { fontSize: 'var(--text-xs)', fontWeight: '600', color: 'var(--color-text-muted)' },
  selectWrap: { position: 'relative', display: 'flex', alignItems: 'center' },
  select:     { paddingRight: '36px', minWidth: '160px' },
  clearDot: {
    position:   'absolute',
    right:      '32px',
    background: 'transparent',
    border:     'none',
    cursor:     'pointer',
    fontSize:   '11px',
    color:      'var(--color-text-muted)',
    padding:    '4px',
    display:    'flex',
    alignItems: 'center',
  },
};