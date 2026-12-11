import { Search, X } from 'lucide-react';
import { SCENT_FAMILY_LABELS, UI_COPY } from '../data/i18n';
import type { Fragrance, Language, ScentFamily, SortOption } from '../types/store';
import { FragranceCard } from './FragranceCard';

const FAMILIES: ScentFamily[] = ['all', 'woody', 'citrus', 'floral', 'amber', 'fresh'];

interface CatalogSectionProps {
  lang: Language;
  fragrances: Fragrance[];
  activeFamily: ScentFamily;
  searchQuery: string;
  sortBy: SortOption;
  wishlistIds: string[];
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onSelectFamily: (family: ScentFamily) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleLanguage: () => void;
  onResetFilters: () => void;
  onSelectFragrance: (fragrance: Fragrance) => void;
  onQuickAdd: (fragrance: Fragrance) => void;
  onToggleWishlist: (fragranceId: string) => void;
}

export function CatalogSection({
  lang,
  fragrances,
  activeFamily,
  searchQuery,
  sortBy,
  wishlistIds,
  searchInputRef,
  onSelectFamily,
  onSearchChange,
  onSortChange,
  onToggleLanguage,
  onResetFilters,
  onSelectFragrance,
  onQuickAdd,
  onToggleWishlist,
}: CatalogSectionProps) {
  const copy = UI_COPY[lang];

  return (
    <section
      aria-label={copy.catalogTitle}
      className="bg-[#F5F1EC] pt-6 md:pt-10 pb-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Category Filter Buttons (matching Screen 1 obsidian active / ivory inactive controls) */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 pb-5 md:pb-7 border-b border-black/[0.06]">
          <div
            role="group"
            aria-label={lang === 'fa' ? 'فیلتر گروه بویایی' : 'Filter by scent family'}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0 pb-0.5 lg:pb-0"
          >
            {FAMILIES.map((family) => {
              const isActive = activeFamily === family;
              return (
                <button
                  key={family}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectFamily(family)}
                  className={`px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413] ${
                    isActive
                      ? 'bg-[#151413] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] text-[#5C564F] hover:bg-white hover:text-[#151413]'
                  }`}
                >
                  {SCENT_FAMILY_LABELS[family][lang]}
                </button>
              );
            })}
          </div>

          {/* Search, Sort & Language Switch Toolbar */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <div className="relative basis-full sm:basis-auto sm:w-64 lg:w-64">
              <Search
                className="w-4 h-4 text-[#7A736B] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className="w-full h-10 ps-10 pe-8 rounded-full bg-[#FAF8F5] border border-black/[0.08] text-sm text-[#151413] placeholder:text-[#8A8279] focus:outline-none focus:border-[#151413] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label={lang === 'fa' ? 'پاک کردن جستجو' : 'Clear search'}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[#6B655E] hover:text-[#151413]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-1 sm:flex-initial">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                aria-label={copy.sortLabel}
                className="flex-1 sm:flex-initial h-10 px-3.5 rounded-full bg-[#FAF8F5] border border-black/[0.08] text-xs md:text-sm text-[#151413] focus:outline-none focus:border-[#151413] whitespace-nowrap shrink-0"
              >
                <option value="featured">{copy.sortFeatured}</option>
                <option value="price-asc">{copy.sortPriceAsc}</option>
                <option value="price-desc">{copy.sortPriceDesc}</option>
              </select>

              <button
                type="button"
                onClick={onToggleLanguage}
                aria-label={lang === 'fa' ? 'Switch language to English' : 'تغییر زبان به فارسی'}
                className="h-10 px-4 rounded-full bg-[#FAF8F5] border border-black/[0.08] text-xs font-semibold text-[#151413] hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151413]"
              >
                {lang === 'fa' ? 'EN' : 'فارسی'}
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Count Bar */}
        <div className="flex items-center justify-between pt-5 pb-5 md:pb-6">
          <h2 className="text-base md:text-lg font-medium text-[#151413]">
            {copy.catalogTitle}
          </h2>
          <p className="text-xs md:text-sm text-[#6B655E] tabular-nums">
            {copy.itemsCount(fragrances.length)}
          </p>
        </div>

        {/* Product Grid or Clean Empty State */}
        {fragrances.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-3xl bg-[#FAF8F5] border border-black/[0.06]">
            <h3 className="text-lg font-semibold text-[#151413] mb-2">{copy.noResultsTitle}</h3>
            <p className="text-sm text-[#6B655E] max-w-md mx-auto mb-6">{copy.noResultsBody}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-6 py-2.5 rounded-full bg-[#151413] text-[#FAF8F5] text-sm font-medium hover:bg-[#2C2926] transition-colors"
            >
              {copy.resetFilters}
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-8 lg:gap-x-12 gap-y-10 md:gap-y-14"
          >
            {fragrances.map((fragrance, idx) => (
              <FragranceCard
                key={fragrance.id}
                fragrance={fragrance}
                index={idx}
                lang={lang}
                isWishlisted={wishlistIds.includes(fragrance.id)}
                onSelect={onSelectFragrance}
                onQuickAdd={onQuickAdd}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
