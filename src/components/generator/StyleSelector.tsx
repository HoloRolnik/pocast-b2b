'use client';

import { useState } from 'react';
import { Palette, ChevronDown, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { styleTemplates, styleCategories, getStyleById } from '@/constants/styles';
import { StyleCategory } from '@/types';
import { Textarea } from '@/components/ui';

interface StyleSelectorProps {
  templateValue: string;
  customPromptValue: string;
  onTemplateChange: (value: string) => void;
  onCustomPromptChange: (value: string) => void;
  className?: string;
}

export default function StyleSelector({
  templateValue,
  customPromptValue,
  onTemplateChange,
  onCustomPromptChange,
  className,
}: StyleSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<StyleCategory | null>(null);

  const selectedStyle = getStyleById(templateValue);

  const categoryStyles = selectedCategory
    ? styleTemplates.filter((s) => s.category === selectedCategory)
    : styleTemplates;

  const handleSelect = (id: string) => {
    onTemplateChange(id);
    setIsOpen(false);
    setSelectedCategory(null);
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Style Template Selector */}
      <div className="relative">
        <label className="block text-sm font-medium text-text mb-2">
          <Palette className="inline w-4 h-4 mr-2" />
          Style Template
        </label>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'w-full flex items-center justify-between px-4 py-3',
            'bg-surface-light border border-border rounded-lg',
            'text-left transition-all duration-200',
            'hover:border-primary/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary',
            isOpen && 'border-primary ring-1 ring-primary'
          )}
        >
          <div>
            {selectedStyle ? (
              <>
                <span className="text-text font-medium">{selectedStyle.name}</span>
                <span className="block text-sm text-text-muted mt-0.5">
                  {selectedStyle.description}
                </span>
              </>
            ) : (
              <span className="text-text-muted">Select a style...</span>
            )}
          </div>
          <ChevronDown
            className={cn(
              'w-5 h-5 text-text-muted transition-transform duration-200 flex-shrink-0 ml-4',
              isOpen && 'rotate-180'
            )}
          />
        </button>

        {/* Dropdown */}
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => {
                setIsOpen(false);
                setSelectedCategory(null);
              }}
            />
            <div className="absolute top-full left-0 right-0 mt-2 z-20 bg-surface border border-border rounded-xl shadow-xl overflow-hidden">
              {/* Category Tabs */}
              <div className="flex overflow-x-auto p-2 gap-1 border-b border-border no-scrollbar">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                    selectedCategory === null
                      ? 'bg-primary text-white'
                      : 'text-text-muted hover:text-text hover:bg-surface-light'
                  )}
                >
                  All
                </button>
                {styleCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                      selectedCategory === category
                        ? 'bg-primary text-white'
                        : 'text-text-muted hover:text-text hover:bg-surface-light'
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Style List */}
              <div className="max-h-64 overflow-y-auto p-2">
                {categoryStyles.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => handleSelect(style.id)}
                    className={cn(
                      'w-full text-left px-4 py-3 rounded-lg transition-colors',
                      style.id === templateValue
                        ? 'bg-primary text-white'
                        : 'hover:bg-surface-light'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          'font-medium',
                          style.id === templateValue ? 'text-white' : 'text-text'
                        )}
                      >
                        {style.name}
                      </span>
                      <span
                        className={cn(
                          'text-xs px-2 py-0.5 rounded-full',
                          style.id === templateValue
                            ? 'bg-white/20 text-white'
                            : 'bg-surface-light text-text-muted'
                        )}
                      >
                        {style.category}
                      </span>
                    </div>
                    <p
                      className={cn(
                        'text-sm mt-1',
                        style.id === templateValue ? 'text-white/80' : 'text-text-muted'
                      )}
                    >
                      {style.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Custom Prompt */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-text">
            <Sparkles className="inline w-4 h-4 mr-2 text-accent" />
            Custom Instructions (Optional)
          </label>
        </div>
        <Textarea
          value={customPromptValue}
          onChange={(e) => onCustomPromptChange(e.target.value)}
          placeholder="Add specific tone, emphasis, or style instructions..."
          maxLength={500}
          showCount
          className="min-h-[80px]"
        />
        <p className="text-xs text-text-muted mt-1">
          E.g., &quot;Make it enthusiastic and use tech industry jargon&quot;
        </p>
      </div>
    </div>
  );
}
