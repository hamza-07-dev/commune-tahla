import { colors } from '../styles/shared';

/*
|--------------------------------------------------------------------------
| LoadingSpinner
|--------------------------------------------------------------------------
| Props:
|   message  — text to show below spinner (default: 'Loading…')
|   fullPage — if true, centres on full viewport
*/
export default function LoadingSpinner({ message = 'Loading…', fullPage = false }) {
  return (
    <div style={fullPage ? styles.fullPage : styles.inline}>
      <div style={styles.spinner} />
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

const styles = {
  fullPage: {
    display:        'flex',
    flexDirection:  'column',
    alignItems:     'center',
    justifyContent: 'center',
    minHeight:      '40vh',
    gap:            '14px',
  },
  inline: {
    display:        'flex',
    flexDirection:  'column',
    alignItems:     'center',
    padding:        '48px 20px',
    gap:            '14px',
  },
  spinner: {
    width:       '36px',
    height:      '36px',
    border:      `3px solid #e2e8f0`,
    borderTop:   `3px solid ${colors.primary}`,
    borderRadius:'50%',
    animation:   'spin 0.7s linear infinite',
  },
  message: {
    fontSize: '14px',
    color:    '#64748b',
    margin:   0,
  },
};

/*
| Inject the keyframe once globally.
| This runs only once when the module is first imported.
*/
if (typeof document !== 'undefined') {
  const id = 'commune-spinner-style';
  if (!document.getElementById(id)) {
    const s = document.createElement('style');
    s.id = id;
    s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(s);
  }
}