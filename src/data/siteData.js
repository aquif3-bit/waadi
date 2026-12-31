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
    id: 'khalta-500g',
    slug: 'khalta-yamani-honey-500g',
    name: 'Khalta Yamani Honey 0.5 kg',
    fullTitle: 'Khalta Yamani Honey 0.5 kg | For Man Power | Khalta Honey (Direct)',
    region: '0.5 kg · Direct',
    harvest: '2025 Reserve',
    tastingNotes: 'Natural Wellness Formula · 100% Discreet Packaging',
    description:
      'YEMENY HONEY KHALTA is a natural wellness formula crafted with traditional herbs and essential micronutrients. Supports vitality, stamina, energy, and relief from daily fatigue. How to use: take one small teaspoon with warm milk (or water) before bedtime. Most users notice improvements within 30–60 days of consistent use.',
    image: '/images/khalta-500-1.jpg',
    gallery: ['/images/khalta-500-1.jpg', '/images/khalta-500-2.jpg', '/images/wadi-hero.jpg'],
    rating: 4.9,
    reviewCount: 3154,
    stock500g: 18,
    variants: [
      { id: 'khalta-500-var', label: '0.5 kg (Direct)', weight: '0.5 kg', price: 144.0, available: true },
      { id: 'khalta-500-dlx', label: '2 × 0.5 kg Pack', weight: '1 kg', price: 238.0, available: true },
    ],
  },
  {
    id: 'khalta-1kg',
    slug: 'khalta-yamani-honey-1kg',
    name: 'Khalta Yamani Honey 1 kg',
    fullTitle: 'Khalta Yamani Honey 1 kg | For Man Power | Khalta Yamani Honey (Direct)',
    region: '1 kg · Direct',
    harvest: '2025 Reserve',
    tastingNotes: 'Full-Size Jar · Vitality & Endurance · Discreet Packaging',
    description:
      'Full 1 kg jar of YEMENY HONEY KHALTA crafted with traditional herbs and essential micronutrients to boost energy levels, reduce daily fatigue, and support stamina and self-confidence. Take one small teaspoon nightly with milk or water.',
    image: '/images/khalta-1kg-1.jpg',
    gallery: ['/images/khalta-1kg-1.jpg', '/images/khalta-1kg-2.jpg', '/images/wadi-gifts.jpg'],
    rating: 4.9,
    reviewCount: 1840,
    stock500g: 12,
    variants: [
      { id: 'khalta-1kg-var', label: '1 kg (Direct)', weight: '1 kg', price: 238.0, available: true },
      { id: 'khalta-1kg-dlx', label: '2 × 1 kg Pack', weight: '2 kg', price: 409.0, available: true },
    ],
  },
  {
    id: 'khalta-250g-course',
    slug: 'khalta-yamani-honey-250g-course',
    name: 'Khalta Yamani Honey 250 g (Course)',
    fullTitle: 'Khalta Yamani Honey 250 g | For Man Power | Khalta Yamani Honey (Course)',
    region: '250 g · Course',
    harvest: '2025 Reserve',
    tastingNotes: 'Starter Course · Traditional Herbs & Micronutrients',
    description:
      '250 g Course edition of YEMENY HONEY KHALTA — a natural wellness formula designed to support daily energy, vitality, and stamina with 100% discreet packaging. Take one small teaspoon with warm milk or water before bedtime.',
    image: '/images/khalta-250c-1.jpg',
    gallery: ['/images/khalta-250c-1.jpg', '/images/khalta-250c-2.jpg', '/images/khalta-250c-3.jpg'],
    rating: 4.9,
    reviewCount: 942,
    stock500g: 24,
    variants: [
      { id: 'khalta-250c-var', label: '250 g (Course)', weight: '250 g', price: 84.0, available: true },
      { id: 'khalta-250c-2x', label: '2 × 250 g', weight: '500 g', price: 144.0, available: true },
    ],
  },
  {
    id: 'khalta-250g-direct',
    slug: 'yamani-honey-khalta-direct-250g',
    name: 'Yamani Honey Khalta Direct 250g',
    fullTitle: 'Wadi Gold Yamani Honey Khalta Direct 250g | For Man Power | Khalta Honey (Direct)',
    region: '250 g · Direct',
    harvest: '2025 Reserve',
    tastingNotes: 'Direct Import · Natural Vitality · Discreet Packaging',
    description:
      'Wadi Gold Direct 250 g edition of YEMENY HONEY KHALTA. Crafted with traditional herbs and essential micronutrients to support stamina, mental calm, and overall vitality. Take one small teaspoon nightly with milk or water.',
    image: '/images/khalta-250d-1.jpg',
    gallery: ['/images/khalta-250d-1.jpg', '/images/khalta-250d-2.jpg', '/images/wadi-hero.jpg'],
    rating: 4.9,
    reviewCount: 1120,
    stock500g: 21,
    variants: [
      { id: 'khalta-250d-var', label: '250 g (Direct)', weight: '250 g', price: 84.0, available: true },
      { id: 'khalta-250d-2x', label: '2 × 250 g', weight: '500 g', price: 144.0, available: true },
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
