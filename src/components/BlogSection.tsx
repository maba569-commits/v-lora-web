import React, { useState } from 'react';
import { BookOpen, Globe, Sparkles, ArrowRight, ChevronUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const BlogSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { t } = useLanguage();

  const articleVisuals = [
    {
      image: '/src/assets/images/velora_hero_styling_1793816720180.jpg',
      icon: <Sparkles className="w-4 h-4 text-[#c5a36a]" />,
    },
    {
      image: '/src/assets/images/velora_cat_straightener_1793816720767.jpg',
      icon: <Globe className="w-4 h-4 text-[#c5a36a]" />,
    },
  ];

  const articles = t.blog.articles.map((art, idx) => ({
    ...art,
    ...articleVisuals[idx],
  }));

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="blog" className="py-20 lg:py-28 bg-[#f5efe6] border-t border-[#c5a36a]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 border-b border-[#c5a36a]/30 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#541b2a] mb-2">
              <span className="w-6 h-px bg-[#c5a36a]" />
              <span>{t.blog.kicker}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#39251f] tracking-tight">
              {t.blog.title}
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-xs sm:text-sm text-[#39251f]/75 font-light max-w-md leading-relaxed">
            {t.blog.subtitle}
          </p>
        </div>

        {/* 2 Short Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {articles.map((article) => {
            const isExpanded = expandedId === article.id;

            return (
              <article
                key={article.id}
                className="group bg-[#fffcf7] border border-[#c5a36a]/30 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Article Visual */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#39251f]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#39251f]/75 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-[#541b2a] text-[#fffcf7] text-[10px] tracking-[0.18em] uppercase font-bold border border-[#c5a36a]/40 flex items-center gap-1.5">
                      {article.icon}
                      <span>{article.category}</span>
                    </div>
                  </div>

                  {/* Article Body */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-wider text-[#c5a36a] font-semibold mb-3">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        {article.date}
                      </span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-[#39251f] group-hover:text-[#541b2a] transition-colors mb-3 leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#39251f]/80 font-light leading-relaxed mb-4">
                      {article.excerpt}
                    </p>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-[#f5efe6] space-y-3 text-xs sm:text-sm text-[#39251f]/85 font-light leading-relaxed animate-in fade-in duration-200">
                        {article.fullText.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Read More Toggle */}
                <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                  <button
                    type="button"
                    onClick={() => toggleExpand(article.id)}
                    className="w-full py-3 px-4 bg-[#f5efe6] hover:bg-[#541b2a] hover:text-[#fffcf7] text-[#541b2a] text-xs font-semibold tracking-[0.18em] uppercase transition-colors flex items-center justify-center gap-2 border border-[#c5a36a]/30 cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        <span>{t.blog.closeArticle}</span>
                        <ChevronUp className="w-4 h-4 text-[#c5a36a]" />
                      </>
                    ) : (
                      <>
                        <span>{t.blog.readArticle}</span>
                        <ArrowRight className="w-4 h-4 text-[#c5a36a]" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
