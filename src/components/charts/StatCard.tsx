import type { LucideIcon } from 'lucide-react';
import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  trend?: string;
  tone?: 'amber' | 'success' | 'info' | 'neutral';
}

const toneClasses = {
  amber: 'bg-amber-500/15 text-amber-400',
  success: 'bg-success-500/15 text-success-400',
  info: 'bg-blue-500/15 text-blue-400',
  neutral: 'bg-steel-500/15 text-steel-400',
};

export function StatCard({ label, value, icon: Icon, trend, tone = 'amber' }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-carbon-700 bg-carbon-800 p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-steel-500">{label}</p>
          <p className="readout mt-2 font-display text-2xl font-bold text-steel-100">
            {value.toLocaleString('id-ID')}
          </p>
        </div>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${toneClasses[tone]}`}>
          <Icon size={20} />
        </span>
      </div>
      {trend && (
        <p className="mt-3 flex items-center gap-1 text-xs text-success-400">
          <TrendingUp size={12} /> {trend}
        </p>
      )}
    </div>
  );
}
