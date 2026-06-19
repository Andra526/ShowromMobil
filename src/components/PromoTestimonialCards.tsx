import { motion } from 'framer-motion';
import { CalendarRange } from 'lucide-react';
import type { Promo, Testimonial } from '@/types';
import { formatDate } from '@/utils/format';
import { StarRating } from '@/components/ui/Misc';

export function PromoCard({ promo, index = 0 }: { promo: Promo; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.3) }}
      className="overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-800"
    >
      <div className="relative h-40 overflow-hidden">
        <img src={promo.banner} alt={promo.title} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/90 via-carbon-950/10 to-transparent" />
      </div>
      <div className="p-5">
        <h3 className="font-display text-base font-semibold text-steel-100">{promo.title}</h3>
        <p className="mt-2 text-sm text-steel-400 leading-relaxed line-clamp-3">{promo.description}</p>
        <div className="mt-4 flex items-center gap-1.5 text-xs text-steel-500">
          <CalendarRange size={14} className="text-amber-400" />
          {formatDate(promo.startDate)} – {formatDate(promo.endDate)}
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialCard({ testimonial, index = 0 }: { testimonial: Testimonial; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.3) }}
      className="rounded-2xl border border-carbon-700 bg-carbon-800 p-6"
    >
      <StarRating rating={testimonial.rating} />
      <p className="mt-4 text-sm text-steel-300 leading-relaxed">&ldquo;{testimonial.comment}&rdquo;</p>
      <div className="mt-5 flex items-center gap-3">
        <img
          src={testimonial.photo}
          alt={testimonial.customerName}
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-medium text-steel-100">{testimonial.customerName}</p>
          <p className="text-xs text-steel-500">Pelanggan AutoLux</p>
        </div>
      </div>
    </motion.div>
  );
}
