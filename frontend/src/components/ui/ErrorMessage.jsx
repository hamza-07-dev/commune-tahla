import { colors, radius } from '../styles/shared';

/*
|--------------------------------------------------------------------------
| ErrorMessage
|--------------------------------------------------------------------------
| Props:
|   message   — string to display
|   onRetry   — optional callback to show a retry button
*/
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div style={styles.wrapper}>
      <span style={styles.icon}>⚠️</span>
      <p style={styles.message}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} style={styles.retryBtn}>
          Try again
        </button>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    display:       'flex',
    flexDirection: 'column',
    alignItems:    'center',
    gap:           '10px',
    padding:       '40px 20px',
    background:    '#fef2f2',
    border:        '1px solid #fca5a5',
    borderRadius:  radius.md,
    textAlign:     'center',
  },
  icon:    { fontSize: '28px' },
  message: { fontSize: '14px', color: colors.danger, margin: 0 },
  retryBtn:{
    padding:      '7px 18px',
    borderRadius: radius.sm,
    border:       '1px solid #fca5a5',
    background:   '#fff',
    color:        colors.danger,
    fontSize:     '13px',
    fontWeight:   '600',
    cursor:       'pointer',
  },
};