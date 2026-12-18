import heroSpicesImg from '../assets/images/hero_anshaal_spices_1797609044422.jpg';
import pinkSaltImg from '../assets/images/product_pink_salt_crystals_1797609045112.jpg';
import turmericImg from '../assets/images/product_organic_turmeric_1797609046628.jpg';
import garamMasalaImg from '../assets/images/product_garam_masala_1797609046577.jpg';
import redChiliImg from '../assets/images/product_red_chili_powder_1797609047633.jpg';
import wholeSpiceTrioImg from '../assets/images/product_whole_spice_box_1797609047713.jpg';
import type { CurrencyCode, OrderRecord, Product, ShippingZone } from '../types/store';

export const HERO_IMAGE = {
  src: heroSpicesImg,
  alt: 'Anshaal Naturals raw Himalayan pink salt crystals, stone-ground turmeric, crimson chili, and whole spices with brass scoops on honed limestone',
};

export const CURRENCIES: Record<
  CurrencyCode,
  { code: CurrencyCode; symbol: string; label: string; rateFromPkr: number }
> = {
  PKR: { code: 'PKR', symbol: 'PKR ', label: 'PKR (Rs)', rateFromPkr: 1 },
  USD: { code: 'USD', symbol: '$', label: 'USD ($)', rateFromPkr: 1 / 278 },
  GBP: { code: 'GBP', symbol: '£', label: 'GBP (£)', rateFromPkr: 1 / 352 },
  EUR: { code: 'EUR', symbol: '€', label: 'EUR (€)', rateFromPkr: 1 / 302 },
  AED: { code: 'AED', symbol: 'AED ', label: 'AED', rateFromPkr: 1 / 75.7 },
};

