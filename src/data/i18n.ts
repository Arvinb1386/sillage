import type { Language, ScentFamily } from '../types/store';

export const SCENT_FAMILY_LABELS: Record<ScentFamily, { fa: string; en: string }> = {
  all: { fa: 'همه عطرها', en: 'All scents' },
  woody: { fa: 'چوبی', en: 'Woody' },
  citrus: { fa: 'مرکباتی', en: 'Citrus' },
  floral: { fa: 'گلی', en: 'Floral' },
  amber: { fa: 'کهربایی', en: 'Amber' },
  fresh: { fa: 'خنک و گیاهی', en: 'Fresh' },
};

export const UI_COPY: Record<
  Language,
  {
    brandWordmark: string;
    navScents: string;
    navWishlist: string;
    navOrders: string;
    navAtelier: string;
    bagLabel: string;
    heroKicker: string;
    heroHeadline: string;
    heroCta: string;
    catalogTitle: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    noResultsTitle: string;
    noResultsBody: string;
    resetFilters: string;
    quickAdd: string;
    addedNotice: string;
    brandField: string;
    volumeField: string;
    originField: string;
    keyNotesField: string;
    pyramidTitle: string;
    topNotes: string;
    heartNotes: string;
    baseNotes: string;
    addToCart: string;
    close: string;
    cartTitle: string;
    cartEmptyTitle: string;
    cartEmptyBody: string;
    continueBrowsing: string;
    subtotal: string;
    shipping: string;
    freeShipping: string;
    freeShippingHint: (formattedRemaining: string) => string;
    discount: string;
    total: string;
    promoPlaceholder: string;
    applyPromo: string;
    promoInvalid: string;
    promoApplied: string;
    sampleLabel: string;
    checkoutCta: string;
    checkoutTitle: string;
    fullName: string;
    phone: string;
    city: string;
    address: string;
    postalCode: string;
    paymentMethod: string;
    payOnline: string;
    payCod: string;
    placeOrder: string;
    backToCart: string;
    orderConfirmedTitle: string;
    orderConfirmedSub: string;
    orderNumberLabel: string;
    viewOrders: string;
    wishlistTitle: string;
    wishlistEmptyTitle: string;
    wishlistEmptyBody: string;
    ordersTitle: string;
    ordersEmptyTitle: string;
    ordersEmptyBody: string;
    statusConfirmed: string;
    atelierTitle: string;
    atelierLead: string;
    atelierPillars: { num: string; title: string; body: string }[];
    footerNote: string;
    footerPromoHint: string;
    removeItem: string;
    saveToWishlist: string;
    removeFromWishlist: string;
    itemsCount: (n: number) => string;
  }
