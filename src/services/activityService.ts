import api from './api';
import type { ActivityLog, AppNotification } from '@/types';

export async function getActivityLogs(): Promise<ActivityLog[]> {
  const { data } = await api.get<ActivityLog[]>('/activityLogs');
  return data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export async function logActivity(payload: Omit<ActivityLog, 'id' | 'timestamp'>): Promise<ActivityLog> {
  const { data } = await api.post<ActivityLog>('/activityLogs', {
    ...payload,
    timestamp: new Date().toISOString(),
  });
  return data;
}

export async function getNotifications(): Promise<AppNotification[]> {
  const { data } = await api.get<AppNotification[]>('/notifications');
  return data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function markNotificationRead(id: string): Promise<AppNotification> {
  const { data } = await api.patch<AppNotification>(`/notifications/${id}`, { read: true });
  return data;
}
