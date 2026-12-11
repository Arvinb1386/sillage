import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { COMPLIMENTARY_SAMPLES } from '../data/fragrances';
import { UI_COPY } from '../data/i18n';
import type { CartItem, Fragrance, Language } from '../types/store';
import { calculateCartTotals, getVariantPrice } from '../utils/storeLogic';

interface CartDrawerProps {
  isOpen: boolean;
  lang: Language;
  cart: CartItem[];
  catalog: Fragrance[];
  promoCode: string | null;
  selectedSampleId: string;
  onClose: () => void;
  onUpdateQuantity: (fragranceId: string, volumeMl: 50 | 100, delta: number) => void;
  onRemoveItem: (fragranceId: string, volumeMl: 50 | 100) => void;
  onApplyPromo: (code: string | null) => boolean;
  onSelectSample: (sampleId: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  lang,
  cart,
  catalog,
  promoCode,
  selectedSampleId,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onSelectSample,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoFeedback, setPromoFeedback] = useState<'idle' | 'applied' | 'invalid'>('idle');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copy = UI_COPY[lang];
  const totals = calculateCartTotals(cart, catalog, promoCode);
  const catalogMap = new Map(catalog.map((f) => [f.id, f]));

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromo(promoInput);
    setPromoFeedback(ok ? 'applied' : 'invalid');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-heading"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[460px] h-full bg-[#D6BE97] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Warm Camel Top Bar curving into Alabaster Sheet (Screen 3 signature look) */}
        <div className="h-11 px-5 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-9 h-9 rounded-full bg-black/10 text-[#151413] flex items-center justify-center hover:bg-black/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 min-h-0 rounded-t-[28px] bg-[#F5F1EC] flex flex-col overflow-hidden">
          <div className="pt-5 pb-4 px-6 border-b border-black/[0.06] text-center">
            <h2
              id="cart-drawer-heading"
              className="text-base md:text-lg font-medium text-[#151413]"
            >
              {copy.cartTitle}
            </h2>
          </div>

