import { Outlet } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { PublicNavbar } from './PublicNavbar';
import { PublicFooter } from './PublicFooter';
import { useSettings } from '@/hooks/useSettings';

export function PublicLayout() {
  const { settings } = useSettings();

  return (
    <div className="min-h-screen bg-carbon-950 text-steel-100 font-body">
      <PublicNavbar />
      <main>
        <Outlet />
      </main>
      <PublicFooter />

      {settings?.whatsapp && (
        <a
          href={`https://wa.me/${settings.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Hubungi kami via WhatsApp"
          className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-success-500 text-white shadow-card-lift hover:bg-success-400 transition-colors"
        >
          <MessageCircle size={26} fill="currentColor" className="text-white" />
        </a>
      )}
    </div>
  );
}
