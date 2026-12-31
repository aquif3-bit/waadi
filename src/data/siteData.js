export const LANGUAGES = [
  { code: 'EN', name: 'English' },
  { code: 'ES', name: 'Español' },
  { code: 'AR', name: 'العربية' },
  { code: 'FR', name: 'Français' },
  { code: 'DE', name: 'Deutsch' },
];

export const CURRENCIES = [
  { country: 'United States', code: 'US', currency: 'USD', symbol: '$', rate: 1 },
  { country: 'Canada', code: 'CA', currency: 'CAD', symbol: 'CA$', rate: 1.38 },
  { country: 'United Kingdom', code: 'GB', currency: 'GBP', symbol: '£', rate: 0.79 },
  { country: 'European Union', code: 'EU', currency: 'EUR', symbol: '€', rate: 0.92 },
  { country: 'Australia', code: 'AU', currency: 'AUD', symbol: 'A$', rate: 1.53 },
  { country: 'United Arab Emirates', code: 'AE', currency: 'AED', symbol: 'AED ', rate: 3.67 },
];

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Gifts', to: '/gifts' },
  { label: 'Wholesale', to: '/wholesale' },
  { label: 'Our Valleys', to: '/origin' },
];

export const PRODUCTS = [
  {
    id: 'doan-reserve',
    slug: 'doan-reserve-honey',
    name: 'Doan Reserve',
    fullTitle: 'Wadi Gold — Doan Reserve Raw Honey',
    region: 'Wadi Doan',
    harvest: 'Late Autumn 2025',
    tastingNotes: 'Roasted Caramel · Fig · Velvety',
    description:
      'Gathered from cliffside groves in Wadi Doan, Yemen. Slow-dripped from clay hives for a dense, spoon-coating texture layered with caramelized fig and dark toffee.',
    image: '/images/wadi-jar-doan.jpg',
    gallery: ['/images/wadi-jar-doan.jpg', '/images/wadi-hero.jpg', '/images/wadi-gifts.jpg'],
    rating: 4.9,
    reviewCount: 318,
    stock500g: 14,
    variants: [
      { id: 'doan-250', label: '250g', weight: '250g', price: 84.0, available: false, statusText: 'Sold out' },
      { id: 'doan-500', label: '500g', weight: '500g', price: 144.0, available: true },
    ],
  },
  {
    id: 'marib-comb',
    slug: 'marib-comb-honey',
    name: 'Marib Comb',
    fullTitle: 'Wadi Gold — Marib Highland Honeycomb',
    region: 'Marib Highlands',
    harvest: 'Late Autumn 2025',
    tastingNotes: 'Wild Blossom · Medjool Date · Silky',
    description:
      'Hand-packed in the sun-drenched Marib highlands with an intact slab of raw, chewable mountain honeycomb suspended in luminous golden honey.',
    image: '/images/wadi-jar-marib.jpg',
    gallery: ['/images/wadi-jar-marib.jpg', '/images/wadi-hero.jpg', '/images/wadi-tasting-flight.jpg'],
    rating: 4.9,
    reviewCount: 264,
    stock500g: 19,
    variants: [
      { id: 'marib-250', label: '250g', weight: '250g', price: 84.0, available: true },
      { id: 'marib-500', label: '500g', weight: '500g', price: 144.0, available: true },
    ],
  },
  {
    id: 'haraz-highland',
    slug: 'haraz-highland-honey',
    name: 'Haraz Highland',
    fullTitle: 'Wadi Gold — Haraz Mountain Raw Honey',
    region: 'Haraz Mountains',
    harvest: 'Late Autumn 2025',
    tastingNotes: 'Warm Cedar · Clove · Crisp Finish',
    description:
      'Foraged at high altitude along terraced Haraz ridges. Complex, copper-amber honey with gentle cedar spice and a clean, dry finish.',
    image: '/images/wadi-jar-haraz.jpg',
    gallery: ['/images/wadi-jar-haraz.jpg', '/images/wadi-hero.jpg', '/images/wadi-gifts.jpg'],
    rating: 4.8,
    reviewCount: 205,
    stock500g: 16,
    variants: [
      { id: 'haraz-250', label: '250g', weight: '250g', price: 84.0, available: true },
      { id: 'haraz-500', label: '500g', weight: '500g', price: 144.0, available: true },
    ],
  },
];

export const TASTING_SET = {
  id: 'tasting-flight',
  slug: 'flight',
  name: 'The Three-Wadi Tasting Flight',
  subtitle: 'Compare all three Yemeni valleys in one flight',
  image: '/images/wadi-tasting-flight.jpg',
  variants: [
    { id: 'flight-250', label: '3 × 250g', price: 238.0, compareAt: 252.0 },
    { id: 'flight-500', label: '3 × 500g', price: 409.0, compareAt: 432.0 },
  ],
};

export const BULK_GALLON = {
  id: 'bulk-gallon',
  name: '7 kg (15.4 lb) Family & Chef Tin',
  price: 1240.0,
  deliveryNote: 'Dispatched via insured air freight directly from Yemen',
};

