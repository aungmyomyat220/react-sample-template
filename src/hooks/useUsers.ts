import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createUser, getUsers, type CreateUserPayload, type User } from '../services/userService';
import { getErrorMessage } from '../utils/errors';
import { useNotificationContext } from '../providers/NotificationProvider';

const USERS_QUERY_KEY = ['users'];

export const useUsers = () => {
  const { notifyError } = useNotificationContext();

  return useQuery<User[], Error>({
    queryKey: USERS_QUERY_KEY,
    queryFn: getUsers,
    staleTime: 1000 * 60,
    retry: (failureCount, error) => {
      if (failureCount >= 2) {
        notifyError(getErrorMessage(error));
        return false;
      }

      return true;
    },
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  const { notifyError, notifySuccess } = useNotificationContext();

  return useMutation<User, Error, CreateUserPayload>({
    mutationFn: async (payload) => {
      const newUser = await createUser(payload);
      notifySuccess(`User ${newUser.username} created successfully.`);
      return newUser;
    },
    onSuccess: (user) => {
      queryClient.setQueryData<User[]>(USERS_QUERY_KEY, (existing) =>
        existing ? [...existing, user] : [user],
      );
    },
    onError: (error) => {
      notifyError(getErrorMessage(error));
    },
  });
};
