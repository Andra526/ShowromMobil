import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, ShieldCheck, Award } from 'lucide-react';
import { getCars } from '@/services/carService';
import { getActivePromos } from '@/services/promoService';
import { getTestimonials } from '@/services/testimonialService';
import { useSettings } from '@/hooks/useSettings';
import { CarCard } from '@/components/CarCard';
import { CarCardSkeleton } from '@/components/ui/Skeleton';
import { StatCounter } from '@/components/StatCounter';
import { SectionHeading } from '@/components/SectionHeading';
import { PromoCard, TestimonialCard } from '@/components/PromoTestimonialCards';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  const { settings } = useSettings();

  const { data: catalog, isLoading: carsLoading } = useQuery({
    queryKey: ['cars', 'featured'],
    queryFn: () => getCars({ limit: 4, sort: 'newest' }),
  });

  const { data: promos = [] } = useQuery({
    queryKey: ['promos', 'active'],
    queryFn: getActivePromos,
  });

  const { data: testimonials = [] } = useQuery({
    queryKey: ['testimonials'],
    queryFn: getTestimonials,
  });

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-showroom-floor">
        <div className="absolute inset-0 bg-spotlight" />
        <div className="absolute inset-0 opacity-25">
          <img
            src={settings?.heroBanner}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/70 to-carbon-950/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-amber-400">
              Showroom Mobil Premium Terpercaya
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-steel-100 sm:text-5xl lg:text-6xl">
              {settings?.heroTitle || 'Temukan Mobil Impian Anda'}
            </h1>
            <p className="mt-5 max-w-lg text-base text-steel-400 sm:text-lg">
              Koleksi mobil premium dari brand terpercaya, proses transparan, dan layanan test drive yang mudah dijadwalkan kapan saja.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/katalog">
                <Button size="lg" icon={<ArrowRight size={18} />} className="flex-row-reverse" fullWidth>
                  Lihat Mobil
                </Button>
              </Link>
              <Link to="/katalog">
                <Button size="lg" variant="secondary" icon={<CalendarCheck size={18} />} fullWidth>
                  Booking Test Drive
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* spec-strip signature element */}
        <div className="relative border-t border-carbon-800 bg-carbon-900/80 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-carbon-800 px-4 sm:px-6 lg:px-8">
            <StatBlock icon={Award} label="Brand Resmi" value="6+" />
            <StatBlock icon={ShieldCheck} label="Garansi Resmi" value="100%" />
            <StatBlock icon={CalendarCheck} label="Layanan" value="7 Hari" />
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="border-b border-carbon-800 bg-carbon-950 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <StatCounter value={1280} suffix="+" label="Mobil Terjual" />
          <StatCounter value={950} suffix="+" label="Pelanggan Puas" />
          <StatCounter value={6} label="Brand Tersedia" />
        </div>
      </section>

      {/* CATALOG PREVIEW */}
      <section className="bg-carbon-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Katalog Pilihan"
            title="Unit Terbaru di Showroom Kami"
            description="Pilihan mobil terbaru dengan kondisi prima dan harga kompetitif, siap untuk Anda miliki."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {carsLoading
              ? Array.from({ length: 4 }).map((_, i) => <CarCardSkeleton key={i} />)
              : catalog?.data.map((car, i) => <CarCard key={car.id} car={car} index={i} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/katalog">
              <Button variant="outline" icon={<ArrowRight size={16} />} className="flex-row-reverse">
                Lihat Semua Katalog
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* PROMO */}
      {promos.length > 0 && (
        <section className="border-t border-carbon-800 bg-carbon-900 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Penawaran Spesial"
              title="Promo Berlangsung"
              description="Jangan lewatkan kesempatan memiliki mobil impian dengan penawaran terbaik."
            />
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {promos.map((promo, i) => (
                <PromoCard key={promo.id} promo={promo} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="bg-carbon-950 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Kata Pelanggan"
              title="Testimoni Pelanggan Kami"
              description="Pengalaman nyata dari pelanggan yang telah mempercayakan pembelian mobil mereka kepada kami."
            />
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {testimonials.slice(0, 4).map((t, i) => (
                <TestimonialCard key={t.id} testimonial={t} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-carbon-800 bg-gradient-to-br from-carbon-900 to-carbon-950 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-steel-100 sm:text-3xl">
            Siap Memiliki Mobil Impian Anda?
          </h2>
          <p className="mt-3 text-steel-400">
            Jadwalkan test drive sekarang dan rasakan langsung pengalaman berkendara terbaik.
          </p>
          <div className="mt-7">
            <Link to="/katalog">
              <Button size="lg" icon={<ArrowRight size={18} />} className="flex-row-reverse mx-auto">
                Booking Test Drive
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatBlock({ icon: Icon, label, value }: { icon: typeof Award; label: string; value: string }) {
  return (
    <div className="flex items-center justify-center gap-3 px-2 py-5 sm:py-6">
      <Icon size={20} className="shrink-0 text-amber-400" />
      <div className="text-left">
        <p className="font-display text-sm font-bold text-steel-100 sm:text-base">{value}</p>
        <p className="text-[11px] text-steel-500 sm:text-xs">{label}</p>
      </div>
    </div>
  );
}
