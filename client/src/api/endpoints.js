import api from './axios.js';

export const AuthAPI = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  me: () => api.get('/auth/me'),
  updateProfile: (payload) => api.put('/auth/me', payload),
  logout: () => api.post('/auth/logout'),
  refresh: () => api.post('/auth/refresh'),
  forgotPassword: (payload) => api.post('/auth/forgot-password', payload),
  resetPassword: (payload) => api.post('/auth/reset-password', payload),
  verifyEmail: (payload) => api.post('/auth/verify-email', payload),
  resendVerification: (payload) => api.post('/auth/resend-verification', payload),
};

export const ProjectAPI = {
  list: (params) => api.get('/projects', { params }),
  myProjects: (params) => api.get('/projects/my', { params }),
  create: (formData) =>
    api.post('/projects', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, formData) =>
    api.put(`/projects/${id}`, formData, {
      headers: formData instanceof FormData ? { 'Content-Type': 'multipart/form-data' } : {},
    }),
  remove: (id) => api.delete(`/projects/${id}`),
  get: (id) => api.get(`/projects/${id}`),
  exportPdf: (id) => api.post(`/projects/${id}/pdf`),
  addCollaborator: (id, userId) => api.post(`/projects/${id}/collaborators`, { userId }),
  removeCollaborator: (id, userId) =>
    api.delete(`/projects/${id}/collaborators`, { data: { userId } }),
};

export const InviteAPI = {
  create: (payload) => api.post('/invites', payload),
  accept: (payload) => api.post('/invites/accept', payload),
};

