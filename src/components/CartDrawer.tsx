import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProduct } from '../i18n/productsTranslations';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const { language, t } = useLanguage();

  if (!isOpen) return null;

  const totalItemsCount = items.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = items.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
  const freeShippingThreshold = 80;
  const isFreeShipping = subtotal >= freeShippingThreshold || items.length === 0;
  const shippingCost = isFreeShipping ? 0 : 4.95;
  const total = subtotal + (items.length > 0 ? shippingCost : 0);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      const code = `VEL-${Math.floor(10000 + Math.random() * 90000)}`;
      setOrderCode(code);
      setIsCheckingOut(false);
      onClearCart();
    }, 700);
  };

  const handleCloseAndReset = () => {
    setOrderCode(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#39251f]/60 backdrop-blur-sm transition-opacity"
        onClick={handleCloseAndReset}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <aside aria-label={t.cart.asideAria} className="w-screen max-w-md bg-[#fffcf7] border-l border-[#c5a36a]/30 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 bg-[#fffcf7] border-b border-[#f5efe6] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#541b2a] text-[#fffcf7] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-[#c5a36a]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#39251f]">
                  {t.cart.title}
                </h3>
                <span className="text-[11px] text-[#c5a36a] uppercase tracking-wider font-semibold">
                  {totalItemsCount} {totalItemsCount === 1 ? t.cart.itemSingular : t.cart.itemPlural}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseAndReset}
              className="p-2 text-[#39251f]/70 hover:text-[#541b2a] transition-colors"
              aria-label={t.cart.closeAria}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {orderCode ? (
              <div className="text-center py-12 px-4 flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#541b2a] text-[#c5a36a] flex items-center justify-center shadow-lg border-2 border-[#c5a36a]">
                  <CheckCircle2 className="w-9 h-9 text-[#fffcf7]" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#39251f]">
                  {t.cart.orderCompleteTitle}
                </h4>
                <div className="p-3 bg-[#f5efe6] border border-[#c5a36a]/40 text-xs w-full max-w-xs text-[#39251f]">
                  <span className="text-[#c5a36a] uppercase tracking-widest block font-bold text-[10px]">
                    {t.cart.orderCodeLabel}
                  </span>
                  <span className="font-mono text-base font-bold text-[#541b2a]">
                    {orderCode}
                  </span>
                </div>
                <p className="text-xs text-[#39251f]/75 leading-relaxed max-w-xs">
                  {t.cart.orderCompleteDesc}
                </p>
                <button
                  type="button"
                  onClick={handleCloseAndReset}
                  className="mt-4 px-6 py-3 bg-[#541b2a] text-[#fffcf7] text-xs font-semibold tracking-widest uppercase hover:bg-[#39251f] transition-colors"
                >
                  {t.cart.keepExploring}
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center justify-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-[#f5efe6] flex items-center justify-center text-[#c5a36a] mb-2">
                  <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h4 className="font-serif text-xl font-bold text-[#39251f]">
                  {t.cart.emptyTitle}
                </h4>
                <p className="text-xs text-[#39251f]/70 max-w-xs leading-relaxed font-light">
                  {t.cart.emptyDesc}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 bg-[#541b2a] text-[#fffcf7] text-xs font-semibold tracking-widest uppercase hover:bg-[#39251f] transition-colors"
                >
                  {t.cart.viewEssentials}
                </button>
              </div>
            ) : (
              <>
                {/* Free Shipping Progress */}
                <div className="p-3.5 bg-[#f5efe6] border border-[#c5a36a]/30 text-xs text-[#39251f]">
                  {isFreeShipping ? (
                    <div className="flex items-center gap-2 text-[#541b2a] font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[#c5a36a]" />
                      <span>{t.cart.freeShippingUnlocked}</span>
                    </div>
                  ) : (
                    <div>
                      <span>
                        {t.cart.freeShippingMissingBefore}{' '}
                        <strong>{(freeShippingThreshold - subtotal).toFixed(2)} €</strong>{' '}
                        {t.cart.freeShippingMissingAfter}
                      </span>
                      <div className="w-full bg-[#fffcf7] h-1.5 mt-2 overflow-hidden border border-[#c5a36a]/30">
                        <div
                          className="bg-[#541b2a] h-full transition-all duration-300"
                          style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Items List */}
                <div className="divide-y divide-[#f5efe6]">
                  {items.map(({ product, quantity }) => {
                    const localizedProduct = getLocalizedProduct(product, language);
                    return (
                      <div key={product.id} className="py-4 flex gap-4 items-center">
                        <div className="w-20 h-20 bg-[#f5efe6] overflow-hidden border border-[#c5a36a]/20 shrink-0">
                          <img
                            src={localizedProduct.image}
                            alt={localizedProduct.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif text-base font-bold text-[#39251f] truncate">
                            {localizedProduct.name}
                          </h4>
                          <span className="text-[11px] text-[#c5a36a] block uppercase tracking-wider">
                            {localizedProduct.categoryLabel}
                          </span>
                          <div className="text-sm font-bold text-[#541b2a] mt-1">
                            {(localizedProduct.price * quantity).toLocaleString('es-ES')} €
                            {quantity > 1 && (
                              <span className="text-[10px] text-[#39251f]/50 font-normal ml-1">
                                ({localizedProduct.price} {t.cart.perUnit})
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-[#c5a36a]/30 bg-[#fffcf7]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                                className="p-1.5 hover:bg-[#f5efe6] text-[#39251f] transition-colors"
                                aria-label={t.cart.decQtyAria}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold text-[#39251f]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                                className="p-1.5 hover:bg-[#f5efe6] text-[#39251f] transition-colors"
                                aria-label={t.cart.incQtyAria}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              className="p-1 text-[#39251f]/50 hover:text-[#541b2a] transition-colors"
                              title={t.cart.removeTitle}
                              aria-label={`${t.cart.removeAria} ${localizedProduct.name}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && !orderCode && (
            <div className="p-6 bg-[#fffcf7] border-t border-[#f5efe6] space-y-4">
              <div className="space-y-1.5 text-xs text-[#39251f]">
                <div className="flex justify-between">
                  <span>{t.cart.subtotal}</span>
                  <span className="font-semibold text-sm">{subtotal.toLocaleString('es-ES')} €</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.cart.shippingLabel}</span>
                  <span>{isFreeShipping ? t.cart.shippingFree : `${shippingCost.toFixed(2)} €`}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#f5efe6] font-serif text-lg font-bold text-[#541b2a]">
                  <span>{t.cart.estimatedTotal}</span>
                  <span>{total.toLocaleString('es-ES')} €</span>
                </div>
                <div className="p-2 bg-[#f5efe6] border border-[#c5a36a]/30 text-[11px] text-[#39251f] flex items-center justify-between">
                  <span>
                    <strong>{t.cart.financingLabel}</strong> {t.cart.financingTerms}{' '}
                    <strong>{(total / 3).toFixed(2)} €/mes</strong>
                  </span>
                  <span className="text-[#541b2a] font-bold">{t.cart.financingNoInterest}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-4 bg-[#541b2a] hover:bg-[#39251f] text-[#fffcf7] text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                <span>{isCheckingOut ? t.cart.checkoutProcessing : t.cart.checkoutBtn}</span>
                <ArrowRight className="w-4 h-4 text-[#c5a36a]" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#39251f]/60 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#c5a36a]" />
                <span>{t.cart.safeDemoNote}</span>
              </div>
            </div>
          )}

        </aside>
      </div>
    </div>
  );
};
