import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Car, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSettings } from '@/hooks/useSettings';

const NAV_LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/katalog', label: 'Katalog Mobil' },
  { to: '/promo', label: 'Promo' },
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/testimoni', label: 'Testimoni' },
  { to: '/kontak', label: 'Kontak' },
];

export function PublicNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [navigate]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-carbon-950/90 backdrop-blur-md border-b border-carbon-800' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-carbon-950">
            <Car size={20} strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold text-steel-100">
            {settings?.showroomName?.split(' ')[0] || 'AutoLux'}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-amber-400' : 'text-steel-300 hover:text-steel-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <Link
              to="/admin/dashboard"
              className="rounded-lg bg-carbon-800 border border-carbon-600 px-4 py-2 text-sm font-medium text-steel-100 hover:bg-carbon-700 transition-colors"
            >
              Dashboard Admin
            </Link>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-carbon-950 shadow-glow-amber hover:bg-amber-600 transition-colors"
            >
              <LogIn size={16} />
              Login Admin
            </Link>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-steel-100 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-carbon-800 bg-carbon-950 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-carbon-800 text-amber-400' : 'text-steel-300'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to={isAuthenticated ? '/admin/dashboard' : '/login'}
              className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-carbon-950"
            >
              <LogIn size={16} />
              {isAuthenticated ? 'Dashboard Admin' : 'Login Admin'}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