export const REVIEWS = [
  {
    id: 'r1',
    author: 'Hannah Morales',
    badge: 'Austin, TX · Verified Buyer',
    product: 'Doan Reserve',
    productSlug: '/products/doan-reserve-honey',
    quote: 'Thick, dark, and tastes like warm caramelized fig. Worth the wait for direct shipping from Yemen.',
    rating: 5,
  },
  {
    id: 'r2',
    author: 'David Kowalski',
    badge: 'Chicago, IL · Verified Buyer',
    product: 'Haraz Highland',
    productSlug: '/products/haraz-highland-honey',
    quote: 'We keep a jar in the kitchen every winter. Clean, aromatic finish with zero artificial sweetness.',
    rating: 5,
  },
  {
    id: 'r3',
    author: 'Samira Haddad',
    badge: 'Dearborn, MI · Verified Buyer',
    product: 'Marib Comb',
    productSlug: '/products/marib-comb-honey',
    quote: 'Reminds me of the honey my grandfather brought back from Yemen. The raw comb inside is extraordinary.',
    rating: 5,
  },
];

export const FAQS = [
  {
    q: 'Why is highland Yemeni honey so rare?',
    a: 'Wild mountain groves in Yemen’s arid valleys rely solely on seasonal rainfall. Because they bloom for only a few weeks each autumn, yields are small and extraordinarily concentrated.',
  },
  {
    q: 'How long does shipping take from Yemen?',
    a: 'All harvests are shipped directly from Yemen to ensure peak freshness and authenticity. Because orders travel internationally and clear customs, delivery may take additional time — we sincerely appreciate your patience while your jar is in transit.',
  },
  {
    q: 'Which valley should I try first?',
    a: 'Choose Marib Comb for bright floral sweetness and chewable comb, Doan Reserve for deep caramel richness, or Haraz Highland for warm spiced complexity.',
  },
  {
    q: 'Is raw crystallization normal?',
    a: 'Yes — unheated honey naturally thickens over time. To restore its pourable sheen, rest the sealed glass jar in a bowl of warm (never boiling) water for 10 minutes.',
  },
];

export const HARVEST_RECORDS = [
  {
    batchId: 'WG-DOAN-2511',
    valley: 'Wadi Doan',
    harvest: 'Late Autumn 2025',
    grade: 'Monofloral Reserve (Grade A+)',
    pollen: 'Highland Wildflower Blossom',
    moisture: '14.4%',
    hmf: '6.80 mg/kg',
    lab: 'Austin Botanical & Apiary Lab (TX)',
  },
  {
    batchId: 'WG-MRB-2514',
    valley: 'Marib Highlands',
    harvest: 'Late Autumn 2025',
    grade: 'Monofloral Reserve (Grade A+)',
    pollen: 'Highland Wildflower Blossom',
    moisture: '14.9%',
    hmf: '7.45 mg/kg',
    lab: 'Austin Botanical & Apiary Lab (TX)',
  },
  {
    batchId: 'WG-HRZ-2518',
    valley: 'Haraz Mountains',
    harvest: 'Late Autumn 2025',
    grade: 'Monofloral Reserve (Grade A+)',
    pollen: 'Highland Wildflower Blossom',
    moisture: '14.7%',
    hmf: '7.12 mg/kg',
    lab: 'Austin Botanical & Apiary Lab (TX)',
  },
];

export const VETTING_STEPS = [
  {
    group: 'Groves',
    title: '1. Rain-Fed Groves',
    steps: [
      'Partnering directly with family apiaries in Wadi Doan, Marib, and Haraz.',
      'Traditional clay and hollowed-log hives far from paved roads.',
      'Strict zero-sugar-feeding policy throughout the autumn bloom.',
    ],
  },
  {
    group: 'Extraction',
    title: '2. Cold-Spun Extraction',
    steps: [
      'Uncapped by hand and gravity-strained — never flash-heated or ultra-filtered.',
      'Natural pollen, enzymes, and propolis remain fully intact.',
      'Moisture verified under 15.5% for natural shelf stability.',
    ],
  },
  {
    group: 'Verification',
    title: '3. Independent US & Origin Lab',
    steps: [
      'Microscopic pollen count and HMF heat-marker screening on every lot.',
      'Heavy-metal and pesticide-free certification before air dispatch.',
      'Tamper-sealed glass jars stamped with valley and batch code in Austin, TX.',
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'All Harvests', to: '/shop' },
      { label: 'Doan Reserve', to: '/products/doan-reserve-honey' },
      { label: 'Marib Comb', to: '/products/marib-comb-honey' },
      { label: 'Haraz Highland', to: '/products/haraz-highland-honey' },
      { label: 'Gift Boxes', to: '/gifts' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Our Valleys', to: '/origin' },
      { label: 'Purity & Testing', to: '/testing' },
      { label: 'Batch Records', to: '/records' },
      { label: 'Tasting Flight', to: '/flight' },
      { label: 'Wholesale', to: '/wholesale' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact Austin Team', to: '/contact' },
      { label: 'US & Global Shipping', to: '/policies/shipping' },
      { label: '30-Day Returns', to: '/policies/returns' },
      { label: 'Privacy Policy', to: '/policies/privacy' },
    ],
  },
];
