export type NotificationVariant = 'success' | 'error';

export interface NotificationPayload {
  message: string;
  variant: NotificationVariant;
}
