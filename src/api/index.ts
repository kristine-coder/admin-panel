// API endpoints and functions
// This file exports all API-related functions

import axiosClient from './axiosClient';

// Auth API functions
export const authApi = {
  login: async (email: string, password: string) => {
    // Placeholder API call - returns a mock token
    // In production, this would be: return axiosClient.post('/auth/login', { email, password });
    return axiosClient.post('/auth/login', { email, password });
  },
};

// Example API functions (replace with your actual endpoints)
export const userApi = {
  getAll: () => axiosClient.get('/users'),
  getById: (id: string) => axiosClient.get(`/users/${id}`),
  create: (data: unknown) => axiosClient.post('/users', data),
  update: (id: string, data: unknown) => axiosClient.put(`/users/${id}`, data),
  delete: (id: string) => axiosClient.delete(`/users/${id}`),
};

export const dashboardApi = {
  getStats: () => axiosClient.get('/admin/stats'),
};

// Students API functions
export const studentsApi = {
  getAll: () => axiosClient.get('/admin/students'),
  getById: (id: string | number) => axiosClient.get(`/admin/students/${id}`),
  create: (data: { name: string; email: string }) => axiosClient.post('/admin/students', data),
  update: (id: string | number, data: { name: string; email: string }) => 
    axiosClient.put(`/admin/students/${id}`, data),
  delete: (id: string | number) => axiosClient.delete(`/admin/students/${id}`),
};

// Lecturers API functions
export const lecturersApi = {
  getAll: () => axiosClient.get('/admin/lecturers'),
  getById: (id: string | number) => axiosClient.get(`/admin/lecturers/${id}`),
  create: (data: { name: string; email: string; department: string }) => 
    axiosClient.post('/admin/lecturers', data),
  update: (id: string | number, data: { name: string; email: string; department: string }) => 
    axiosClient.put(`/admin/lecturers/${id}`, data),
  delete: (id: string | number) => axiosClient.delete(`/admin/lecturers/${id}`),
};

// Lectures API functions
export const lecturesApi = {
  getAll: () => axiosClient.get('/admin/lectures'),
  getById: (id: string | number) => axiosClient.get(`/admin/lectures/${id}`),
  create: (data: { title: string; description: string; lecturer: string; date: string; duration: number; location: string }) => 
    axiosClient.post('/admin/lectures', data),
  update: (id: string | number, data: { title: string; description: string; lecturer: string; date: string; duration: number; location: string }) => 
    axiosClient.put(`/admin/lectures/${id}`, data),
  delete: (id: string | number) => axiosClient.delete(`/admin/lectures/${id}`),
};

// Sessions API functions
export const sessionsApi = {
  getAll: () => axiosClient.get('/admin/sessions'),
  getById: (id: string | number) => axiosClient.get(`/admin/sessions/${id}`),
};

// Reports API functions
export const reportsApi = {
  getAttendance: (params?: { startDate?: string; endDate?: string; lectureId?: number }) => 
    axiosClient.get('/admin/reports/attendance', { params }),
  exportCSV: (params?: { startDate?: string; endDate?: string; lectureId?: number }) => 
    axiosClient.get('/admin/reports/attendance/export/csv', { params, responseType: 'blob' }),
  exportPDF: (params?: { startDate?: string; endDate?: string; lectureId?: number }) => 
    axiosClient.get('/admin/reports/attendance/export/pdf', { params, responseType: 'blob' }),
};

// Settings API functions
export const settingsApi = {
  get: () => axiosClient.get('/admin/settings'),
  update: (data: { qrCodeExpiryTime: number; tokenExpiration: number; apiUrl: string }) => 
    axiosClient.put('/admin/settings', data),
};

// Export the client for custom requests
export { default as axiosClient } from './axiosClient';

