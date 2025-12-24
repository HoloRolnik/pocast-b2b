'use client';

import { cn } from '@/lib/utils';

interface ToggleOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface ToggleProps {
  options: ToggleOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Toggle({
  options,
  value,
  onChange,
  label,
  className,
  size = 'md',
}: ToggleProps) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <div className={cn('', className)}>
      {label && (
        <span className="block text-sm font-medium text-text mb-2">{label}</span>
      )}
      <div className="inline-flex bg-surface-light rounded-lg p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              'flex items-center gap-2 rounded-md font-medium transition-all duration-200',
              sizes[size],
              value === option.value
                ? 'bg-primary text-white shadow-lg'
                : 'text-text-muted hover:text-text'
            )}
          >
            {option.icon}
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
