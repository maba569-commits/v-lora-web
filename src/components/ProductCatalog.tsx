import React, { useState } from 'react';
import { ShoppingBag, Eye, Star, Check, Sparkles, Package, FileText } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProducts } from '../i18n/productsTranslations';

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onRequestQuote?: (product: Product) => void;
  selectedCategoryFilter: string;
  onFilterChange: (cat: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onAddToCart,
  onQuickView,
  onRequestQuote,
  selectedCategoryFilter,
  onFilterChange
}) => {
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const { language, t } = useLanguage();
  const localizedProducts = getLocalizedProducts(language);

  const filterTabs = [
    { id: 'all', label: t.catalog.filters.all },
    { id: 'leopard-tools', label: t.catalog.filters['leopard-tools'] },
    { id: 'planxes', label: t.catalog.filters.planxes },
    { id: 'rissadors', label: t.catalog.filters.rissadors },
    { id: 'raspalls', label: t.catalog.filters.raspalls },
    { id: 'assecadors', label: t.catalog.filters.assecadors },
    { id: 'accessoris', label: t.catalog.filters.accessoris },
    { id: 'lleopard-capsule', label: t.catalog.filters['lleopard-capsule'] },
  ];

  const filteredProducts = selectedCategoryFilter === 'all'
    ? localizedProducts
    : selectedCategoryFilter === 'leopard-tools'
    ? localizedProducts.filter(p => p.hasLeopardAccent === true && p.category !== 'accessoris')
    : selectedCategoryFilter === 'lleopard-capsule'
    ? localizedProducts.filter(p => p.hasLeopardAccent === true)
    : localizedProducts.filter(p => p.category === selectedCategoryFilter);

  const handleAddWithFeedback = (product: Product) => {
    onAddToCart(product);
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  return (
    <section id="productes" className="py-20 lg:py-28 bg-[#fffcf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#f5efe6] pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#c5a36a] mb-2">
              <span className="w-6 h-px bg-[#c5a36a]" />
              <span>{t.catalog.kicker}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#39251f] tracking-tight">
              {t.catalog.title}
            </h2>
          </div>

          <div className="mt-4 md:mt-0 max-w-md">
            <p className="text-xs sm:text-sm text-[#39251f]/70 font-light leading-relaxed mb-2">
              {t.catalog.subtitle}
            </p>
            <div className="text-[11px] font-semibold text-[#541b2a] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#c5a36a]" />
              <span>{t.catalog.financingNote}</span>
            </div>
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = selectedCategoryFilter === tab.id;
            const isLeopardCampaign = tab.id === 'leopard-tools' || tab.id === 'lleopard-capsule';

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`px-4 sm:px-5 py-2.5 text-xs tracking-wider uppercase font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? isLeopardCampaign
                      ? 'bg-[#39251f] text-[#c5a36a] border-[#c5a36a] shadow-md ring-1 ring-[#c5a36a]'
                      : 'bg-[#541b2a] text-[#fffcf7] border-[#541b2a] shadow-sm'
                    : isLeopardCampaign
                    ? 'bg-[#f5efe6] text-[#541b2a] border-[#c5a36a] hover:bg-[#fffcf7]'
                    : 'bg-[#f5efe6] text-[#39251f] hover:bg-[#fffcf7] border-[#c5a36a]/30'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Specific Leopard Tools Campaign Notification if active */}
        {(selectedCategoryFilter === 'leopard-tools' || selectedCategoryFilter === 'lleopard-capsule') && (
          <div className="mb-8 p-5 bg-[#39251f] text-[#fffcf7] border-2 border-[#c5a36a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
            <div className="flex items-start sm:items-center gap-3">
              <span className="text-2xl p-2 bg-[#541b2a] rounded-sm border border-[#c5a36a]/40 shrink-0">🐆</span>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif text-lg font-bold text-[#fffcf7]">
                    {t.catalog.leopardCampaignTitle}
                  </span>
                  <span className="bg-[#c5a36a] text-[#39251f] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
                    {t.catalog.leopardCampaignBadge}
                  </span>
                </div>
                <p className="text-xs text-[#c5a36a] mt-1 leading-relaxed">
                  {t.catalog.leopardCampaignDesc}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className="text-xs text-[#fffcf7]/80 hover:text-white underline cursor-pointer shrink-0 self-end sm:self-auto"
            >
              {t.catalog.seeAllCatalog}
            </button>
          </div>
        )}

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const isAdded = addedProductId === product.id;

            return (
              <div
                key={product.id}
                className={`group bg-[#fffcf7] border transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl relative ${
                  product.hasLeopardAccent
                    ? 'border-[#c5a36a] ring-1 ring-[#c5a36a]/30'
                    : 'border-[#c5a36a]/25 hover:border-[#c5a36a]'
                }`}
              >
                {/* Visual slot */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5efe6]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#39251f]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Badge top-left */}
                  {product.displayBadge && (
                    <div className={`absolute top-3 left-3 px-3 py-1 text-[10px] tracking-[0.18em] uppercase font-bold border shadow-sm flex items-center gap-1 ${
                      product.hasLeopardAccent
                        ? 'bg-[#39251f] text-[#c5a36a] border-[#c5a36a]'
                        : 'bg-[#541b2a] text-[#fffcf7] border-[#c5a36a]/40'
                    }`}>
                      {product.hasLeopardAccent && <Sparkles className="w-2.5 h-2.5 text-[#c5a36a]" />}
                      <span>{product.displayBadge}</span>
                    </div>
                  )}

                  {/* Quick View Button */}
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="absolute bottom-3 right-3 p-2.5 bg-[#fffcf7]/90 hover:bg-[#541b2a] text-[#39251f] hover:text-[#fffcf7] backdrop-blur-sm transition-colors border border-[#c5a36a]/40 opacity-90 group-hover:opacity-100 shadow-md cursor-pointer"
                    title={t.catalog.quickViewTitle}
                    aria-label={`${t.catalog.quickViewAria} ${product.name}`}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Product Info Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#c5a36a] font-medium tracking-wider uppercase mb-1.5">
                      <span>{product.categoryLabel}</span>
                      <div className="flex items-center text-[#c5a36a]">
                        <Star className="w-3.5 h-3.5 fill-[#c5a36a] text-[#c5a36a]" />
                        <span className="text-[11px] ml-1 text-[#39251f]/80 font-bold">5.0</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#39251f] group-hover:text-[#541b2a] transition-colors mb-2">
                      {product.name}
                    </h3>

                    <p className="text-xs text-[#39251f]/75 leading-relaxed font-light mb-4 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Price in Euros */}
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-xl font-serif font-bold text-[#541b2a]">
                        {product.price.toLocaleString('es-ES')} €
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-[#39251f]/50 line-through">
                          {product.originalPrice.toLocaleString('es-ES')} €
                        </span>
                      )}
                    </div>

                    {/* Financing tag */}
                    <div className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#f5efe6] border border-[#c5a36a]/30 text-[11px] text-[#39251f]">
                      <span className="text-[#541b2a] font-bold">{t.catalog.financingBadge}</span>
                      <span>{t.catalog.financingInstallmentPrefix} <strong>{(product.price / 3).toFixed(2)} €</strong></span>
                    </div>

                    {/* B2B Technical Specs & Logistics */}
                    {product.b2bLogistics && (
                      <div className="mb-5 p-3 bg-[#f5efe6]/75 border border-[#c5a36a]/35 text-[11px] text-[#39251f] space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#541b2a] border-b border-[#c5a36a]/25 pb-1">
                          <Package className="w-3.5 h-3.5 text-[#c5a36a] shrink-0" />
                          <span>{t.catalog.b2bTitle}</span>
                        </div>
                        <div className="grid grid-cols-1 gap-0.5 text-[11px] leading-snug">
                          <div><span className="font-semibold text-[#39251f]">{t.catalog.b2bRef}</span> {product.b2bLogistics.reference}</div>
                          <div><span className="font-semibold text-[#39251f]">{t.catalog.b2bTaric}</span> {product.b2bLogistics.taricCode}</div>
                          <div><span className="font-semibold text-[#39251f]">{t.catalog.b2bPack}</span> {product.b2bLogistics.packaging}</div>
                          <div><span className="font-semibold text-[#39251f]">{t.catalog.b2bTerms}</span> {product.b2bLogistics.commercialTerms}</div>
                        </div>
                        {onRequestQuote && (
                          <button
                            type="button"
                            onClick={() => onRequestQuote(product)}
                            className="mt-2 w-full py-1.5 px-2.5 bg-[#fffcf7] hover:bg-[#39251f] text-[#541b2a] hover:text-[#c5a36a] border border-[#c5a36a]/50 text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <FileText className="w-3 h-3" />
                            <span>{t.catalog.requestQuoteBtn}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions: Add to Cart button */}
                  <div className="pt-4 border-t border-[#f5efe6] flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddWithFeedback(product)}
                      className={`w-full py-3 px-4 text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                        isAdded
                          ? 'bg-[#c5a36a] text-[#39251f]'
                          : product.hasLeopardAccent
                          ? 'bg-[#39251f] hover:bg-[#541b2a] text-[#c5a36a] border border-[#c5a36a]'
                          : 'bg-[#541b2a] hover:bg-[#39251f] text-[#fffcf7] border border-[#c5a36a]/30'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 text-[#39251f]" />
                          <span>{t.catalog.addedToCart}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-[#c5a36a]" />
                          <span>{t.catalog.addToCart}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
