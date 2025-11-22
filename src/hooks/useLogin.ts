import { useMutation } from '@tanstack/react-query';
import { login, type LoginPayload, type LoginResponse } from '../services/authService';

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
