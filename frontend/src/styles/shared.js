/*
|--------------------------------------------------------------------------
| Shared Design Tokens
|--------------------------------------------------------------------------
| A single source of truth for colors, spacing, and reusable style blocks.
| Import this in any component to keep styles consistent.
*/

export const colors = {
  primary:      '#2563eb',
  primaryHover: '#1d4ed8',
  danger:       '#dc2626',
  dangerHover:  '#b91c1c',
  success:      '#16a34a',
  warning:      '#d97706',
  bg:           '#f1f5f9',
  surface:      '#ffffff',
  border:       '#e2e8f0',
  textPrimary:  '#0f172a',
  textSecondary:'#64748b',
  textMuted:    '#94a3b8',
};

export const radius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  pill: '999px',
};

export const shadow = {
  card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
  cardHover: '0 4px 12px rgba(0,0,0,0.10)',
};

/* Reusable composed style blocks */
export const sharedStyles = {

  pageWrapper: {
    minHeight:  'calc(100vh - 60px)',
    background: colors.bg,
    padding:    '40px 20px',
  },

  container: {
    maxWidth: '900px',
    margin:   '0 auto',
  },

  pageHeader: {
    display:        'flex',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginBottom:   '28px',
    flexWrap:       'wrap',
    gap:            '12px',
  },

  pageTitle: {
    fontSize:   '24px',
    fontWeight: '700',
    color:      colors.textPrimary,
    margin:     0,
  },

  card: {
    background:   colors.surface,
    borderRadius: radius.md,
    border:       `1px solid ${colors.border}`,
    boxShadow:    shadow.card,
    padding:      '24px',
  },

  label: {
    display:      'block',
    fontSize:     '13px',
    fontWeight:   '600',
    color:        colors.textSecondary,
    marginBottom: '6px',
  },

  input: {
    width:        '100%',
    padding:      '10px 12px',
    borderRadius: radius.sm,
    border:       `1px solid ${colors.border}`,
    fontSize:     '14px',
    color:        colors.textPrimary,
    outline:      'none',
    boxSizing:    'border-box',
    background:   colors.surface,
  },

  textarea: {
    width:        '100%',
    padding:      '10px 12px',
    borderRadius: radius.sm,
    border:       `1px solid ${colors.border}`,
    fontSize:     '14px',
    color:        colors.textPrimary,
    outline:      'none',
    resize:       'vertical',
    minHeight:    '160px',
    boxSizing:    'border-box',
    background:   colors.surface,
    fontFamily:   'inherit',
  },

  select: {
    width:        '100%',
    padding:      '10px 12px',
    borderRadius: radius.sm,
    border:       `1px solid ${colors.border}`,
    fontSize:     '14px',
    color:        colors.textPrimary,
    outline:      'none',
    background:   colors.surface,
    cursor:       'pointer',
    boxSizing:    'border-box',
  },

  btnPrimary: {
    padding:      '10px 22px',
    borderRadius: radius.sm,
    border:       'none',
    background:   colors.primary,
    color:        '#fff',
    fontSize:     '14px',
    fontWeight:   '600',
    cursor:       'pointer',
  },

  btnDanger: {
    padding:      '7px 14px',
    borderRadius: radius.sm,
    border:       'none',
    background:   colors.danger,
    color:        '#fff',
    fontSize:     '13px',
    fontWeight:   '600',
    cursor:       'pointer',
  },

  btnGhost: {
    padding:      '7px 14px',
    borderRadius: radius.sm,
    border:       `1px solid ${colors.border}`,
    background:   'transparent',
    color:        colors.textSecondary,
    fontSize:     '13px',
    fontWeight:   '500',
    cursor:       'pointer',
  },

  errorBox: {
    background:   '#fef2f2',
    border:       `1px solid #fca5a5`,
    borderRadius: radius.sm,
    padding:      '12px 16px',
    fontSize:     '14px',
    color:        colors.danger,
    marginBottom: '16px',
  },

  successBox: {
    background:   '#f0fdf4',
    border:       `1px solid #86efac`,
    borderRadius: radius.sm,
    padding:      '12px 16px',
    fontSize:     '14px',
    color:        colors.success,
    marginBottom: '16px',
  },

  emptyState: {
    textAlign:  'center',
    padding:    '60px 20px',
    color:      colors.textMuted,
    fontSize:   '15px',
  },

  loadingState: {
    textAlign:  'center',
    padding:    '60px 20px',
    color:      colors.textMuted,
    fontSize:   '15px',
  },
};


/* ── Admin-specific tokens ────────────────────────────────────────────── */

export const adminColors = {
  sidebarBg:      '#0f172a',
  sidebarText:    '#94a3b8',
  sidebarActive:  '#f8fafc',
  sidebarHover:   '#1e293b',
  sidebarBorder:  '#1e293b',
  sidebarAccent:  '#3b82f6',
  headerBg:       '#fff',
  contentBg:      '#f1f5f9',
};

export const adminLayout = {
  sidebarWidth: '240px',
  headerHeight: '60px',
};