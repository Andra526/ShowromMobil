import { Link } from 'react-router-dom';
import { Car, Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings';

export function PublicFooter() {
  const { settings } = useSettings();

  return (
    <footer className="border-t border-carbon-800 bg-carbon-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-carbon-950">
                <Car size={20} strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-bold text-steel-100">
                {settings?.showroomName || 'AutoLux Showroom'}
              </span>
            </div>
            <p className="mt-4 text-sm text-steel-500 leading-relaxed">
              Showroom mobil premium dengan layanan terpercaya sejak 2015.
            </p>
            <div className="mt-5 flex gap-3">
              {settings?.socialMedia?.facebook && (
                <a href={settings.socialMedia.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-lg bg-carbon-800 text-steel-400 hover:text-amber-400 transition-colors">
                  <Facebook size={16} />
                </a>
              )}
              {settings?.socialMedia?.instagram && (
                <a href={settings.socialMedia.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-lg bg-carbon-800 text-steel-400 hover:text-amber-400 transition-colors">
                  <Instagram size={16} />
                </a>
              )}
              {settings?.socialMedia?.twitter && (
                <a href={settings.socialMedia.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="flex h-9 w-9 items-center justify-center rounded-lg bg-carbon-800 text-steel-400 hover:text-amber-400 transition-colors">
                  <Twitter size={16} />
                </a>
              )}
              {settings?.socialMedia?.youtube && (
                <a href={settings.socialMedia.youtube} target="_blank" rel="noreferrer" aria-label="Youtube" className="flex h-9 w-9 items-center justify-center rounded-lg bg-carbon-800 text-steel-400 hover:text-amber-400 transition-colors">
                  <Youtube size={16} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-steel-100">Navigasi</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-steel-500">
              <li><Link to="/katalog" className="hover:text-amber-400 transition-colors">Katalog Mobil</Link></li>
              <li><Link to="/promo" className="hover:text-amber-400 transition-colors">Promo</Link></li>
              <li><Link to="/testimoni" className="hover:text-amber-400 transition-colors">Testimoni</Link></li>
              <li><Link to="/tentang-kami" className="hover:text-amber-400 transition-colors">Tentang Kami</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-steel-100">Layanan</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-steel-500">
              <li><Link to="/katalog" className="hover:text-amber-400 transition-colors">Booking Test Drive</Link></li>
              <li><Link to="/kontak" className="hover:text-amber-400 transition-colors">Hubungi Sales</Link></li>
              <li><Link to="/login" className="hover:text-amber-400 transition-colors">Login Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-steel-100">Kontak</h4>
            <ul className="mt-4 space-y-3 text-sm text-steel-500">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-amber-400" />
                <span>{settings?.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-amber-400" />
                <span>{settings?.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-amber-400" />
                <span>{settings?.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-carbon-800 pt-6 text-center text-xs text-steel-600">
          © {new Date().getFullYear()} {settings?.showroomName || 'AutoLux Showroom'}. Seluruh hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
}
