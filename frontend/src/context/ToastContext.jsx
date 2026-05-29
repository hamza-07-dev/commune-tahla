import { createContext, useContext, useState, useCallback, useEffect } from 'react';

/*
|--------------------------------------------------------------------------
| Toast Notification System
|--------------------------------------------------------------------------
| Usage in any component:
|   const { toast } = useToast();
|   toast.success('Article published!');
|   toast.error('Something went wrong.');
|   toast.info('Loading data…');
*/

const ToastContext = createContext(null);

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((message, type = 'info', duration = 4000) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type, exiting: false }]);

    if (duration > 0) {
      setTimeout(() => remove(id), duration);
    }
  }, []);

  const remove = useCallback((id) => {
    // Mark as exiting first to trigger exit animation
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );
    // Remove from DOM after animation
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 300);
  }, []);

  const api = {
    success: (msg, dur) => add(msg, 'success', dur),
    error:   (msg, dur) => add(msg, 'error',   dur),
    info:    (msg, dur) => add(msg, 'info',     dur),
    warning: (msg, dur) => add(msg, 'warning',  dur),
  };

  return (
    <ToastContext.Provider value={{ toast: api }}>
      {children}
      <ToastStack toasts={toasts} onDismiss={remove} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

/*
|--------------------------------------------------------------------------
| Toast Stack UI
|--------------------------------------------------------------------------
*/

const TOAST_CONFIG = {
  success: { icon: '✅', bg: '#f0fdf4', color: '#166534', border: '#86efac' },
  error:   { icon: '❌', bg: '#fef2f2', color: '#991b1b', border: '#fca5a5' },
  warning: { icon: '⚠️', bg: '#fffbeb', color: '#92400e', border: '#fcd34d' },
  info:    { icon: 'ℹ️', bg: '#f0f9ff', color: '#075985', border: '#7dd3fc' },
};

function ToastStack({ toasts, onDismiss }) {
  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack" style={stack.wrapper}>
      {toasts.map((toast) => {
        const cfg = TOAST_CONFIG[toast.type] ?? TOAST_CONFIG.info;
        return (
          <div
            key={toast.id}
            className="toast"
            style={{
              ...stack.toast,
              background:   cfg.bg,
              color:        cfg.color,
              border:       `1px solid ${cfg.border}`,
              animation:    toast.exiting
                ? 'toastOut 0.3s ease forwards'
                : 'toastIn  0.3s ease both',
            }}
          >
            <span style={stack.icon}>{cfg.icon}</span>
            <span style={stack.msg}>{toast.message}</span>
            <button
              onClick={() => onDismiss(toast.id)}
              style={stack.close}
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}

const stack = {
  wrapper: {
    position:      'fixed',
    bottom:        '24px',
    right:         '24px',
    zIndex:        9999,
    display:       'flex',
    flexDirection: 'column',
    gap:           '10px',
    maxWidth:      '380px',
    width:         '100%',
  },
  toast: {
    display:       'flex',
    alignItems:    'center',
    gap:           '10px',
    padding:       '13px 16px',
    borderRadius:  '8px',
    boxShadow:     '0 8px 24px rgba(0,0,0,0.12)',
    cursor:        'default',
  },
  icon:  { fontSize: '16px', flexShrink: 0 },
  msg:   { flex: 1, fontSize: '14px', fontWeight: '500', lineHeight: '1.4' },
  close: {
    background:  'transparent',
    border:      'none',
    cursor:      'pointer',
    fontSize:    '14px',
    padding:     '0 0 0 4px',
    opacity:     0.6,
    color:       'inherit',
    flexShrink:  0,
  },
};