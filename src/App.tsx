import { useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutModal } from './components/CheckoutModal';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OrdersView } from './components/OrdersView';
import { ProductDetailSheet } from './components/ProductDetailSheet';
import { WishlistView } from './components/WishlistView';
import { COMPLIMENTARY_SAMPLES, FRAGRANCES, PROMO_CODES } from './data/fragrances';
import { UI_COPY } from './data/i18n';
import type {
  ActiveTab,
  CartItem,
  CheckoutFormData,
  Fragrance,
  Language,
  Order,
  ScentFamily,
  SortOption,
} from './types/store';
import {
  addItemToCart,
  createOrderRecord,
  filterAndSortFragrances,
  getCartCount,
  removeItemFromCart,
  updateCartItemQuantity,
} from './utils/storeLogic';

const STORAGE_KEYS = {
  cart: 'sillage_cart_v1',
  wishlist: 'sillage_wishlist_v1',
  orders: 'sillage_orders_v1',
  lang: 'sillage_lang_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => readStorage<Language>(STORAGE_KEYS.lang, 'fa'));
  const [activeTab, setActiveTab] = useState<ActiveTab>('store');
  const [activeFamily, setActiveFamily] = useState<ScentFamily>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, []),
  );
  const [orders, setOrders] = useState<Order[]>(() => readStorage<Order[]>(STORAGE_KEYS.orders, []));

  const [selectedFragrance, setSelectedFragrance] = useState<Fragrance | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [selectedSampleId, setSelectedSampleId] = useState<string>(COMPLIMENTARY_SAMPLES[0].id);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const isHomeView =
    activeTab === 'store' && !selectedFragrance && !isCartOpen && !isCheckoutOpen;

  useEffect(() => {
    document.documentElement.classList.toggle('is-home-view', isHomeView);
    return () => {
      document.documentElement.classList.remove('is-home-view');
    };
  }, [isHomeView]);

  const filteredFragrances = useMemo(
    () => filterAndSortFragrances(FRAGRANCES, activeFamily, searchQuery, sortBy),
    [activeFamily, searchQuery, sortBy],
  );

  const cartCount = useMemo(() => getCartCount(cart), [cart]);
  const copy = UI_COPY[lang];

  const handleAddToCart = (fragranceId: string, volumeMl: 50 | 100) => {
    setCart((prev) => addItemToCart(prev, fragranceId, volumeMl, 1));
    const fragrance = FRAGRANCES.find((f) => f.id === fragranceId);
    if (fragrance) {
      setToastMessage(`${fragrance.name[lang]} · ${copy.addedNotice}`);
    }
  };

  const handleQuickAdd = (fragrance: Fragrance) => {
    handleAddToCart(fragrance.id, fragrance.variants[0].ml);
  };

  const handleUpdateQuantity = (fragranceId: string, volumeMl: 50 | 100, delta: number) => {
    setCart((prev) => updateCartItemQuantity(prev, fragranceId, volumeMl, delta));
  };

  const handleRemoveItem = (fragranceId: string, volumeMl: 50 | 100) => {
    setCart((prev) => removeItemFromCart(prev, fragranceId, volumeMl));
  };

  const handleToggleWishlist = (fragranceId: string) => {
    setWishlistIds((prev) =>
      prev.includes(fragranceId)
        ? prev.filter((id) => id !== fragranceId)
        : [...prev, fragranceId],
    );
  };

  const handleApplyPromo = (code: string | null): boolean => {
    const normalized = code ? code.trim().toUpperCase() : '';
    if (normalized && PROMO_CODES[normalized]) {
      setPromoCode(normalized);
      return true;
    }
    setPromoCode(null);
    return false;
  };

  const handleFocusSearch = () => {
    setActiveTab('store');
    window.setTimeout(() => {
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      searchInputRef.current?.focus();
    }, 60);
  };

  const handleProceedToCheckout = () => {
    setConfirmedOrder(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleSubmitOrder = (customer: CheckoutFormData) => {
    const order = createOrderRecord({
      cart,
      catalog: FRAGRANCES,
      promoCode,
      complimentarySample: selectedSampleId,
      customer,
    });
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode(null);
    setConfirmedOrder(order);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F5F1EC] text-[#151413] flex flex-col">
      <Header
        lang={lang}
        activeTab={activeTab}
        wishlistCount={wishlistIds.length}
        ordersCount={orders.length}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1">
        {activeTab === 'store' && (
          <CatalogSection
            lang={lang}
            fragrances={filteredFragrances}
            activeFamily={activeFamily}
            searchQuery={searchQuery}
            sortBy={sortBy}
            wishlistIds={wishlistIds}
            searchInputRef={searchInputRef}
            onSelectFamily={setActiveFamily}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            onToggleLanguage={() => setLang((prev) => (prev === 'fa' ? 'en' : 'fa'))}
            onResetFilters={() => {
              setActiveFamily('all');
              setSearchQuery('');
              setSortBy('featured');
            }}
            onSelectFragrance={setSelectedFragrance}
            onQuickAdd={handleQuickAdd}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activeTab === 'wishlist' && (
          <WishlistView
            lang={lang}
            fragrances={FRAGRANCES}
            wishlistIds={wishlistIds}
            onSelectFragrance={setSelectedFragrance}
            onQuickAdd={handleQuickAdd}
            onToggleWishlist={handleToggleWishlist}
            onBackToStore={() => setActiveTab('store')}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersView
            lang={lang}
            orders={orders}
            onBackToStore={() => setActiveTab('store')}
          />
        )}
      </main>

      {isHomeView && (
        <MobileBottomNav
          lang={lang}
          activeTab={activeTab}
          cartCount={cartCount}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onFocusSearch={handleFocusSearch}
          onOpenCart={() => setIsCartOpen(true)}
        />
      )}

      <ProductDetailSheet
        fragrance={selectedFragrance}
        lang={lang}
        isWishlisted={
          selectedFragrance ? wishlistIds.includes(selectedFragrance.id) : false
        }
        onClose={() => setSelectedFragrance(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={isCartOpen}
        lang={lang}
        cart={cart}
        catalog={FRAGRANCES}
        promoCode={promoCode}
        selectedSampleId={selectedSampleId}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={handleApplyPromo}
        onSelectSample={setSelectedSampleId}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        lang={lang}
        cart={cart}
        catalog={FRAGRANCES}
        promoCode={promoCode}
        confirmedOrder={confirmedOrder}
        onClose={() => {
          setIsCheckoutOpen(false);
          setConfirmedOrder(null);
        }}
        onBackToCart={() => {
          setIsCheckoutOpen(false);
          setIsCartOpen(true);
        }}
        onSubmitOrder={handleSubmitOrder}
        onViewOrders={() => {
          setIsCheckoutOpen(false);
          setConfirmedOrder(null);
          setActiveTab('orders');
        }}
      />

      {/* Subtle Accessible Live Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-22 start-1/2 -translate-x-1/2 z-40 px-5 py-3 rounded-full bg-[#151413] text-[#FAF8F5] text-xs md:text-sm font-medium shadow-lg whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
