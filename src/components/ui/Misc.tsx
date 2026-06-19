import type { ReactNode } from 'react';
import { Star } from 'lucide-react';
import { formatCurrency } from '@/utils/format';

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-carbon-600 py-16 px-6 text-center">
      {icon && <div className="text-steel-500">{icon}</div>}
      <h3 className="font-display text-base font-semibold text-steel-200">{title}</h3>
      {description && <p className="max-w-sm text-sm text-steel-500">{description}</p>}
      {action}
    </div>
  );
}

/** Signature element: dashboard-readout numerals for price displays, mono font + amber tick mark */
export function ReadoutPrice({ value, className = '' }: { value: number; className?: string }) {
  return <span className={`readout text-amber-400 font-semibold ${className}`}>{formatCurrency(value)}</span>;
}

export function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating ${rating} dari 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-steel-600'}
        />
      ))}
    </div>
  );
}
