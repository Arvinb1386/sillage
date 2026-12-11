import { UI_COPY } from '../data/i18n';
import type { Fragrance, Language } from '../types/store';
import { FragranceCard } from './FragranceCard';

interface WishlistViewProps {
  lang: Language;
  fragrances: Fragrance[];
  wishlistIds: string[];
  onSelectFragrance: (fragrance: Fragrance) => void;
  onQuickAdd: (fragrance: Fragrance) => void;
  onToggleWishlist: (fragranceId: string) => void;
  onBackToStore: () => void;
}

export function WishlistView({
  lang,
  fragrances,
  wishlistIds,
  onSelectFragrance,
  onQuickAdd,
  onToggleWishlist,
  onBackToStore,
}: WishlistViewProps) {
  const copy = UI_COPY[lang];
  const savedItems = fragrances.filter((f) => wishlistIds.includes(f.id));

  return (
    <section className="max-w-[1200px] mx-auto px-5 md:px-8 pt-8 md:pt-12 pb-28 min-h-[70vh]">
      <div className="flex items-baseline justify-between pb-6 mb-8 border-b border-black/[0.08]">
        <h1 className="text-2xl md:text-3xl font-semibold text-[#151413]">
          {copy.wishlistTitle}
        </h1>
        <span className="text-sm text-[#6B655E] tabular-nums">
          {copy.itemsCount(savedItems.length)}
        </span>
      </div>

      {savedItems.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-3xl bg-[#FAF8F5] border border-black/[0.06]">
          <h2 className="text-lg font-semibold text-[#151413] mb-2">
            {copy.wishlistEmptyTitle}
          </h2>
          <p className="text-sm text-[#6B655E] max-w-md mx-auto mb-7 leading-relaxed">
            {copy.wishlistEmptyBody}
          </p>
          <button
            type="button"
            onClick={onBackToStore}
            className="px-7 py-3 rounded-full bg-[#151413] text-[#FAF8F5] text-sm font-medium hover:bg-[#2C2926] transition-colors"
          >
            {copy.continueBrowsing}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-8 lg:gap-x-12 gap-y-10 md:gap-y-14">
          {savedItems.map((fragrance) => (
            <FragranceCard
              key={fragrance.id}
              fragrance={fragrance}
              lang={lang}
              isWishlisted={true}
              onSelect={onSelectFragrance}
              onQuickAdd={onQuickAdd}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      )}
    </section>
  );
}
