import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

export default function ContactPage() {
  const { settings } = useSettings();

  return (
    <div className="bg-carbon-950 min-h-screen">
      <div className="border-b border-carbon-800 bg-carbon-900 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-steel-100">Kontak Kami</h1>
          <p className="mt-2 text-steel-400">Kunjungi showroom kami atau hubungi tim sales untuk informasi lebih lanjut.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-5">
            <ContactItem icon={MapPin} label="Alamat" value={settings?.address || '-'} />
            <ContactItem icon={Phone} label="Telepon" value={settings?.phone || '-'} />
            <ContactItem icon={Mail} label="Email" value={settings?.email || '-'} />
            <ContactItem icon={Clock} label="Jam Operasional" value={settings?.operationalHours || '-'} />
          </div>

          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-800">
              {settings?.mapEmbedUrl ? (
                <iframe
                  src={settings.mapEmbedUrl}
                  width="100%"
                  height="420"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Lokasi Showroom"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-96 items-center justify-center text-steel-500">Peta tidak tersedia</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactItem({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-carbon-700 bg-carbon-800 p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-steel-500">{label}</p>
        <p className="mt-1 text-sm text-steel-100">{value}</p>
      </div>
    </div>
  );
}