export function formatMoney(amountPkr: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = amountPkr * cfg.rateFromPkr;
  if (currency === 'PKR') {
    return `${cfg.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  }
  return `${cfg.symbol}${converted.toFixed(2)}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'khewra-pink-salt',
    slug: 'khewra-himalayan-pink-salt',
    name: 'Khewra Himalayan Pink Salt',
    category: 'pink-salt',
    categoryLabel: 'Himalayan Pink Salt',
    tagline: 'Hand-mined unrefined rose salt rich in 84 trace minerals',
    shortDescription:
      'Pure, unbleached salt harvested directly from deep seams of the Khewra Salt Range. Free of anti-caking agents.',
    fullDescription:
      'Our signature Himalayan Pink Salt is hand-selected from mineral-rich veins in Khewra, washed in spring water, sun-dried, and milled in small batches without chemicals, bleaching, or anti-caking additives. Its clean, crisp salinity elevates everyday cooking, finishing dishes, and sole water preparation.',
    origin: 'Khewra Salt Range, Punjab',
    harvestMethod: 'Hand-mined & sun-dried',
    shelfLife: 'Indefinite when stored dry',
    ingredients: '100% Unrefined Himalayan Rock Salt (Sodium Chloride + 84 natural trace minerals)',
    image: pinkSaltImg,
    imageAlt: 'Glass apothecary jar of rose-tinted Khewra Himalayan pink salt crystals beside fine salt and raw rock salt on limestone',
    featuredNote: 'Bestseller',
    grindOptions: ['Fine Table Grind', 'Coarse Grinder Crystals', 'Raw Cooking Chunks'],
    variants: [
      { id: 'ps-500', label: '500g Jar', weightGrams: 500, pricePkr: 650, inStock: true },
      { id: 'ps-1000', label: '1kg Pantry Pack', weightGrams: 1000, pricePkr: 1150, inStock: true },
      { id: 'ps-2000', label: '2kg Family Reserve', weightGrams: 2000, pricePkr: 2100, inStock: true },
    ],
  },
  {
    id: 'organic-haldi-turmeric',
    slug: 'organic-stone-ground-haldi',
    name: 'Organic Stone-Ground Haldi',
    category: 'pure-spices',
    categoryLabel: 'Pure Spices',
    tagline: 'High-curcumin Kasur turmeric dried naturally under open sun',
    shortDescription:
      'Vibrant golden turmeric cold-ground slowly to preserve essential volatile oils, earthy warmth, and natural curcumin.',
    fullDescription:
      'Grown without synthetic pesticides by partner family farms in Kasur, our whole turmeric rhizomes are gently boiled, sun-cured on clean cotton mats, and stone-milled at low temperature. Zero starch fillers, zero food coloring—just intensely aromatic golden haldi for curries and golden milk.',
    origin: 'Kasur Organic Farms, Punjab',
    harvestMethod: 'Sun-cured & cold stone-milled',
    shelfLife: '18 months in airtight jar',
    ingredients: '100% Pure Organic Turmeric Root (Curcuma longa)',
    image: turmericImg,
    imageAlt: 'Glass jar of bright golden organic stone-ground haldi turmeric powder with whole dried turmeric roots',
    featuredNote: 'New Harvest',
    variants: [
      { id: 'hl-250', label: '250g Jar', weightGrams: 250, pricePkr: 720, inStock: true },
      { id: 'hl-500', label: '500g Pack', weightGrams: 500, pricePkr: 1320, inStock: true },
      { id: 'hl-1000', label: '1kg Reserve', weightGrams: 1000, pricePkr: 2450, inStock: true },
    ],
  },
  {
    id: 'homemade-royal-garam-masala',
    slug: 'homemade-royal-garam-masala',
    name: 'Homemade Royal Garam Masala',
    category: 'homemade-blends',
    categoryLabel: 'Homemade Blends',
    tagline: 'Slow-toasted 13-spice heirloom recipe ground weekly at home',
    shortDescription:
      'Hand-cleaned whole spices dry-roasted in cast iron and freshly ground in micro-batches for unmatched aroma.',
    fullDescription:
      'Crafted from our family kitchen recipe, each batch blends 13 whole aromatic spices—including green & black cardamom, Ceylon cinnamon, cloves, star anise, nutmeg, mace, black peppercorn, and white cumin—toasted separately to their exact oil-release point before stone-grinding.',
    origin: 'Anshaal Kitchen, Small-Batch Crafted',
    harvestMethod: 'Cast-iron dry roasted & micro-milled',
    shelfLife: '12 months for peak aroma',
    ingredients:
      'Cumin, Coriander, Black Pepper, Green Cardamom, Black Cardamom, Cloves, Cinnamon, Bay Leaf, Star Anise, Nutmeg, Mace, Caraway, Fennel',
    image: garamMasalaImg,
    imageAlt: 'Glass jar of homemade roasted garam masala surrounded by star anise, cinnamon stick, cloves, and black cardamom',
    featuredNote: 'House Recipe',
    variants: [
      { id: 'gm-150', label: '150g Jar', weightGrams: 150, pricePkr: 890, inStock: true },
      { id: 'gm-300', label: '300g Jar', weightGrams: 300, pricePkr: 1650, inStock: true },
      { id: 'gm-500', label: '500g Chef Pack', weightGrams: 500, pricePkr: 2600, inStock: true },
    ],
  },
  {
    id: 'kashmiri-red-chili',
    slug: 'sun-dried-pure-red-chili',
    name: 'Sun-Dried Pure Red Chili',
    category: 'pure-spices',
    categoryLabel: 'Pure Spices',
    tagline: 'De-stemmed whole chilies milled for deep crimson color and clean heat',
    shortDescription:
      'Naturally sun-dried red chilies hand-sorted and stem-removed before grinding. Zero dyes or seed-husk dilution.',
    fullDescription:
      'Every pod is hand-inspected and de-stemmed before slow milling so you receive rich, fruity warmth and brilliant crimson color without harsh bitterness or artificial colorants. Available in smooth fine powder or flaky crushed texture.',
    origin: 'Kunri & Northern Valleys',
    harvestMethod: 'Hand-sorted, de-stemmed & stone-ground',
    shelfLife: '18 months in airtight jar',
    ingredients: '100% Pure Sun-Dried Whole Red Chilies (Capsicum annuum)',
    image: redChiliImg,
    imageAlt: 'Glass jar of deep crimson sun-dried red chili powder beside a brass scoop and whole dried red chilies',
    grindOptions: ['Fine Powder', 'Crushed Flakes (Kutti Mirch)'],
    variants: [
      { id: 'rc-250', label: '250g Jar', weightGrams: 250, pricePkr: 690, inStock: true },
      { id: 'rc-500', label: '500g Pack', weightGrams: 500, pricePkr: 1280, inStock: true },
      { id: 'rc-1000', label: '1kg Reserve', weightGrams: 1000, pricePkr: 2380, inStock: true },
    ],
  },
  {
    id: 'whole-aromatics-trio',
    slug: 'organic-whole-aromatics-trio',
    name: 'Whole Aromatics Pantry Trio',
    category: 'pure-spices',
    categoryLabel: 'Pure Spices',
    tagline: 'Hand-cleaned whole green cardamom, white cumin, and golden coriander',
    shortDescription:
      'Three essential whole spices sifted by hand to remove dust and twigs, sealed immediately to lock in sweet essential oils.',
    fullDescription:
      'Designed for cooks who love tempering whole spices or grinding fresh at the stove. Includes bold aromatic green cardamom pods, earthy white cumin seeds (zeera), and citrusy golden coriander seeds (dhania)—each triple-sifted and packed airtight.',
    origin: 'Selected Organic Smallholders',
    harvestMethod: 'Hand-winnowed & triple-sifted',
    shelfLife: '24 months whole',
    ingredients: 'Whole Green Cardamom (100g), Whole White Cumin (250g), Whole Coriander Seeds (250g)',
    image: wholeSpiceTrioImg,
    imageAlt: 'Three clear glass jars with dark wooden lids containing whole green cardamom pods, cumin seeds, and coriander seeds',
    featuredNote: 'Chef Favorite',
    variants: [
      { id: 'wt-600', label: '600g Trio Set', weightGrams: 600, pricePkr: 2450, inStock: true },
      { id: 'wt-1200', label: '1.2kg Family Trio', weightGrams: 1200, pricePkr: 4550, inStock: true },
    ],
  },
  {
    id: 'complete-harvest-collection',
    slug: 'complete-anshaal-harvest-box',
    name: 'The Complete Harvest Collection',
    category: 'bundles',
    categoryLabel: 'Curated Bundles',
    tagline: 'All four signature ground essentials plus Khewra Himalayan Pink Salt',
    shortDescription:
      'Our full kitchen foundation box—ideal for stocking a pure home pantry or gifting overseas family and friends.',
    fullDescription:
      'Save 15% with the complete Anshaal Naturals pantry box. Includes Khewra Himalayan Pink Salt (500g), Organic Stone-Ground Haldi (250g), Sun-Dried Pure Red Chili (250g), Homemade Royal Garam Masala (150g), and Roasted Cumin & Coriander Duo (250g), cushioned in export-grade double-walled gift packaging.',
    origin: 'Packed Fresh to Order',
    harvestMethod: 'Small-batch harvest curation',
    shelfLife: '12–24 months',
    ingredients: '5 Pure Single-Origin Spices & Himalayan Pink Salt (1.4kg total net weight)',
    image: heroSpicesImg,
    imageAlt: 'Complete Anshaal Naturals harvest collection featuring Himalayan pink salt, golden turmeric, red chili, cardamom, and cinnamon',
    featuredNote: 'Save 15%',
    variants: [
      { id: 'ch-standard', label: 'Standard Pantry Box (1.4kg)', weightGrams: 1400, pricePkr: 3450, inStock: true },
      { id: 'ch-export', label: 'Worldwide Gift Edition (2.5kg)', weightGrams: 2500, pricePkr: 5950, inStock: true },
    ],
  },
];

