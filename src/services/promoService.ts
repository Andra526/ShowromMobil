import api from './api';
import type { Promo } from '@/types';

export async function getPromos(): Promise<Promo[]> {
  const { data } = await api.get<Promo[]>('/promos');
  return data;
}

export async function getActivePromos(): Promise<Promo[]> {
  const promos = await getPromos();
  return promos.filter((p) => p.active);
}

export async function getPromoById(id: string): Promise<Promo> {
  const { data } = await api.get<Promo>(`/promos/${id}`);
  return data;
}

export async function createPromo(payload: Omit<Promo, 'id'>): Promise<Promo> {
  const { data } = await api.post<Promo>('/promos', payload);
  return data;
}

export async function updatePromo(id: string, payload: Partial<Promo>): Promise<Promo> {
  const { data } = await api.patch<Promo>(`/promos/${id}`, payload);
  return data;
}

export async function deletePromo(id: string): Promise<void> {
  await api.delete(`/promos/${id}`);
}
