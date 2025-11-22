import http from '../utils/http';
import type { LoginPayload, LoginResponse } from '../types/auth';

export const login = async (payload: LoginPayload): Promise<LoginResponse> => {
  const response = await http.post<LoginResponse>('/login', payload);
  return response.data;
};
