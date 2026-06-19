import { useQuery } from '@tanstack/react-query';
import { Car, CalendarCheck, Megaphone, MessageSquareQuote, Users, Activity } from 'lucide-react';
import { getDashboardStats } from '@/services/dashboardService';
import { getActivityLogs } from '@/services/activityService';
import { StatCard } from '@/components/charts/StatCard';
import { CarsSoldChart, BookingsChart } from '@/components/charts/DashboardCharts';
import { StatCardSkeleton } from '@/components/ui/Skeleton';
import { timeAgo } from '@/utils/format';

export default function DashboardOverviewPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: getDashboardStats,
  });

  const { data: logs = [] } = useQuery({
    queryKey: ['activity-logs'],
    queryFn: getActivityLogs,
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-steel-100">Dashboard Overview</h2>
        <p className="mt-1 text-sm text-steel-500">Ringkasan performa showroom Anda hari ini.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {isLoading || !stats ? (
          Array.from({ length: 5 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard label="Total Mobil" value={stats.totalCars} icon={Car} tone="amber" />
            <StatCard label="Total Booking" value={stats.totalBookings} icon={CalendarCheck} tone="success" />
            <StatCard label="Total Promo" value={stats.totalPromos} icon={Megaphone} tone="info" />
            <StatCard label="Total Testimoni" value={stats.totalTestimonials} icon={MessageSquareQuote} tone="neutral" />
            <StatCard label="Total User" value={stats.totalUsers} icon={Users} tone="amber" />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-carbon-700 bg-carbon-800 p-5">
          <h3 className="font-display text-base font-semibold text-steel-100">Mobil Terjual per Bulan</h3>
          <p className="text-xs text-steel-500">Jumlah unit terjual sepanjang tahun berjalan</p>
          <div className="mt-4">
            {stats && <CarsSoldChart data={stats.carsSoldPerMonth} />}
          </div>
        </div>

        <div className="rounded-2xl border border-carbon-700 bg-carbon-800 p-5">
          <h3 className="font-display text-base font-semibold text-steel-100">Booking per Bulan</h3>
          <p className="text-xs text-steel-500">Jumlah pengajuan test drive sepanjang tahun berjalan</p>
          <div className="mt-4">
            {stats && <BookingsChart data={stats.bookingsPerMonth} />}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-carbon-700 bg-carbon-800 p-5">
        <div className="flex items-center gap-2">
          <Activity size={18} className="text-amber-400" />
          <h3 className="font-display text-base font-semibold text-steel-100">Aktivitas Terbaru</h3>
        </div>
        <div className="mt-4 space-y-3">
          {logs.length === 0 ? (
            <p className="text-sm text-steel-500">Belum ada aktivitas tercatat.</p>
          ) : (
            logs.slice(0, 6).map((log) => (
              <div key={log.id} className="flex items-center justify-between gap-3 border-b border-carbon-700 pb-3 last:border-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-sm text-steel-200">
                    <span className="font-medium text-steel-100">{log.userName}</span> {log.action}
                  </p>
                  <p className="text-xs text-steel-500 truncate">{log.target}</p>
                </div>
                <span className="shrink-0 text-xs text-steel-600">{timeAgo(log.timestamp)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
