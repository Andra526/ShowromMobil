import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/store/queryClient';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { ProtectedRoute } from '@/routes/ProtectedRoute';

import { PublicLayout } from '@/components/layout/PublicLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';

import HomePage from '@/pages/public/HomePage';
import CatalogPage from '@/pages/public/CatalogPage';
import CarDetailPage from '@/pages/public/CarDetailPage';
import PromoPage from '@/pages/public/PromoPage';
import AboutPage from '@/pages/public/AboutPage';
import TestimonialsPage from '@/pages/public/TestimonialsPage';
import ContactPage from '@/pages/public/ContactPage';
import LoginPage from '@/pages/auth/LoginPage';
import NotFoundPage from '@/pages/NotFoundPage';

import DashboardOverviewPage from '@/pages/admin/DashboardOverviewPage';
import ManageCarsPage from '@/pages/admin/ManageCarsPage';
import ManageBrandsPage from '@/pages/admin/ManageBrandsPage';
import ManagePromosPage from '@/pages/admin/ManagePromosPage';
import ManageTestimonialsPage from '@/pages/admin/ManageTestimonialsPage';
import ManageBookingsPage from '@/pages/admin/ManageBookingsPage';
import ManageUsersPage from '@/pages/admin/ManageUsersPage';
import WebsiteSettingsPage from '@/pages/admin/WebsiteSettingsPage';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <BrowserRouter>
              <Routes>
                {/* Public site */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/katalog" element={<CatalogPage />} />
                  <Route path="/katalog/:id" element={<CarDetailPage />} />
                  <Route path="/promo" element={<PromoPage />} />
                  <Route path="/tentang-kami" element={<AboutPage />} />
                  <Route path="/testimoni" element={<TestimonialsPage />} />
                  <Route path="/kontak" element={<ContactPage />} />
                </Route>

                {/* Auth */}
                <Route path="/login" element={<LoginPage />} />

                {/* Admin dashboard — protected */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Navigate to="/admin/dashboard" replace />} />
                    <Route path="dashboard" element={<DashboardOverviewPage />} />
                    <Route path="mobil" element={<ManageCarsPage />} />
                    <Route path="brand" element={<ManageBrandsPage />} />
                    <Route path="promo" element={<ManagePromosPage />} />
                    <Route path="testimoni" element={<ManageTestimonialsPage />} />
                    <Route path="booking" element={<ManageBookingsPage />} />

                    {/* Admin-only routes */}
                    <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                      <Route path="user" element={<ManageUsersPage />} />
                      <Route path="pengaturan" element={<WebsiteSettingsPage />} />
                    </Route>
                  </Route>
                </Route>

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </BrowserRouter>
          </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
