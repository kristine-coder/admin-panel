/**
 * API helper utilities for normalizing responses and handling errors
 */

/**
 * Normalizes API responses to handle different backend response formats
 * Handles:
 * 1. { data: T }
 * 2. { data: { data: T } }
 * 3. Direct T
 */
export function normalizeApiResponse<T>(response: any): T {
  // Handle common response formats:
  // 1. { data: T }
  // 2. { data: { data: T } }
  // 3. Direct T
  if (response?.data?.data !== undefined) {
    return response.data.data;
  }
  if (response?.data !== undefined) {
    return response.data;
  }
  return response;
}

/**
 * Extracts error message from API error
 */
export function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const axiosError = error as { response?: { data?: { message?: string } } };
    return axiosError.response?.data?.message || 'An error occurred';
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}

