import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-carbon-950 px-4 text-center">
      <p className="readout justify-center font-display text-6xl font-bold text-amber-400">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-steel-100">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-steel-500">Halaman yang Anda cari mungkin telah dipindahkan atau dihapus.</p>
      <Link to="/" className="mt-7">
        <Button>Kembali ke Beranda</Button>
      </Link>
    </div>
  );
}