export const SHIPPING_ZONES: ShippingZone[] = [
  {
    id: 'pakistan',
    name: 'Pakistan (Nationwide)',
    countriesSummary: 'Lahore, Karachi, Islamabad, Rawalpindi, Mianwali, Faisalabad, Multan, Peshawar & all cities',
    sampleCountries: ['Pakistan'],
    courier: 'TCS / Leopards Express',
    estimatedDays: '2–4 business days',
    flatFeePkr: 250,
    freeOverPkr: 3500,
    supportsCod: true,
    customsNote: 'Cash on Delivery, JazzCash, Bank Transfer, and Card all accepted nationwide.',
  },
  {
    id: 'gulf',
    name: 'Middle East & Gulf',
    countriesSummary: 'UAE, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain',
    sampleCountries: ['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain'],
    courier: 'DHL Express / Skynet Air',
    estimatedDays: '4–6 business days',
    flatFeePkr: 3200,
    freeOverPkr: 16000,
    supportsCod: false,
    customsNote: 'Vacuum-sealed export pouches with phytosanitary & food-grade documentation included.',
  },
  {
    id: 'uk-europe',
    name: 'United Kingdom & Europe',
    countriesSummary: 'UK, Germany, France, Netherlands, Italy, Spain, Norway, Sweden',
    sampleCountries: ['United Kingdom', 'Germany', 'France', 'Netherlands', 'Italy', 'Spain', 'Ireland', 'Norway'],
    courier: 'DHL Express Worldwide',
    estimatedDays: '5–8 business days',
    flatFeePkr: 4400,
    freeOverPkr: 22000,
    supportsCod: false,
    customsNote: 'Tracked door-to-door air delivery in moisture-locked export cartons.',
  },
  {
    id: 'north-america',
    name: 'North America',
    countriesSummary: 'United States & Canada',
    sampleCountries: ['United States', 'Canada'],
    courier: 'DHL Express / FedEx International',
    estimatedDays: '6–9 business days',
    flatFeePkr: 4900,
    freeOverPkr: 25000,
    supportsCod: false,
    customsNote: 'FDA-compliant sealed dry spice packaging with live international tracking.',
  },
  {
    id: 'asia-pacific',
    name: 'Asia-Pacific & Australia',
    countriesSummary: 'Australia, New Zealand, Malaysia, Singapore, Japan, South Korea',
    sampleCountries: ['Australia', 'New Zealand', 'Malaysia', 'Singapore', 'Japan', 'South Korea'],
    courier: 'DHL Express Air',
    estimatedDays: '6–9 business days',
    flatFeePkr: 4600,
    freeOverPkr: 24000,
    supportsCod: false,
    customsNote: 'Cleanly labeled organic dry spices with complete ingredient declaration for smooth customs clearance.',
  },
  {
    id: 'rest-of-world',
    name: 'Rest of the World',
    countriesSummary: 'All other worldwide destinations served by DHL & EMS International',
    sampleCountries: ['Other Worldwide Destination'],
    courier: 'DHL Express / International Air Parcel',
    estimatedDays: '7–12 business days',
    flatFeePkr: 5200,
    freeOverPkr: 28000,
    supportsCod: false,
    customsNote: 'Delivered safely worldwide with double-sealed aroma barrier pouches.',
  },
];

