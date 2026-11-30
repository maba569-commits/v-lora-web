import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface HeroProps {
  onDiscoverCollection: () => void;
  onExploreProducts: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onDiscoverCollection, onExploreProducts }) => {
  const [activeVisualIdx, setActiveVisualIdx] = useState(0);
  const { t } = useLanguage();

  const visualImages = [
    '/src/assets/images/product_leopard_styler_1793818307007.jpg',
    '/src/assets/images/product_leopard_waver_1793818866376.jpg',
    '/src/assets/images/model_straight_hair_1793818305585.jpg',
  ];

  const heroVisuals = t.hero.visuals.map((vis, idx) => ({
    ...vis,
    image: visualImages[idx],
  }));

  const currentVisual = heroVisuals[activeVisualIdx];

  return (
    <section id="inici" className="relative bg-[#f5efe6] overflow-hidden">
      {/* Decorative subtle leopard texture watermark along border */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10 velora-leopard-accent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Editorial Content Column (Left) */}
          <div className="lg:col-span-6 z-10 flex flex-col justify-center text-left">
            
            {/* Brand Kicker with Champagne accent */}
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-semibold tracking-[0.25em] uppercase text-[#541b2a]">
              <span className="w-8 h-px bg-[#c5a36a]" />
              <span>{t.hero.kicker}</span>
            </div>

            {/* Main Headline with Serif Typography */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#39251f] font-semibold leading-[1.12] mb-6 [text-wrap:balance]">
              {t.hero.headline1} <br />
              <span className="text-[#541b2a] italic font-normal">{t.hero.headline2}</span> <br />
              {t.hero.headline3}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#39251f]/80 leading-relaxed max-w-xl mb-10 font-light">
              {t.hero.subtitle}
            </p>

            {/* Two Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onDiscoverCollection}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#541b2a] hover:bg-[#3a111b] text-[#fffcf7] text-xs font-semibold tracking-[0.2em] uppercase rounded-none transition-all shadow-md hover:shadow-lg border border-[#c5a36a]/40 cursor-pointer"
              >
                <span>{t.hero.ctaDiscover}</span>
                <ArrowRight className="w-4 h-4 text-[#c5a36a]" />
              </button>

              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#fffcf7] hover:bg-[#f5efe6] text-[#39251f] text-xs font-semibold tracking-[0.2em] uppercase rounded-none transition-all border border-[#39251f]/20 hover:border-[#c5a36a] cursor-pointer"
              >
                <span>{t.hero.ctaExplore}</span>
              </button>
            </div>

            {/* Luxury Editorial Trust Highlights */}
            <div className="mt-12 pt-8 border-t border-[#c5a36a]/30 grid grid-cols-3 gap-4 text-left">
              <div>
                <span className="block font-serif text-2xl font-bold text-[#541b2a]">100%</span>
                <span className="text-[11px] tracking-wider uppercase text-[#39251f]/75 font-medium">{t.hero.stat1Title}</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-[#541b2a]">{t.hero.stat2Value}</span>
                <span className="text-[11px] tracking-wider uppercase text-[#39251f]/75 font-medium">{t.hero.stat2Title}</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-[#541b2a]">{t.hero.stat3Value}</span>
                <span className="text-[11px] tracking-wider uppercase text-[#39251f]/75 font-medium">{t.hero.stat3Title}</span>
              </div>
            </div>

          </div>

          {/* Editorial Visual Column (Right) */}
          <div className="lg:col-span-6 relative">
            
            {/* Champagne Gold Frame Accent */}
            <div className="absolute -inset-2.5 sm:-inset-4 border border-[#c5a36a]/40 translate-x-3 translate-y-3 pointer-events-none rounded-sm" />
            
            {/* Image Container with Luxury Scrim and Floating Tag */}
            <div className="relative aspect-[4/3] sm:aspect-[4/3] w-full overflow-hidden bg-[#39251f] shadow-2xl">
              <img
                key={currentVisual.image}
                src={currentVisual.image}
                alt={currentVisual.title}
                className="w-full h-full object-cover object-center transition-all duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              
              {/* Measured contrast gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#39251f]/85 via-transparent to-transparent pointer-events-none" />

              {/* Floating Brand Ribbon */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#fffcf7]/95 backdrop-blur-md border border-[#c5a36a]/50 shadow-lg flex items-center justify-between">
                <div>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#c5a36a] font-bold block">
                    {currentVisual.tag}
                  </span>
                  <span className="font-serif text-base sm:text-lg font-bold text-[#39251f] block">
                    {currentVisual.title}
                  </span>
                  <span className="text-[11px] text-[#39251f]/70 font-light hidden sm:block">
                    {currentVisual.subtitle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onDiscoverCollection}
                  className="px-3.5 py-2 bg-[#541b2a] text-[#fffcf7] text-[10px] tracking-[0.18em] uppercase font-bold hover:bg-[#39251f] transition-colors shrink-0 ml-3 cursor-pointer"
                >
                  {t.hero.viewBtn}
                </button>
              </div>

              {/* Leopard Print Trim Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 bg-[#39251f]/90 text-[#c5a36a] text-[10px] uppercase tracking-widest border border-[#c5a36a]/40 backdrop-blur-sm flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3 h-3 text-[#c5a36a]" />
                <span>{t.hero.leopardBadge}</span>
              </div>
            </div>

            {/* Interactive Thumbnail Gallery Selector */}
            <div className="mt-4 flex items-center gap-3 justify-center sm:justify-start flex-wrap">
              {heroVisuals.map((vis, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveVisualIdx(idx)}
                  className={`flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase border transition-all cursor-pointer ${
                    activeVisualIdx === idx
                      ? 'bg-[#541b2a] text-[#fffcf7] border-[#c5a36a] shadow-sm'
                      : 'bg-[#fffcf7] text-[#39251f] border-[#c5a36a]/30 hover:border-[#c5a36a]'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${activeVisualIdx === idx ? 'bg-[#c5a36a]' : 'bg-[#39251f]/30'}`} />
                  <span>{vis.label}</span>
                </button>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
