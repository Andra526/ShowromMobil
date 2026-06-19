import api from './api';
import type { Car, Booking, Promo, Testimonial, User, DashboardStats, MonthlyStat } from '@/types';

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function bucketByMonth(dates: string[]): MonthlyStat[] {
  const counts = new Array(12).fill(0);
  dates.forEach((d) => {
    const month = new Date(d).getMonth();
    counts[month] += 1;
  });
  return MONTH_LABELS.map((label, i) => ({ month: label, total: counts[i] }));
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const [{ data: cars }, { data: bookings }, { data: promos }, { data: testimonials }, { data: users }] =
    await Promise.all([
      api.get<Car[]>('/cars'),
      api.get<Booking[]>('/bookings'),
      api.get<Promo[]>('/promos'),
      api.get<Testimonial[]>('/testimonials'),
      api.get<User[]>('/users'),
    ]);

  const carsSoldPerMonth = bucketByMonth(
    cars.flatMap((c) => Array.from({ length: c.sold }, () => c.createdAt))
  );
  const bookingsPerMonth = bucketByMonth(bookings.map((b) => b.createdAt));

  return {
    totalCars: cars.length,
    totalBookings: bookings.length,
    totalPromos: promos.length,
    totalTestimonials: testimonials.length,
    totalUsers: users.length,
    carsSoldPerMonth,
    bookingsPerMonth,
  };
}
