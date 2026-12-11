import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { UI_COPY } from '../data/i18n';
import type { Fragrance, Language } from '../types/store';
import { formatPrice, getBasePrice } from '../utils/storeLogic';

interface FragranceCardProps {
  fragrance: Fragrance;
  lang: Language;
  isWishlisted: boolean;
  index?: number;
  onSelect: (fragrance: Fragrance) => void;
  onQuickAdd: (fragrance: Fragrance) => void;
  onToggleWishlist: (fragranceId: string) => void;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function FragranceCard({
  fragrance,
  lang,
  isWishlisted,
  index = 0,
  onSelect,
  onQuickAdd,
  onToggleWishlist,
}: FragranceCardProps) {
  const [imgError, setImgError] = useState(false);
  const copy = UI_COPY[lang];
  const basePrice = getBasePrice(fragrance);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.2),
        ease: EASE_LUXURY,
      }}
      className="group flex flex-col items-center text-center"
    >
      {/* Condensed Uppercase Brand Header directly above the circular frame */}
      <h3 className="font-display-condensed uppercase text-[14px] md:text-[15px] font-semibold tracking-[0.06em] text-[#151413] mb-3 md:mb-4 whitespace-nowrap">
        {fragrance.brand}
      </h3>

      {/* Circular Studio Portrait Container */}
      <div className="relative w-full max-w-[232px] aspect-square mb-3.5">
        <motion.button
          type="button"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: EASE_LUXURY }}
          onClick={() => onSelect(fragrance)}
          aria-label={
            lang === 'fa'
              ? `مشاهده جزئیات عطر ${fragrance.brand} ${fragrance.name.fa}`
              : `Inspect ${fragrance.brand} ${fragrance.name.en}`
          }
          className="block w-full h-full rounded-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151413]"
          style={{ backgroundColor: fragrance.backdropColor }}
        >
          {!imgError ? (
            <img
              src={fragrance.image}
              alt={`${fragrance.brand} — ${fragrance.name[lang]}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[#FAF8F5]">
              <span className="font-display-condensed text-lg tracking-widest uppercase">
                {fragrance.brand}
              </span>
              <span className="text-xs opacity-80 mt-1">{fragrance.name[lang]}</span>
            </div>
          )}
        </motion.button>

        {/* Wishlist Toggle Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.16, ease: EASE_LUXURY }}
          onClick={() => onToggleWishlist(fragrance.id)}
          aria-label={
            isWishlisted
              ? `${copy.removeFromWishlist}: ${fragrance.name[lang]}`
              : `${copy.saveToWishlist}: ${fragrance.name[lang]}`
          }
          aria-pressed={isWishlisted}
          className={`absolute top-1.5 end-1.5 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413] ${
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
        </motion.button>

        {/* Quick-Add Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.16, ease: EASE_LUXURY }}
          onClick={() => onQuickAdd(fragrance)}
          aria-label={
            lang === 'fa'
              ? `افزودن سریع ${fragrance.name.fa} به سبد خرید`
              : `Quick add ${fragrance.name.en} to cart`
          }
          className="absolute bottom-1.5 end-1.5 w-9 h-9 rounded-full bg-[#151413] text-[#FAF8F5] flex items-center justify-center hover:bg-[#2E2A27] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413]"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      </div>

      {/* Fragrance Name & Toman Price */}
      <button
        type="button"
        onClick={() => onSelect(fragrance)}
        className="text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413] rounded-sm"
      >
        <p className="text-[15px] md:text-base font-normal text-[#5E5851] group-hover:text-[#151413] transition-colors">
          {fragrance.name[lang]}
        </p>
        <p className="mt-1 text-sm md:text-[15px] font-semibold text-[#151413] tabular-nums">
          {formatPrice(basePrice, lang)}
        </p>
      </button>
    </motion.article>
  );
}
