/**
 * API Configuration
 * Centralized configuration for all API endpoints
 */

export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
  endpoints: {
    auth: {
      login: '/auth/login',
      logout: '/auth/logout',
      refresh: '/auth/refresh',
    },
    admin: {
      students: '/admin/students',
      lecturers: '/admin/lecturers',
      lectures: '/admin/lectures',
      sessions: '/admin/sessions',
      stats: '/admin/stats',
      settings: '/admin/settings',
      reports: {
        attendance: '/admin/reports/attendance',
        exportCSV: '/admin/reports/attendance/export/csv',
        exportPDF: '/admin/reports/attendance/export/pdf',
      },
    },
  },
} as const;

