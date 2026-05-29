const API_BASE = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api';

/*
|--------------------------------------------------------------------------
| Headers for JSON requests (no Content-Type for FormData — let browser set it)
|--------------------------------------------------------------------------
*/
function getJsonHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Accept':       'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/*
|--------------------------------------------------------------------------
| Headers for multipart/form-data uploads
|--------------------------------------------------------------------------
| CRITICAL: Do NOT set 'Content-Type' manually for FormData.
| The browser must set it automatically with the correct boundary string.
| Example of what the browser sets:
|   Content-Type: multipart/form-data; boundary=----WebKitFormBoundary7MA4YWxk
| If you override it manually, the server can't parse the file boundaries.
*/
function getUploadHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Accept': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    // ← NO Content-Type here
  };
}

/*
|--------------------------------------------------------------------------
| Build a FormData object from article fields
|--------------------------------------------------------------------------
| Laravel's PUT doesn't support multipart natively, so for updates
| we use POST with _method=PUT (Laravel method spoofing).
*/
function buildArticleFormData(fields, isUpdate = false) {
  const fd = new FormData();

  if (isUpdate) {
    /* Method spoofing: tells Laravel to treat this POST as a PUT */
    fd.append('_method', 'PUT');
  }

  if (fields.title)       fd.append('title',       fields.title);
  if (fields.content)     fd.append('content',     fields.content);
  if (fields.category_id) fd.append('category_id', fields.category_id);

  /*
  | Only append image if a File object was actually selected.
  | If the user didn't change the image, pass nothing — Laravel's
  | 'sometimes' validation rule skips it and keeps the existing path.
  */
  if (fields.image instanceof File) {
    fd.append('image', fields.image);
  }

  return fd;
}

function buildAnnouncementFormData(fields, isUpdate = false) {
  const fd = new FormData();

  if (isUpdate) fd.append('_method', 'PUT');

  if (fields.title)              fd.append('title',     fields.title);
  if (fields.content)            fd.append('content',   fields.content);
  if (fields.is_pinned !== undefined) {
    fd.append('is_pinned', fields.is_pinned ? '1' : '0');
  }

  if (fields.image instanceof File) {
    fd.append('image', fields.image);
  }

  return fd;
}

/* ── Articles ──────────────────────────────────────────────────────── */

export async function fetchArticles(params = {}) {
  const query = new URLSearchParams();
  if (params.search)      query.set('search',      params.search.trim());
  if (params.category_id) query.set('category_id', params.category_id);
  if (params.page)        query.set('page',        params.page);
  if (params.per_page)    query.set('per_page',    params.per_page);

  const qs  = query.toString();
  const url = `${API_BASE}/articles${qs ? `?${qs}` : ''}`;

  const res  = await fetch(url, { headers: getJsonHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function fetchArticle(id) {
  const res  = await fetch(`${API_BASE}/articles/${id}`, { headers: getJsonHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function createArticle(fields) {
  const res = await fetch(`${API_BASE}/articles`, {
    method:  'POST',
    headers: getUploadHeaders(),
    body:    buildArticleFormData(fields),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function updateArticle(id, fields) {
  /*
  | We POST to /articles/{id} with _method=PUT (method spoofing)
  | because browsers can't send a multipart PUT request natively.
  */
  const res = await fetch(`${API_BASE}/articles/${id}`, {
    method:  'POST',
    headers: getUploadHeaders(),
    body:    buildArticleFormData(fields, true),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function deleteArticle(id) {
  const res  = await fetch(`${API_BASE}/articles/${id}`, {
    method: 'DELETE', headers: getJsonHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function fetchCategories() {
  const res  = await fetch(`${API_BASE}/categories`, { headers: getJsonHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function createCategory(payload) {
  const res  = await fetch(`${API_BASE}/categories`, {
    method: 'POST', headers: getJsonHeaders(), body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

/* ── Announcements ─────────────────────────────────────────────────── */

export async function fetchAnnouncements(params = {}) {
  const query = new URLSearchParams();
  if (params.search)   query.set('search',   params.search.trim());
  if (params.page)     query.set('page',     params.page);
  if (params.per_page) query.set('per_page', params.per_page);

  const qs  = query.toString();
  const url = `${API_BASE}/announcements${qs ? `?${qs}` : ''}`;

  const res  = await fetch(url, { headers: getJsonHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function fetchAnnouncement(id) {
  const res  = await fetch(`${API_BASE}/announcements/${id}`, { headers: getJsonHeaders() });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function createAnnouncement(fields) {
  const res = await fetch(`${API_BASE}/announcements`, {
    method:  'POST',
    headers: getUploadHeaders(),
    body:    buildAnnouncementFormData(fields),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function updateAnnouncement(id, fields) {
  const res = await fetch(`${API_BASE}/announcements/${id}`, {
    method:  'POST',
    headers: getUploadHeaders(),
    body:    buildAnnouncementFormData(fields, true),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function deleteAnnouncement(id) {
  const res  = await fetch(`${API_BASE}/announcements/${id}`, {
    method: 'DELETE', headers: getJsonHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

export async function togglePin(id, currentStatus) {
  return updateAnnouncement(id, { is_pinned: !currentStatus });
}