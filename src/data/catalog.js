/* ==========================================================================
   Nexora Catalogue Metadata
   Central config for announcements, hero slides, categories, collections,
   trust guarantees, and informational footer modals.
   ========================================================================== */

export const ANNOUNCEMENTS = [
  {
    id: 'free-delivery',
    text: 'Free delivery on orders above ₹999',
    cta: 'Explore deals →',
    action: { type: 'scroll', target: 'featured-deals' },
  },
  {
    id: 'audio-drop',
    text: 'Sound Beyond Ordinary: Save up to 22% on flagship audio',
    cta: 'Shop audio →',
    action: { type: 'category', value: 'Audio' },
  },
  {
    id: 'flagship-tech',
    text: 'Demo Marketplace · Persistent Cart & Wishlist via localStorage',
    cta: 'Browse catalogue →',
    action: { type: 'scroll', target: 'catalogue' },
  },
];

export const HERO_SLIDES = [
  {
    id: 'slide-audio',
    eyebrow: 'Featured Collection',
    title: 'Sound Beyond Ordinary.',
    subtitle:
      'Discover precision-engineered wireless audio with studio-grade noise cancellation built for everyday immersion.',
    ctaLabel: 'Explore Collection',
    category: 'Audio',
    image: '/images/banners/hero-audio.jpg',
    imageAlt: 'Matte black wireless noise-cancelling headphones in studio lighting',
    // Local seamless looping H.264 showcase video generated from studio banners
    videoSrc: '/videos/hero-loop.mp4',
    accentTag: 'Up to 22% Off',
    featuredProductId: 'sony-wh-1000xm5',
  },
  {
    id: 'slide-mobiles',
    eyebrow: 'Flagship Series',
    title: 'Power in Your Palm.',
    subtitle:
      'Experience aerospace-grade titanium, pro 50MP cameras, and ultra-fluid 120Hz AMOLED displays.',
    ctaLabel: 'Shop Mobiles',
    category: 'Mobiles',
    image: '/images/banners/hero-mobiles.jpg',
    imageAlt: 'Titanium flagship smartphones with dramatic studio rim lighting',
    accentTag: 'New Arrivals',
    featuredProductId: 'iphone-15-pro',
  },
  {
    id: 'slide-laptops',
    eyebrow: 'Pro Computing',
    title: 'Built Without Limits.',
    subtitle:
      'Featherweight ultrabooks and OLED creator rigs engineered for silent efficiency and peak speed.',
    ctaLabel: 'Shop Laptops',
    category: 'Laptops',
    image: '/images/banners/hero-laptops.jpg',
    imageAlt: 'Ultra-thin midnight aluminum laptop with glowing blue abstract screen',
    accentTag: 'Up to ₹30,000 Off',
    featuredProductId: 'macbook-air-m3',
  },
  {
    id: 'slide-smarthome',
    eyebrow: 'Modern Living',
    title: 'Upgrade Your Space.',
    subtitle:
      'Curated wearables and sculptural Bluetooth speakers designed to elevate your everyday environment.',
    ctaLabel: 'Explore Smart Home',
    collection: 'Smart Home',
    image: '/images/banners/hero-smarthome.jpg',
    imageAlt: 'Minimalist smartwatch, earbuds case, and matte black Bluetooth speaker',
    accentTag: 'Curated Picks',
    featuredProductId: 'marshall-acton-iii',
  },
];

export const CATEGORIES = [
  { name: 'Mobiles', image: '/images/products/samsung-galaxy-s24.jpg', tagline: '5G Flagships' },
  { name: 'Laptops', image: '/images/products/macbook-air-m3.jpg', tagline: 'Ultra & OLED' },
  { name: 'Audio', image: '/images/products/sony-wh-1000xm5.jpg', tagline: 'ANC & Hi-Fi' },
  { name: 'Wearables', image: '/images/products/apple-watch-series-10.jpg', tagline: 'Smart Watches' },
];

export const COLLECTIONS = [
  {
    name: 'Gaming Essentials',
    subtitle: 'High-refresh OLED power & sustained flagship speed',
    image: '/images/products/asus-rog-zephyrus-g14.jpg',
    gradient: 'from-[#0B1220] via-[#172554] to-[#2563EB]',
  },
  {
    name: 'Work From Anywhere',
    subtitle: 'Silent laptops, flagship phones & all-day battery',
    image: '/images/products/macbook-air-m3.jpg',
    gradient: 'from-[#0B1220] via-[#1E293B] to-[#334155]',
  },
  {
    name: 'Smart Home',
    subtitle: 'Sculptural audio & connected everyday wearables',
    image: '/images/products/marshall-acton-iii.jpg',
    gradient: 'from-[#111827] via-[#1E3A5F] to-[#0F766E]',
  },
  {
    name: 'Premium Audio',
    subtitle: 'Immersive noise cancellation & rich studio acoustics',
    image: '/images/products/sony-wh-1000xm5.jpg',
    gradient: 'from-[#0B1220] via-[#1E1B4B] to-[#2563EB]',
  },
];

export const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'discount', label: 'Biggest Discount' },
];

export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-30k', label: 'Under ₹30,000', min: 0, max: 30000 },
  { id: '30k-75k', label: '₹30,000 – ₹75,000', min: 30000, max: 75000 },
  { id: '75k-120k', label: '₹75,000 – ₹1,20,000', min: 75000, max: 120000 },
  { id: 'above-120k', label: 'Above ₹1,20,000', min: 120000, max: Infinity },
];

export const INFO_MODALS = {
  about: {
    title: 'About Nexora',
    body: [
      'Nexora is a concept electronics and lifestyle marketplace designed to deliver a fast, calm, and conversion-focused shopping experience.',
      'This storefront runs entirely on the frontend using React, Vite, Tailwind CSS, and browser localStorage — no backend, accounts, or real payments are processed.',
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'Is my cart saved if I refresh the page?',
        a: 'Yes. Both your shopping cart and wishlist persist automatically using your browser localStorage.',
      },
      {
        q: 'Are prices and offers real?',
        a: 'All pricing, discounts, and stock badges are illustrative demo catalogue entries.',
      },
      {
        q: 'Can I place an actual order?',
        a: 'No payment gateway or backend is connected. Checkout inside the cart drawer shows a demo order confirmation.',
      },
    ],
  },
  returns: {
    title: 'Easy Returns (Demo Policy)',
    body: [
      'In a production store, eligible electronics can be returned within 7 days of delivery in original unopened packaging with all accessories included.',
      'All policies displayed in this showcase are illustrative placeholders for demonstration purposes.',
    ],
  },
  contact: {
    title: 'Customer Support',
    body: [
      'Need help exploring the Nexora demo storefront? Our virtual care desk is available Monday–Saturday, 9:00 AM to 8:00 PM IST.',
      'Email: support@nexora-demo.example · Phone: +91 1800-000-0000 (placeholder).',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Nexora does not collect, transmit, or store personal data on any external server. Cart items, wishlist items, and recently viewed products live exclusively inside your browser localStorage.',
      'You can clear this data anytime by clearing your cart or browser site storage.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Nexora is a frontend portfolio and commercial UI demonstration. Product names and illustrative specifications are used solely to model a modern electronics marketplace.',
      'No commercial transactions occur on this website.',
    ],
  },
};
