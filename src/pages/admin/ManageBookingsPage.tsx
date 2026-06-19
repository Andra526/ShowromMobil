import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Trash2, Phone, Calendar } from 'lucide-react';
import { getBookings, updateBookingStatus, deleteBooking } from '@/services/bookingService';
import { useToast } from '@/context/ToastContext';
import { Badge, bookingStatusTone } from '@/components/ui/Badge';
import { Select } from '@/components/ui/FormFields';
import { TableRowSkeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/Misc';
import { formatDate, formatDateTime } from '@/utils/format';
import type { BookingStatus } from '@/types';

const STATUS_OPTIONS: BookingStatus[] = ['Pending', 'Disetujui', 'Selesai', 'Ditolak'];

export default function ManageBookingsPage() {
  const { showToast, confirmAction } = useToast();
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<string>('');

  const { data: bookings = [], isLoading } = useQuery({ queryKey: ['bookings'], queryFn: getBookings });

  const filtered = statusFilter ? bookings.filter((b) => b.status === statusFilter) : bookings;

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['bookings'] });
    queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
  };

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: BookingStatus }) => updateBookingStatus(id, status),
    onSuccess: () => {
      invalidate();
      showToast('Status booking berhasil diperbarui', 'success');
    },
    onError: () => showToast('Gagal memperbarui status', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      invalidate();
      showToast('Booking berhasil dihapus', 'success');
    },
    onError: () => showToast('Gagal menghapus booking', 'error'),
  });

  async function handleDelete(id: string, name: string) {
    const confirmed = await confirmAction('Hapus booking ini?', `Booking dari ${name} akan dihapus permanen.`);
    if (confirmed) deleteMutation.mutate(id);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-steel-100">Kelola Booking Test Drive</h2>
          <p className="mt-1 text-sm text-steel-500">Pantau dan kelola pengajuan test drive dari pengunjung.</p>
        </div>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="sm:w-48">
          <option value="">Semua Status</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </Select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-carbon-700 bg-carbon-800">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-carbon-700 bg-carbon-700/30 text-xs uppercase tracking-wide text-steel-500">
            <tr>
              <th className="px-4 py-3">Pelanggan</th>
              <th className="px-4 py-3">Mobil</th>
              <th className="px-4 py-3">Tanggal Test Drive</th>
              <th className="px-4 py-3">Diajukan</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-carbon-700">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} columns={6} />)
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10">
                  <EmptyState title="Belum ada booking" description="Booking test drive akan muncul di sini." />
                </td>
              </tr>
            ) : (
              filtered.map((booking) => (
                <tr key={booking.id} className="hover:bg-carbon-700/20 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium text-steel-100">{booking.customerName}</p>
                    <p className="flex items-center gap-1 text-xs text-steel-500"><Phone size={11} /> {booking.phone}</p>
                  </td>
                  <td className="px-4 py-3 text-steel-300">{booking.car?.name || '-'}</td>
                  <td className="px-4 py-3 text-steel-400">
                    <span className="flex items-center gap-1.5"><Calendar size={13} className="text-amber-400" /> {formatDate(booking.testDriveDate)}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-steel-500">{formatDateTime(booking.createdAt)}</td>
                  <td className="px-4 py-3">
                    <Select
                      value={booking.status}
                      onChange={(e) => statusMutation.mutate({ id: booking.id, status: e.target.value as BookingStatus })}
                      className="w-36 py-1.5 text-xs"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </Select>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleDelete(booking.id, booking.customerName)}
                        className="rounded-lg p-2 text-steel-400 hover:bg-carbon-700 hover:text-danger-400"
                        aria-label="Hapus"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((status) => (
          <Badge key={status} tone={bookingStatusTone(status)}>
            {status}: {bookings.filter((b) => b.status === status).length}
          </Badge>
        ))}
      </div>
    </div>
  );
}
