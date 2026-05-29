/*
|--------------------------------------------------------------------------
| API Base Configuration
|--------------------------------------------------------------------------
*/

const API_BASE = 'http://127.0.0.1:8000/api';

/**
 * Returns default headers for all JSON requests.
 * Automatically attaches the Bearer token if one is stored.
 */
function getHeaders() {
  const token = localStorage.getItem('token');

  return {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/*
|--------------------------------------------------------------------------
| Register
|--------------------------------------------------------------------------
*/
export async function registerUser({ name, email, password }) {
  const response = await fetch(`${API_BASE}/register`, {
    method:  'POST',
    headers: getHeaders(),
    body:    JSON.stringify({ name, email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data; 
  }

  return data; 
}

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/
export async function loginUser({ email, password }) {
  const response = await fetch(`${API_BASE}/login`, {
    method:  'POST',
    headers: getHeaders(),
    body:    JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data; 
}

/*
|--------------------------------------------------------------------------
| Logout
|--------------------------------------------------------------------------
*/
export async function logoutUser() {
  const response = await fetch(`${API_BASE}/logout`, {
    method:  'POST',
    headers: getHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw data;
  }

  return data; 
}