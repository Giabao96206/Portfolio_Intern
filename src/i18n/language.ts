import { createContext, useContext } from 'react';
import translations from './translations.json';

export type Language = 'vi' | 'en' | 'ja';
const dictionary = translations as Record<string, Record<Language, string>>;
export const storageKey = 'portfolio-language';

export function translate<T>(value: T, language: Language): T {
  if (typeof value !== 'string') return value;
  const key = value.replace(/\s+/g, ' ').trim();
  const result = dictionary[key]?.[language];
  if (result !== undefined) return value.replace(value.trim(), result) as T;
  return value as T;
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: <T>(value: T) => T;
}
export const LanguageContext = createContext<LanguageContextValue | null>(null);


export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage requires LanguageProvider');
  return context;
}
