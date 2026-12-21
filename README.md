# Nexora — Upgrade Your Everyday

A modern electronics and lifestyle marketplace built with **React**, **Vite**, **Tailwind CSS v4**, **Lucide React**, and **Motion**.

![Design System](https://img.shields.io/badge/Palette-Midnight_%230B1220_%7C_Blue_%232563EB_%7C_Amber_%23F59E0B-0B1220)
![Products](https://img.shields.io/badge/Catalogue-32_Products_·_5_Categories-2563EB)
![Stack](https://img.shields.io/badge/React_19-Vite_6_·_Tailwind_v4-F59E0B)

---

## Preview

### Smoky Looping Hero Banner & Frosted Glass Header
![Nexora Hero Banner with looping smoky headphones video and frosted glass navbar](docs/screenshots/hero.png)

### Shop by Category
![Nexora dark studio photographic category tiles](docs/screenshots/categories.png)

### Deal of the Day
![Nexora Deal of the Day spotlight banner and featured deals grid](docs/screenshots/deals.png)

### All Products & Custom Filter Toolbar
![Nexora All Products 4-column grid with budget pills, rating and sort dropdowns](docs/screenshots/catalogue.png)

### Trending Products — 4.5-Card Horizontal Slider
![Nexora Trending Products horizontal slider showing 4.5 cards](docs/screenshots/trending.png)

### Shop by Collection — Editorial Bento Grid
![Nexora Shop by Collection bento grid](docs/screenshots/collections.png)

### Product Quick View & Persistent Shopping Cart
| Quick View Modal | Cart Drawer |
| :---: | :---: |
| ![Nexora Product Quick View modal](docs/screenshots/quick-view.png) | ![Nexora Shopping Cart drawer with free delivery bar](docs/screenshots/cart-drawer.png) |

### Trust Guarantees & Footer
![Nexora Trust Guarantees and Footer](docs/screenshots/footer.png)

---

## Features

- **Design System & Glassmorphism**: Midnight (`#0B1220`), Primary (`#2563EB`), Accent (`#F59E0B`), Background (`#F4F6FA`), and Surface (`#FFFFFF`) with **Manrope** display headings, **Inter** body typography, and selective frosted glass on the sticky header, floating Quick View/wishlist pills, search suggestions popover, and mobile bottom bar.
- **Sticky Navigation & Prominent Search**: Pausable rotating announcement bar, custom geometric Nexora logo, category mega menu, high-contrast live search dropdown with thumbnails, prices, and empty state, wishlist & cart counters, and mobile hamburger drawer.
- **Cinematic Hero Carousel**: Four featured collections with swipe gestures, slide arrows, pagination indicators, and a locally rendered **seamless 8-second looping H.264 headphones video** (`public/videos/hero-loop.mp4`) featuring cool cobalt and warm amber volumetric smoke.
- **32-Product Local Catalogue (`4 × 8` Grid)**:
  - **Mobiles (7):** Flagship iPhones, Samsung Galaxy S24 / S21 Ultra, OnePlus 12, Xiaomi 14
  - **Laptops (7):** MacBook Air M3, MacBook Pro 14" M3, ASUS ROG Zephyrus G14, Dell XPS 13, Dell Inspiron 14 Pro, Nebula Creator 16 RGB, Apex Ultrabook 13 Edge
  - **Audio (4):** Sony WH-1000XM5, Marshall Acton III Speaker, Apple AirPods, JBL Flip Portable Speaker
  - **Wearables (7):** Apple Watch Series 10, SE & Steel Edition, Trail Pro Waterproof Watch, Aura Minimal Watch, Ignis AMOLED Watch, Pulse Band Fit
  - **Accessories & Gaming (7):** PlayStation 5 Slim, Logitech G304 Lightspeed, Ignis Glide Pro, Ignis Strike RGB, Keychron K8 Mechanical, Volt PowerBank 20K, Linea Braided Cable
- **Custom Filter & Sort Toolbar**: Category pills, segmented budget tier bar (`All Prices`, `Under ₹5K`, `₹5K – ₹30K`, `₹30K – ₹75K`, `₹75K+`), animated **Rating** and **Sort** dropdown popovers (*Most Popular*, *Price: Low–High*, *Price: High–Low*, *Highest Rated*, *Biggest Discount*), and dismissible active filter chips.
- **Trending Products Carousel**: Manual horizontal slider displaying `4.5` cards at once on desktop with click-drag, touch swipe, scroll snapping, and left/right arrow buttons.
- **Quick View, Cart & Wishlist**: Zoomable Quick View modal with key specifications and Escape closing, deduplicated Cart drawer with free delivery progress bar (`₹999`) and total savings breakdown, Wishlist drawer with *Move to Cart*, and automatic browser `localStorage` persistence for cart, wishlist, and browsing history.
- **Mobile-First Experience**: Expandable search, swipeable hero, horizontal category rail, responsive grids, and fixed frosted-glass bottom navigation bar.
- **Accessibility & Performance**: All images and the hero video are stored locally under `public/`, lazy-loaded where appropriate, paired with descriptive `alt` text, keyboard support, and `prefers-reduced-motion` compliance.

---

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Motion** (transitions & micro-interactions)
- **React Context API** + **localStorage** (cart, wishlist & browsing history)

---

## Folder Structure

```text
Nexora/
├── docs/
│   └── screenshots/     # README preview screenshots
├── public/
│   ├── images/
│   │   ├── banners/     # Studio hero & collection banners
│   │   └── products/    # 32 local product images
│   ├── videos/          # Seamless looping smoky headphones hero video
│   └── favicon.svg
├── scripts/
│   └── build_hero_video.py
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx
│   │   ├── CategoryGrid.jsx
│   │   ├── DealBanner.jsx
│   │   ├── FilterBar.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── HeroCarousel.jsx
│   │   ├── InfoModal.jsx
│   │   ├── MobileNav.jsx
│   │   ├── NexoraLogo.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductModal.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Toast.jsx
│   │   ├── TrendingCarousel.jsx
│   │   └── WishlistDrawer.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│   ├── data/
│   │   ├── catalog.js
│   │   └── products.json
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   └── format.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

```bash
npm install
npm run dev
```

To build and preview for production:

```bash
npm run build
npm run preview
```

---

## License

© 2026 Nexora. All rights reserved.
