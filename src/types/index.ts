// ===== AUTH & USER =====
export type UserRole = 'admin' | 'staff';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // dummy/demo only — never store plaintext in production
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

// ===== BRAND =====
export interface Brand {
  id: string;
  name: string;
  logo: string;
}

// ===== CAR =====
export type FuelType = 'Bensin' | 'Diesel' | 'Listrik' | 'Hybrid';
export type TransmissionType = 'Manual' | 'Automatic' | 'CVT';
export type StockStatus = 'Tersedia' | 'Terbatas' | 'Habis';

export interface Car {
  id: string;
  name: string;
  brandId: string;
  year: number;
  price: number;
  description: string;
  transmission: TransmissionType;
  fuel: FuelType;
  color: string;
  stockStatus: StockStatus;
  stockQty: number;
  mainImage: string;
  gallery: string[];
  sold: number; // units sold, used for charts
  createdAt: string;
}

export interface CarWithBrand extends Car {
  brand: Brand;
}

export interface CarFilters {
  search?: string;
  brandId?: string;
  minPrice?: number;
  maxPrice?: number;
  year?: number;
  sort?: 'price_asc' | 'price_desc' | 'newest';
  page?: number;
  limit?: number;
}

// ===== PROMO =====
export interface Promo {
  id: string;
  title: string;
  description: string;
  banner: string;
  startDate: string;
  endDate: string;
  active: boolean;
}

// ===== TESTIMONIAL =====
export interface Testimonial {
  id: string;
  customerName: string;
  photo: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

// ===== BOOKING =====
export type BookingStatus = 'Pending' | 'Disetujui' | 'Selesai' | 'Ditolak';

export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  carId: string;
  testDriveDate: string;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

export interface BookingWithCar extends Booking {
  car?: Car;
}

// ===== SETTINGS =====
export interface WebsiteSettings {
  id: string;
  showroomName: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  socialMedia: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
  heroBanner: string;
  heroTitle: string;
  aboutUs: string;
  operationalHours: string;
  mapEmbedUrl?: string;
  latitude?: number;
  longitude?: number;
}

// ===== ACTIVITY LOG =====
export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  target: string;
  timestamp: string;
}

// ===== NOTIFICATIONS =====
export interface AppNotification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'danger';
  createdAt: string;
}

// ===== API / PAGINATION =====
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ===== DASHBOARD ANALYTICS =====
export interface MonthlyStat {
  month: string;
  total: number;
}

export interface DashboardStats {
  totalCars: number;
  totalBookings: number;
  totalPromos: number;
  totalTestimonials: number;
  totalUsers: number;
  carsSoldPerMonth: MonthlyStat[];
  bookingsPerMonth: MonthlyStat[];
}
