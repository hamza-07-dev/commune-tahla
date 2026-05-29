/*
|--------------------------------------------------------------------------
| Notifications API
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

export async function fetchNotifications() {
  const res  = await fetch(`${API_BASE}/notifications`, { headers: getHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { notifications: [...], unread_count: N }
}

export async function markAsRead(id) {
  const res  = await fetch(`${API_BASE}/notifications/${id}/read`, {
    method: 'PUT', headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { message, notification }
}

export async function markAllAsRead() {
  const res  = await fetch(`${API_BASE}/notifications/read-all`, {
    method: 'PUT', headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { message }
}