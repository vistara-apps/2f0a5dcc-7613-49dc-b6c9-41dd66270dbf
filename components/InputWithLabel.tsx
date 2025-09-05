'use client';

import { forwardRef } from 'react';

interface InputWithLabelProps {
  label: string;
  variant?: 'text' | 'textarea' | 'number';
  placeholder?: string;
  value?: string | number;
  onChange?: (value: string) => void;
  required?: boolean;
  className?: string;
}

export const InputWithLabel = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  InputWithLabelProps
>(({ label, variant = 'text', placeholder, value, onChange, required, className = '' }, ref) => {
  const baseClasses = `input-field w-full ${className}`;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-white">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      
      {variant === 'textarea' ? (
        <textarea
          ref={ref as React.Ref<HTMLTextAreaElement>}
          className={`${baseClasses} min-h-[100px] resize-vertical`}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          required={required}
        />
      ) : (
        <input
          ref={ref as React.Ref<HTMLInputElement>}
          type={variant}
          className={baseClasses}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          required={required}
          step={variant === 'number' ? '0.01' : undefined}
          min={variant === 'number' ? '0' : undefined}
        />
      )}
    </div>
  );
});

InputWithLabel.displayName = 'InputWithLabel';
