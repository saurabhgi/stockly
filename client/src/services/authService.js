import api from './api.js';

export const authService = {
  async login(email, password) {
    const response = await api.post('/v1/auth/login', { email, password });
    return response.data;
  },

  async register(userData) {
    const response = await api.post('/v1/auth/register', userData);
    return response.data;
  },

  async getMe() {
    const response = await api.get('/v1/auth/me');
    return response.data;
  },

  async logout() {
    const response = await api.post('/v1/auth/logout');
    return response.data;
  },

  async updateProfile(userData) {
    const response = await api.put('/v1/auth/update-profile', userData);
    return response.data;
  },

  async forgotPassword(email) {
    const response = await api.post('/v1/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(token, password) {
    const response = await api.post('/v1/auth/reset-password', { token, password });
    return response.data;
  },
};
