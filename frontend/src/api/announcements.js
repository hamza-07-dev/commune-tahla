/*
|--------------------------------------------------------------------------
| Announcements API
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
| Fetch all announcements (public)
|--------------------------------------------------------------------------
*/
export async function fetchAnnouncements() {
  const response = await fetch(`${API_BASE}/announcements`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data; // { announcements: [...] }
}

/*
|--------------------------------------------------------------------------
| Fetch single announcement (public)
|--------------------------------------------------------------------------
*/
export async function fetchAnnouncement(id) {
  const response = await fetch(`${API_BASE}/announcements/${id}`, {
    headers: getHeaders(),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data; // { announcement: { ... } }
}

/*
|--------------------------------------------------------------------------
| Create announcement (admin)
|--------------------------------------------------------------------------
*/
export async function createAnnouncement(payload) {
  const response = await fetch(`${API_BASE}/announcements`, {
    method:  'POST',
    headers: getHeaders(),
    body:    JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data; // { message, announcement }
}

/*
|--------------------------------------------------------------------------
| Update announcement (admin)
|--------------------------------------------------------------------------
*/
export async function updateAnnouncement(id, payload) {
  const response = await fetch(`${API_BASE}/announcements/${id}`, {
    method:  'PUT',
    headers: getHeaders(),
    body:    JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data; // { message, announcement }
}

/*
|--------------------------------------------------------------------------
| Delete announcement (admin)
|--------------------------------------------------------------------------
*/
export async function deleteAnnouncement(id) {
  const response = await fetch(`${API_BASE}/announcements/${id}`, {
    method:  'DELETE',
    headers: getHeaders(),
  });
  const data = await response.json();
  if (!response.ok) throw data;
  return data; // { message }
}

/*
|--------------------------------------------------------------------------
| Toggle pin status (admin) — convenience wrapper around update
|--------------------------------------------------------------------------
*/
export async function togglePin(id, currentStatus) {
  return updateAnnouncement(id, { is_pinned: !currentStatus });
}