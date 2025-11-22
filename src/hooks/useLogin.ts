import { useMutation } from '@tanstack/react-query';
import { login } from '../services/authService';
import type { LoginPayload, LoginResponse } from '../types/auth';

const useLogin = () => {
  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: async (payload) => {
      const response = await login(payload);
      localStorage.setItem('authToken', response.token);
      return response;
    },
  });
};

export default useLogin;
