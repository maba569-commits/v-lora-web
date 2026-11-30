import React, { useState } from 'react';
import { Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const BeforeAfterSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'comparativa' | 'ciència'>('comparativa');
  const { t } = useLanguage();

  return (
    <section className="py-20 lg:py-28 bg-[#39251f] text-[#fffcf7] relative overflow-hidden border-t border-[#c5a36a]/30">
      
      {/* Subtle luxury leopard pattern background on chocolate brown */}
      <div className="absolute inset-0 opacity-12 velora-leopard-accent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#c5a36a] mb-2">
            <span className="w-8 h-px bg-[#c5a36a]" />
            <span>{t.beforeAfter.kicker}</span>
            <span className="w-8 h-px bg-[#c5a36a]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-[#fffcf7]">
            {t.beforeAfter.title}
          </h2>

          <p className="text-sm sm:text-base text-[#fffcf7]/80 font-light leading-relaxed">
            {t.beforeAfter.subtitle}
          </p>
        </div>

        {/* Central Before/After Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Visual Split Image Container */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/9] w-full overflow-hidden border-2 border-[#c5a36a]/40 shadow-2xl bg-[#241612]">
              <img
                src="/src/assets/images/hair_before_after_1793818307940.jpg"
                alt={t.beforeAfter.imageAlt}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              {/* Scrim overlay for contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#241612]/70 via-transparent to-transparent pointer-events-none" />

              {/* Left Badge: ABANS */}
              <div className="absolute top-4 left-4 p-2.5 bg-[#241612]/90 backdrop-blur-md border border-red-500/40 text-left">
                <span className="text-[10px] uppercase tracking-widest text-red-400 font-bold block">
                  {t.beforeAfter.beforeLabel}
                </span>
                <span className="text-xs text-white/90 font-medium">
                  {t.beforeAfter.beforeDesc}
                </span>
              </div>

              {/* Right Badge: DESPRÉS */}
              <div className="absolute top-4 right-4 p-2.5 bg-[#541b2a]/95 backdrop-blur-md border border-[#c5a36a] text-right shadow-lg">
                <span className="text-[10px] uppercase tracking-widest text-[#c5a36a] font-bold block flex items-center justify-end gap-1">
                  <Sparkles className="w-3 h-3 text-[#c5a36a]" />
                  <span>{t.beforeAfter.afterLabel}</span>
                </span>
                <span className="text-xs text-[#fffcf7] font-semibold">
                  {t.beforeAfter.afterDesc}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#c5a36a] mt-3 px-1">
              <span>{t.beforeAfter.labNoteLeft}</span>
              <span>{t.beforeAfter.labNoteRight}</span>
            </div>
          </div>

          {/* Explanation and Comparative Data */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Toggle tabs */}
            <div className="flex items-center gap-2 p-1 bg-[#241612] border border-[#c5a36a]/30">
              <button
                type="button"
                onClick={() => setActiveTab('comparativa')}
                className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'comparativa'
                    ? 'bg-[#541b2a] text-[#fffcf7]'
                    : 'text-[#fffcf7]/60 hover:text-white'
                }`}
              >
                {t.beforeAfter.tabCompare}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ciència')}
                className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'ciència'
                    ? 'bg-[#541b2a] text-[#fffcf7]'
                    : 'text-[#fffcf7]/60 hover:text-white'
                }`}
              >
                {t.beforeAfter.tabScience}
              </button>
            </div>

            {activeTab === 'comparativa' ? (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="p-4 bg-[#241612]/70 border border-red-500/30">
                  <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-wider mb-1">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{t.beforeAfter.conventionalTitle}</span>
                  </div>
                  <p className="text-xs text-[#fffcf7]/75 font-light leading-relaxed">
                    {t.beforeAfter.conventionalDesc}
                  </p>
                </div>

                <div className="p-4 bg-[#541b2a]/70 border border-[#c5a36a]/50">
                  <div className="flex items-center gap-2 text-[#c5a36a] text-xs font-bold uppercase tracking-wider mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#c5a36a] shrink-0" />
                    <span>{t.beforeAfter.veloraTechTitle}</span>
                  </div>
                  <p className="text-xs text-[#fffcf7]/90 font-light leading-relaxed">
                    {t.beforeAfter.veloraTechDesc}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in duration-200 text-xs text-[#fffcf7]/80">
                <div className="p-4 bg-[#241612]/70 border border-[#c5a36a]/30">
                  <h4 className="font-serif text-base font-bold text-[#c5a36a] mb-1">
                    {t.beforeAfter.science1Title}
                  </h4>
                  <p className="font-light leading-relaxed">
                    {t.beforeAfter.science1Desc}
                  </p>
                </div>

                <div className="p-4 bg-[#241612]/70 border border-[#c5a36a]/30">
                  <h4 className="font-serif text-base font-bold text-[#c5a36a] mb-1">
                    {t.beforeAfter.science2Title}
                  </h4>
                  <p className="font-light leading-relaxed">
                    {t.beforeAfter.science2Desc}
                  </p>
                </div>
              </div>
            )}

            {/* Impact Metric Strip */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#c5a36a]/30 text-center">
              <div className="p-3 bg-[#241612]/50 border border-[#c5a36a]/20">
                <span className="font-serif text-2xl font-bold text-[#c5a36a] block">-87%</span>
                <span className="text-[10px] uppercase text-[#fffcf7]/70">{t.beforeAfter.metric1}</span>
              </div>
              <div className="p-3 bg-[#241612]/50 border border-[#c5a36a]/20">
                <span className="font-serif text-2xl font-bold text-[#c5a36a] block">+94%</span>
                <span className="text-[10px] uppercase text-[#fffcf7]/70">{t.beforeAfter.metric2}</span>
              </div>
              <div className="p-3 bg-[#241612]/50 border border-[#c5a36a]/20">
                <span className="font-serif text-2xl font-bold text-[#c5a36a] block">24h</span>
                <span className="text-[10px] uppercase text-[#fffcf7]/70">{t.beforeAfter.metric3}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
