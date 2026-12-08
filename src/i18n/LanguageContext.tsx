import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { LanguageContext, storageKey, translate, type Language } from './language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'vi' || saved === 'en' || saved === 'ja') return saved;
    } catch { /* The selector also works when browser storage is unavailable. */ }
    return 'vi';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translate('Portfolio | Trần Văn Gia Bảo', language);
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', translate('Portfolio của Trần Văn Gia Bảo — sinh viên CNTT VKU, phát triển web, ứng dụng di động và IoT.', language));
    try { localStorage.setItem(storageKey, language); } catch { /* Optional persistence. */ }
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t: <T,>(text: T) => translate(text, language) }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
