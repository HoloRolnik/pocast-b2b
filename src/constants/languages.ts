import { Language } from '@/types';

export const languages: Language[] = [
  // Americas
  { code: 'en-US', name: 'English (US)', flag: '🇺🇸', region: 'Americas' },
  { code: 'en-GB', name: 'English (UK)', flag: '🇬🇧', region: 'Europe' },
  { code: 'es-MX', name: 'Spanish (Mexico)', flag: '🇲🇽', region: 'Americas' },
  { code: 'pt-BR', name: 'Portuguese (Brazil)', flag: '🇧🇷', region: 'Americas' },

  // Europe
  { code: 'de-DE', name: 'German', flag: '🇩🇪', region: 'Europe' },
  { code: 'fr-FR', name: 'French', flag: '🇫🇷', region: 'Europe' },
  { code: 'es-ES', name: 'Spanish (Spain)', flag: '🇪🇸', region: 'Europe' },
  { code: 'it-IT', name: 'Italian', flag: '🇮🇹', region: 'Europe' },
  { code: 'pt-PT', name: 'Portuguese (Portugal)', flag: '🇵🇹', region: 'Europe' },
  { code: 'nl-NL', name: 'Dutch', flag: '🇳🇱', region: 'Europe' },

  // Asia
  { code: 'ja-JP', name: 'Japanese', flag: '🇯🇵', region: 'Asia' },
  { code: 'zh-CN', name: 'Mandarin (Simplified)', flag: '🇨🇳', region: 'Asia' },
  { code: 'zh-TW', name: 'Mandarin (Traditional)', flag: '🇹🇼', region: 'Asia' },
  { code: 'ko-KR', name: 'Korean', flag: '🇰🇷', region: 'Asia' },
];

export const languagesByRegion = languages.reduce((acc, lang) => {
  const region = lang.region || 'Other';
  if (!acc[region]) {
    acc[region] = [];
  }
  acc[region].push(lang);
  return acc;
}, {} as Record<string, Language[]>);

export const getLanguageByCode = (code: string): Language | undefined => {
  return languages.find(lang => lang.code === code);
};

export const defaultLanguage = 'en-US';
