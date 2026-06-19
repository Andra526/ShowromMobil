import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { getPromos, createPromo, updatePromo, deletePromo } from '@/services/promoService';
import { useToast } from '@/context/ToastContext';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/FormFields';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/Misc';
import { formatDate } from '@/utils/format';
import type { Promo } from '@/types';

interface PromoFormData {
  title: string;
  description: string;
  banner: string;
  startDate: string;
  endDate: string;
  active: boolean;
}

export default function ManagePromosPage() {
  const { showToast, confirmAction } = useToast();
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPromo, setEditingPromo] = useState<Promo | null>(null);

  const { data: promos = [], isLoading } = useQuery({ queryKey: ['promos'], queryFn: getPromos });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PromoFormData>();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['promos'] });
    queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
  };

  const createMutation = useMutation({
    mutationFn: createPromo,
    onSuccess: () => {
      invalidate();
      showToast('Promo berhasil ditambahkan', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal menambahkan promo', 'error'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Promo> }) => updatePromo(id, payload),
    onSuccess: () => {
      invalidate();
      showToast('Promo berhasil diperbarui', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal memperbarui promo', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: deletePromo,
    onSuccess: () => {
      invalidate();
      showToast('Promo berhasil dihapus', 'success');
    },
    onError: () => showToast('Gagal menghapus promo', 'error'),
  });

  function openCreateModal() {
    setEditingPromo(null);
    reset({ title: '', description: '', banner: '', startDate: '', endDate: '', active: true });
    setModalOpen(true);
  }

  function openEditModal(promo: Promo) {
    setEditingPromo(promo);
    reset({ ...promo });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingPromo(null);
  }

  function onSubmit(data: PromoFormData) {
    const payload = { ...data, active: Boolean(data.active) };
    if (editingPromo) {
      updateMutation.mutate({ id: editingPromo.id, payload });
    } else {
      createMutation.mutate(payload);
    }
  }

  async function handleDelete(promo: Promo) {
    const confirmed = await confirmAction('Hapus promo ini?', `${promo.title} akan dihapus secara permanen.`);
    if (confirmed) deleteMutation.mutate(promo.id);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-steel-100">Kelola Promo</h2>
          <p className="mt-1 text-sm text-steel-500">Promo aktif akan otomatis tampil di Landing Page.</p>
        </div>
        <Button size="sm" icon={<Plus size={15} />} onClick={openCreateModal}>
          Tambah Promo
        </Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-steel-500">Memuat data...</p>
      ) : promos.length === 0 ? (
        <EmptyState title="Belum ada promo" description="Tambahkan promo pertama Anda." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {promos.map((promo) => (
            <div key={promo.id} className="overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-800">
              <img src={promo.banner} alt={promo.title} className="h-32 w-full object-cover" />
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-steel-100">{promo.title}</h3>
                  <Badge tone={promo.active ? 'success' : 'neutral'}>{promo.active ? 'Aktif' : 'Nonaktif'}</Badge>
                </div>
                <p className="mt-2 text-xs text-steel-500 line-clamp-2">{promo.description}</p>
                <p className="mt-2 text-xs text-steel-600">
                  {formatDate(promo.startDate)} – {formatDate(promo.endDate)}
                </p>
                <div className="mt-3 flex justify-end gap-2">
                  <button onClick={() => openEditModal(promo)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-amber-400" aria-label="Edit">
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => handleDelete(promo)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-danger-400" aria-label="Hapus">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingPromo ? 'Edit Promo' : 'Tambah Promo'} size="md">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Judul Promo" {...register('title', { required: 'Wajib diisi' })} error={errors.title?.message} />
          <Textarea label="Deskripsi" {...register('description', { required: 'Wajib diisi' })} error={errors.description?.message} />
          <Input label="URL Banner" placeholder="https://..." {...register('banner', { required: 'Wajib diisi' })} error={errors.banner?.message} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Tanggal Mulai" type="date" {...register('startDate', { required: 'Wajib diisi' })} error={errors.startDate?.message} />
            <Input label="Tanggal Berakhir" type="date" {...register('endDate', { required: 'Wajib diisi' })} error={errors.endDate?.message} />
          </div>
          <label className="flex items-center gap-2 text-sm text-steel-300">
            <input type="checkbox" {...register('active')} className="h-4 w-4 rounded border-carbon-600 bg-carbon-800 text-amber-500 focus:ring-amber-400" />
            Tampilkan promo ini di Landing Page
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Batal</Button>
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editingPromo ? 'Simpan' : 'Tambah'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
