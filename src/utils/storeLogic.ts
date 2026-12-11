import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING_COST,
} from '../data/fragrances';
import type {
  CartItem,
  CheckoutFormData,
  CheckoutValidationErrors,
  Fragrance,
  Language,
  Order,
  OrderItemSnapshot,
  ScentFamily,
  SortOption,
} from '../types/store';

export function getVariantPrice(fragrance: Fragrance, volumeMl: 50 | 100): number {
  const variant = fragrance.variants.find((v) => v.ml === volumeMl);
  return variant ? variant.price : fragrance.variants[0].price;
}

export function getBasePrice(fragrance: Fragrance): number {
  return fragrance.variants[0].price;
}

export function formatPrice(amount: number, lang: Language): string {
  const safeAmount = Math.max(0, Math.round(amount));
  if (lang === 'fa') {
    return `${new Intl.NumberFormat('fa-IR').format(safeAmount)} تومان`;
  }
  return `${new Intl.NumberFormat('en-US').format(safeAmount)} Toman`;
}

export function addItemToCart(
  cart: CartItem[],
  fragranceId: string,
  volumeMl: 50 | 100,
  quantity = 1,
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const existingIndex = cart.findIndex(
    (item) => item.fragranceId === fragranceId && item.volumeMl === volumeMl,
  );
  if (existingIndex === -1) {
    return [...cart, { fragranceId, volumeMl, quantity: safeQty }];
  }
  return cart.map((item, idx) =>
    idx === existingIndex ? { ...item, quantity: item.quantity + safeQty } : item,
  );
}

export function updateCartItemQuantity(
  cart: CartItem[],
  fragranceId: string,
  volumeMl: 50 | 100,
  delta: number,
): CartItem[] {
  return cart
    .map((item) => {
      if (item.fragranceId === fragranceId && item.volumeMl === volumeMl) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    })
    .filter((item) => item.quantity > 0);
}

export function removeItemFromCart(
  cart: CartItem[],
  fragranceId: string,
  volumeMl: 50 | 100,
): CartItem[] {
  return cart.filter(
    (item) => !(item.fragranceId === fragranceId && item.volumeMl === volumeMl),
  );
}

export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  freeShippingRemaining: number;
  validPromoCode: string | null;
}

export function calculateCartTotals(
  cart: CartItem[],
  catalog: Fragrance[],
  promoCodeInput?: string | null,
): CartTotals {
  const catalogMap = new Map(catalog.map((f) => [f.id, f]));
  const subtotal = cart.reduce((sum, item) => {
    const fragrance = catalogMap.get(item.fragranceId);
    if (!fragrance) return sum;
    return sum + getVariantPrice(fragrance, item.volumeMl) * item.quantity;
  }, 0);

  const normalizedPromo = promoCodeInput ? promoCodeInput.trim().toUpperCase() : '';
  const discountRate = normalizedPromo && PROMO_CODES[normalizedPromo] ? PROMO_CODES[normalizedPromo] : 0;
  const discount = Math.round(subtotal * discountRate);
  const afterDiscount = Math.max(0, subtotal - discount);

  const shipping =
    afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
  const freeShippingRemaining =
    afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD
      ? 0
      : FREE_SHIPPING_THRESHOLD - afterDiscount;

  return {
    subtotal,
    discount,
    shipping,
    total: afterDiscount + shipping,
    freeShippingRemaining,
    validPromoCode: discountRate > 0 ? normalizedPromo : null,
  };
}

export function filterAndSortFragrances(
  catalog: Fragrance[],
  family: ScentFamily,
  searchQuery: string,
  sortBy: SortOption,
): Fragrance[] {
  const query = searchQuery.trim().toLowerCase();

  const filtered = catalog.filter((item) => {
    const matchesFamily = family === 'all' || item.families.includes(family);
    if (!matchesFamily) return false;
    if (!query) return true;

    const haystack = [
      item.brand,
      item.name.fa,
      item.name.en,
      item.subtitle.fa,
      item.subtitle.en,
      item.keyNotes.fa,
      item.keyNotes.en,
      item.origin.fa,
      item.origin.en,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });

  const sorted = [...filtered];
  if (sortBy === 'price-asc') {
    sorted.sort((a, b) => getBasePrice(a) - getBasePrice(b));
  } else if (sortBy === 'price-desc') {
    sorted.sort((a, b) => getBasePrice(b) - getBasePrice(a));
  } else {
    sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
  }
  return sorted;
}

export function validateCheckoutForm(
  form: CheckoutFormData,
  lang: Language,
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};
  const isFa = lang === 'fa';

  if (form.fullName.trim().length < 2) {
    errors.fullName = isFa ? 'لطفاً نام و نام خانوادگی خود را وارد کنید.' : 'Please enter your full name.';
  }

  const digitsOnlyPhone = form.phone.replace(/[^\d+]/g, '');
  if (digitsOnlyPhone.length < 8) {
    errors.phone = isFa ? 'شماره تماس معتبر وارد کنید (حداقل ۸ رقم).' : 'Enter a valid phone number (at least 8 digits).';
  }

  if (form.city.trim().length < 2) {
    errors.city = isFa ? 'نام شهر را وارد کنید.' : 'Please enter your city.';
  }

  if (form.address.trim().length < 8) {
    errors.address = isFa ? 'نشانی کامل پستی را وارد کنید.' : 'Please enter your full street address.';
  }

  const cleanPostal = form.postalCode.replace(/\s+/g, '');
  if (cleanPostal.length < 4) {
    errors.postalCode = isFa ? 'کد پستی معتبر وارد کنید.' : 'Please enter a valid postal code.';
  }

  return errors;
}

export function createOrderRecord(params: {
  cart: CartItem[];
  catalog: Fragrance[];
  promoCode: string | null;
  complimentarySample: string;
  customer: CheckoutFormData;
  now?: Date;
}): Order {
  const { cart, catalog, promoCode, complimentarySample, customer, now = new Date() } = params;
  const catalogMap = new Map(catalog.map((f) => [f.id, f]));
  const totals = calculateCartTotals(cart, catalog, promoCode);

  const items: OrderItemSnapshot[] = cart
    .map((item) => {
      const fragrance = catalogMap.get(item.fragranceId);
      if (!fragrance) return null;
      return {
        fragranceId: fragrance.id,
        brand: fragrance.brand,
        name: fragrance.name,
        volumeMl: item.volumeMl,
        unitPrice: getVariantPrice(fragrance, item.volumeMl),
        quantity: item.quantity,
        image: fragrance.image,
        backdropColor: fragrance.backdropColor,
      };
    })
    .filter((entry): entry is OrderItemSnapshot => entry !== null);

  const suffix = String(now.getTime()).slice(-5);

  return {
    id: `SLG-${suffix}`,
    createdAt: now.toISOString(),
    items,
    subtotal: totals.subtotal,
    discount: totals.discount,
    shipping: totals.shipping,
    total: totals.total,
    promoCode: totals.validPromoCode,
    complimentarySample,
    customer,
    status: 'confirmed',
  };
}
