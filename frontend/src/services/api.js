const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

const TOKEN_STORAGE_KEY = 'craftopia_auth_token';
const SESSION_STORAGE_KEY = 'craftopia_session_id';

export function getAuthToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export function getOrCreateSessionId() {
  let sid = localStorage.getItem(SESSION_STORAGE_KEY);
  if (!sid) {
    sid =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(SESSION_STORAGE_KEY, sid);
  }
  return sid;
}

async function request(endpoint, options = {}) {
  const token = getAuthToken();
  const sessionId = getOrCreateSessionId();

  const headers = {
    'Content-Type': 'application/json',
    'x-session-id': sessionId,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const errorMessage =
      typeof data === 'object' && data?.message
        ? data.message
        : `Request failed with status ${response.status}`;
    const error = new Error(errorMessage);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const api = {
  getApiBaseUrl: () => API_BASE_URL,

  // Auth
  login: (payload) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  getMe: () => request('/auth/me'),

  // Catalog
  getProducts: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    const query = qs.toString();
    return request(`/products${query ? `?${query}` : ''}`);
  },
  getProductById: (id) => request(`/products/${encodeURIComponent(id)}`),
  getKits: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    const query = qs.toString();
    return request(`/kits${query ? `?${query}` : ''}`);
  },
  getTutorials: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    const query = qs.toString();
    return request(`/tutorials${query ? `?${query}` : ''}`);
  },
  getTutorialDownloadUrl: (slug) =>
    `${API_BASE_URL}/tutorials/${encodeURIComponent(slug)}/download`,
  globalSearch: (q) => request(`/search?q=${encodeURIComponent(q)}`),

  // Workshops
  getWorkshops: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
    });
    const query = qs.toString();
    return request(`/workshops${query ? `?${query}` : ''}`);
  },
  registerWorkshop: (payload) =>
    request('/workshops/register', { method: 'POST', body: JSON.stringify(payload) }),
  getWorkshopRegistrations: () => request('/workshops/registrations'),

  // Cart
  getCart: () => request('/cart'),
  addToCart: (payload) =>
    request('/cart', { method: 'POST', body: JSON.stringify(payload) }),
  updateCartQty: (itemId, qty) =>
    request(`/cart/${encodeURIComponent(itemId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ qty }),
    }),
  removeCartItem: (itemId) =>
    request(`/cart/${encodeURIComponent(itemId)}`, { method: 'DELETE' }),
  clearCart: () => request('/cart', { method: 'DELETE' }),

  // Wishlist
  getWishlist: () => request('/wishlist'),
  toggleWishlist: (payload) =>
    request('/wishlist/toggle', { method: 'POST', body: JSON.stringify(payload) }),

  // Orders
  createOrder: (payload) =>
    request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  getOrders: () => request('/orders'),

  // Community
  submitContact: (payload) =>
    request('/community/contact', { method: 'POST', body: JSON.stringify(payload) }),
  subscribeNewsletter: (payload) =>
    request('/community/newsletter', { method: 'POST', body: JSON.stringify(payload) }),
};
