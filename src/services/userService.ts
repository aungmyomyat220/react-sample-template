import http from '../utils/http';
import type { ApiResponse } from '../types/api';
import type {
  CreateUserPayload,
  CreateUserResponse,
  User,
  UsersResponse,
} from '../types/user';

const ensureSuccess = <T,>(response: ApiResponse<T>): T => {
  if (response.status !== 'success') {
    throw new Error(response.message ?? 'Request failed');
  }

  return response.data;
};

export const getUsers = async (): Promise<User[]> => {
  const response = await http.get<UsersResponse>('/users');
  const { users } = ensureSuccess(response.data);
  return users;
};

export const createUser = async (payload: CreateUserPayload): Promise<User> => {
  const response = await http.post<CreateUserResponse>('/users', payload);
  const { user } = ensureSuccess(response.data);
  return user;
};
