const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const defaultHeaders = {};
  
  // If sending JSON (and not FormData), set Content-Type
  if (!(options.body instanceof FormData) && !options.headers?.['Content-Type']) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    // CRITICAL: Send session cookies with requests
    credentials: 'include',
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  
  let data;
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    const error = (data && data.message) || response.statusText || 'An error occurred';
    throw new Error(error);
  }

  return data;
}

// Auth API
export const authApi = {
  signup: (userData) =>
    request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  logout: () =>
    request('/auth/logout', {
      method: 'POST',
    }),

  getMe: () => request('/auth/me'),
};

// Notes API
export const notesApi = {
  getAll: () => request('/notes'),

  getById: (id) => request(`/notes/${id}`),

  create: (formData) =>
    request('/notes', {
      method: 'POST',
      body: formData,
    }),

  update: (id, formData) =>
    request(`/notes/${id}`, {
      method: 'PUT',
      body: formData,
    }),

  delete: (id) =>
    request(`/notes/${id}`, {
      method: 'DELETE',
    }),
};
