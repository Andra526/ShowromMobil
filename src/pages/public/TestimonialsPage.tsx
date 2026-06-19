import { useQuery } from '@tanstack/react-query';
import { getTestimonials } from '@/services/testimonialService';
import { TestimonialCard } from '@/components/PromoTestimonialCards';
import { CarCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/Misc';
import { MessageSquareQuote } from 'lucide-react';

export default function TestimonialsPage() {
  const { data: testimonials = [], isLoading } = useQuery({
    queryKey: ['testimonials'],
    queryFn: getTestimonials,
  });

  return (
    <div className="bg-carbon-950 min-h-screen">
      <div className="border-b border-carbon-800 bg-carbon-900 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold text-steel-100">Testimoni Pelanggan</h1>
          <p className="mt-2 text-steel-400">Apa kata mereka yang telah berbelanja di AutoLux Showroom.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <CarCardSkeleton key={i} />
            ))}
          </div>
        ) : testimonials.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState icon={<MessageSquareQuote size={36} />} title="Belum ada testimoni" />
        )}
      </div>
    </div>
  );
}
