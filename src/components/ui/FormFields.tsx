import { type SelectHTMLAttributes, type TextareaHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, className, id, children, ...rest }, ref) => {
    const selectId = id || rest.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={selectId} className="text-sm font-medium text-steel-400">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={clsx(
              'w-full appearance-none rounded-lg border bg-carbon-800 px-3.5 py-2.5 pr-9 text-sm text-steel-100',
              'border-carbon-600 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none transition-colors',
              error && 'border-danger-500',
              className
            )}
            {...rest}
          >
            {children}
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-500 pointer-events-none" />
        </div>
        {error && <span className="text-xs text-danger-400">{error}</span>}
      </div>
    );
  }
);
Select.displayName = 'Select';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    const areaId = id || rest.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={areaId} className="text-sm font-medium text-steel-400">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={areaId}
          rows={4}
          className={clsx(
            'w-full rounded-lg border bg-carbon-800 px-3.5 py-2.5 text-sm text-steel-100 placeholder:text-steel-500 resize-y',
            'border-carbon-600 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none transition-colors',
            error && 'border-danger-500',
            className
          )}
          {...rest}
        />
        {error && <span className="text-xs text-danger-400">{error}</span>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';
