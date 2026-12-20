# Nexora — Upgrade Your Everyday

A modern, frontend-only electronics and lifestyle marketplace built with **React**, **Vite**, **Tailwind CSS v4**, **Lucide React**, and **Motion**.

![Design System](https://img.shields.io/badge/Palette-Midnight_%230B1220_%7C_Blue_%232563EB_%7C_Amber_%23F59E0B-0B1220)
![Architecture](https://img.shields.io/badge/Architecture-Frontend_Only_(localStorage)-2563EB)

---

## Features

- **Brand & Design System**: Midnight (`#0B1220`), Primary (`#2563EB`), Accent (`#F59E0B`), Background (`#F4F6FA`), Surface (`#FFFFFF`) with **Manrope** display typography and **Inter** body text.
- **Announcement Bar & Sticky Header**: Rotating promo ticker, custom geometric Nexora logo, category mega menu, live search dropdown with thumbnails and prices, wishlist & cart counters, and mobile hamburger menu.
- **Cinematic Hero Carousel**: Four featured collections with smooth slide transitions, swipe gestures on mobile, prev/next controls, pagination indicators, animated ambient visuals, and native **looping MP4 `<video>` support** on the lead slide with graceful poster fallback.
- **Category & Collection Discovery**: Rounded category tiles with active state and mobile horizontal scroll, plus curated collections (*Gaming Essentials*, *Work From Anywhere*, *Smart Home*, *Premium Audio*, *Everyday Accessories*).
- **Featured Deals & Filterable Catalogue**: Spotlight deal banner (no fake countdown timers), sorting (*Most Popular*, *Price: Low–High*, *Price: High–Low*, *Highest Rated*, *Biggest Discount*), price range filter, and empty search/filter states.
- **Quick View Modal**: Zoomable product image, key specifications, quantity selector, wishlist toggle, Escape-key and backdrop closing.
- **Persistent Cart & Wishlist**: Slide-over drawers powered by React Context + `localStorage`, deduplicated cart entries, free delivery progress bar (`₹999`), total savings breakdown, and one-tap *Move to Cart*.
- **Personalised Discovery**: *Trending Products*, *Recommended for You* (based on explored categories), and *Recently Viewed* (persisted across reloads).
- **Mobile-First Experience**: Expandable search, swipeable hero, horizontal category rail, responsive product grid, and fixed bottom navigation bar.
- **Reduced Motion & Accessibility**: Respects `prefers-reduced-motion`, includes semantic landmarks, keyboard navigation, and descriptive alt text.

---

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Motion** (micro-interactions & drawers)
- **React Context API** + **localStorage** (cart, wishlist, browsing history)

---

## Folder Structure

```text
nexora-store/
├── public/
│   ├── images/
│   │   ├── banners/
│   │   └── products/
│   ├── videos/          # Seamless looping hero showcase video (hero-loop.mp4)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx
│   │   ├── CategoryGrid.jsx
│   │   ├── DealBanner.jsx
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

To build for production:

```bash
npm run build
npm run preview
```

---

## Demo Notice

This is a **frontend-only showcase**. Product pricing, stock labels, offers, and store policies are illustrative demo entries. No backend, database, authentication, or real payment processing is connected.
