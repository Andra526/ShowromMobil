import { Link } from 'react-router-dom';
import { Calendar, Gauge, Fuel } from 'lucide-react';
import { motion } from 'framer-motion';
import type { CarWithBrand } from '@/types';
import { Badge, stockStatusTone } from '@/components/ui/Badge';
import { ReadoutPrice } from '@/components/ui/Misc';

export function CarCard({ car, index = 0 }: { car: CarWithBrand; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="group overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-800 transition-all duration-300 hover:border-amber-500/40 hover:shadow-card-lift"
    >
      <Link to={`/katalog/${car.id}`} className="block">
        <div className="relative h-44 overflow-hidden">
          <img
            src={car.mainImage}
            alt={car.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <Badge tone={stockStatusTone(car.stockStatus)}>{car.stockStatus}</Badge>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-carbon-950/80 to-transparent" />
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium uppercase tracking-wide text-steel-500">{car.brand.name}</p>
            <span className="flex items-center gap-1 text-xs text-steel-500">
              <Calendar size={12} /> {car.year}
            </span>
          </div>
          <h3 className="mt-1 font-display text-base font-semibold text-steel-100 truncate">{car.name}</h3>

          <div className="mt-2.5 flex items-center gap-3 text-xs text-steel-500">
            <span className="flex items-center gap-1">
              <Gauge size={12} /> {car.transmission}
            </span>
            <span className="flex items-center gap-1">
              <Fuel size={12} /> {car.fuel}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <ReadoutPrice value={car.price} className="text-base" />
            <span className="rounded-lg bg-carbon-700 px-3 py-1.5 text-xs font-medium text-steel-200 group-hover:bg-amber-500 group-hover:text-carbon-950 transition-colors">
              Detail
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
