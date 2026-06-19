import api from './api';
import type { Testimonial } from '@/types';

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data } = await api.get<Testimonial[]>('/testimonials');
  return data;
}

export async function createTestimonial(payload: Omit<Testimonial, 'id' | 'createdAt'>): Promise<Testimonial> {
  const { data } = await api.post<Testimonial>('/testimonials', {
    ...payload,
    createdAt: new Date().toISOString(),
  });
  return data;
}

export async function updateTestimonial(id: string, payload: Partial<Testimonial>): Promise<Testimonial> {
  const { data } = await api.patch<Testimonial>(`/testimonials/${id}`, payload);
  return data;
}

export async function deleteTestimonial(id: string): Promise<void> {
  await api.delete(`/testimonials/${id}`);
}