          {cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <p className="text-lg font-semibold text-[#151413] mb-2">{copy.cartEmptyTitle}</p>
              <p className="text-sm text-[#6B655E] max-w-xs leading-relaxed mb-7">
                {copy.cartEmptyBody}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-7 py-3 rounded-full bg-[#151413] text-[#FAF8F5] text-sm font-medium hover:bg-[#2C2926] transition-colors"
              >
                {copy.continueBrowsing}
              </button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-4 divide-y divide-black/[0.06]">
                {cart.map((item) => {
                  const fragrance = catalogMap.get(item.fragranceId);
                  if (!fragrance) return null;
                  const unitPrice = getVariantPrice(fragrance, item.volumeMl);
                  const lineTotal = unitPrice * item.quantity;

                  return (
                    <div
                      key={`${item.fragranceId}-${item.volumeMl}`}
                      className="py-5 flex items-center justify-between gap-4"
                    >
                      {/* Start Side: Title, Volume, Price, − qty + Stepper (Screen 3) */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-display-condensed uppercase tracking-wider text-[#6B655E]">
                          {fragrance.brand}
                        </p>
                        <h3 className="text-[15px] font-medium text-[#151413] leading-snug mt-0.5">
                          {fragrance.name[lang]}
                        </h3>
                        <p className="text-xs text-[#6B655E] mt-1 flex items-center gap-1.5">
                          <span dir="ltr">{item.volumeMl} ml</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums font-medium text-[#151413]" dir="ltr">
                            ${lineTotal}
                          </span>
                        </p>

                        <div className="mt-4 flex items-center gap-4">
                          <div className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.fragranceId, item.volumeMl, -1)
                              }
                              aria-label={
                                lang === 'fa'
                                  ? `کاهش تعداد ${fragrance.name.fa}`
                                  : `Decrease quantity of ${fragrance.name.en}`
                              }
                              className="w-8 h-8 rounded-full border border-black/[0.1] bg-[#FAF8F5] text-[#151413] flex items-center justify-center hover:border-[#151413] transition-colors focus-visible:outline-2 focus-visible:outline-[#151413]"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>

                            <span className="text-sm font-semibold tabular-nums min-w-[1.25rem] text-center">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.fragranceId, item.volumeMl, 1)
                              }
                              aria-label={
                                lang === 'fa'
                                  ? `افزایش تعداد ${fragrance.name.fa}`
                                  : `Increase quantity of ${fragrance.name.en}`
                              }
                              className="w-8 h-8 rounded-full border border-black/[0.1] bg-[#FAF8F5] text-[#151413] flex items-center justify-center hover:border-[#151413] transition-colors focus-visible:outline-2 focus-visible:outline-[#151413]"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.fragranceId, item.volumeMl)}
                            aria-label={`${copy.removeItem}: ${fragrance.name[lang]}`}
                            className="p-1.5 text-[#8A8279] hover:text-[#151413] transition-colors"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* End Side: Circular Studio Bottle Portrait (Screen 3) */}
                      <div
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0"
                        style={{ backgroundColor: fragrance.backdropColor }}
                      >
                        <img
                          src={fragrance.image}
                          alt={`${fragrance.brand} ${fragrance.name[lang]}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    </div>
                  );
                })}

                {/* Complimentary 2ml Sample Selector */}
                <div className="py-4">
                  <label
                    htmlFor="complimentary-sample-select"
                    className="block text-xs font-medium text-[#6B655E] mb-2"
                  >
                    {copy.sampleLabel}
                  </label>
                  <select
                    id="complimentary-sample-select"
                    value={selectedSampleId}
                    onChange={(e) => onSelectSample(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FAF8F5] border border-black/[0.08] text-xs md:text-sm text-[#151413] focus:outline-none focus:border-[#151413]"
                  >
                    {COMPLIMENTARY_SAMPLES.map((sample) => (
                      <option key={sample.id} value={sample.id}>
                        {sample.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Promo Code Form */}
                <div className="py-4">
                  <form onSubmit={handlePromoSubmit} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoFeedback !== 'idle') setPromoFeedback('idle');
                      }}
                      placeholder={copy.promoPlaceholder}
                      aria-label={copy.promoPlaceholder}
                      className="flex-1 h-10 px-3.5 rounded-xl bg-[#FAF8F5] border border-black/[0.08] text-xs md:text-sm text-[#151413] placeholder:text-[#8A8279] focus:outline-none focus:border-[#151413]"
                    />
                    <button
                      type="submit"
                      className="h-10 px-4 rounded-xl bg-[#262320] text-[#FAF8F5] text-xs md:text-sm font-medium hover:bg-[#151413] transition-colors whitespace-nowrap"
                    >
                      {copy.applyPromo}
                    </button>
                  </form>
                  {promoFeedback === 'applied' && totals.validPromoCode && (
                    <p className="mt-1.5 text-xs text-[#3C6E47] font-medium">
                      {copy.promoApplied} ({totals.validPromoCode})
                    </p>
                  )}
                  {promoFeedback === 'invalid' && (
                    <p className="mt-1.5 text-xs text-[#9B3A2F] font-medium">
                      {copy.promoInvalid}
                    </p>
                  )}
                </div>
              </div>

              {/* Totals Summary & Signature Obsidian Checkout Pill ($488 · CHECKOUT) */}
              <div className="p-6 border-t border-black/[0.08] bg-[#F5F1EC] space-y-3">
                {totals.freeShippingRemaining > 0 && (
                  <p className="text-xs text-[#6B655E] text-center pb-1">
                    {copy.freeShippingHint(totals.freeShippingRemaining)}
                  </p>
                )}

                <div className="space-y-1.5 text-xs md:text-sm">
                  <div className="flex items-center justify-between text-[#6B655E]">
                    <span>{copy.subtotal}</span>
                    <span className="tabular-nums text-[#151413]" dir="ltr">
                      ${totals.subtotal}
                    </span>
                  </div>

                  {totals.discount > 0 && (
                    <div className="flex items-center justify-between text-[#3C6E47]">
                      <span>{copy.discount}</span>
                      <span className="tabular-nums" dir="ltr">
                        -${totals.discount}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[#6B655E]">
                    <span>{copy.shipping}</span>
                    <span className="tabular-nums text-[#151413]">
                      {totals.shipping === 0 ? copy.freeShipping : `$${totals.shipping}`}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="w-full h-13 mt-2 rounded-full bg-[#151413] text-[#FAF8F5] hover:bg-[#2A2724] transition-colors duration-150 flex items-center justify-center gap-2.5 text-sm md:text-base font-semibold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413]"
                >
                  <span
                    className="font-display-condensed tabular-nums text-base md:text-lg"
                    dir="ltr"
                  >
                    ${totals.total}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={lang === 'en' ? 'font-display-condensed tracking-wider' : ''}>
                    {copy.checkoutCta}
                  </span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
