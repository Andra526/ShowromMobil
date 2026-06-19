import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { getCars } from '@/services/carService';
import { getBrands } from '@/services/brandService';
import { useDebounce } from '@/hooks/useDebounce';
import { CarCard } from '@/components/CarCard';
import { CarCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/Misc';
import { Pagination } from '@/components/ui/Pagination';
import { Select } from '@/components/ui/FormFields';
import { Button } from '@/components/ui/Button';
import type { CarFilters } from '@/types';

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [brandId, setBrandId] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [year, setYear] = useState('');
  const [sort, setSort] = useState<CarFilters['sort']>('newest');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const debouncedSearch = useDebounce(search, 400);

  const { data: brands = [] } = useQuery({ queryKey: ['brands'], queryFn: getBrands });

  const filters: CarFilters = useMemo(() => {
    const [min, max] = priceRange ? priceRange.split('-').map(Number) : [undefined, undefined];
    return {
      search: debouncedSearch || undefined,
      brandId: brandId || undefined,
      minPrice: min,
      maxPrice: max,
      year: year ? Number(year) : undefined,
      sort,
      page,
      limit: 8,
    };
  }, [debouncedSearch, brandId, priceRange, year, sort, page]);

  const { data, isLoading } = useQuery({
    queryKey: ['cars', filters],
    queryFn: () => getCars(filters),
  });

  const resetFilters = () => {
    setSearch('');
    setBrandId('');
    setPriceRange('');
    setYear('');
    setSort('newest');
    setPage(1);
  };

  const hasActiveFilters = search || brandId || priceRange || year;

  return (
    <div className="bg-carbon-950 min-h-screen">
      <div className="border-b border-carbon-800 bg-carbon-900 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-steel-100">Katalog Mobil</h1>
          <p className="mt-2 text-steel-400">Jelajahi koleksi lengkap mobil premium kami.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search + filter toggle */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-500" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Cari nama mobil..."
              className="w-full rounded-xl border border-carbon-600 bg-carbon-800 py-3 pl-11 pr-4 text-sm text-steel-100 placeholder:text-steel-500 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none transition-colors"
            />
          </div>
          <Button
            variant="secondary"
            icon={<SlidersHorizontal size={16} />}
            onClick={() => setShowFilters((s) => !s)}
            className="sm:hidden"
          >
            Filter
          </Button>
        </div>

        {/* Filter row */}
        <div className={`mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4 ${showFilters ? 'grid' : 'hidden sm:grid'}`}>
          <Select
            value={brandId}
            onChange={(e) => {
              setBrandId(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Semua Merek</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </Select>

          <Select
            value={priceRange}
            onChange={(e) => {
              setPriceRange(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Semua Harga</option>
            <option value="0-500000000">Di bawah Rp 500 Juta</option>
            <option value="500000000-1000000000">Rp 500 Juta – 1 Miliar</option>
            <option value="1000000000-2000000000">Di atas Rp 1 Miliar</option>
          </Select>

          <Select
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              setPage(1);
            }}
          >
            <option value="">Semua Tahun</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
          </Select>

          <Select value={sort} onChange={(e) => setSort(e.target.value as CarFilters['sort'])}>
            <option value="newest">Terbaru</option>
            <option value="price_asc">Harga: Rendah ke Tinggi</option>
            <option value="price_desc">Harga: Tinggi ke Rendah</option>
          </Select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="mt-3 flex items-center gap-1.5 text-xs font-medium text-amber-400 hover:text-amber-300"
          >
            <X size={14} /> Hapus semua filter
          </button>
        )}

        {/* Results */}
        <div className="mt-8">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <CarCardSkeleton key={i} />
              ))}
            </div>
          ) : data && data.data.length > 0 ? (
            <>
              <p className="mb-5 text-sm text-steel-500">
                Menampilkan {data.data.length} dari {data.total} mobil
              </p>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {data.data.map((car, i) => (
                  <CarCard key={car.id} car={car} index={i} />
                ))}
              </div>
              <div className="mt-10">
                <Pagination page={data.page} totalPages={data.totalPages} onPageChange={setPage} />
              </div>
            </>
          ) : (
            <EmptyState
              title="Tidak ada mobil ditemukan"
              description="Coba ubah kata kunci pencarian atau filter yang digunakan."
              action={
                <Button variant="outline" onClick={resetFilters}>
                  Reset Filter
                </Button>
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
