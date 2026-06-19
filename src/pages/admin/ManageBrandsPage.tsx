import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { getBrands, createBrand, updateBrand, deleteBrand } from '@/services/brandService';
import { useToast } from '@/context/ToastContext';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { EmptyState } from '@/components/ui/Misc';
import type { Brand } from '@/types';

interface BrandFormData {
  name: string;
  logo: string;
}

export default function ManageBrandsPage() {
  const { showToast, confirmAction } = useToast();
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  const { data: brands = [], isLoading } = useQuery({ queryKey: ['brands'], queryFn: getBrands });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BrandFormData>();

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['brands'] });

  const createMutation = useMutation({
    mutationFn: createBrand,
    onSuccess: () => {
      invalidate();
      showToast('Brand berhasil ditambahkan', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal menambahkan brand', 'error'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Brand> }) => updateBrand(id, payload),
    onSuccess: () => {
      invalidate();
      showToast('Brand berhasil diperbarui', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal memperbarui brand', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBrand,
    onSuccess: () => {
      invalidate();
      showToast('Brand berhasil dihapus', 'success');
    },
    onError: () => showToast('Gagal menghapus brand', 'error'),
  });

  function openCreateModal() {
    setEditingBrand(null);
    reset({ name: '', logo: '' });
    setModalOpen(true);
  }

  function openEditModal(brand: Brand) {
    setEditingBrand(brand);
    reset({ name: brand.name, logo: brand.logo });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingBrand(null);
  }

  function onSubmit(data: BrandFormData) {
    if (editingBrand) {
      updateMutation.mutate({ id: editingBrand.id, payload: data });
    } else {
      createMutation.mutate(data);
    }
  }

  async function handleDelete(brand: Brand) {
    const confirmed = await confirmAction('Hapus brand ini?', `${brand.name} akan dihapus secara permanen.`);
    if (confirmed) deleteMutation.mutate(brand.id);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-steel-100">Kelola Brand</h2>
          <p className="mt-1 text-sm text-steel-500">Kelola daftar brand mobil yang tersedia.</p>
        </div>
        <Button size="sm" icon={<Plus size={15} />} onClick={openCreateModal}>
          Tambah Brand
        </Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-steel-500">Memuat data...</p>
      ) : brands.length === 0 ? (
        <EmptyState title="Belum ada brand" description="Tambahkan brand pertama Anda." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((brand) => (
            <div key={brand.id} className="rounded-2xl border border-carbon-700 bg-carbon-800 p-5 text-center">
              <img src={brand.logo} alt={brand.name} className="mx-auto h-12 w-auto object-contain" />
              <p className="mt-3 font-display text-sm font-semibold text-steel-100">{brand.name}</p>
              <div className="mt-4 flex justify-center gap-2">
                <button onClick={() => openEditModal(brand)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-amber-400" aria-label="Edit">
                  <Pencil size={15} />
                </button>
                <button onClick={() => handleDelete(brand)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-danger-400" aria-label="Hapus">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingBrand ? 'Edit Brand' : 'Tambah Brand'} size="sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Nama Brand" {...register('name', { required: 'Wajib diisi' })} error={errors.name?.message} />
          <Input label="URL Logo" placeholder="https://..." {...register('logo', { required: 'Wajib diisi' })} error={errors.logo?.message} />
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Batal</Button>
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editingBrand ? 'Simpan' : 'Tambah'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
