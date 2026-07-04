const API_URL = import.meta.env.VITE_API_URL !== undefined ? import.meta.env.VITE_API_URL : 'http://localhost:4000';

async function request(path, options = {}) {
  const token = localStorage.getItem('mhc_token');
  const headers = {
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
}

export const api = {
  login: (email, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),

  getMe: () => request('/api/auth/me'),

  getDashboard: () => request('/api/admin/dashboard'),

  getUsers: () => request('/api/admin/users'),

  createUser: (data) =>
    request('/api/admin/users', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  updateUser: (id, data) =>
    request(`/api/admin/users/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),

  getCases: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/api/cases${query ? `?${query}` : ''}`);
  },

  getCase: (id) => request(`/api/cases/${id}`),
  getPublicCase: (id) => request(`/api/cases/public/${id}`),
  createCase: (data) =>
    request(`/api/cases`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getDoctors: () => request('/api/doctors'),
  createDoctor: (data) =>
    request('/api/doctors', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  updateDoctor: (id, data) =>
    request(`/api/doctors/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),
  deleteDoctor: (id) =>
    request(`/api/doctors/${id}`, { method: 'DELETE' }),

  updateCase: (id, data) =>
    request(`/api/cases/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),

  deleteCase: (id) =>
    request(`/api/cases/${id}`, { method: 'DELETE' }),

  uploadDocument: (caseId, formData) =>
    request(`/api/upload/case/${caseId}`, {
      method: 'POST',
      body: formData
    }),

  getDocuments: (caseId) => request(`/api/upload/case/${caseId}`),

  deleteDocument: (id) =>
    request(`/api/upload/${id}`, { method: 'DELETE' }),

  getQuotes: (caseId) => request(`/api/quotes/case/${caseId}`),

  submitQuote: (data) =>
    request('/api/quotes', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  assignQuote: (quoteId) =>
    request(`/api/quotes/assign/${quoteId}`, { method: 'POST' }),

  getCommissions: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/api/commissions${query ? `?${query}` : ''}`);
  },

  markCommissionReceived: (id, data) =>
    request(`/api/commissions/${id}/received`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),

  getAnalyticsDashboard: () => request('/api/analytics/dashboard'),
  getAnalyticsTrend: (months) => request(`/api/analytics/monthly-trend/${months}`),
  getAnalyticsPerformance: (months) => request(`/api/analytics/doctor-performance/${months}`),

  runArchive: () =>
    request('/api/archive/run', { method: 'POST' }),

  getArchives: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/api/archive${query ? `?${query}` : ''}`);
  },

  runBackup: () =>
    request('/api/backup/run', { method: 'POST' })
};
