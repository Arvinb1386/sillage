import test from 'node:test';
import assert from 'node:assert/strict';
import { FRAGRANCES } from '../data/fragrances';
import {
  addItemToCart,
  calculateCartTotals,
  createOrderRecord,
  filterAndSortFragrances,
  formatPrice,
  getCartCount,
  removeItemFromCart,
  updateCartItemQuantity,
  validateCheckoutForm,
} from './storeLogic';

test('cart operations add, merge same variant, separate different volumes, and decrement to removal', () => {
  let cart = addItemToCart([], 'elevation-champagne-blossom', 50);
  cart = addItemToCart(cart, 'elevation-champagne-blossom', 50);
  cart = addItemToCart(cart, 'elevation-champagne-blossom', 100);

  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 2);
  assert.equal(cart[1].quantity, 1);
  assert.equal(getCartCount(cart), 3);

  cart = updateCartItemQuantity(cart, 'elevation-champagne-blossom', 100, -1);
  assert.equal(cart.length, 1);
  assert.equal(getCartCount(cart), 2);

  cart = removeItemFromCart(cart, 'elevation-champagne-blossom', 50);
  assert.equal(cart.length, 0);
});

test('totals calculate exact Toman subtotal, promo discount, and free shipping threshold', () => {
  // 9,500,000 + 11,500,000 + 13,100,000 = 34,100,000 Toman (above 15,000,000 free shipping threshold)
  const cart = [
    { fragranceId: 'elevation-champagne-blossom', volumeMl: 50 as const, quantity: 1 },
    { fragranceId: 'aethelred-cognac-ambre', volumeMl: 50 as const, quantity: 1 },
    { fragranceId: 'arcana-nordic-cedar', volumeMl: 50 as const, quantity: 1 },
  ];

  const fullTotals = calculateCartTotals(cart, FRAGRANCES);
  assert.equal(fullTotals.subtotal, 34100000);
  assert.equal(fullTotals.shipping, 0);
  assert.equal(fullTotals.total, 34100000);
  assert.equal(fullTotals.freeShippingRemaining, 0);

  const promoTotals = calculateCartTotals(cart, FRAGRANCES, 'sillage10');
  assert.equal(promoTotals.validPromoCode, 'SILLAGE10');
  assert.equal(promoTotals.discount, 3410000);
  assert.equal(promoTotals.total, 30690000);

  // Under threshold (9,500,000 -> 180,000 Toman shipping)
  const smallCart = [{ fragranceId: 'elevation-champagne-blossom', volumeMl: 50 as const, quantity: 1 }];
  const smallTotals = calculateCartTotals(smallCart, FRAGRANCES);
  assert.equal(smallTotals.shipping, 180000);
  assert.equal(smallTotals.freeShippingRemaining, 5500000);
  assert.equal(smallTotals.total, 9680000);
});

test('formatPrice renders localized Toman currency strings', () => {
  assert.equal(formatPrice(11500000, 'en'), '11,500,000 Toman');
  assert.ok(formatPrice(11500000, 'fa').includes('تومان'));
});

test('filtering and sorting handle scent families, bilingual search, and price order', () => {
  const woody = filterAndSortFragrances(FRAGRANCES, 'woody', '', 'featured');
  assert.ok(woody.length >= 3);
  assert.ok(woody.every((f) => f.families.includes('woody')));

  const persianSearch = filterAndSortFragrances(FRAGRANCES, 'all', 'تنباکو', 'featured');
  assert.equal(persianSearch.length, 1);
  assert.equal(persianSearch[0].id, 'aethelred-cognac-ambre');

  const ascending = filterAndSortFragrances(FRAGRANCES, 'all', '', 'price-asc');
  assert.ok(ascending[0].variants[0].price <= ascending[ascending.length - 1].variants[0].price);

  const descending = filterAndSortFragrances(FRAGRANCES, 'all', '', 'price-desc');
  assert.ok(descending[0].variants[0].price >= descending[descending.length - 1].variants[0].price);
});

test('checkout validation catches empty fields and accepts valid customer details', () => {
  const emptyErrors = validateCheckoutForm(
    {
      fullName: '',
      phone: '123',
      city: '',
      address: 'short',
      postalCode: '12',
      paymentMethod: 'online',
    },
    'fa',
  );
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.city);
  assert.ok(emptyErrors.address);
  assert.ok(emptyErrors.postalCode);

  const validErrors = validateCheckoutForm(
    {
      fullName: 'سارا رادمنش',
      phone: '09123456789',
      city: 'تهران',
      address: 'خیابان فرشته، پلاک ۲۴، واحد ۳',
      postalCode: '1965813411',
      paymentMethod: 'cod',
    },
    'fa',
  );
  assert.deepEqual(validErrors, {});
});

test('order record captures Toman snapshots and totals accurately', () => {
  const order = createOrderRecord({
    cart: [{ fragranceId: 'aethelred-cognac-ambre', volumeMl: 100, quantity: 2 }],
    catalog: FRAGRANCES,
    promoCode: 'SILLAGE10',
    complimentarySample: 'sample-fig',
    customer: {
      fullName: 'Aria Mehr',
      phone: '+989120001122',
      city: 'Tehran',
      address: 'Valiasr Ave, No 42',
      postalCode: '19658',
      paymentMethod: 'online',
    },
    now: new Date('2026-12-10T12:00:00Z'),
  });

  assert.match(order.id, /^SLG-\d{5}$/);
  assert.equal(order.subtotal, 32800000);
  assert.equal(order.discount, 3280000);
  assert.equal(order.shipping, 0);
  assert.equal(order.total, 29520000);
  assert.equal(order.items.length, 1);
  assert.equal(order.items[0].volumeMl, 100);
});
