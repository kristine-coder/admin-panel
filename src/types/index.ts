/**
 * Shared TypeScript types and interfaces for the Administrator Panel
 */

// Student types
export interface Student {
  id: number;
  name: string;
  email: string;
}

export interface StudentFormData {
  name: string;
  email: string;
}

// Lecturer types
export interface Lecturer {
  id: number;
  name: string;
  email: string;
  department: string;
}

export interface LecturerFormData {
  name: string;
  email: string;
  department: string;
}

// Lecture types
export interface Lecture {
  id: number;
  title: string;
  description: string;
  lecturer: string;
  date: string;
  duration: number;
  location: string;
}

export interface LectureFormData {
  title: string;
  description: string;
  lecturer: string;
  date: string;
  duration: number;
  location: string;
}

// Session types
export interface Session {
  id: number;
  lectureName: string;
  date: string;
  status: 'active' | 'past';
  attendeesCount: number;
  lecturer?: string;
  location?: string;
}

// Attendance/Report types
export interface AttendanceRecord {
  id: number;
  studentName: string;
  studentEmail: string;
  lectureName: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  checkInTime?: string;
}

// Dashboard types
export interface DashboardStats {
  totalStudents: number;
  totalLecturers: number;
  activeSessions: number;
  averageAttendance: number;
}

// Settings types
export interface SettingsData {
  qrCodeExpiryTime: number; // in minutes
  tokenExpiration: number; // in hours
  apiUrl: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
  statusCode?: number;
}

// Paginated response (if your backend uses pagination)
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Error response
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}

// Common form states
export interface FormState {
  loading: boolean;
  error: string | null;
  success: string | null;
}

