import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';
import { AdminTopbar } from './AdminTopbar';

const PAGE_TITLES: Record<string, string> = {
  '/admin/dashboard': 'Dashboard',
  '/admin/mobil': 'Kelola Mobil',
  '/admin/brand': 'Kelola Brand',
  '/admin/promo': 'Kelola Promo',
  '/admin/testimoni': 'Kelola Testimoni',
  '/admin/booking': 'Kelola Booking',
  '/admin/user': 'Kelola User',
  '/admin/pengaturan': 'Pengaturan Website',
};

export function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const pageTitle = PAGE_TITLES[location.pathname] || 'Dashboard';

  return (
    <div className="min-h-screen bg-carbon-900 text-steel-100 font-body">
      <AdminSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="lg:pl-64">
        <AdminTopbar onOpenMobileSidebar={() => setMobileOpen(true)} pageTitle={pageTitle} />
        <main className="p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
