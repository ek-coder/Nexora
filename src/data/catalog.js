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
  {
    name: 'Mobiles',
    image: '/images/banners/hero-mobiles.jpg',
    tagline: '5G Flagships',
    tint: 'from-[#0B1220]/90 via-[#0F172A]/45 to-[#2563EB]/30',
  },
  {
    name: 'Laptops',
    image: '/images/banners/hero-laptops.jpg',
    tagline: 'Ultra & OLED',
    tint: 'from-[#0B1220]/90 via-[#1E1B4B]/45 to-[#2563EB]/30',
  },
  {
    name: 'Audio',
    image: '/images/banners/hero-audio.jpg',
    tagline: 'ANC & Hi-Fi',
    tint: 'from-[#0B1220]/90 via-[#0F172A]/40 to-[#F59E0B]/25',
  },
  {
    name: 'Wearables',
    image: '/images/banners/hero-smarthome.jpg',
    tagline: 'Watches & Bands',
    tint: 'from-[#0B1220]/90 via-[#451A03]/40 to-[#F59E0B]/35',
  },
  {
    name: 'Accessories',
    image: '/images/products/mech-keyboard.jpg',
    tagline: 'Gaming & Power',
    tint: 'from-[#0B1220]/90 via-[#1E1B4B]/45 to-[#2563EB]/35',
  },
];

export const COLLECTIONS = [
  {
    name: 'Gaming Essentials',
    subtitle: 'High-refresh OLED power & sustained flagship speed',
    image: '/images/products/asus-rog-zephyrus-g14.jpg',
    banner: '/images/banners/hero-laptops.jpg',
    gradient: 'from-[#0B1220]/90 via-[#172554]/65 to-[#2563EB]/35',
    span: 'lg:col-span-2',
  },
  {
    name: 'Work From Anywhere',
    subtitle: 'Silent laptops, flagship phones & all-day battery',
    image: '/images/products/macbook-air-m3.jpg',
    banner: '/images/banners/hero-mobiles.jpg',
    gradient: 'from-[#0B1220]/90 via-[#1E293B]/65 to-[#334155]/35',
    span: 'lg:col-span-1',
  },
  {
    name: 'Smart Home',
    subtitle: 'Sculptural audio & connected everyday wearables',
    image: '/images/products/marshall-acton-iii.jpg',
    banner: '/images/banners/hero-smarthome.jpg',
    gradient: 'from-[#0B1220]/90 via-[#78350F]/45 to-[#F59E0B]/35',
    span: 'lg:col-span-1',
  },
  {
    name: 'Premium Audio',
    subtitle: 'Immersive noise cancellation & rich studio acoustics',
    image: '/images/products/sony-wh-1000xm5.jpg',
    banner: '/images/banners/hero-audio.jpg',
    gradient: 'from-[#0B1220]/90 via-[#1E1B4B]/65 to-[#2563EB]/40',
    span: 'lg:col-span-2',
  },
];

export const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'discount', label: 'Biggest Discount' },
];

export const RATING_OPTIONS = [
  { value: 0, label: 'Any Rating' },
  { value: 4.6, label: '4.6★ & above' },
  { value: 4.8, label: '4.8★ & above' },
  { value: 4.9, label: '4.9★ Top Picks' },
];

export const PRICE_TIERS = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-5k', label: 'Under ₹5K', min: 0, max: 5000 },
  { id: '5k-30k', label: '₹5K – ₹30K', min: 5000, max: 30000 },
  { id: '30k-75k', label: '₹30K – ₹75K', min: 30000, max: 75000 },
  { id: 'above-75k', label: '₹75K+', min: 75000, max: Infinity },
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