> = {
  fa: {
    brandWordmark: 'SILLAGE',
    navScents: 'کالکشن عطرها',
    navWishlist: 'علاقه‌مندی‌ها',
    navOrders: 'سفارش‌ها',
    navAtelier: 'داستان عطر',
    bagLabel: 'سبد خرید',
    heroKicker: 'ترنج سیسیلی و انجیر سیاه',
    heroHeadline: 'طراوت آفتاب‌خورده‌ی گرمای مدیترانه',
    heroCta: 'مشاهده نسخه ویژه',
    catalogTitle: 'مجموعه برگزیده',
    searchPlaceholder: 'جستجوی عطر، برند یا نت...',
    sortLabel: 'مرتب‌سازی',
    sortFeatured: 'برگزیده بوتیک',
    sortPriceAsc: 'ارزان‌ترین',
    sortPriceDesc: 'گران‌ترین',
    noResultsTitle: 'عطری با این مشخصات یافت نشد',
    noResultsBody: 'فیلتر گروه بویایی یا عبارت جستجو را تغییر دهید تا مجموعه کامل نمایش داده شود.',
    resetFilters: 'نمایش همه عطرها',
    quickAdd: 'افزودن سریع',
    addedNotice: 'به سبد خرید اضافه شد',
    brandField: 'خانه عطر',
    volumeField: 'حجم (میلی‌لیتر)',
    originField: 'خاستگاه',
    keyNotesField: 'نت‌های کلیدی',
    pyramidTitle: 'هرم بویایی',
    topNotes: 'نت ابتدایی',
    heartNotes: 'نت میانی',
    baseNotes: 'نت پایانی',
    addToCart: 'افزودن به سبد خرید',
    close: 'بستن',
    cartTitle: 'سبد خرید',
    cartEmptyTitle: 'سبد خرید شما خالی است',
    cartEmptyBody: 'عطر دلخواه خود را از کالکشن بوتیک انتخاب کنید؛ هر سفارش شامل سمپل ۲ میل هدیه است.',
    continueBrowsing: 'مشاهده کالکشن',
    subtotal: 'جمع محصولات',
    shipping: 'ارسال اکسپرس',
    freeShipping: 'رایگان',
    freeShippingHint: (formattedRemaining) => `${formattedRemaining} تا ارسال رایگان اکسپرس`,
    discount: 'تخفیف',
    total: 'مبلغ نهایی',
    promoPlaceholder: 'کد تخفیف (مثلاً SILLAGE10)',
    applyPromo: 'اعمال',
    promoInvalid: 'کد تخفیف معتبر نیست',
    promoApplied: 'کد تخفیف اعمال شد',
    sampleLabel: 'سمپل هدیه همراه سفارش',
    checkoutCta: 'تکمیل خرید',
    checkoutTitle: 'ثبت نهایی سفارش',
    fullName: 'نام و نام خانوادگی',
    phone: 'شماره تماس',
    city: 'شهر',
    address: 'نشانی کامل تحویل',
    postalCode: 'کد پستی',
    paymentMethod: 'روش پرداخت',
    payOnline: 'پرداخت آنلاین امن',
    payCod: 'پرداخت در محل (تحویل اکسپرس)',
    placeOrder: 'ثبت و تایید سفارش',
    backToCart: 'بازگشت به سبد خرید',
    orderConfirmedTitle: 'سفارش شما با موفقیت ثبت شد',
    orderConfirmedSub: 'بسته‌بندی اختصاصی بوتیک در حال آماده‌سازی برای ارسال اکسپرس است.',
    orderNumberLabel: 'کد پیگیری سفارش',
    viewOrders: 'مشاهده تاریخچه سفارش‌ها',
    wishlistTitle: 'لیست علاقه‌مندی‌ها',
    wishlistEmptyTitle: 'هنوز عطری ذخیره نکرده‌اید',
    wishlistEmptyBody: 'با لمس آیکون قلب روی هر عطر، رایحه‌های محبوب خود را برای مقایسه نگه دارید.',
    ordersTitle: 'سفارش‌های ثبت‌شده',
    ordersEmptyTitle: 'سفارشی ثبت نشده است',
    ordersEmptyBody: 'پس از تکمیل خرید، رسید و جزئیات ارسال هر سفارش در این بخش ذخیره می‌شود.',
    statusConfirmed: 'تایید شده · در حال آماده‌سازی',
    atelierTitle: 'انتخاب‌شده از خانه‌های مستقل عطرسازی',
    atelierLead:
      'هر شیشه در بوتیک سیلاژ با غلظت اصیل ادو پرفیوم، عصاره‌های گیاهی طبیعی و بسته‌بندی ضدنور مستقیم از آتلیه‌های اروپا عرضه می‌شود.',
    atelierPillars: [
      {
        num: '۰۱',
        title: 'اصالت تضمین‌شده',
        body: 'تامین مستقیم از آتلیه‌های گراس، لندن، استکهلم و میلان با کد بچ قابل استعلام.',
      },
      {
        num: '۰۲',
        title: 'سمپل رایگان قبل از باز کردن',
        body: 'همراه هر سفارش، سمپل ۲ میلی‌لیتری دلخواه شما ارسال می‌شود تا با خیال آسوده رایحه را تجربه کنید.',
      },
      {
        num: '۰۳',
        title: 'ارسال امن و رایگان',
        body: 'بسته‌بندی محافظ حرارتی و ارسال اکسپرس رایگان برای سفارش‌های بالای ۲۵۰ دلار.',
      },
    ],
    footerNote: '© ۱۴۰۵ بوتیک عطرهای نیش سیلاژ. تمامی حقوق محفوظ است.',
    footerPromoHint: 'کد تخفیف ۱۰٪ اولین سفارش: SILLAGE10',
    removeItem: 'حذف از سبد',
    saveToWishlist: 'افزودن به علاقه‌مندی‌ها',
    removeFromWishlist: 'حذف از علاقه‌مندی‌ها',
    itemsCount: (n) => `${n} رایحه`,
  },
  en: {
    brandWordmark: 'SILLAGE',
    navScents: 'All Scents',
    navWishlist: 'Wishlist',
    navOrders: 'Orders',
    navAtelier: 'Atelier',
    bagLabel: 'Cart',
    heroKicker: 'Sicilian Bergamot & Fig',
    heroHeadline: 'A SUN-DRENCHED BURST OF MEDITERRANEAN WARMTH',
    heroCta: 'Explore Edition',
    catalogTitle: 'Curated Scents',
    searchPlaceholder: 'Search house, scent, or note...',
    sortLabel: 'Sort',
    sortFeatured: 'Curated',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    noResultsTitle: 'No matching fragrances',
    noResultsBody: 'Try another scent family or clear your search query to browse the full cellar.',
    resetFilters: 'Show all scents',
    quickAdd: 'Quick add',
    addedNotice: 'Added to cart',
    brandField: 'Brand',
    volumeField: 'Volume, ml',
    originField: 'Origin',
    keyNotesField: 'Key notes',
    pyramidTitle: 'Olfactory Pyramid',
    topNotes: 'Top',
    heartNotes: 'Heart',
    baseNotes: 'Base',
    addToCart: 'ADD TO CART',
    close: 'Close',
    cartTitle: 'Cart',
    cartEmptyTitle: 'Your cart is empty',
    cartEmptyBody: 'Explore our curated niche houses. Every order arrives with a complimentary 2 ml discovery vial.',
    continueBrowsing: 'Browse scents',
    subtotal: 'Subtotal',
    shipping: 'Express Shipping',
    freeShipping: 'Complimentary',
    freeShippingHint: (formattedRemaining) => `Add ${formattedRemaining} for complimentary express shipping`,
    discount: 'Discount',
    total: 'Total',
    promoPlaceholder: 'Promo code (try SILLAGE10)',
    applyPromo: 'Apply',
    promoInvalid: 'Invalid promo code',
    promoApplied: 'Promo applied',
    sampleLabel: 'Complimentary 2 ml sample',
    checkoutCta: 'CHECKOUT',
    checkoutTitle: 'Complete Order',
    fullName: 'Full name',
    phone: 'Phone number',
    city: 'City',
    address: 'Delivery address',
    postalCode: 'Postal code',
    paymentMethod: 'Payment method',
    payOnline: 'Secure online card',
    payCod: 'Cash on delivery',
    placeOrder: 'CONFIRM ORDER',
    backToCart: 'Back to cart',
    orderConfirmedTitle: 'Order Confirmed',
    orderConfirmedSub: 'Your bespoke parcel is being prepared at our atelier for express dispatch.',
    orderNumberLabel: 'Order Reference',
    viewOrders: 'View order history',
    wishlistTitle: 'Saved Scents',
    wishlistEmptyTitle: 'No saved fragrances yet',
    wishlistEmptyBody: 'Tap the heart on any bottle to curate your personal scent wardrobe.',
    ordersTitle: 'Order History',
    ordersEmptyTitle: 'No orders placed yet',
    ordersEmptyBody: 'Completed orders and delivery receipts will appear here automatically.',
    statusConfirmed: 'Confirmed · Preparing Shipment',
    atelierTitle: 'Curated from independent perfumery houses',
    atelierLead:
      'Every bottle at Sillage is sourced directly from European independent ateliers in authentic Eau de Parfum concentration with light-shielded archival packaging.',
    atelierPillars: [
      {
        num: '01',
        title: 'Direct Atelier Provenance',
        body: 'Sourced directly from Grasse, London, Stockholm, and Milan with batch-verified authenticity.',
      },
      {
        num: '02',
        title: 'Complimentary Discovery Vial',
        body: 'Select a complimentary 2 ml sample with every order to test on skin before unsealing your flacon.',
      },
      {
        num: '03',
        title: 'Temperature-Safe Express Delivery',
        body: 'Insulated packaging with complimentary express delivery on orders above $250.',
      },
    ],
    footerNote: '© 2026 Sillage Niche Perfumery. All rights reserved.',
    footerPromoHint: 'First order 10% privilege code: SILLAGE10',
    removeItem: 'Remove item',
    saveToWishlist: 'Save to wishlist',
    removeFromWishlist: 'Remove from wishlist',
    itemsCount: (n) => `${n} scents`,
  },
};
