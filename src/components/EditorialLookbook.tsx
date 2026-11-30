import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface EditorialLookbookProps {
  onSelectProductFilter: (categoryOrFilter: string) => void;
}

export const EditorialLookbook: React.FC<EditorialLookbookProps> = ({ onSelectProductFilter }) => {
  const { t } = useLanguage();

  const lookMeta = [
    {
      image: '/src/assets/images/model_straight_hair_1793818305585.jpg',
      productTag: 'VÉLORA Silk Pro',
      categoryTarget: 'planxes',
    },
    {
      image: '/src/assets/images/model_heavily_tattooed_1793818866449.jpg',
      productTag: 'VÉLORA Wave Styler — Leopard Edition',
      categoryTarget: 'leopard-tools',
    },
    {
      image: '/src/assets/images/model_brush_styling_1793818308837.jpg',
      productTag: 'VÉLORA Air Brush',
      categoryTarget: 'raspalls',
    },
  ];

  const looks = t.lookbook.looks.map((item, idx) => ({
    ...item,
    ...lookMeta[idx],
  }));

  return (
    <section className="py-20 lg:py-28 bg-[#f5efe6] border-t border-[#c5a36a]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 border-b border-[#c5a36a]/30 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#541b2a] mb-2">
              <span className="w-6 h-px bg-[#c5a36a]" />
              <span>{t.lookbook.kicker}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#39251f] tracking-tight">
              {t.lookbook.title}
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-[#39251f]/75 font-light max-w-md leading-relaxed">
            {t.lookbook.subtitle}
          </p>
        </div>

        {/* 3 Editorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {looks.map((look, idx) => (
            <div
              key={idx}
              className="group bg-[#fffcf7] border border-[#c5a36a]/30 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image slot */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#39251f]">
                <img
                  src={look.image}
                  alt={look.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#39251f]/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Tag on image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] uppercase tracking-widest text-[#c5a36a] font-bold block mb-1">
                    {t.lookbook.toolUsed}
                  </span>
                  <span className="font-serif text-lg font-bold text-[#fffcf7] block leading-tight">
                    {look.productTag}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between bg-[#fffcf7]">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#39251f] mb-2 group-hover:text-[#541b2a] transition-colors">
                    {look.title}
                  </h3>
                  <p className="text-xs text-[#39251f]/75 font-light leading-relaxed mb-6">
                    {look.modelNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProductFilter(look.categoryTarget)}
                  className="w-full py-2.5 px-4 bg-[#f5efe6] hover:bg-[#541b2a] hover:text-[#fffcf7] text-[#541b2a] text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 border border-[#c5a36a]/30 cursor-pointer"
                >
                  <span>{t.lookbook.getLookBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c5a36a]" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
