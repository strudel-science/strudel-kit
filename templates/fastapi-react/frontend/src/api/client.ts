import axios from 'axios';

export const client = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || 'http://localhost:8000',
  timeout: 10_000,
});

export function getErrorStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Unable to reach the server. Please check your connection and try again.';
    }

    const data = error.response.data as { detail?: unknown } | undefined;
    const detail = data?.detail;

    if (typeof detail === 'string') {
      return detail;
    }
    if (
      Array.isArray(detail) &&
      detail[0] &&
      typeof detail[0] === 'object' &&
      'msg' in detail[0]
    ) {
      return String((detail[0] as { msg: unknown }).msg);
    }

    return `Request failed (${error.response.status}).`;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'An unexpected error occurred.';
}
