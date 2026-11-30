import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="sobre-nosaltres" className="py-20 lg:py-28 bg-[#f5efe6] relative overflow-hidden border-t border-[#c5a36a]/25">
      {/* Subtle leopard accent in background corner */}
      <div className="absolute bottom-0 left-0 w-80 h-80 opacity-10 velora-leopard-accent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Editorial Visual (Left) */}
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Offset champagne decorative border */}
              <div className="absolute -inset-3 sm:-inset-4 border border-[#c5a36a]/40 -translate-x-3 -translate-y-3 pointer-events-none" />

              <div className="relative aspect-[4/5] overflow-hidden bg-[#39251f] shadow-2xl">
                <img
                  src="/src/assets/images/velora_about_editorial_1793816735058.jpg"
                  alt={t.about.imageAlt}
                  className="w-full h-full object-cover object-center scale-102 hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#39251f]/60 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating Quote Stamp */}
                <div className="absolute bottom-6 left-6 right-6 p-5 bg-[#fffcf7]/95 backdrop-blur-md border border-[#c5a36a]/40 text-left">
                  <p className="font-serif italic text-base text-[#39251f] leading-snug">
                    {t.about.quote}
                  </p>
                  <span className="text-[10px] tracking-widest uppercase text-[#c5a36a] font-bold block mt-2">
                    {t.about.manifest}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Editorial Content (Right) */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#541b2a] mb-3">
              <span className="w-8 h-px bg-[#c5a36a]" />
              <span>{t.about.kicker}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#39251f] tracking-tight mb-6 [text-wrap:balance]">
              {t.about.title}
            </h2>

            <p className="text-base sm:text-lg text-[#39251f]/85 font-light leading-relaxed mb-6">
              {t.about.p1}
            </p>

            <p className="text-sm text-[#39251f]/75 leading-relaxed font-light mb-8">
              {t.about.p2}
            </p>

            {/* Micro Details List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#c5a36a]/30">
              <div className="p-4 bg-[#fffcf7] border border-[#c5a36a]/25">
                <span className="text-xs font-bold text-[#541b2a] uppercase tracking-wider block mb-1">
                  {t.about.detail1Title}
                </span>
                <p className="text-xs text-[#39251f]/70 leading-relaxed font-light">
                  {t.about.detail1Desc}
                </p>
              </div>

              <div className="p-4 bg-[#fffcf7] border border-[#c5a36a]/25">
                <span className="text-xs font-bold text-[#541b2a] uppercase tracking-wider block mb-1">
                  {t.about.detail2Title}
                </span>
                <p className="text-xs text-[#39251f]/70 leading-relaxed font-light">
                  {t.about.detail2Desc}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
