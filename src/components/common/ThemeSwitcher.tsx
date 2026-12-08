import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../i18n/language';

type Theme = 'dark' | 'light';
export function ThemeSwitcher() {
  const { t } = useLanguage();
  const [theme, setTheme] = useState<Theme>(() => {
    try { return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f7f9fc' : '#08090d');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Persistence is optional. */ }
  }, [theme]);
  const label = t(theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
  return <button type="button" className="theme-switcher" title={label} aria-label={label} onClick={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}>
    {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
  </button>;
}
