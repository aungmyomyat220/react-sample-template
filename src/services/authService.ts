import http from '../utils/http';

export interface LoginPayload {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  [key: string]: unknown;
}

export const login = async (payload: LoginPayload) => {
  const { data } = await http.post<LoginResponse>('/login', payload);
  return data;
};
