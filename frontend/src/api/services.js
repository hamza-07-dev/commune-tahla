/*
|--------------------------------------------------------------------------
| Services & Requests API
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
| Services (public)
|--------------------------------------------------------------------------
*/
export async function fetchServices() {
  const res  = await fetch(`${API_BASE}/services`, { headers: getHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { services: [...] }
}

export async function createService(payload) {
  const res  = await fetch(`${API_BASE}/services`, {
    method: 'POST', headers: getHeaders(), body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { message, service }
}

/*
|--------------------------------------------------------------------------
| Service Requests — user
|--------------------------------------------------------------------------
*/
export async function submitRequest(payload) {
  const res  = await fetch(`${API_BASE}/requests`, {
    method: 'POST', headers: getHeaders(), body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { message, service_request }
}

export async function fetchMyRequests() {
  const res  = await fetch(`${API_BASE}/my-requests`, { headers: getHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { requests: [...] }
}

/*
|--------------------------------------------------------------------------
| Service Requests — admin
|--------------------------------------------------------------------------
*/
export async function fetchAllRequests() {
  const res  = await fetch(`${API_BASE}/requests`, { headers: getHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { requests: [...] }
}

export async function updateRequestStatus(id, status) {
  const res  = await fetch(`${API_BASE}/requests/${id}`, {
    method: 'PUT', headers: getHeaders(), body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data; // { message, service_request }
}