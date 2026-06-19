import api from './api';
import type { WebsiteSettings } from '@/types';

export async function getSettings(): Promise<WebsiteSettings> {
  const { data } = await api.get<WebsiteSettings[]>('/settings');
  return data[0];
}

export async function updateSettings(id: string, payload: Partial<WebsiteSettings>): Promise<WebsiteSettings> {
  const { data } = await api.patch<WebsiteSettings>(`/settings/${id}`, payload);
  return data;
}
