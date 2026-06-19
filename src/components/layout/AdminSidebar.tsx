import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Car,
  Tag,
  Megaphone,
  MessageSquareQuote,
  CalendarCheck,
  Users,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import clsx from 'clsx';

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'staff'] },
  { to: '/admin/mobil', label: 'Kelola Mobil', icon: Car, roles: ['admin', 'staff'] },
  { to: '/admin/brand', label: 'Kelola Brand', icon: Tag, roles: ['admin', 'staff'] },
  { to: '/admin/promo', label: 'Kelola Promo', icon: Megaphone, roles: ['admin', 'staff'] },
  { to: '/admin/testimoni', label: 'Kelola Testimoni', icon: MessageSquareQuote, roles: ['admin', 'staff'] },
  { to: '/admin/booking', label: 'Kelola Booking', icon: CalendarCheck, roles: ['admin', 'staff'] },
  { to: '/admin/user', label: 'Kelola User', icon: Users, roles: ['admin'] },
  { to: '/admin/pengaturan', label: 'Pengaturan Website', icon: Settings, roles: ['admin'] },
];

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const { user, logout } = useAuth();
  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(user?.role || 'staff'));

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-5 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-carbon-950">
          <Car size={20} strokeWidth={2.5} />
        </span>
        <div>
          <p className="font-display text-sm font-bold text-steel-100 leading-tight">AutoLux</p>
          <p className="text-xs text-steel-500 leading-tight">Admin Panel</p>
        </div>
        <button onClick={onCloseMobile} className="ml-auto rounded-lg p-1.5 text-steel-400 lg:hidden" aria-label="Tutup sidebar">
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-thin px-3 py-2">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    : 'text-steel-400 hover:bg-carbon-700 hover:text-steel-100 border border-transparent'
                )
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-carbon-700 p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <img
            src={user?.avatar || `https://i.pravatar.cc/80?u=${user?.id}`}
            alt={user?.name}
            className="h-9 w-9 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-steel-100">{user?.name}</p>
            <p className="truncate text-xs text-steel-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-danger-400 hover:bg-danger-500/10 transition-colors"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-carbon-700 lg:bg-carbon-800 lg:fixed lg:inset-y-0">
        {content}
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-carbon-950/70" onClick={onCloseMobile} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-carbon-800 border-r border-carbon-700">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
