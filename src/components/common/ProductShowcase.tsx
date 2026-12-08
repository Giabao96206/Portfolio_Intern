import { ArrowDown, Code2 } from 'lucide-react';
import { useLanguage } from '../../i18n/language';
import './ProductShowcase.css';
export function ProductShowcase() {
 const { t } = useLanguage();
 return (        <a className="hero-work" href="#projects" aria-label={t('Khám phá các sản phẩm của tôi')}>
          <div className="work-artboard">
            <div className="artboard-grid" aria-hidden="true" />
            <div className="work-sticker"><Code2 size={17} /><span>{t('Từ ý tưởng đến sản phẩm')}</span></div>
            <div className="preview-window"><div className="preview-toolbar"><span /><span /><span /><p>notflix / web application</p></div><img src="/projects/movie/01.webp" alt={t('Trang chủ NotFlix')} width="1800" height="901" fetchPriority="high" /></div>
            <div className="preview-phone phone-food"><div className="phone-speaker" /><img src="/projects/food/01.webp" alt={t('Trang chủ và khám phá món ăn')} width="394" height="873" /></div>
            <div className="preview-phone phone-music"><div className="phone-speaker" /><img src="/projects/music/01.webp" alt={t('Trang chủ và bài hát gần đây')} width="990" height="2200" /></div>
            <span className="artboard-plus plus-one" aria-hidden="true">+</span><span className="artboard-plus plus-two" aria-hidden="true">+</span>
          </div>
          <div className="work-bottom"><span>{t('Web, mobile & những điều đang khám phá')}</span><span className="circle-arrow"><ArrowDown size={19} /></span></div>
        </a>);
}
