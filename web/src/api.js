// Backend API bilan ishlaydigan oddiy yordamchi funksiyalar (fetch asosida).
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Umumiy so'rov yuboruvchi. Xato bo'lsa, server qaytargan xabarni ko'taradi.
async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (res.status === 204) return null; // DELETE — tana yo'q

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Server xatosi');
  }
  return data;
}

// ---------- Eslatmalar (Notes) ----------
export const notesApi = {
  // ?tag=ish&search=matn
  list(params = {}) {
    const query = new URLSearchParams();
    if (params.tag) query.set('tag', params.tag);
    if (params.search) query.set('search', params.search);
    const qs = query.toString();
    return request(`/api/notes${qs ? `?${qs}` : ''}`);
  },
  get(id) {
    return request(`/api/notes/${id}`);
  },
  create(data) {
    return request('/api/notes', { method: 'POST', body: JSON.stringify(data) });
  },
  update(id, data) {
    return request(`/api/notes/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
  },
  remove(id) {
    return request(`/api/notes/${id}`, { method: 'DELETE' });
  },
};

// ---------- Teglar (Tags) ----------
export const tagsApi = {
  list() {
    return request('/api/tags');
  },
  create(data) {
    return request('/api/tags', { method: 'POST', body: JSON.stringify(data) });
  },
  update(id, data) {
    return request(`/api/tags/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
  },
  remove(id) {
    return request(`/api/tags/${id}`, { method: 'DELETE' });
  },
};
