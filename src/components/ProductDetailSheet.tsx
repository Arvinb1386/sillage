import { useEffect, useState } from 'react';
import { Heart, X } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import type { Fragrance, Language } from '../types/store';
import { getVariantPrice } from '../utils/storeLogic';

interface ProductDetailSheetProps {
  fragrance: Fragrance | null;
  lang: Language;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (fragranceId: string, volumeMl: 50 | 100) => void;
  onToggleWishlist: (fragranceId: string) => void;
}

export function ProductDetailSheet({
  fragrance,
  lang,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: ProductDetailSheetProps) {
  const [selectedVolume, setSelectedVolume] = useState<50 | 100>(50);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (fragrance) {
      setSelectedVolume(fragrance.variants[0].ml);
      setImgError(false);
    }
  }, [fragrance]);

  useEffect(() => {
    if (!fragrance) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fragrance, onClose]);

  if (!fragrance) return null;

  const copy = UI_COPY[lang];
  const price = getVariantPrice(fragrance, selectedVolume);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/55 backdrop-blur-xs md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-brand-heading"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full md:max-w-[920px] max-h-[94dvh] md:max-h-[86dvh] bg-[#F5F1EC] rounded-t-[28px] md:rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:grid md:grid-cols-12"
      >
        {/* Top (mobile) / Left (desktop) Edge-to-Edge Studio Backdrop matching Screen 2 */}
        <div
          className="relative h-72 sm:h-80 md:h-auto md:col-span-5 shrink-0 flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: fragrance.backdropColor }}
        >
          {!imgError ? (
            <img
              src={fragrance.image}
              alt={`${fragrance.brand} ${fragrance.name[lang]}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="p-8 text-center text-[#FAF8F5]">
              <p className="font-display-condensed text-2xl tracking-widest uppercase">
                {fragrance.brand}
              </p>
              <p className="text-sm opacity-80 mt-2">{fragrance.name[lang]}</p>
            </div>
          )}

          {/* Close & Wishlist Overlay Actions */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="w-10 h-10 rounded-full bg-[#151413]/75 text-[#FAF8F5] flex items-center justify-center hover:bg-[#151413] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(fragrance.id)}
              aria-label={
                isWishlisted ? copy.removeFromWishlist : copy.saveToWishlist
              }
              aria-pressed={isWishlisted}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isWishlisted
                  ? 'bg-[#151413] text-[#FAF8F5]'
                  : 'bg-[#FAF8F5]/90 text-[#151413] hover:bg-white'
              }`}
            >
              <Heart
                className="w-4 h-4"
                fill={isWishlisted ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Overlapping Rounded Alabaster Details Sheet matching Screen 2 */}
        <div className="relative z-10 -mt-6 md:mt-0 rounded-t-[28px] md:rounded-none bg-[#F5F1EC] md:col-span-7 flex flex-col min-h-0 overflow-y-auto no-scrollbar">
          <div className="p-6 md:p-9 flex-1">
            <p className="text-sm text-[#6B655E] mb-1">
              {fragrance.name[lang]}
            </p>

            <h2
              id="pdp-brand-heading"
              className="font-display-condensed uppercase text-3xl md:text-4xl font-bold tracking-[0.02em] text-[#151413] mb-4"
            >
              {fragrance.brand}
            </h2>

            <p className="text-[15px] leading-relaxed text-[#2C2926] mb-6">
              {fragrance.description[lang]}
            </p>

            {/* Structured Specs directly modeled after Screen 2 (Brand, Volume ml, Key notes) */}
            <dl className="space-y-4 border-t border-black/[0.08] pt-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <dt className="text-xs text-[#6B655E]">{copy.brandField}</dt>
                <dd className="text-sm font-medium text-[#151413]">
                  {fragrance.brand} · {fragrance.origin[lang]}
                </dd>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-black/[0.06]">
                <dt className="text-xs text-[#6B655E]">{copy.volumeField}</dt>
                <dd className="flex items-center gap-2">
                  {fragrance.variants.map((variant) => {
                    const active = variant.ml === selectedVolume;
                    return (
                      <button
                        key={variant.ml}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedVolume(variant.ml)}
                        className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413] ${
                          active
                            ? 'bg-[#151413] text-[#FAF8F5]'
                            : 'bg-[#FAF8F5] text-[#4A453F] border border-black/[0.08] hover:border-[#151413]'
                        }`}
                      >
                        <span dir="ltr">{variant.ml} ml</span>
                      </button>
                    );
                  })}
                </dd>
              </div>

              <div className="pt-3 border-t border-black/[0.06]">
                <dt className="text-xs text-[#6B655E] mb-1">{copy.keyNotesField}</dt>
                <dd className="text-sm font-medium text-[#151413] leading-relaxed">
                  {fragrance.keyNotes[lang]}
                </dd>
              </div>

              {/* Clean unboxed Olfactory Pyramid */}
              <div className="pt-3 border-t border-black/[0.06] grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <dt className="text-xs text-[#6B655E] mb-0.5">{copy.topNotes}</dt>
                  <dd className="text-xs text-[#2C2926] leading-relaxed">
                    {fragrance.pyramid.top[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B655E] mb-0.5">{copy.heartNotes}</dt>
                  <dd className="text-xs text-[#2C2926] leading-relaxed">
                    {fragrance.pyramid.heart[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B655E] mb-0.5">{copy.baseNotes}</dt>
                  <dd className="text-xs text-[#2C2926] leading-relaxed">
                    {fragrance.pyramid.base[lang]}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Sticky Bottom Obsidian Pill CTA matching Screen 2 ($165 · ADD TO CART) */}
          <div className="p-5 md:px-9 md:py-6 border-t border-black/[0.06] bg-[#F5F1EC]">
            <button
              type="button"
              onClick={() => {
                onAddToCart(fragrance.id, selectedVolume);
                onClose();
              }}
              className="w-full h-13 rounded-full bg-[#151413] text-[#FAF8F5] hover:bg-[#2A2724] transition-colors duration-150 flex items-center justify-center gap-2.5 text-sm md:text-base font-semibold tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413]"
            >
              <span className="font-display-condensed tabular-nums text-base md:text-lg" dir="ltr">
                ${price}
              </span>
              <span aria-hidden="true">·</span>
              <span className={lang === 'en' ? 'font-display-condensed tracking-wider' : ''}>
                {copy.addToCart}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
