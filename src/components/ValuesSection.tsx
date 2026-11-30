import React from 'react';
import { Zap, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const ValuesSection: React.FC = () => {
  const { t } = useLanguage();

  const icons = [
    <Sparkles key="0" className="w-6 h-6 text-[#c5a36a]" />,
    <Zap key="1" className="w-6 h-6 text-[#c5a36a]" />,
    <Sparkles key="2" className="w-6 h-6 text-[#c5a36a]" />,
    <Zap key="3" className="w-6 h-6 text-[#c5a36a]" />,
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#fffcf7] border-t border-[#f5efe6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-[#c5a36a] block mb-2">
            {t.values.kicker}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#39251f] tracking-tight">
            {t.values.title}
          </h2>
        </div>

        {/* 4 Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.values.items.map((val, idx) => (
            <div
              key={idx}
              className="bg-[#f5efe6]/60 p-8 sm:p-9 border border-[#c5a36a]/25 hover:border-[#c5a36a] transition-all duration-300 flex flex-col items-center text-center group hover:bg-[#fffcf7] hover:shadow-lg"
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-full bg-[#541b2a] flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                {icons[idx]}
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl font-bold text-[#39251f] mb-3 group-hover:text-[#541b2a] transition-colors">
                {val.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#39251f]/75 font-light leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
