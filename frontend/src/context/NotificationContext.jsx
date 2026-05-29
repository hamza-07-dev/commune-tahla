import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fetchNotifications, markAsRead, markAllAsRead } from '../api/notifications';
import { useAuth } from './AuthContext';

/*
|--------------------------------------------------------------------------
| NotificationContext
|--------------------------------------------------------------------------
| Provides notification state globally so the Navbar bell badge always
| reflects the current unread count without prop-drilling.
|
| Polling: refreshes every 60 seconds while the user is authenticated.
*/

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { isAuthenticated } = useAuth();

  const [notifications, setNotifications] = useState([]);
  const [unreadCount,   setUnreadCount]   = useState(0);
  const [loading,       setLoading]       = useState(false);

  const load = useCallback(async () => {
    if (!isAuthenticated) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    setLoading(true);
    try {
      const data = await fetchNotifications();
      setNotifications(data.notifications);
      setUnreadCount(data.unread_count);
    } catch {
      /* fail silently — bell just won't update */
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  /* Initial load + polling every 60 s */
  useEffect(() => {
    load();
    if (!isAuthenticated) return;
    const interval = setInterval(load, 60_000);
    return () => clearInterval(interval);
  }, [load, isAuthenticated]);

  async function handleMarkAsRead(id) {
    try {
      const data = await markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? data.notification : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch { /* ignore */ }
  }

  async function handleMarkAllAsRead() {
    try {
      await markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch { /* ignore */ }
  }

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      loading,
      reload:          load,
      markOneAsRead:   handleMarkAsRead,
      markAllRead:     handleMarkAllAsRead,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}