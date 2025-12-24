'use client';

import { useState } from 'react';
import { Globe, Search, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { languages, languagesByRegion, getLanguageByCode } from '@/constants/languages';
import { Language } from '@/types';

interface LanguageSelectorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function LanguageSelector({
  value,
  onChange,
  className,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const selectedLanguage = getLanguageByCode(value);

  const filteredLanguages = search
    ? languages.filter(
        (lang) =>
          lang.name.toLowerCase().includes(search.toLowerCase()) ||
          lang.code.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  const handleSelect = (code: string) => {
    onChange(code);
    setIsOpen(false);
    setSearch('');
  };

  return (
    <div className={cn('relative', className)}>
      <label className="block text-sm font-medium text-text mb-2">
        <Globe className="inline w-4 h-4 mr-2" />
        Language
      </label>

      {/* Trigger Button */}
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
        <div className="flex items-center gap-3">
          {selectedLanguage && (
            <>
              <span className="text-2xl">{selectedLanguage.flag}</span>
              <span className="text-text">{selectedLanguage.name}</span>
            </>
          )}
        </div>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-text-muted transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => {
              setIsOpen(false);
              setSearch('');
            }}
          />

          {/* Dropdown Panel */}
          <div className="absolute top-full left-0 right-0 mt-2 z-20 bg-surface border border-border rounded-xl shadow-xl overflow-hidden">
            {/* Search */}
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search languages..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={cn(
                    'w-full pl-10 pr-4 py-2 bg-surface-light border border-border rounded-lg',
                    'text-text placeholder:text-text-dim text-sm',
                    'focus:outline-none focus:border-primary'
                  )}
                  autoFocus
                />
              </div>
            </div>

            {/* Language List */}
            <div className="max-h-64 overflow-y-auto">
              {filteredLanguages ? (
                // Filtered list
                filteredLanguages.length > 0 ? (
                  <div className="p-2">
                    {filteredLanguages.map((lang) => (
                      <LanguageItem
                        key={lang.code}
                        language={lang}
                        isSelected={lang.code === value}
                        onSelect={handleSelect}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-text-muted text-sm">
                    No languages found
                  </div>
                )
              ) : (
                // Grouped list
                Object.entries(languagesByRegion).map(([region, langs]) => (
                  <div key={region}>
                    <div className="px-4 py-2 text-xs font-semibold text-text-muted uppercase tracking-wider bg-background-light">
                      {region}
                    </div>
                    <div className="p-2">
                      {langs.map((lang) => (
                        <LanguageItem
                          key={lang.code}
                          language={lang}
                          isSelected={lang.code === value}
                          onSelect={handleSelect}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function LanguageItem({
  language,
  isSelected,
  onSelect,
}: {
  language: Language;
  isSelected: boolean;
  onSelect: (code: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(language.code)}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
        isSelected
          ? 'bg-primary text-white'
          : 'text-text hover:bg-surface-light'
      )}
    >
      <span className="text-xl">{language.flag}</span>
      <span className="text-sm font-medium">{language.name}</span>
    </button>
  );
}
