import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Pencil, Trash2, FileDown, FileSpreadsheet, Search } from 'lucide-react';
import { getAllCarsRaw, createCar, updateCar, deleteCar } from '@/services/carService';
import { getBrands } from '@/services/brandService';
import { logActivity } from '@/services/activityService';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { useDebounce } from '@/hooks/useDebounce';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select, Textarea } from '@/components/ui/FormFields';
import { Badge, stockStatusTone } from '@/components/ui/Badge';
import { ReadoutPrice } from '@/components/ui/Misc';
import { TableRowSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/Misc';
import { exportCarsToPDF, exportCarsToExcel } from '@/utils/exportData';
import type { Car, CarWithBrand, FuelType, TransmissionType, StockStatus } from '@/types';

interface CarFormData {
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
  galleryText: string;
}

export default function ManageCarsPage() {
  const { user } = useAuth();
  const { showToast, confirmAction } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const debouncedSearch = useDebounce(search, 300);

  const { data: cars = [], isLoading } = useQuery({ queryKey: ['cars', 'all'], queryFn: getAllCarsRaw });
  const { data: brands = [] } = useQuery({ queryKey: ['brands'], queryFn: getBrands });

  const brandMap = new Map(brands.map((b) => [b.id, b]));
  const carsWithBrand: CarWithBrand[] = cars.map((c) => ({
    ...c,
    brand: brandMap.get(c.brandId) ?? { id: c.brandId, name: '-', logo: '' },
  }));

  const filteredCars = carsWithBrand.filter((c) =>
    c.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CarFormData>();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['cars'] });
    queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
    queryClient.invalidateQueries({ queryKey: ['activity-logs'] });
  };

  const createMutation = useMutation({
    mutationFn: (payload: Omit<Car, 'id' | 'createdAt' | 'sold'>) => createCar(payload),
    onSuccess: async (newCar) => {
      await logActivity({
        userId: user!.id,
        userName: user!.name,
        action: 'Menambahkan mobil baru',
        target: newCar.name,
      });
      invalidate();
      showToast('Mobil berhasil ditambahkan', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal menambahkan mobil', 'error'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Car> }) => updateCar(id, payload),
    onSuccess: async (updated) => {
      await logActivity({
        userId: user!.id,
        userName: user!.name,
        action: 'Memperbarui data mobil',
        target: updated.name,
      });
      invalidate();
      showToast('Mobil berhasil diperbarui', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal memperbarui mobil', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteCar(id),
    onSuccess: () => {
      invalidate();
      showToast('Mobil berhasil dihapus', 'success');
    },
    onError: () => showToast('Gagal menghapus mobil', 'error'),
  });

  function openCreateModal() {
    setEditingCar(null);
    reset({
      name: '',
      brandId: brands[0]?.id || '',
      year: new Date().getFullYear(),
      price: 0,
      description: '',
      transmission: 'Automatic',
      fuel: 'Bensin',
      color: '',
      stockStatus: 'Tersedia',
      stockQty: 1,
      mainImage: '',
      galleryText: '',
    });
    setModalOpen(true);
  }

  function openEditModal(car: Car) {
    setEditingCar(car);
    reset({
      name: car.name,
      brandId: car.brandId,
      year: car.year,
      price: car.price,
      description: car.description,
      transmission: car.transmission,
      fuel: car.fuel,
      color: car.color,
      stockStatus: car.stockStatus,
      stockQty: car.stockQty,
      mainImage: car.mainImage,
      galleryText: car.gallery.join(', '),
    });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingCar(null);
  }

  function onSubmit(data: CarFormData) {
    const gallery = data.galleryText
      .split(',')
      .map((url) => url.trim())
      .filter(Boolean);

    const payload = {
      name: data.name,
      brandId: data.brandId,
      year: Number(data.year),
      price: Number(data.price),
      description: data.description,
      transmission: data.transmission,
      fuel: data.fuel,
      color: data.color,
      stockStatus: data.stockStatus,
      stockQty: Number(data.stockQty),
      mainImage: data.mainImage,
      gallery: gallery.length > 0 ? gallery : [data.mainImage],
    };

    if (editingCar) {
      updateMutation.mutate({ id: editingCar.id, payload });
    } else {
      createMutation.mutate(payload);
    }
  }

  async function handleDelete(car: Car) {
    const confirmed = await confirmAction('Hapus mobil ini?', `${car.name} akan dihapus secara permanen.`);
    if (confirmed) deleteMutation.mutate(car.id);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-steel-100">Kelola Mobil</h2>
          <p className="mt-1 text-sm text-steel-500">Tambah, ubah, atau hapus data mobil pada katalog.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" icon={<FileDown size={15} />} onClick={() => exportCarsToPDF(carsWithBrand)}>
            Export PDF
          </Button>
          <Button variant="secondary" size="sm" icon={<FileSpreadsheet size={15} />} onClick={() => exportCarsToExcel(carsWithBrand)}>
            Export Excel
          </Button>
          <Button size="sm" icon={<Plus size={15} />} onClick={openCreateModal}>
            Tambah Mobil
          </Button>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama mobil..."
          className="w-full rounded-lg border border-carbon-600 bg-carbon-800 py-2.5 pl-9 pr-3 text-sm text-steel-100 placeholder:text-steel-500 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none"
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-carbon-700 bg-carbon-800">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-carbon-700 bg-carbon-700/30 text-xs uppercase tracking-wide text-steel-500">
            <tr>
              <th className="px-4 py-3">Mobil</th>
              <th className="px-4 py-3">Merek</th>
              <th className="px-4 py-3">Tahun</th>
              <th className="px-4 py-3">Harga</th>
              <th className="px-4 py-3">Stok</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-carbon-700">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} columns={6} />)
            ) : filteredCars.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10">
                  <EmptyState title="Belum ada data mobil" description="Tambahkan mobil pertama Anda." />
                </td>
              </tr>
            ) : (
              filteredCars.map((car) => (
                <tr key={car.id} className="hover:bg-carbon-700/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={car.mainImage} alt={car.name} className="h-10 w-14 rounded-lg object-cover" />
                      <span className="font-medium text-steel-100">{car.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-steel-400">{car.brand.name}</td>
                  <td className="px-4 py-3 text-steel-400">{car.year}</td>
                  <td className="px-4 py-3"><ReadoutPrice value={car.price} className="text-xs" /></td>
                  <td className="px-4 py-3">
                    <Badge tone={stockStatusTone(car.stockStatus)}>{car.stockStatus} ({car.stockQty})</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEditModal(car)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-amber-400" aria-label="Edit">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => handleDelete(car)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-danger-400" aria-label="Hapus">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingCar ? 'Edit Mobil' : 'Tambah Mobil'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Nama Mobil" {...register('name', { required: 'Wajib diisi' })} error={errors.name?.message} />
            <Select label="Merek" {...register('brandId', { required: 'Wajib dipilih' })} error={errors.brandId?.message}>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </Select>
            <Input label="Tahun" type="number" {...register('year', { required: true, valueAsNumber: true })} />
            <Input label="Harga (Rp)" type="number" {...register('price', { required: true, valueAsNumber: true })} />
            <Select label="Transmisi" {...register('transmission')}>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="CVT">CVT</option>
            </Select>
            <Select label="Bahan Bakar" {...register('fuel')}>
              <option value="Bensin">Bensin</option>
              <option value="Diesel">Diesel</option>
              <option value="Listrik">Listrik</option>
              <option value="Hybrid">Hybrid</option>
            </Select>
            <Input label="Warna" {...register('color', { required: 'Wajib diisi' })} error={errors.color?.message} />
            <Select label="Status Stok" {...register('stockStatus')}>
              <option value="Tersedia">Tersedia</option>
              <option value="Terbatas">Terbatas</option>
              <option value="Habis">Habis</option>
            </Select>
            <Input label="Jumlah Stok" type="number" {...register('stockQty', { required: true, valueAsNumber: true })} />
          </div>

          <Textarea label="Deskripsi" {...register('description', { required: 'Wajib diisi' })} error={errors.description?.message} />
          <Input label="URL Foto Utama" placeholder="https://..." {...register('mainImage', { required: 'Wajib diisi' })} error={errors.mainImage?.message} />
          <Textarea
            label="URL Galeri Foto (pisahkan dengan koma)"
            placeholder="https://foto1.jpg, https://foto2.jpg"
            {...register('galleryText')}
          />

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Batal</Button>
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editingCar ? 'Simpan Perubahan' : 'Tambah Mobil'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
