import { type InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, id, ...rest }, ref) => {
    const inputId = id || rest.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-steel-400">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full rounded-lg border bg-carbon-800 px-3.5 py-2.5 text-sm text-steel-100 placeholder:text-steel-500',
            'border-carbon-600 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none transition-colors',
            error && 'border-danger-500 focus:border-danger-500 focus:ring-danger-500',
            className
          )}
          {...rest}
        />
        {hint && !error && <span className="text-xs text-steel-500">{hint}</span>}
        {error && <span className="text-xs text-danger-400">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
