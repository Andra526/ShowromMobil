import { createContext, useContext, type ReactNode } from 'react';
import Swal from 'sweetalert2';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
  confirmAction: (title: string, text?: string) => Promise<boolean>;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const toastMixin = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  customClass: {
    popup: 'rounded-xl',
  },
});

export function ToastProvider({ children }: { children: ReactNode }) {
  const showToast = (message: string, type: ToastType = 'success') => {
    toastMixin.fire({ icon: type, title: message });
  };

  const confirmAction = async (title: string, text?: string): Promise<boolean> => {
    const result = await Swal.fire({
      title,
      text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#FF8A3D',
      cancelButtonColor: '#4D5563',
      confirmButtonText: 'Ya, lanjutkan',
      cancelButtonText: 'Batal',
      customClass: { popup: 'rounded-xl' },
    });
    return result.isConfirmed;
  };

  return (
    <ToastContext.Provider value={{ showToast, confirmAction }}>{children}</ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
