import type { Fragrance, LocalizedText } from '../types/store';

export const HERO_IMAGE = `${import.meta.env.BASE_URL}src/assets/images/hero_sicilian_figs_1796974055164.jpg`;

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'elevation-champagne-blossom',
    brand: 'ELEVATION',
    name: {
      fa: 'شامپاین بلاسم',
      en: 'Champagne Blossom',
    },
    subtitle: {
      fa: 'ادو پرفیوم · چوب صندل و شکوفه سفید',
      en: 'Eau de Parfum · Sandalwood & White Blossom',
    },
    description: {
      fa: 'رایحه‌ای مخملی و روشن که طراوت شکوفه‌های سپید صبحگاهی را با گرمای چوب صندل استرالیایی و هل سبز پیوند می‌زند. انتخابی ماندگار برای روزهای آفتابی و فضاهای مینیمال.',
      en: 'A luminous, velvety composition balancing crisp white petals with creamy Australian sandalwood and crushed green cardamom. Crafted for effortless daylight longevity.',
    },
    families: ['woody', 'floral'],
    primaryFamily: 'woody',
    concentration: 'Eau de Parfum',
    origin: {
      fa: 'گراس، فرانسه',
      en: 'Grasse, France',
    },
    keyNotes: {
      fa: 'چوب صندل، هل سبز، شکوفه سفید، مشک نرم',
      en: 'Sandalwood, Green cardamom, White blossom, Soft musk',
    },
    pyramid: {
      top: {
        fa: 'هل سبز، ترنج سفید، گلابی ترد',
        en: 'Green cardamom, White bergamot, Crisp pear',
      },
      heart: {
        fa: 'شکوفه پرتقال، زنبق سفید، چای یاس',
        en: 'Orange blossom, White iris, Jasmine tea',
      },
      base: {
        fa: 'چوب صندل کرمی، سدر ویرجینیا، مشک سفید',
        en: 'Creamy sandalwood, Virginia cedar, White musk',
      },
    },
    variants: [
      { ml: 50, price: 9500000 },
      { ml: 100, price: 13800000 },
    ],
    image: `${import.meta.env.BASE_URL}src/assets/images/perfume_santal_camel_1796974057526.jpg`,
    backdropColor: '#CFAF82',
    featuredOrder: 1,
  },
  {
    id: 'aethelred-cognac-ambre',
    brand: 'AETHELRED',
    name: {
      fa: 'کنیاک آمبر',
      en: 'Cognac Ambre',
    },
    subtitle: {
      fa: 'ادو پرفیوم · کهربا، برگ تنباکو و فلفل صورتی',
      en: 'Eau de Parfum · Warm Amber & Tobacco Leaf',
    },
    description: {
      fa: 'رایحه‌ای مسحورکننده که فضای گرم و کلاسیک یک سالن شبانه را با نت‌های غنی کهربا، برگ تنباکوی طلایی، وانیل ماداگاسکار و فلفل صورتی بازآفرینی می‌کند.',
      en: 'An intoxicating fragrance capturing the warm ambiance of a candlelit evening lounge with rich notes of aged amber, golden tobacco leaf, pink pepper, and vanilla bean.',
    },
    families: ['amber', 'woody'],
    primaryFamily: 'amber',
    concentration: 'Eau de Parfum',
    origin: {
      fa: 'لندن، بریتانیا',
      en: 'London, United Kingdom',
    },
    keyNotes: {
      fa: 'فلفل صورتی، برگ تنباکو، کهربای گرم، وانیل',
      en: 'Pink pepper, Tobacco leaf, Warm amber, Vanilla',
    },
    pyramid: {
      top: {
        fa: 'فلفل صورتی، پوست لیمو، روغن نرولی',
        en: 'Pink pepper, Lemon zest, Neroli oil',
      },
      heart: {
        fa: 'عصاره کنیاک، مریم‌گلی، خس‌خس جاوه',
        en: 'Cognac accord, Clary sage, Java vetiver',
      },
      base: {
        fa: 'برگ تنباکو، غلاف وانیل، رزین کهربا',
        en: 'Tobacco leaf, Vanilla bean, Amber resin',
      },
    },
    variants: [
      { ml: 50, price: 11500000 },
      { ml: 100, price: 16400000 },
    ],
    image: `${import.meta.env.BASE_URL}src/assets/images/perfume_jazz_terracotta_1796974056751.jpg`,
    backdropColor: '#AC6D4B',
    featuredOrder: 2,
  },
  {
    id: 'arcana-nordic-cedar',
    brand: 'ARCANA',
    name: {
      fa: 'آرکانا سدر و مشک',
      en: 'Arcana Eau de Parfum',
    },
    subtitle: {
      fa: 'ادو پرفیوم · سرو کوهی، بخور و وانیل خشک',
      en: 'Eau de Parfum · Juniper, Incense & Pine',
    },
    description: {
      fa: 'ادای احترامی شاعرانه به جنگل‌های مه‌آلود شمال؛ ترکیبی شفاف از دانه ارس، سوزن کاج، بخور سرد و وانیل ملایم که بر پوست همچون کشمیر می‌نشیند.',
      en: 'A poetic tribute to misty northern forests—translucent juniper berries, pine needles, cool incense smoke, and dry vanilla resting on skin like woven cashmere.',
    },
    families: ['woody', 'fresh'],
    primaryFamily: 'woody',
    concentration: 'Eau de Parfum',
    origin: {
      fa: 'استکهلم، سوئد',
      en: 'Stockholm, Sweden',
    },
    keyNotes: {
      fa: 'دانه ارس، ترنج، سوزن کاج، بخور، چوب صندل',
      en: 'Juniper berry, Bergamot, Pine needle, Incense, Sandalwood',
    },
    pyramid: {
      top: {
        fa: 'ترنج کالابریا، فلفل سیاه، دانه ارس',
        en: 'Calabrian bergamot, Black pepper, Juniper berry',
      },
      heart: {
        fa: 'سوزن کاج، بخور سفید، ریشه زنبق',
        en: 'Pine needle, White incense, Orris root',
      },
      base: {
        fa: 'چوب صندل، وانیل خشک، کهربای روشن',
        en: 'Sandalwood, Dry vanilla, Sheer amber',
      },
    },
    variants: [
      { ml: 50, price: 13100000 },
      { ml: 100, price: 18200000 },
    ],
    image: `${import.meta.env.BASE_URL}src/assets/images/perfume_gypsy_stone_1796974059777.jpg`,
    backdropColor: '#C5BCB0',
    featuredOrder: 3,
  },
  {
    id: 'maison-dolive-botanique',
    brand: "MAISON D'OLIVE",
    name: {
      fa: 'شامپاین و بوتانیک',
      en: 'Champagne & Botanique',
    },
    subtitle: {
      fa: 'ادو پرفیوم · برگ زیتون، مرکبات و گیاهان وحشی',
      en: 'Eau de Parfum · Olive Leaf & Wild Botanicals',
    },
    description: {
      fa: 'نسیم باغ‌های سنگ‌فرش‌شده پروانس در پایان بهار؛ تلاقی درخشان پوست بالنگ، برگ زیتون تازه، رزماری وحشی و گل‌های سفید مدیترانه‌ای.',
      en: 'A late-spring breeze across stone-walled Provençal courtyards—radiant citron peel, crushed olive leaf, wild rosemary, and sun-warmed white blossoms.',
    },
    families: ['citrus', 'floral', 'fresh'],
    primaryFamily: 'floral',
    concentration: 'Eau de Parfum',
    origin: {
      fa: 'پاریس، فرانسه',
      en: 'Paris, France',
    },
    keyNotes: {
      fa: 'برگ زیتون، بالنگ، بابونه وحشی، چوب سدر',
      en: 'Olive leaf, Citron peel, Wild chamomile, Cedarwood',
    },
    pyramid: {
      top: {
        fa: 'بالنگ تازه، برگ لیمو، شکوفه انگور',
        en: 'Fresh citron, Lemon leaf, Vine blossom',
      },
      heart: {
        fa: 'برگ زیتون، بابونه رومی، نرولی سبز',
        en: 'Olive leaf, Roman chamomile, Green neroli',
      },
      base: {
        fa: 'چوب سدر اطلس، خس‌خس روشن، مشک گیاهی',
        en: 'Atlas cedar, Pale vetiver, Botanical musk',
      },
    },
    variants: [
      { ml: 50, price: 10600000 },
      { ml: 100, price: 15200000 },
    ],
    image: `${import.meta.env.BASE_URL}src/assets/images/perfume_fig_sage_1796974060338.jpg`,
    backdropColor: '#91927A',
    featuredOrder: 4,
  },
  {
    id: 'apothecary-no7-oud-spice',
    brand: 'APOTHECARY N°7',
    name: {
      fa: 'عود وود و ادویه',
      en: 'Oud Wood & Spice',
    },
    subtitle: {
      fa: 'ادو پرفیوم · عود دودی، زعفران و چوب گایاک',
      en: 'Eau de Parfum · Smoked Oud & Warm Spice',
    },
    description: {
      fa: 'ترکیبی عمیق و معماری از چوب عود کهنه، رشته‌های زعفران، جوز هندی برشته و چوب گایاک که امضایی قدرتمند و آرامش‌بخش بر جای می‌گذارد.',
      en: 'An architectural study in aged oud wood, crimson saffron threads, toasted nutmeg, and smoky guaiac wood—deep, resinous, and quietly commanding.',
    },
    families: ['woody', 'amber'],
    primaryFamily: 'woody',
    concentration: 'Eau de Parfum',
    origin: {
      fa: 'میلان، ایتالیا',
      en: 'Milan, Italy',
    },
    keyNotes: {
      fa: 'عود طبیعی، زعفران، چوب گایاک، چرم جیر',
      en: 'Aged oud, Saffron, Guaiac wood, Soft suede',
    },
    pyramid: {
      top: {
        fa: 'زعفران، هل سیاه، جوز هندی',
        en: 'Saffron, Black cardamom, Nutmeg',
      },
      heart: {
        fa: 'چوب عود، گل رز دمشقی، لابدانوم',
        en: 'Oud wood, Damask rose, Labdanum',
      },
      base: {
        fa: 'چوب گایاک، چرم جیر، کهربای دودی',
        en: 'Guaiac wood, Soft suede, Smoked amber',
      },
    },
    variants: [
      { ml: 50, price: 13600000 },
      { ml: 100, price: 19200000 },
    ],
    image: `${import.meta.env.BASE_URL}src/assets/images/perfume_oud_amber_1796974079710.jpg`,
    backdropColor: '#BD8854',
    featuredOrder: 5,
  },
  {
    id: 'atelier-sicilian-fig',
    brand: 'ATELIER MEDITERRANEO',
    name: {
      fa: 'ترنج سیسیلی و انجیر سیاه',
      en: 'Sicilian Bergamot & Fig',
    },
    subtitle: {
      fa: 'ادو پرفیوم · نسخه ویژه مدیترانه',
      en: 'Eau de Parfum · Mediterranean Signature Edition',
    },
    description: {
      fa: 'انفجاری آفتاب‌خورده از گرمای مدیترانه؛ عصاره انجیر سیاه رسیده در کنار ترنج دست‌چین سیسیل، برگ سبز انجیر و چوب سرو ساحلی.',
      en: 'A sun-drenched burst of Mediterranean warmth—ripe black Sicilian figs crushed alongside hand-pressed Calabrian bergamot, green fig leaf, and coastal cypress.',
    },
    families: ['citrus', 'fresh'],
    primaryFamily: 'citrus',
    concentration: 'Eau de Parfum',
    origin: {
      fa: 'پالرمو، ایتالیا',
      en: 'Palermo, Italy',
    },
    keyNotes: {
      fa: 'ترنج سیسیلی، انجیر سیاه، برگ انجیر، سرو مدیترانه‌ای',
      en: 'Sicilian bergamot, Black fig, Fig leaf, Coastal cypress',
    },
    pyramid: {
      top: {
        fa: 'ترنج سیسیلی، نارنگی سبز، برگ انجیر لهیده',
        en: 'Sicilian bergamot, Green mandarin, Crushed fig leaf',
      },
      heart: {
        fa: 'انجیر سیاه رسیده، شیر بادام، شکوفه لیمو',
        en: 'Ripe black fig, Almond milk, Lemon blossom',
      },
      base: {
        fa: 'چوب سرو، سدر سفید، خس‌خس آفتاب‌خورده',
        en: 'Cypress wood, White cedar, Sun-dried vetiver',
      },
    },
    variants: [
      { ml: 50, price: 10300000 },
      { ml: 100, price: 14700000 },
    ],
    image: HERO_IMAGE,
    backdropColor: '#252229',
    featuredOrder: 6,
    isHeroEdition: true,
  },
];

export const COMPLIMENTARY_SAMPLES: { id: string; label: LocalizedText }[] = [
  {
    id: 'sample-fig',
    label: { fa: 'سمپل ۲ میل ترنج سیسیلی و انجیر', en: '2 ml Sicilian Bergamot & Fig' },
  },
  {
    id: 'sample-cognac',
    label: { fa: 'سمپل ۲ میل کنیاک آمبر', en: '2 ml Cognac Ambre' },
  },
  {
    id: 'sample-arcana',
    label: { fa: 'سمپل ۲ میل آرکانا سدر و مشک', en: '2 ml Arcana Nordic Cedar' },
  },
];

export const FREE_SHIPPING_THRESHOLD = 15000000;
export const STANDARD_SHIPPING_COST = 180000;
export const PROMO_CODES: Record<string, number> = {
  SILLAGE10: 0.1,
  WELCOME15: 0.15,
};
