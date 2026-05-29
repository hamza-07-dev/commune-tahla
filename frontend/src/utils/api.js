/*
|--------------------------------------------------------------------------
| Central API Utility
|--------------------------------------------------------------------------
| Single place to configure base URL, build headers, and make requests.
| All API modules should import from here instead of duplicating fetch logic.
|
| Usage:
|   import { get, post, put, del } from '../utils/api';
|   const data = await get('/articles');
|   const data = await post('/login', { email, password });
*/

export const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api';

/*
|--------------------------------------------------------------------------
| Build request headers
|--------------------------------------------------------------------------
| Automatically attaches the Bearer token if one exists in localStorage.
*/
export function buildHeaders(extra = {}) {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

/*
|--------------------------------------------------------------------------
| Core request helper
|--------------------------------------------------------------------------
| Throws a normalised error object so every call site can do:
|   catch (err) => err.message or err.errors
*/
async function request(method, path, body = null) {
  const options = {
    method,
    headers: buildHeaders(),
    ...(body ? { body: JSON.stringify(body) } : {}),
  };

  const response = await fetch(`${BASE_URL}${path}`, options);
  const data     = await response.json();

  if (!response.ok) {
    /*
    | Normalise Laravel's validation errors (422) and other API errors
    | into a consistent shape: { message, errors?, status }
    */
    const error     = new Error(data.message ?? 'An unexpected error occurred.');
    error.errors    = data.errors ?? null;
    error.status    = response.status;
    throw error;
  }

  return data;
}

/* Convenience wrappers */
export const get  = (path)              => request('GET',    path);
export const post = (path, body)        => request('POST',   path, body);
export const put  = (path, body)        => request('PUT',    path, body);
export const del  = (path)              => request('DELETE', path);