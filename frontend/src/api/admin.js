/*
|--------------------------------------------------------------------------
| Admin API Calls
|--------------------------------------------------------------------------
*/

const API_BASE = 'http://127.0.0.1:8000/api';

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
| Test Admin Access
|--------------------------------------------------------------------------
| Calls GET /api/admin-test — only admins get a 200 back.
*/
export async function testAdminAccess() {
  const response = await fetch(`${API_BASE}/admin-test`, {
    method:  'GET',
    headers: getHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw { status: response.status, ...data };
  }

  return data;
}