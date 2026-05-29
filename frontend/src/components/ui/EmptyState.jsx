import { colors, radius } from '../../styles/shared';

/*
|--------------------------------------------------------------------------
| EmptyState
|--------------------------------------------------------------------------
| Props:
|   icon      — emoji icon
|   title     — heading
|   message   — description
|   action    — { label, onClick or to }
*/
import { Link } from 'react-router-dom';

export default function EmptyState({ icon = '📭', title, message, action }) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.icon}>{icon}</div>
      {title   && <h3 style={styles.title}>{title}</h3>}
      {message && <p  style={styles.message}>{message}</p>}
      {action && (
        action.to ? (
          <Link to={action.to} style={styles.btn}>{action.label}</Link>
        ) : (
          <button onClick={action.onClick} style={styles.btn}>{action.label}</button>
        )
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    textAlign:    'center',
    padding:      '60px 24px',
    background:   '#fff',
    borderRadius: radius.md,
    border:       '1px solid #e2e8f0',
  },
  icon:    { fontSize: '48px', marginBottom: '16px' },
  title:   { fontSize: '17px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px' },
  message: { fontSize: '14px', color: colors.textSecondary, margin: '0 0 24px', lineHeight: '1.6' },
  btn: {
    display:        'inline-block',
    padding:        '10px 24px',
    borderRadius:   radius.sm,
    background:     colors.primary,
    color:          '#fff',
    fontWeight:     '600',
    fontSize:       '14px',
    textDecoration: 'none',
    border:         'none',
    cursor:         'pointer',
  },
};