export interface ApiResponse<T> {
  status: 'success' | 'error';
  errorCode: string | null;
  message?: string;
  data: T;
}
