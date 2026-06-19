import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, Controller } from 'react-hook-form';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from '@/services/testimonialService';
import { useToast } from '@/context/ToastContext';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/FormFields';
import { StarRating } from '@/components/ui/Misc';
import { EmptyState } from '@/components/ui/Misc';
import type { Testimonial } from '@/types';

interface TestimonialFormData {
  customerName: string;
  photo: string;
  rating: number;
  comment: string;
}

export default function ManageTestimonialsPage() {
  const { showToast, confirmAction } = useToast();
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

  const { data: testimonials = [], isLoading } = useQuery({ queryKey: ['testimonials'], queryFn: getTestimonials });

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<TestimonialFormData>();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
  };

  const createMutation = useMutation({
    mutationFn: createTestimonial,
    onSuccess: () => {
      invalidate();
      showToast('Testimoni berhasil ditambahkan', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal menambahkan testimoni', 'error'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<Testimonial> }) => updateTestimonial(id, payload),
    onSuccess: () => {
      invalidate();
      showToast('Testimoni berhasil diperbarui', 'success');
      closeModal();
    },
    onError: () => showToast('Gagal memperbarui testimoni', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTestimonial,
    onSuccess: () => {
      invalidate();
      showToast('Testimoni berhasil dihapus', 'success');
    },
    onError: () => showToast('Gagal menghapus testimoni', 'error'),
  });

  function openCreateModal() {
    setEditingTestimonial(null);
    reset({ customerName: '', photo: '', rating: 5, comment: '' });
    setModalOpen(true);
  }

  function openEditModal(testimonial: Testimonial) {
    setEditingTestimonial(testimonial);
    reset({ ...testimonial });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingTestimonial(null);
  }

  function onSubmit(data: TestimonialFormData) {
    const payload = { ...data, rating: Number(data.rating) };
    if (editingTestimonial) {
      updateMutation.mutate({ id: editingTestimonial.id, payload });
    } else {
      createMutation.mutate(payload);
    }
  }

  async function handleDelete(testimonial: Testimonial) {
    const confirmed = await confirmAction('Hapus testimoni ini?', `Testimoni dari ${testimonial.customerName} akan dihapus.`);
    if (confirmed) deleteMutation.mutate(testimonial.id);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-steel-100">Kelola Testimoni</h2>
          <p className="mt-1 text-sm text-steel-500">Testimoni akan otomatis tampil di Landing Page.</p>
        </div>
        <Button size="sm" icon={<Plus size={15} />} onClick={openCreateModal}>
          Tambah Testimoni
        </Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-steel-500">Memuat data...</p>
      ) : testimonials.length === 0 ? (
        <EmptyState title="Belum ada testimoni" description="Tambahkan testimoni pertama Anda." />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.id} className="rounded-2xl border border-carbon-700 bg-carbon-800 p-5">
              <StarRating rating={t.rating} size={14} />
              <p className="mt-3 text-sm text-steel-300 line-clamp-3">&ldquo;{t.comment}&rdquo;</p>
              <div className="mt-4 flex items-center gap-3">
                <img src={t.photo} alt={t.customerName} className="h-9 w-9 rounded-full object-cover" />
                <p className="text-sm font-medium text-steel-100">{t.customerName}</p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-carbon-700 pt-3">
                <button onClick={() => openEditModal(t)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-amber-400" aria-label="Edit">
                  <Pencil size={15} />
                </button>
                <button onClick={() => handleDelete(t)} className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-danger-400" aria-label="Hapus">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingTestimonial ? 'Edit Testimoni' : 'Tambah Testimoni'} size="sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Nama Pelanggan" {...register('customerName', { required: 'Wajib diisi' })} error={errors.customerName?.message} />
          <Input label="URL Foto" placeholder="https://..." {...register('photo', { required: 'Wajib diisi' })} error={errors.photo?.message} />

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-steel-400">Rating</label>
            <Controller
              control={control}
              name="rating"
              rules={{ required: true }}
              render={({ field }) => (
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => field.onChange(star)}
                      className="transition-transform hover:scale-110"
                      aria-label={`Beri rating ${star}`}
                    >
                      <Star
                        size={22}
                        className={star <= field.value ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-steel-600'}
                      />
                    </button>
                  ))}
                </div>
              )}
            />
          </div>

          <Textarea label="Komentar" {...register('comment', { required: 'Wajib diisi' })} error={errors.comment?.message} />

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Batal</Button>
            <Button type="submit" loading={createMutation.isPending || updateMutation.isPending}>
              {editingTestimonial ? 'Simpan' : 'Tambah'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
