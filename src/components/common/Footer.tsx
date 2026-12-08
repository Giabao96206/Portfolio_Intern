import { useLanguage } from '../../i18n/language';
import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { soundFX } from '../../utils/soundEffects';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const { personal } = portfolioData;

  const scrollToTop = () => {
    soundFX.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/10 bg-[#06070a] text-zinc-400 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Brand info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <div className="font-heading font-bold text-white text-sm tracking-wider">{t(" VKU CREATIVE DEVELOPER ")}</div>
              <div className="text-[11px] font-mono text-zinc-500">
                {t(personal.universityShort)}{t(" · ")}{t(personal.yearOfStudy)}{t(" · 2026 ")}</div>
            </div>
          </div>

          {/* Tech stack badge */}
          <div className="text-xs font-mono text-zinc-500 flex items-center gap-1.5">
            <span>{t("BUILT WITH")}</span>
            <span className="text-cyan-400">{t("REACT 19")}</span>
            <span>{t("·")}</span>
            <span className="text-purple-400">{t("THREE.JS")}</span>
            <span>{t("·")}</span>
            <span className="text-emerald-400">{t("GSAP")}</span>
            <span>{t("·")}</span>
            <span className="text-amber-400">{t("TAILWIND")}</span>
          </div>

          {/* Back to top button */}
          <button
            type="button"
            onClick={scrollToTop}
            onMouseEnter={() => soundFX.playHover()}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all flex items-center gap-2 cursor-pointer group"
          >
            <span>{t("BACK TO TOP")}</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-cyan-400" />
          </button>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>{t(" © ")}{t(new Date().getFullYear())} {t(personal.displayName)}{t(" · All rights reserved. ")}</div>
          <div className="flex items-center gap-1">
            <span>{t("Crafted with passion for interactive 3D digital experiences")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
