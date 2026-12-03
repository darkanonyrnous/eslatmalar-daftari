// Backend API bilan ishlaydigan oddiy yordamchi funksiyalar (fetch asosida).
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Token localStorage'da saqlanadi — sahifa yangilansa ham kirgan holat saqlanib qoladi.
export const tokenStore = {
  get() {
    return localStorage.getItem('token');
  },
  set(token) {
    localStorage.setItem('token', token);
  },
  clear() {
    localStorage.removeItem('token');
  },
};

// Umumiy so'rov yuboruvchi. Xato bo'lsa, server qaytargan xabarni ko'taradi.
// Token bo'lsa — har bir so'rovga Authorization sarlavhasi qo'shiladi.
async function request(path, options = {}) {
  const token = tokenStore.get();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  // Token eskirgan yoki yaroqsiz bo'lsa — tozalaymiz va login sahifasiga qaytaramiz.
  if (res.status === 401) {
    tokenStore.clear();
    window.location.reload();
    throw new Error('Qaytadan kiring');
  }

  if (res.status === 204) return null; // DELETE — tana yo'q

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Server xatosi');
  }
  return data;
}

// ---------- Kirish / Ro'yxatdan o'tish (Auth) ----------
export const authApi = {
  register(data) {
    return request('/api/auth/register', { method: 'POST', body: JSON.stringify(data) });
  },
  login(data) {
    return request('/api/auth/login', { method: 'POST', body: JSON.stringify(data) });
  },
  profile() {
    return request('/api/auth/profile');
  },
};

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
