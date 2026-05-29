/*
|--------------------------------------------------------------------------
| Auth Token Helpers
|--------------------------------------------------------------------------
| Centralises all localStorage reads/writes for auth state.
| Import these instead of calling localStorage directly in components.
*/

const TOKEN_KEY = 'token';
const USER_KEY  = 'user';

export function getToken()  { return localStorage.getItem(TOKEN_KEY); }
export function getUser()   {
  try   { return JSON.parse(localStorage.getItem(USER_KEY)); }
  catch { return null; }
}

export function saveAuth(user, token) {
  localStorage.setItem(USER_KEY,  JSON.stringify(user));
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAuth() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return !!getToken();
}

export function isAdmin() {
  const user = getUser();
  return user?.role === 'admin';
}