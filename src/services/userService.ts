import http from '../utils/http';

export interface User {
  id: number;
  username: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface CreateUserPayload {
  username: string;
  password: string;
}

interface ApiResponse<T> {
  status: 'success' | 'error';
  errorCode: string | null;
  message?: string;
  data: T;
}

type UsersResponse = ApiResponse<{ users: User[] }>;
type CreateUserResponse = ApiResponse<{ user: User }>;

const ensureSuccess = <T,>(response: ApiResponse<T>) => {
  if (response.status !== 'success') {
    throw new Error(response.message ?? 'Request failed');
  }

  return response.data;
};

export const getUsers = async () => {
  const { data } = await http.get<UsersResponse>('/users');
  return ensureSuccess(data).users;
};

export const createUser = async (payload: CreateUserPayload) => {
  const { data } = await http.post<CreateUserResponse>('/users', payload);
  return ensureSuccess(data).user;
};
