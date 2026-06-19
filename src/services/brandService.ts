import api from './api';
import type { Brand } from '@/types';

export async function getBrands(): Promise<Brand[]> {
  const { data } = await api.get<Brand[]>('/brands');
  return data;
}

export async function getBrandById(id: string): Promise<Brand> {
  const { data } = await api.get<Brand>(`/brands/${id}`);
  return data;
}

export async function createBrand(payload: Omit<Brand, 'id'>): Promise<Brand> {
  const { data } = await api.post<Brand>('/brands', payload);
  return data;
}

export async function updateBrand(id: string, payload: Partial<Brand>): Promise<Brand> {
  const { data } = await api.patch<Brand>(`/brands/${id}`, payload);
  return data;
}

export async function deleteBrand(id: string): Promise<void> {
  await api.delete(`/brands/${id}`);
}
