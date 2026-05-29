import { createContext, useContext, useState } from 'react';

/*
|--------------------------------------------------------------------------
| AuthContext
|--------------------------------------------------------------------------
| Provides global authentication state (user + token) to the entire app.
| Wraps localStorage so components never touch it directly.
*/

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Rehydrate user from localStorage on page refresh
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || null;
  });

  /**
   * Call this after a successful register or login.
   */
  function saveAuth(userData, authToken) {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('user',  JSON.stringify(userData));
    localStorage.setItem('token', authToken);
  }

  /**
   * Call this after a successful logout.
   */
  function clearAuth() {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, saveAuth, clearAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Custom hook — use this in any component to access auth state.
 * Example: const { user, isAuthenticated, clearAuth } = useAuth();
 */
export function useAuth() {
  return useContext(AuthContext);
}