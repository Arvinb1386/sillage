import { UI_COPY } from '../data/i18n';
import type { ActiveTab, Language } from '../types/store';

interface HeaderProps {
  lang: Language;
  activeTab: ActiveTab;
  wishlistCount: number;
  ordersCount: number;
  onSelectTab: (tab: ActiveTab) => void;
}

export function Header({
  lang,
  activeTab,
  wishlistCount,
  ordersCount,
  onSelectTab,
}: HeaderProps) {
  const copy = UI_COPY[lang];

  return (
    <header className="sticky top-0 z-30 h-13 md:h-15 bg-[#151413]/95 backdrop-blur-md text-[#FAF8F5] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto h-full px-4 md:px-8 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('store');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display-condensed text-lg md:text-2xl font-semibold tracking-[0.14em] text-[#FAF8F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4BC96]"
        >
          {copy.brandWordmark}
        </a>

        {/* Clean Single-Line Navigation Links (No Cart button here) */}
        <nav
          aria-label={lang === 'fa' ? 'منوی اصلی' : 'Primary navigation'}
          className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm font-normal text-[#D9D4CE]"
        >
          <button
            type="button"
            onClick={() => onSelectTab('store')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4BC96] ${
              activeTab === 'store'
                ? 'text-[#FAF8F5] border-[#D4BC96]'
                : 'border-transparent hover:text-[#FAF8F5] hover:border-white/30'
            }`}
          >
            {copy.navScents}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('wishlist')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4BC96] ${
              activeTab === 'wishlist'
                ? 'text-[#FAF8F5] border-[#D4BC96]'
                : 'border-transparent hover:text-[#FAF8F5] hover:border-white/30'
            }`}
          >
            {copy.navWishlist}
            {wishlistCount > 0 && (
              <span className="ms-1 text-[11px] text-[#D4BC96] tabular-nums">
                ({wishlistCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('orders')}
            className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4BC96] ${
              activeTab === 'orders'
                ? 'text-[#FAF8F5] border-[#D4BC96]'
                : 'border-transparent hover:text-[#FAF8F5] hover:border-white/30'
            }`}
          >
            {copy.navOrders}
            {ordersCount > 0 && (
              <span className="ms-1 text-[11px] text-[#D4BC96] tabular-nums">
                ({ordersCount})
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