export const PAYMENT_ACCOUNTS = {
  jazzcash: {
    accountTitle: 'ANSHAAL NATURALS',
    mobileNumber: '0300-8421956',
    tillId: '00948210',
    instructions: 'Send your order total via JazzCash App or *786# to the official number above, then enter your mobile number and Transaction ID (TID) below.',
  },
  bank: {
    bankName: 'Meezan Bank Limited (Pakistan)',
    accountTitle: 'ANSHAAL NATURALS',
    accountNumber: '0281-0106492815',
    iban: 'PK48 MEZN 0002 8101 0649 2815',
    swiftCode: 'MEZNPKKA',
    branch: 'Main Commercial Branch, Punjab',
    instructions: 'Transfer via Raast, IBFT (within Pakistan), or International Wire using the IBAN & SWIFT code above, then share your transfer reference below.',
  },
};

export const SAMPLE_DEMO_ORDER: OrderRecord = {
  id: 'AN-2026-1048',
  createdAt: '2026-12-16T10:15:00.000Z',
  currency: 'PKR',
  items: [
    {
      productId: 'khewra-pink-salt',
      productName: 'Khewra Himalayan Pink Salt',
      variantLabel: '1kg Pantry Pack',
      grind: 'Fine Table Grind',
      quantity: 1,
      unitPricePkr: 1150,
      image: pinkSaltImg,
    },
    {
      productId: 'homemade-royal-garam-masala',
      productName: 'Homemade Royal Garam Masala',
      variantLabel: '300g Jar',
      quantity: 1,
      unitPricePkr: 1650,
      image: garamMasalaImg,
    },
    {
      productId: 'organic-haldi-turmeric',
      productName: 'Organic Stone-Ground Haldi',
      variantLabel: '500g Pack',
      quantity: 1,
      unitPricePkr: 1320,
      image: turmericImg,
    },
  ],
  subtotalPkr: 4120,
  shippingPkr: 0,
  totalPkr: 4120,
  shippingZoneName: 'Pakistan (Nationwide)',
  courier: 'TCS / Leopards Express',
  estimatedDelivery: '2–4 business days',
  customer: {
    fullName: 'Ayesha Siddiqui',
    email: 'ayesha.siddiqui@example.com',
    phone: '+92 321 5550194',
    country: 'Pakistan',
    zoneId: 'pakistan',
    city: 'Islamabad',
    postalCode: '44000',
    streetAddress: 'House 14, Street 9, Sector F-7/2',
    notes: 'Please call before delivery.',
  },
  payment: {
    method: 'jazzcash',
    methodLabel: 'JazzCash Mobile Account',
    reference: 'TID-88492014',
    statusLabel: 'Verified & Received',
  },
  stageIndex: 2,
};
