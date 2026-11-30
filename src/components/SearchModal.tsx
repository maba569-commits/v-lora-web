import React, { useState } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProducts } from '../i18n/productsTranslations';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct
}) => {
  const [query, setQuery] = useState('');
  const { language, t } = useLanguage();

  if (!isOpen) return null;

  const localizedProducts = getLocalizedProducts(language);

  const results = query.trim() === ''
    ? []
    : localizedProducts.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.tagline.toLowerCase().includes(query.toLowerCase()) ||
        p.categoryLabel.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-[#39251f]/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#fffcf7] max-w-2xl w-full border border-[#c5a36a]/40 shadow-2xl overflow-hidden">
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#f5efe6] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#c5a36a] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full bg-transparent text-sm sm:text-base text-[#39251f] placeholder-[#39251f]/40 focus:outline-none font-light"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#39251f]/60 hover:text-[#541b2a] transition-colors"
            aria-label={t.search.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Area */}
        <div className="p-4 sm:p-6 max-h-96 overflow-y-auto">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-xs text-[#39251f]/60">
              <span className="block font-medium mb-1">{t.search.emptyTitle}</span>
              <span>
                {t.search.emptySuggestionsLabel} <em>{t.search.emptySuggestions}</em>
              </span>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#39251f]/60">
              {t.search.noResultsBefore} "<strong>{query}</strong>".
            </div>
          ) : (
            <div className="space-y-3">
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#c5a36a] block mb-2">
                {results.length} {results.length === 1 ? t.search.resultSingular : t.search.resultPlural}
              </span>
              {results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="p-3 bg-[#f5efe6]/60 hover:bg-[#f5efe6] border border-[#c5a36a]/20 hover:border-[#c5a36a] transition-all flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 object-cover bg-[#fffcf7] border border-[#c5a36a]/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif text-base font-bold text-[#39251f]">
                        {product.name}
                      </h4>
                      <span className="text-[11px] text-[#c5a36a] uppercase tracking-wider block">
                        {product.categoryLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-serif font-bold text-sm text-[#541b2a]">
                      {product.price.toLocaleString('es-ES')} €
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#c5a36a]" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
