import { useState, useRef } from 'react';
import { Menu, Search, Bell, Sun, Moon } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useTheme } from '@/context/ThemeContext';
import { useClickOutside } from '@/hooks/useClickOutside';
import { getNotifications, markNotificationRead } from '@/services/activityService';
import { timeAgo } from '@/utils/format';

interface TopbarProps {
  onOpenMobileSidebar: () => void;
  pageTitle: string;
}

export function AdminTopbar({ onOpenMobileSidebar, pageTitle }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [search, setSearch] = useState('');
  const notifRef = useRef<HTMLDivElement>(null!);
  useClickOutside(notifRef, () => setNotifOpen(false));

  const { data: notifications = [], refetch } = useQuery({
    queryKey: ['notifications'],
    queryFn: getNotifications,
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkRead = async (id: string) => {
    await markNotificationRead(id);
    refetch();
  };

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-carbon-700 bg-carbon-900/95 backdrop-blur px-4 py-3.5 sm:px-6">
      <button onClick={onOpenMobileSidebar} className="rounded-lg p-2 text-steel-300 hover:bg-carbon-700 lg:hidden" aria-label="Buka menu">
        <Menu size={20} />
      </button>

      <h1 className="hidden font-display text-lg font-semibold text-steel-100 sm:block">{pageTitle}</h1>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <div className="relative hidden sm:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari di seluruh data..."
            className="w-56 rounded-lg border border-carbon-600 bg-carbon-800 py-2 pl-9 pr-3 text-sm text-steel-100 placeholder:text-steel-500 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none transition-colors lg:w-72"
          />
        </div>

        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-steel-300 hover:bg-carbon-700 transition-colors"
          aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="relative rounded-lg p-2 text-steel-300 hover:bg-carbon-700 transition-colors"
            aria-label="Notifikasi"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-carbon-700 bg-carbon-800 shadow-card-lift overflow-hidden">
              <div className="border-b border-carbon-700 px-4 py-3">
                <p className="text-sm font-semibold text-steel-100">Notifikasi</p>
              </div>
              <div className="max-h-80 overflow-y-auto scrollbar-thin">
                {notifications.length === 0 ? (
                  <p className="px-4 py-6 text-center text-sm text-steel-500">Tidak ada notifikasi</p>
                ) : (
                  notifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => handleMarkRead(n.id)}
                      className={`block w-full border-b border-carbon-700 px-4 py-3 text-left transition-colors hover:bg-carbon-700 ${
                        !n.read ? 'bg-amber-500/5' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-steel-100">{n.title}</p>
                        {!n.read && <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />}
                      </div>
                      <p className="mt-0.5 text-xs text-steel-500">{n.message}</p>
                      <p className="mt-1 text-[11px] text-steel-600">{timeAgo(n.createdAt)}</p>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
