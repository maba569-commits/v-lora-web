import React, { useState } from 'react';
import { X, ShoppingBag, Check, Sparkles, FileText } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProduct } from '../i18n/productsTranslations';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onRequestQuote?: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onRequestQuote
}) => {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { language, t } = useLanguage();

  if (!product) return null;

  const localized = getLocalizedProduct(product, language);

  const handleAdd = () => {
    onAddToCart(localized, quantity);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#39251f]/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#fffcf7] max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#c5a36a]/40 shadow-2xl flex flex-col md:flex-row relative">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-[#fffcf7]/80 hover:bg-[#541b2a] text-[#39251f] hover:text-[#fffcf7] rounded-full transition-colors"
          aria-label={t.productModal.closeAria}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Column */}
        <div className="md:w-1/2 bg-[#f5efe6] relative overflow-hidden flex items-center justify-center min-h-[300px]">
          <img
            src={localized.image}
            alt={localized.name}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {localized.displayBadge && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-[#541b2a] text-[#fffcf7] text-[10px] tracking-widest uppercase font-bold border border-[#c5a36a]/40 flex items-center gap-1">
              {localized.hasLeopardAccent && <Sparkles className="w-2.5 h-2.5 text-[#c5a36a]" />}
              <span>{localized.displayBadge}</span>
            </div>
          )}
        </div>

        {/* Product Detail Info Column */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#c5a36a] block mb-1">
              {localized.categoryLabel}
            </span>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#39251f] mb-1">
              {localized.name}
            </h3>

            <p className="text-xs font-medium text-[#541b2a] italic mb-3">
              {localized.tagline}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-serif text-2xl font-bold text-[#541b2a]">
                {localized.price.toLocaleString('es-ES')} €
              </span>
              {localized.originalPrice && (
                <span className="text-xs text-[#39251f]/50 line-through">
                  {localized.originalPrice.toLocaleString('es-ES')} €
                </span>
              )}
            </div>

            {/* Highlighted Financing */}
            <div className="p-2.5 bg-[#f5efe6] border border-[#c5a36a]/40 mb-4 text-xs text-[#39251f] flex items-center justify-between">
              <div>
                <span className="font-bold text-[#541b2a] block">{t.productModal.financingTitle}</span>
                <span className="text-[11px] text-[#39251f]/80">
                  {t.productModal.financingDescBefore}{' '}
                  <strong>3 {t.productModal.financingDescBold} {(localized.price / 3).toFixed(2)} €{t.productModal.financingDescAfter}</strong>
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold text-[#c5a36a] bg-[#39251f] px-2 py-0.5 shrink-0 ml-2">
                {t.productModal.noFees}
              </span>
            </div>

            <p className="text-xs text-[#39251f]/80 leading-relaxed font-light mb-5">
              {localized.description}
            </p>

            {/* Features list */}
            <div className="space-y-2 mb-5">
              <span className="text-[11px] font-bold tracking-wider uppercase text-[#39251f] block">
                {t.productModal.featuredLabel}
              </span>
              {localized.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-[#39251f]/80 font-light">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a36a] mt-1.5 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* Technical Specs box */}
            <div className="p-3 bg-[#f5efe6] border border-[#c5a36a]/25 text-[11px] space-y-1 text-[#39251f]/80 mb-6">
              {localized.techSpecs.temperatura && (
                <div><strong>{t.productModal.tempLabel}</strong> {localized.techSpecs.temperatura}</div>
              )}
              {localized.techSpecs.potencia && (
                <div><strong>{t.productModal.powerLabel}</strong> {localized.techSpecs.potencia}</div>
              )}
              {localized.techSpecs.material && (
                <div><strong>{t.productModal.materialLabel}</strong> {localized.techSpecs.material}</div>
              )}
              <div><strong>{t.productModal.techLabel}</strong> {localized.techSpecs.tecnologia}</div>
              <div><strong>{t.productModal.warrantyLabel}</strong> {localized.techSpecs.garantia}</div>
              {localized.b2bLogistics && (
                <div className="pt-2 mt-2 border-t border-[#c5a36a]/30 space-y-0.5">
                  <div className="font-bold uppercase tracking-wider text-[10px] text-[#541b2a]">
                    {t.productModal.b2bTitle}
                  </div>
                  <div><strong>{t.productModal.b2bRef}</strong> {localized.b2bLogistics.reference}</div>
                  <div><strong>{t.productModal.b2bTaric}</strong> {localized.b2bLogistics.taricCode}</div>
                  <div><strong>{t.productModal.b2bPack}</strong> {localized.b2bLogistics.packaging}</div>
                  <div><strong>{t.productModal.b2bTerms}</strong> {localized.b2bLogistics.commercialTerms}</div>
                  {onRequestQuote && (
                    <button
                      type="button"
                      onClick={() => {
                        onRequestQuote(localized);
                        onClose();
                      }}
                      className="mt-2 w-full py-2 px-3 bg-[#fffcf7] hover:bg-[#39251f] text-[#541b2a] hover:text-[#c5a36a] border border-[#c5a36a]/50 text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{t.productModal.requestQuoteBtn}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Quantity Selector and Add to Cart Button */}
          <div className="pt-4 border-t border-[#f5efe6] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center justify-between border border-[#c5a36a]/40 bg-[#fffcf7] px-3 py-2 w-full sm:w-28">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-sm font-bold text-[#39251f] hover:text-[#541b2a] cursor-pointer"
                aria-label={t.productModal.decQtyAria}
              >
                -
              </button>
              <span className="text-xs font-bold text-[#39251f]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="text-sm font-bold text-[#39251f] hover:text-[#541b2a] cursor-pointer"
                aria-label={t.productModal.incQtyAria}
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 py-3 px-6 text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                justAdded
                  ? 'bg-[#c5a36a] text-[#39251f]'
                  : 'bg-[#541b2a] hover:bg-[#39251f] text-[#fffcf7]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 text-[#39251f]" />
                  <span>{t.productModal.addedBtn}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-[#c5a36a]" />
                  <span>{t.productModal.addBtn}</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
