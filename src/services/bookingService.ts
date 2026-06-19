import api from './api';
import type { Booking, BookingWithCar, BookingStatus, Car } from '@/types';

export async function getBookings(): Promise<BookingWithCar[]> {
  const [{ data: bookings }, { data: cars }] = await Promise.all([
    api.get<Booking[]>('/bookings'),
    api.get<Car[]>('/cars'),
  ]);
  const carMap = new Map(cars.map((c) => [c.id, c]));
  return bookings
    .map((b) => ({ ...b, car: carMap.get(b.carId) }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function createBooking(
  payload: Omit<Booking, 'id' | 'status' | 'createdAt'>
): Promise<Booking> {
  const { data } = await api.post<Booking>('/bookings', {
    ...payload,
    status: 'Pending' as BookingStatus,
    createdAt: new Date().toISOString(),
  });
  return data;
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<Booking> {
  const { data } = await api.patch<Booking>(`/bookings/${id}`, { status });
  return data;
}

export async function deleteBooking(id: string): Promise<void> {
  await api.delete(`/bookings/${id}`);
}
