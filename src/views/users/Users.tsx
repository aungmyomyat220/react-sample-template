import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useCreateUser, useUsers } from '../../hooks/useUsers';
import Modal from '../../ui/Modal';

interface CreateUserForm {
  username: string;
  password: string;
  confirmPassword: string;
}

const Users = () => {
  const { data: users = [], isLoading } = useUsers();
  const { mutateAsync: createUser, isPending } = useCreateUser();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<CreateUserForm>({
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password');

  const columns = useMemo(
    () => [
      { key: 'id', label: 'ID' },
      { key: 'username', label: 'Username' },
    ],
    [],
  );

  const onSubmit = handleSubmit(async ({ username, password }: CreateUserForm) => {
    await createUser({ username, password });
    reset();
    setIsModalOpen(false);
  });

  return (
    <section className="h-full bg-gray-100 p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">Users</h1>
          <p className="mt-1 text-gray-600">Review user activity and permissions.</p>
        </div>
        <button
          type="button"
          className="rounded bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
          onClick={() => setIsModalOpen(true)}
        >
          Add user
        </button>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-6 text-center text-sm text-gray-500">
                  Loading users…
                </td>
              </tr>
            ) : users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id}>
                  {columns.map((column) => (
                    <td key={column.key} className="whitespace-nowrap px-4 py-4 text-sm text-gray-700">
                      {user[column.key as keyof typeof user] as string | number}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-4 py-6 text-center text-sm text-gray-500">
                  No users yet. Add one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        title="Add a new user"
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          reset();
        }}
        onSubmit={onSubmit}
        submitLabel="Create user"
        isSubmitting={isPending}
      >
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:border-gray-900 focus:outline-none"
              {...register('username', {
                required: 'Username is required',
                minLength: {
                  value: 3,
                  message: 'Username must be at least 3 characters',
                },
              })}
            />
            {errors.username ? (
              <p className="text-xs text-red-600">{errors.username.message}</p>
            ) : null}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:border-gray-900 focus:outline-none"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
              })}
            />
            {errors.password ? (
              <p className="text-xs text-red-600">{errors.password.message}</p>
            ) : null}
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700" htmlFor="confirmPassword">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              type="password"
              className="w-full rounded border border-gray-300 px-3 py-2 focus:border-gray-900 focus:outline-none"
              {...register('confirmPassword', {
                required: 'Please confirm the password',
                validate: (value: string) => value === passwordValue || 'Passwords do not match',
              })}
            />
            {errors.confirmPassword ? (
              <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>
            ) : null}
          </div>
        </div>
      </Modal>
    </section>
  );
};

export default Users;
