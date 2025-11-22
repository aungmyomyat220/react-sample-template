import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Notification from '../ui/Notification';
import type { NotificationVariant } from '../types/notifications';

export interface NotificationItem {
  id: number;
  message: string;
  variant: NotificationVariant;
}

interface NotificationContextValue {
  notifySuccess: (message: string) => void;
  notifyError: (message: string) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

const useNotificationContext = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider');
  }

  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
  autoHideDuration?: number;
}

const NotificationProvider = ({ children, autoHideDuration = 4000 }: NotificationProviderProps) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const removeNotification = useCallback((id: number) => {
    setNotifications((items) => items.filter((item) => item.id !== id));
  }, []);

  const pushNotification = useCallback(
    (variant: NotificationVariant, message: string) => {
      const id = Date.now();

      setNotifications((items) => [...items, { id, variant, message }]);

      window.setTimeout(() => {
        removeNotification(id);
      }, autoHideDuration);
    },
    [autoHideDuration, removeNotification],
  );

  const value = useMemo(
    () => ({
      notifySuccess: (message: string) => pushNotification('success', message),
      notifyError: (message: string) => pushNotification('error', message),
    }),
    [pushNotification],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      {createPortal(
        <div className="pointer-events-none fixed right-4 top-4 z-50 space-y-3">
          {notifications.map((notification) => (
            <Notification key={notification.id} variant={notification.variant}>
              {notification.message}
            </Notification>
          ))}
        </div>,
        document.body,
      )}
    </NotificationContext.Provider>
  );
};

export { NotificationProvider, useNotificationContext };
