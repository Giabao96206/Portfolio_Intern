import { ThemeSwitcher } from './ThemeSwitcher';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../../i18n/language';
import { LanguageSwitcher } from './LanguageSwitcher';
import './SiteHeader.css';
export function SiteHeader({ activeSection }: { activeSection: string }) {
 const { t } = useLanguage();
 const [menuOpen, setMenuOpen] = useState(false);
 const navLinks = [['projects','Projects'],['about','About'],['tech-stack','Stack'],['japanese','Japanese N4']];
 useEffect(() => {
  if (!menuOpen) return;
  const escape = (event: KeyboardEvent) => { if(event.key === 'Escape') setMenuOpen(false); };
  window.addEventListener('keydown',escape);
  return () => window.removeEventListener('keydown',escape);
 },[menuOpen]);
 return (    <header className="site-header">
      <div className="site-nav page-wrap">
        <a href="#hero" className="identity" aria-label="Trần Văn Gia Bảo"><span className="identity-mark">gb<span>.</span></span><span className="identity-name">Gia Bảo<span>{t('Portfolio cá nhân')}</span></span></a>
        <nav className="desktop-nav" aria-label={t('Điều hướng chính')}>{navLinks.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>{t(label)}</a>)}</nav>
        <div className="nav-actions"><ThemeSwitcher /><LanguageSwitcher /><a href="#contact" className="button button-small nav-contact">{t('Contact')}<ArrowUpRight size={16} /></a><button className="icon-button mobile-menu-button" aria-label={t('Toggle navigation menu')} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-navigation page-wrap" aria-label={t('Điều hướng chính')}>{[...navLinks, ['achievements','Activities'], ['contact','Contact']].map(([id,label]) => <a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}>{t(label)}<ArrowUpRight size={19} /></a>)}</nav>}
    </header>
);
}
