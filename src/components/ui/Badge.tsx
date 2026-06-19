import type { ReactNode } from 'react';
import clsx from 'clsx';

type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const toneClasses: Record<BadgeTone, string> = {
  success: 'bg-success-500/15 text-success-400 border-success-500/30',
  warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  danger: 'bg-danger-500/15 text-danger-400 border-danger-500/30',
  info: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  neutral: 'bg-steel-500/15 text-steel-400 border-steel-500/30',
};

export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium',
        toneClasses[tone]
      )}
    >
      {children}
    </span>
  );
}

export function stockStatusTone(status: string): BadgeTone {
  if (status === 'Tersedia') return 'success';
  if (status === 'Terbatas') return 'warning';
  return 'danger';
}

export function bookingStatusTone(status: string): BadgeTone {
  switch (status) {
    case 'Disetujui':
      return 'success';
    case 'Pending':
      return 'warning';
    case 'Selesai':
      return 'info';
    case 'Ditolak':
      return 'danger';
    default:
      return 'neutral';
  }
}
