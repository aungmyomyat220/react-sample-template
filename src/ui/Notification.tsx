import type { ReactNode } from 'react';
import type { NotificationVariant } from '../types/notifications';

interface NotificationProps {
  children: ReactNode;
  variant: NotificationVariant;
}

const colors: Record<NotificationVariant, string> = {
  success: 'bg-green-100 text-green-800 border-green-300',
  error: 'bg-red-100 text-red-800 border-red-300',
};

const Notification = ({ children, variant }: NotificationProps) => {
  return (
    <div
      className={`pointer-events-auto flex rounded-md border px-4 py-3 text-sm shadow transition ${colors[variant]}`}
      role="alert"
    >
      {children}
    </div>
  );
};

export default Notification;
