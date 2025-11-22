import type { ApiResponse } from './api';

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

export type UsersResponse = ApiResponse<{ users: User[] }>;
export type CreateUserResponse = ApiResponse<{ user: User }>;
