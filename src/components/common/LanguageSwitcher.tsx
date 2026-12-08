import { Languages } from 'lucide-react';
import { useLanguage, type Language } from '../../i18n/language';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return <label className="language-switcher">
    <Languages size={16} aria-hidden="true" />
    <span className="sr-only">{t('Ngôn ngữ')}</span>
    <select aria-label={t('Ngôn ngữ')} value={language} onChange={event => setLanguage(event.target.value as Language)}>
      <option value="vi" lang="vi">Tiếng Việt</option>
      <option value="en" lang="en">English</option>
      <option value="ja" lang="ja">日本語</option>
    </select>
  </label>;
}
