export type Language = 'fa' | 'en';

export type ScentFamily = 'all' | 'woody' | 'citrus' | 'floral' | 'amber' | 'fresh';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type ActiveTab = 'store' | 'wishlist' | 'orders';

export interface VolumeVariant {
  ml: 50 | 100;
  price: number;
}

export interface LocalizedText {
  fa: string;
  en: string;
}

export interface Fragrance {
  id: string;
  brand: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  families: Exclude<ScentFamily, 'all'>[];
  primaryFamily: Exclude<ScentFamily, 'all'>;
  concentration: string;
  origin: LocalizedText;
  keyNotes: LocalizedText;
  pyramid: {
    top: LocalizedText;
    heart: LocalizedText;
    base: LocalizedText;
  };
  variants: VolumeVariant[];
  image: string;
  backdropColor: string;
  featuredOrder: number;
  isHeroEdition?: boolean;
}

export interface CartItem {
  fragranceId: string;
  volumeMl: 50 | 100;
  quantity: number;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  postalCode: string;
  paymentMethod: 'online' | 'cod';
}

export interface CheckoutValidationErrors {
  fullName?: string;
  phone?: string;
  city?: string;
  address?: string;
  postalCode?: string;
}

export interface OrderItemSnapshot {
  fragranceId: string;
  brand: string;
  name: LocalizedText;
  volumeMl: 50 | 100;
  unitPrice: number;
  quantity: number;
  image: string;
  backdropColor: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode: string | null;
  complimentarySample: string;
  customer: CheckoutFormData;
  status: 'confirmed' | 'preparing';
}
