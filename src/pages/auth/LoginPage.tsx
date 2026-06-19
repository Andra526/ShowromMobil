import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Car, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import type { LoginPayload } from '@/types';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginPayload) => {
    try {
      await login(data);
      showToast('Login berhasil, selamat datang kembali!', 'success');
      const redirectTo = (location.state as { from?: Location })?.from?.pathname || '/admin/dashboard';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Login gagal', 'error');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-showroom-floor px-4 py-12">
      <div className="absolute inset-0 bg-spotlight pointer-events-none" />
      <div className="relative w-full max-w-md">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-carbon-950">
              <Car size={24} strokeWidth={2.5} />
            </span>
            <span className="font-display text-xl font-bold text-steel-100">AutoLux</span>
          </Link>
          <h1 className="mt-6 font-display text-2xl font-bold text-steel-100">Login Admin</h1>
          <p className="mt-1.5 text-sm text-steel-500">Masuk untuk mengelola showroom Anda.</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-4 rounded-2xl border border-carbon-700 bg-carbon-800 p-7 shadow-card-lift"
        >
          <Input
            label="Email"
            type="email"
            placeholder="admin@autolux.id"
            {...register('email', { required: 'Email wajib diisi' })}
            error={errors.email?.message}
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              {...register('password', { required: 'Password wajib diisi' })}
              error={errors.password?.message}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-[34px] text-steel-500 hover:text-steel-300"
              aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <Button type="submit" fullWidth size="lg" loading={loading} icon={<LogIn size={18} />}>
            Masuk
          </Button>

          <div className="rounded-lg bg-carbon-700/50 px-4 py-3 text-xs text-steel-500">
            <p className="font-medium text-steel-400">Akun demo:</p>
            <p className="mt-1">Admin: admin@autolux.id / admin123</p>
            <p>Staff: staff@autolux.id / staff123</p>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-steel-500">
          <Link to="/" className="hover:text-amber-400 transition-colors">
            ← Kembali ke Beranda
          </Link>
        </p>
      </div>
    </div>
  );
}
