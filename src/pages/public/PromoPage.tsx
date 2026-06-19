import { useQuery } from '@tanstack/react-query';
import { getActivePromos } from '@/services/promoService';
import { PromoCard } from '@/components/PromoTestimonialCards';
import { CarCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/Misc';
import { Megaphone } from 'lucide-react';

export default function PromoPage() {
  const { data: promos = [], isLoading } = useQuery({
    queryKey: ['promos', 'active'],
    queryFn: getActivePromos,
  });

  return (
    <div className="bg-carbon-950 min-h-screen">
      <div className="border-b border-carbon-800 bg-carbon-900 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-steel-100">Promo Showroom</h1>
          <p className="mt-2 text-steel-400">Penawaran terbaik yang sedang berlangsung di AutoLux.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <CarCardSkeleton key={i} />
            ))}
          </div>
        ) : promos.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {promos.map((promo, i) => (
              <PromoCard key={promo.id} promo={promo} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Megaphone size={36} />}
            title="Belum ada promo aktif"
            description="Pantau terus halaman ini untuk mendapatkan penawaran terbaru dari kami."
          />
        )}
      </div>
    </div>
  );
}
