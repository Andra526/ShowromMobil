import { useSettings } from '@/hooks/useSettings';
import { Award, Users, ShieldCheck, Wrench } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const VALUES = [
  { icon: Award, title: 'Kualitas Terjamin', desc: 'Setiap unit melalui inspeksi menyeluruh sebelum sampai ke tangan Anda.' },
  { icon: Users, title: 'Layanan Personal', desc: 'Tim sales berpengalaman siap membantu sesuai kebutuhan Anda.' },
  { icon: ShieldCheck, title: 'Garansi Resmi', desc: 'Seluruh unit baru dilengkapi garansi resmi dari pabrikan.' },
  { icon: Wrench, title: 'Purna Jual Lengkap', desc: 'Layanan servis dan suku cadang tersedia di jaringan bengkel rekanan.' },
];

export default function AboutPage() {
  const { settings } = useSettings();

  return (
    <div className="bg-carbon-950 min-h-screen">
      <div className="border-b border-carbon-800 bg-carbon-900 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-steel-100 sm:text-4xl">
            Tentang {settings?.showroomName || 'AutoLux Showroom'}
          </h1>
          <p className="mt-4 text-steel-400 leading-relaxed">{settings?.aboutUs}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Mengapa Memilih Kami" title="Nilai yang Kami Junjung" />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-carbon-700 bg-carbon-800 p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <v.icon size={22} />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-steel-100">{v.title}</h3>
              <p className="mt-2 text-sm text-steel-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
