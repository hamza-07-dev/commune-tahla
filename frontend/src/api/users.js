/*
|--------------------------------------------------------------------------
| Users API (admin only)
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

export async function fetchUsers() {
  const response = await fetch(`${API_BASE}/users`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data; 
}