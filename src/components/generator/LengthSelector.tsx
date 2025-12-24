'use client';

import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatMinutes } from '@/lib/utils';
import { Slider } from '@/components/ui';

interface LengthSelectorProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

const presets = [
  { value: 3, label: 'Micro', description: 'Social snippets' },
  { value: 10, label: 'Short', description: 'Quick summary' },
  { value: 20, label: 'Standard', description: 'Full episode' },
  { value: 30, label: 'Extended', description: 'Deep dive' },
];

export default function LengthSelector({
  value,
  onChange,
  className,
}: LengthSelectorProps) {
  return (
    <div className={cn('space-y-4', className)}>
      <label className="block text-sm font-medium text-text">
        <Clock className="inline w-4 h-4 mr-2" />
        Episode Length
      </label>

      {/* Preset Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {presets.map((preset) => (
          <button
            key={preset.value}
            type="button"
            onClick={() => onChange(preset.value)}
            className={cn(
              'px-4 py-3 rounded-xl border-2 transition-all duration-200 text-left',
              value === preset.value
                ? 'border-primary bg-primary/10'
                : 'border-border bg-surface hover:border-primary/50'
            )}
          >
            <div
              className={cn(
                'text-lg font-bold',
                value === preset.value ? 'text-primary' : 'text-text'
              )}
            >
              {preset.value} min
            </div>
            <div className="text-xs text-text-muted">{preset.label}</div>
          </button>
        ))}
      </div>

      {/* Custom Slider */}
      <div className="pt-4">
        <Slider
          value={[value]}
          onValueChange={([v]) => onChange(v)}
          min={1}
          max={45}
          step={1}
          label="Custom length"
          showValue
          formatValue={(v) => formatMinutes(v)}
        />
        <div className="flex justify-between mt-2 text-xs text-text-muted">
          <span>1 min</span>
          <span>45 min</span>
        </div>
      </div>

      {/* Estimated Words */}
      <div className="p-4 bg-surface-light rounded-lg">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-muted">Estimated word count:</span>
          <span className="text-text font-medium">
            ~{(value * 150).toLocaleString()} words
          </span>
        </div>
        <div className="flex items-center justify-between text-sm mt-1">
          <span className="text-text-muted">Speaking rate:</span>
          <span className="text-text font-medium">~150 words/min</span>
        </div>
      </div>
    </div>
  );
}
