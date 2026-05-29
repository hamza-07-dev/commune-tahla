/*
|--------------------------------------------------------------------------
| Badge
|--------------------------------------------------------------------------
| Props:
|   variant — 'primary' | 'success' | 'warning' | 'danger'
|             'neutral' | 'admin'   | 'pinned'
|   size    — 'sm' | 'md'
|   icon    — optional emoji/string prefix
*/

export default function Badge({ children, variant = 'neutral', icon, size }) {
  return (
    <span className={`badge badge-${variant}${size === 'sm' ? ' badge-sm' : ''}`}>
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
}

/* Convenience named exports */
export function StatusBadge({ status }) {
  const map = {
    pending:  { variant: 'warning', icon: '⏳', label: 'Pending'  },
    approved: { variant: 'success', icon: '✅', label: 'Approved' },
    rejected: { variant: 'danger',  icon: '❌', label: 'Rejected' },
  };
  const cfg = map[status] ?? map.pending;
  return <Badge variant={cfg.variant} icon={cfg.icon}>{cfg.label}</Badge>;
}

export function RoleBadge({ role }) {
  return (
    <Badge variant={role === 'admin' ? 'admin' : 'primary'}>
      {role}
    </Badge>
  );
}