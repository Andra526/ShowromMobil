import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import { getSettings } from '@/services/settingsService';
import { useUpdateSettings } from '@/hooks/useSettings';
import { useToast } from '@/context/ToastContext';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/FormFields';
import { Button } from '@/components/ui/Button';
import type { WebsiteSettings } from '@/types';

interface SettingsFormData {
  showroomName: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  heroBanner: string;
  heroTitle: string;
  aboutUs: string;
  operationalHours: string;
  mapEmbedUrl: string;
  facebook: string;
  instagram: string;
  twitter: string;
  youtube: string;
}

export default function WebsiteSettingsPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const updateSettings = useUpdateSettings();

  const { data: settings, isLoading } = useQuery({ queryKey: ['settings'], queryFn: getSettings });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormData>();

  useEffect(() => {
    if (settings) {
      reset({
        showroomName: settings.showroomName,
        logo: settings.logo,
        address: settings.address,
        phone: settings.phone,
        email: settings.email,
        whatsapp: settings.whatsapp,
        heroBanner: settings.heroBanner,
        heroTitle: settings.heroTitle,
        aboutUs: settings.aboutUs,
        operationalHours: settings.operationalHours,
        mapEmbedUrl: settings.mapEmbedUrl || '',
        facebook: settings.socialMedia.facebook || '',
        instagram: settings.socialMedia.instagram || '',
        twitter: settings.socialMedia.twitter || '',
        youtube: settings.socialMedia.youtube || '',
      });
    }
  }, [settings, reset]);

  async function onSubmit(data: SettingsFormData) {
    if (!settings) return;
    try {
      const payload: Partial<WebsiteSettings> = {
        showroomName: data.showroomName,
        logo: data.logo,
        address: data.address,
        phone: data.phone,
        email: data.email,
        whatsapp: data.whatsapp,
        heroBanner: data.heroBanner,
        heroTitle: data.heroTitle,
        aboutUs: data.aboutUs,
        operationalHours: data.operationalHours,
        mapEmbedUrl: data.mapEmbedUrl,
        socialMedia: {
          facebook: data.facebook,
          instagram: data.instagram,
          twitter: data.twitter,
          youtube: data.youtube,
        },
      };
      await updateSettings(settings.id, payload);
      queryClient.invalidateQueries({ queryKey: ['settings'] });
      showToast('Pengaturan website berhasil disimpan', 'success');
    } catch {
      showToast('Gagal menyimpan pengaturan', 'error');
    }
  }

  if (isLoading || !settings) {
    return <p className="text-sm text-steel-500">Memuat pengaturan...</p>;
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold text-steel-100">Pengaturan Website</h2>
        <p className="mt-1 text-sm text-steel-500">Perubahan akan langsung tampil pada Landing Page.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <section className="rounded-2xl border border-carbon-700 bg-carbon-800 p-6">
          <h3 className="font-display text-base font-semibold text-steel-100">Identitas Showroom</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Nama Showroom" {...register('showroomName', { required: 'Wajib diisi' })} error={errors.showroomName?.message} />
            <Input label="URL Logo" {...register('logo')} />
          </div>
        </section>

        <section className="rounded-2xl border border-carbon-700 bg-carbon-800 p-6">
          <h3 className="font-display text-base font-semibold text-steel-100">Kontak</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Alamat" {...register('address', { required: 'Wajib diisi' })} error={errors.address?.message} />
            <Input label="Telepon" {...register('phone', { required: 'Wajib diisi' })} error={errors.phone?.message} />
            <Input label="Email" type="email" {...register('email', { required: 'Wajib diisi' })} error={errors.email?.message} />
            <Input label="Nomor WhatsApp (format: 628xxx)" {...register('whatsapp', { required: 'Wajib diisi' })} error={errors.whatsapp?.message} />
            <Input label="Jam Operasional" {...register('operationalHours')} />
            <Input label="URL Embed Google Maps" {...register('mapEmbedUrl')} />
          </div>
        </section>

        <section className="rounded-2xl border border-carbon-700 bg-carbon-800 p-6">
          <h3 className="font-display text-base font-semibold text-steel-100">Landing Page</h3>
          <div className="mt-4 space-y-4">
            <Input label="Judul Hero" {...register('heroTitle')} />
            <Input label="URL Banner Hero" {...register('heroBanner')} />
            <Textarea label="Tentang Kami" rows={5} {...register('aboutUs')} />
          </div>
        </section>

        <section className="rounded-2xl border border-carbon-700 bg-carbon-800 p-6">
          <h3 className="font-display text-base font-semibold text-steel-100">Sosial Media</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Facebook" {...register('facebook')} />
            <Input label="Instagram" {...register('instagram')} />
            <Input label="Twitter / X" {...register('twitter')} />
            <Input label="YouTube" {...register('youtube')} />
          </div>
        </section>

        <div className="flex justify-end">
          <Button type="submit" icon={<Save size={16} />} loading={isSubmitting}>
            Simpan Pengaturan
          </Button>
        </div>
      </form>
    </div>
  );
}
