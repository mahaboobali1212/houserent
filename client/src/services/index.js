import API from './api';

export const propertyService = {
  getAll: (params) => API.get('/properties', { params }),
  getById: (id) => API.get(`/properties/${id}`),
  create: (data) => API.post('/properties', data),
  update: (id, data) => API.put(`/properties/${id}`, data),
  delete: (id) => API.delete(`/properties/${id}`),
  getOwnerProperties: () => API.get('/properties/owner/me'),
};

export const bookingService = {
  create: (data) => API.post('/bookings', data),
  getAll: () => API.get('/bookings'),
  updateStatus: (id, status) => API.put(`/bookings/${id}/status`, { status }),
};

export const authService = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
};

export const adminService = {
  getUsers: () => API.get('/admin/users'),
  approveOwner: (id) => API.put(`/admin/users/${id}/approve`),
  blockUser: (id) => API.put(`/admin/users/${id}/block`),
  deleteProperty: (id) => API.delete(`/admin/properties/${id}`),
  getAnalytics: () => API.get('/admin/analytics'),
};

export const messageService = {
  getMessages: (params) => API.get('/messages', { params }),
};
