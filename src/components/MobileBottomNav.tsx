import { Heart, Home, Search, ShoppingBag, User } from 'lucide-react';
import type { ActiveTab, Language } from '../types/store';

interface MobileBottomNavProps {
  lang: Language;
  activeTab: ActiveTab;
  cartCount: number;
  onSelectTab: (tab: ActiveTab) => void;
  onFocusSearch: () => void;
  onOpenCart: () => void;
}

export function MobileBottomNav({
  lang,
  activeTab,
  cartCount,
  onSelectTab,
  onFocusSearch,
  onOpenCart,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label={lang === 'fa' ? 'ناوبری شناور' : 'Floating navigation'}
      className="fixed bottom-4 inset-x-0 z-30 flex justify-center px-5 pointer-events-none"
    >
      <div className="pointer-events-auto h-11 px-5 rounded-full bg-[#1C1A18]/72 backdrop-blur-md text-[#FAF8F5] shadow-lg flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onSelectTab('store')}
          aria-label={lang === 'fa' ? 'خانه' : 'Home'}
          aria-current={activeTab === 'store' ? 'page' : undefined}
          className="p-1.5 text-[#FAF8F5]/65 hover:text-white transition-all duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4BC96]"
        >
          <Home className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('wishlist')}
          aria-label={lang === 'fa' ? 'علاقه‌مندی‌ها' : 'Wishlist'}
          className="p-1.5 text-[#FAF8F5]/65 hover:text-white transition-all duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4BC96]"
        >
          <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onFocusSearch}
          aria-label={lang === 'fa' ? 'جستجو' : 'Search'}
          className="p-1.5 text-[#FAF8F5]/65 hover:text-white transition-all duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4BC96]"
        >
          <Search className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={
            lang === 'fa'
              ? `سبد خرید (${cartCount} کالا)`
              : `Cart (${cartCount} items)`
          }
          className="relative p-1.5 text-[#FAF8F5]/65 hover:text-white transition-all duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4BC96]"
        >
          <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -end-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#FAF8F5]/90 text-[#151413] text-[9px] font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('orders')}
          aria-label={lang === 'fa' ? 'سفارش‌ها و حساب' : 'Orders & profile'}
          className="p-1.5 text-[#FAF8F5]/65 hover:text-white transition-all duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4BC96]"
        >
          <User className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
