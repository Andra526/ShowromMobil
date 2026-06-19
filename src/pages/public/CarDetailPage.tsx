import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import {
  ChevronLeft,
  Calendar,
  Gauge,
  Fuel,
  Palette,
  Package,
  MessageCircle,
  Loader2,
} from 'lucide-react';
import { getCarById } from '@/services/carService';
import { createBooking } from '@/services/bookingService';
import { useSettings } from '@/hooks/useSettings';
import { useToast } from '@/context/ToastContext';
import { Badge, stockStatusTone } from '@/components/ui/Badge';
import { ReadoutPrice } from '@/components/ui/Misc';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';

interface BookingFormData {
  customerName: string;
  phone: string;
  testDriveDate: string;
}

export default function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { settings } = useSettings();
  const { showToast } = useToast();
  const [activeImage, setActiveImage] = useState(0);

  const { data: car, isLoading } = useQuery({
    queryKey: ['car', id],
    queryFn: () => getCarById(id!),
    enabled: Boolean(id),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>();

  const bookingMutation = useMutation({
    mutationFn: (formData: BookingFormData) =>
      createBooking({ ...formData, carId: id!, notes: '' }),
    onSuccess: () => {
      showToast('Booking test drive berhasil dikirim! Tim kami akan segera menghubungi Anda.', 'success');
      reset();
    },
    onError: () => {
      showToast('Gagal mengirim booking. Silakan coba lagi.', 'error');
    },
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-steel-100">Mobil tidak ditemukan</h1>
        <p className="mt-2 text-steel-500">Mobil yang Anda cari mungkin sudah tidak tersedia.</p>
        <Link to="/katalog" className="mt-6 inline-block">
          <Button variant="outline">Kembali ke Katalog</Button>
        </Link>
      </div>
    );
  }

  const gallery = car.gallery.length > 0 ? car.gallery : [car.mainImage];
  const waMessage = encodeURIComponent(
    `Halo, saya tertarik dengan ${car.name} (${car.year}). Bisa minta info lebih lanjut?`
  );

  return (
    <div className="bg-carbon-950 min-h-screen pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Link to="/katalog" className="inline-flex items-center gap-1.5 text-sm text-steel-400 hover:text-amber-400 transition-colors">
          <ChevronLeft size={16} /> Kembali ke Katalog
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Gallery */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-800">
              <img src={gallery[activeImage]} alt={car.name} className="h-80 w-full object-cover sm:h-[420px]" />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto scrollbar-thin pb-1">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`h-20 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                      activeImage === i ? 'border-amber-400' : 'border-carbon-700'
                    }`}
                  >
                    <img src={img} alt={`${car.name} ${i + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-8">
              <h2 className="font-display text-lg font-semibold text-steel-100">Deskripsi</h2>
              <p className="mt-3 text-sm leading-relaxed text-steel-400">{car.description}</p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <SpecItem icon={Calendar} label="Tahun" value={String(car.year)} />
              <SpecItem icon={Gauge} label="Transmisi" value={car.transmission} />
              <SpecItem icon={Fuel} label="Bahan Bakar" value={car.fuel} />
              <SpecItem icon={Palette} label="Warna" value={car.color} />
            </div>
          </div>

          {/* Sidebar info + booking */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-carbon-700 bg-carbon-800 p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium uppercase tracking-wide text-steel-500">{car.brand.name}</p>
                <Badge tone={stockStatusTone(car.stockStatus)}>{car.stockStatus}</Badge>
              </div>
              <h1 className="mt-1.5 font-display text-2xl font-bold text-steel-100">{car.name}</h1>
              <div className="mt-3 flex items-center gap-2 text-sm text-steel-500">
                <Package size={14} /> Stok tersedia: {car.stockQty} unit
              </div>
              <div className="mt-4 border-t border-carbon-700 pt-4">
                <ReadoutPrice value={car.price} className="text-2xl" />
              </div>

              <a
                href={`https://wa.me/${settings?.whatsapp}?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-success-500 px-4 py-3 text-sm font-semibold text-white hover:bg-success-400 transition-colors"
              >
                <MessageCircle size={18} /> Hubungi Sales via WhatsApp
              </a>
            </div>

            {/* Booking form */}
            <div className="mt-6 rounded-2xl border border-carbon-700 bg-carbon-800 p-6">
              <h3 className="font-display text-base font-semibold text-steel-100">Booking Test Drive</h3>
              <p className="mt-1 text-xs text-steel-500">Isi formulir di bawah dan tim kami akan menghubungi Anda.</p>

              <form
                className="mt-5 space-y-4"
                onSubmit={handleSubmit((data) => bookingMutation.mutate(data))}
              >
                <Input
                  label="Nama Lengkap"
                  placeholder="Masukkan nama Anda"
                  {...register('customerName', { required: 'Nama wajib diisi' })}
                  error={errors.customerName?.message}
                />
                <Input
                  label="Nomor HP"
                  placeholder="081234567890"
                  {...register('phone', {
                    required: 'Nomor HP wajib diisi',
                    pattern: { value: /^[0-9]{9,14}$/, message: 'Nomor HP tidak valid' },
                  })}
                  error={errors.phone?.message}
                />
                <Input
                  label="Tanggal Test Drive"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  {...register('testDriveDate', { required: 'Tanggal wajib dipilih' })}
                  error={errors.testDriveDate?.message}
                />
                <Button
                  type="submit"
                  fullWidth
                  size="lg"
                  loading={bookingMutation.isPending}
                  icon={bookingMutation.isPending ? <Loader2 className="animate-spin" /> : undefined}
                >
                  Ajukan Booking
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecItem({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-carbon-700 bg-carbon-800 p-4">
      <Icon size={18} className="text-amber-400" />
      <p className="mt-2 text-xs text-steel-500">{label}</p>
      <p className="text-sm font-medium text-steel-100">{value}</p>
    </div>
  );
}
