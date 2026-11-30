import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedCategories } from '../i18n/productsTranslations';

interface CategoriesSectionProps {
  onSelectCategory: (categoryId: string) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ onSelectCategory }) => {
  const { language, t } = useLanguage();
  const localizedCategories = getLocalizedCategories(language);

  return (
    <section id="colleccions" className="py-20 bg-[#fffcf7] border-b border-[#f5efe6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#c5a36a] block mb-2">
            {t.categories.kicker}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#39251f] tracking-tight mb-4">
            {t.categories.title}
          </h2>
          <p className="text-sm sm:text-base text-[#39251f]/75 font-light leading-relaxed">
            {t.categories.subtitle}
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {localizedCategories.map((cat, index) => (
            <div
              key={cat.id}
              className={`group relative bg-[#f5efe6] overflow-hidden border transition-all duration-500 flex flex-col justify-between shadow-sm hover:shadow-xl ${
                cat.isLeopardExclusive
                  ? 'border-[#c5a36a] bg-gradient-to-b from-[#f5efe6] to-[#fffcf7] ring-1 ring-[#c5a36a]/40'
                  : 'border-[#c5a36a]/25 hover:border-[#c5a36a]'
              }`}
            >
              {/* Image Container with Luxury Zoom */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#39251f]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#39251f]/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Number index pill-free tag */}
                <div className="absolute top-3 left-3 text-[11px] font-mono tracking-widest text-[#c5a36a] bg-[#39251f]/85 px-2 py-0.5 border border-[#c5a36a]/30">
                  0{index + 1}
                </div>

                {cat.isLeopardExclusive && (
                  <div className="absolute top-3 right-3 text-[9px] uppercase tracking-wider text-[#fffcf7] bg-[#541b2a] px-2 py-0.5 border border-[#c5a36a]/50 font-bold flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-[#c5a36a]" />
                    <span>{t.categories.leopardTag}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between bg-[#fffcf7]">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#39251f] mb-1.5 group-hover:text-[#541b2a] transition-colors leading-snug">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#39251f]/70 leading-relaxed font-light mb-5 line-clamp-2">
                    {cat.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="w-full py-2.5 px-3 bg-[#f5efe6] group-hover:bg-[#541b2a] group-hover:text-[#fffcf7] text-[#541b2a] text-[11px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 flex items-center justify-center gap-1.5 border border-[#c5a36a]/30 cursor-pointer"
                >
                  <span>{t.categories.exploreBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c5a36a] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
