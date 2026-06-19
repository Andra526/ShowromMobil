import api from './api';
import type { User } from '@/types';

export async function getUsers(): Promise<User[]> {
  const { data } = await api.get<User[]>('/users');
  return data;
}

export async function createUser(payload: Omit<User, 'id' | 'createdAt'>): Promise<User> {
  const { data } = await api.post<User>('/users', {
    ...payload,
    createdAt: new Date().toISOString(),
  });
  return data;
}

export async function updateUser(id: string, payload: Partial<User>): Promise<User> {
  const { data } = await api.patch<User>(`/users/${id}`, payload);
  return data;
}

export async function changePassword(id: string, newPassword: string): Promise<User> {
  const { data } = await api.patch<User>(`/users/${id}`, { password: newPassword });
  return data;
}

export async function deleteUser(id: string): Promise<void> {
  await api.delete(`/users/${id}`);
}
