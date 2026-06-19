import api from './api';
import type { Car, CarFilters, CarWithBrand, Brand, PaginatedResponse } from '@/types';

async function attachBrands(cars: Car[]): Promise<CarWithBrand[]> {
  const { data: brands } = await api.get<Brand[]>('/brands');
  const brandMap = new Map(brands.map((b) => [b.id, b]));
  return cars.map((car) => ({
    ...car,
    brand: brandMap.get(car.brandId) ?? { id: car.brandId, name: 'Tidak diketahui', logo: '' },
  }));
}

export async function getCars(filters: CarFilters = {}): Promise<PaginatedResponse<CarWithBrand>> {
  const { data: allCars } = await api.get<Car[]>('/cars');
  let result = [...allCars];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter((c) => c.name.toLowerCase().includes(q));
  }
  if (filters.brandId) {
    result = result.filter((c) => c.brandId === filters.brandId);
  }
  if (filters.year) {
    result = result.filter((c) => c.year === filters.year);
  }
  if (filters.minPrice !== undefined) {
    result = result.filter((c) => c.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    result = result.filter((c) => c.price <= filters.maxPrice!);
  }

  if (filters.sort === 'price_asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (filters.sort === 'price_desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (filters.sort === 'newest') {
    result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  const total = result.length;
  const page = filters.page ?? 1;
  const limit = filters.limit ?? 8;
  const start = (page - 1) * limit;
  const paginated = result.slice(start, start + limit);

  const withBrands = await attachBrands(paginated);

  return {
    data: withBrands,
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getAllCarsRaw(): Promise<Car[]> {
  const { data } = await api.get<Car[]>('/cars');
  return data;
}

export async function getCarById(id: string): Promise<CarWithBrand | null> {
  const { data: car } = await api.get<Car>(`/cars/${id}`);
  if (!car) return null;
  const [withBrand] = await attachBrands([car]);
  return withBrand;
}

export async function createCar(payload: Omit<Car, 'id' | 'createdAt' | 'sold'>): Promise<Car> {
  const { data } = await api.post<Car>('/cars', {
    ...payload,
    sold: 0,
    createdAt: new Date().toISOString(),
  });
  return data;
}

export async function updateCar(id: string, payload: Partial<Car>): Promise<Car> {
  const { data } = await api.patch<Car>(`/cars/${id}`, payload);
  return data;
}

export async function deleteCar(id: string): Promise<void> {
  await api.delete(`/cars/${id}`);
}
