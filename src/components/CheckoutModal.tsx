import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import type {
  CartItem,
  CheckoutFormData,
  CheckoutValidationErrors,
  Fragrance,
  Language,
  Order,
} from '../types/store';
import { calculateCartTotals, validateCheckoutForm } from '../utils/storeLogic';

interface CheckoutModalProps {
  isOpen: boolean;
  lang: Language;
  cart: CartItem[];
  catalog: Fragrance[];
  promoCode: string | null;
  confirmedOrder: Order | null;
  onClose: () => void;
  onBackToCart: () => void;
  onSubmitOrder: (customer: CheckoutFormData) => void;
  onViewOrders: () => void;
}

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  phone: '',
  city: '',
  address: '',
  postalCode: '',
  paymentMethod: 'online',
};

export function CheckoutModal({
  isOpen,
  lang,
  cart,
  catalog,
  promoCode,
  confirmedOrder,
  onClose,
  onBackToCart,
  onSubmitOrder,
  onViewOrders,
}: CheckoutModalProps) {
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});

  useEffect(() => {
    if (!isOpen) {
      setErrors({});
    }
  }, [isOpen]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onSubmitOrder(form);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/55 backdrop-blur-xs md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-heading"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full md:max-w-[560px] max-h-[92dvh] bg-[#F5F1EC] rounded-t-[28px] md:rounded-[32px] overflow-hidden shadow-2xl flex flex-col"
      >
        <div className="px-6 py-5 border-b border-black/[0.08] flex items-center justify-between">
          <h2 id="checkout-modal-heading" className="text-lg font-semibold text-[#151413]">
            {confirmedOrder ? copy.orderConfirmedTitle : copy.checkoutTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="w-9 h-9 rounded-full bg-black/[0.06] text-[#151413] flex items-center justify-center hover:bg-black/[0.12] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="p-6 md:p-8 overflow-y-auto no-scrollbar text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#151413] text-[#FAF8F5] flex items-center justify-center">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-[#151413]">
                {copy.orderConfirmedTitle}
              </h3>
              <p className="text-sm text-[#6B655E] mt-2 leading-relaxed max-w-sm mx-auto">
                {copy.orderConfirmedSub}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-black/[0.06] text-start space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#6B655E]">{copy.orderNumberLabel}</span>
                <span className="font-display-condensed font-semibold tracking-wider text-[#151413]" dir="ltr">
                  #{confirmedOrder.id}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6B655E]">{copy.fullName}</span>
                <span className="font-medium text-[#151413]">
                  {confirmedOrder.customer.fullName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#6B655E]">{copy.total}</span>
                <span className="font-semibold tabular-nums text-[#151413]" dir="ltr">
                  ${confirmedOrder.total}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onViewOrders}
                className="flex-1 h-12 rounded-full bg-[#151413] text-[#FAF8F5] text-sm font-medium hover:bg-[#2A2724] transition-colors"
              >
                {copy.viewOrders}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-12 rounded-full bg-[#FAF8F5] border border-black/[0.1] text-[#151413] text-sm font-medium hover:bg-white transition-colors"
              >
                {copy.continueBrowsing}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-full-name"
                  className="block text-xs font-medium text-[#4A453F] mb-1.5"
                >
                  {copy.fullName}
                </label>
                <input
                  id="checkout-full-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F5] border border-black/[0.1] text-sm text-[#151413] focus:outline-none focus:border-[#151413]"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 text-xs text-[#9B3A2F]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#4A453F] mb-1.5"
                >
                  {copy.phone}
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  dir="ltr"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  aria-invalid={Boolean(errors.phone)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F5] border border-black/[0.1] text-sm text-[#151413] focus:outline-none focus:border-[#151413]"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-[#9B3A2F]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-city"
                  className="block text-xs font-medium text-[#4A453F] mb-1.5"
                >
                  {copy.city}
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  aria-invalid={Boolean(errors.city)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F5] border border-black/[0.1] text-sm text-[#151413] focus:outline-none focus:border-[#151413]"
                />
                {errors.city && (
                  <p role="alert" className="mt-1 text-xs text-[#9B3A2F]">
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-postal"
                  className="block text-xs font-medium text-[#4A453F] mb-1.5"
                >
                  {copy.postalCode}
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  dir="ltr"
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  aria-invalid={Boolean(errors.postalCode)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF8F5] border border-black/[0.1] text-sm text-[#151413] focus:outline-none focus:border-[#151413]"
                />
                {errors.postalCode && (
                  <p role="alert" className="mt-1 text-xs text-[#9B3A2F]">
                    {errors.postalCode}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block text-xs font-medium text-[#4A453F] mb-1.5"
              >
                {copy.address}
              </label>
              <textarea
                id="checkout-address"
                rows={2}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                aria-invalid={Boolean(errors.address)}
                className="w-full p-3.5 rounded-xl bg-[#FAF8F5] border border-black/[0.1] text-sm text-[#151413] focus:outline-none focus:border-[#151413] resize-none"
              />
              {errors.address && (
                <p role="alert" className="mt-1 text-xs text-[#9B3A2F]">
                  {errors.address}
                </p>
              )}
            </div>

            <fieldset className="pt-1">
              <legend className="text-xs font-medium text-[#4A453F] mb-2">
                {copy.paymentMethod}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs md:text-sm cursor-pointer transition-colors ${
                    form.paymentMethod === 'online'
                      ? 'border-[#151413] bg-[#FAF8F5] text-[#151413] font-medium'
                      : 'border-black/[0.08] bg-[#FAF8F5]/60 text-[#6B655E]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={form.paymentMethod === 'online'}
                    onChange={() => setForm({ ...form, paymentMethod: 'online' })}
                    className="accent-[#151413]"
                  />
                  <span>{copy.payOnline}</span>
                </label>

                <label
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-xs md:text-sm cursor-pointer transition-colors ${
                    form.paymentMethod === 'cod'
                      ? 'border-[#151413] bg-[#FAF8F5] text-[#151413] font-medium'
                      : 'border-black/[0.08] bg-[#FAF8F5]/60 text-[#6B655E]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={form.paymentMethod === 'cod'}
                    onChange={() => setForm({ ...form, paymentMethod: 'cod' })}
                    className="accent-[#151413]"
                  />
                  <span>{copy.payCod}</span>
                </label>
              </div>
            </fieldset>

            <div className="pt-4 border-t border-black/[0.08] flex flex-col gap-3">
              <button
                type="submit"
                className="w-full h-13 rounded-full bg-[#151413] text-[#FAF8F5] hover:bg-[#2A2724] transition-colors flex items-center justify-center gap-2.5 text-sm md:text-base font-semibold"
              >
                <span className="font-display-condensed tabular-nums text-base md:text-lg" dir="ltr">
                  ${totals.total}
                </span>
                <span aria-hidden="true">·</span>
                <span>{copy.placeOrder}</span>
              </button>

              <button
                type="button"
                onClick={onBackToCart}
                className="text-xs text-[#6B655E] hover:text-[#151413] transition-colors py-1"
              >
                {copy.backToCart}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
