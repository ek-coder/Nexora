import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Headphones,
  RotateCcw,
  SearchX,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Truck,
} from 'lucide-react';
import productsData from './data/products.json';
import { COLLECTIONS, PRICE_RANGES, SORT_OPTIONS } from './data/catalog';
import { useCart } from './context/CartContext';
import { useWishlist } from './context/WishlistContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getDiscountPercent } from './utils/format';

import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { CategoryGrid } from './components/CategoryGrid';
import { DealBanner } from './components/DealBanner';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { MobileNav } from './components/MobileNav';
import { InfoModal } from './components/InfoModal';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

/* ==========================================================================
   Trust Guarantees (Section 7)
   ========================================================================== */
const TRUST_ITEMS = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    subtitle: 'Free shipping above ₹999',
  },
  {
    icon: ShieldCheck,
    title: 'Authentic Products',
    subtitle: 'Curated quality assurance',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    subtitle: 'Simple return process',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    subtitle: 'Friendly shopping help',
  },
];

/* ==========================================================================
   Nexora App
   Coordinates filters, sorting, search, drawers, modals, recommendations,
   recently viewed items, and toast notifications.
   ========================================================================== */
export default function App() {
  const { addToCart, clearCart } = useCart();
  const { isWishlisted, toggleWishlist, removeFromWishlist } = useWishlist();

  // Persistent browsing memory for Recently Viewed & Recommended sections
  const [recentIds, setRecentIds] = useLocalStorage('nexora_recent_v1', []);
  const [exploredCategories, setExploredCategories] = useLocalStorage(
    'nexora_explored_cats_v1',
    ['Audio', 'Mobiles']
  );

  // Catalogue filters & UI state
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeCollection, setActiveCollection] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRangeId, setPriceRangeId] = useState('all');

  // Overlay state
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  // Show slim non-blocking toast notification
  const showToast = (message, type = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, type });
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  // Scroll cleanly to any section by id
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Remember explored category for personalised recommendations
  const trackCategory = (category) => {
    if (!category || category === 'All') return;
    setExploredCategories((prev) =>
      [category, ...prev.filter((c) => c !== category)].slice(0, 3)
    );
  };

  // Handlers
  const handleSelectCategory = (category, shouldScroll = true) => {
    setActiveCategory(category);
    setActiveCollection(null);
    trackCategory(category);
    if (shouldScroll) scrollToSection('catalogue');
  };

  const handleSelectCollection = (collectionName) => {
    setActiveCollection(collectionName);
    setActiveCategory('All');
    setSearchQuery('');
    scrollToSection('catalogue');
  };

  const handleSubmitSearch = (query) => {
    setSearchQuery(query);
    if (query) {
      setActiveCollection(null);
      scrollToSection('catalogue');
    }
  };

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
    trackCategory(product.category);
    setRecentIds((prev) =>
      [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 4)
    );
  };

  const handleQuickViewById = (id) => {
    const found = productsData.find((p) => p.id === id);
    if (found) handleQuickView(found);
  };

  const handleExploreSlide = (slide) => {
    if (slide.collection) {
      handleSelectCollection(slide.collection);
    } else if (slide.category) {
      handleSelectCategory(slide.category);
    } else {
      scrollToSection('catalogue');
    }
  };

  const handleAddToCart = (product, quantity = 1) => {
    addToCart(product, quantity);
    showToast(`Added ${product.name} to cart`);
  };

  const handleToggleWishlist = (product) => {
    const saved = isWishlisted(product.id);
    toggleWishlist(product.id);
    showToast(
      saved
        ? `Removed ${product.name} from wishlist`
        : `Saved ${product.name} to wishlist`,
      'wishlist'
    );
  };

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    showToast(`Moved ${product.name} to cart`);
  };

  const handleDemoCheckout = () => {
    clearCart();
    setCartOpen(false);
    showToast('Demo order placed! No payment was charged.', 'info');
  };

  const resetFilters = () => {
    setActiveCategory('All');
    setActiveCollection(null);
    setSearchQuery('');
    setPriceRangeId('all');
    setSortBy('popular');
  };

  // Filtered & sorted catalogue
  const filteredProducts = useMemo(() => {
    const range =
      PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
    const query = searchQuery.trim().toLowerCase();

    const list = productsData.filter((product) => {
      if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false;
      }
      if (
        activeCollection &&
        !product.collections.includes(activeCollection)
      ) {
        return false;
      }
      if (product.price < range.min || product.price > range.max) {
        return false;
      }
      if (query) {
        const haystack =
          `${product.name} ${product.subtitle} ${product.category} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'discount':
        sorted.sort(
          (a, b) =>
            getDiscountPercent(b.price, b.originalPrice) -
            getDiscountPercent(a.price, a.originalPrice)
        );
        break;
      default:
        sorted.sort((a, b) => b.reviews - a.reviews);
    }
    return sorted;
  }, [activeCategory, activeCollection, searchQuery, priceRangeId, sortBy]);

  // Curated homepage sections
  const deals = useMemo(
    () => productsData.filter((p) => p.isDeal).slice(0, 5),
    []
  );
  const trendingProducts = useMemo(
    () => productsData.filter((p) => p.isTrending).slice(0, 4),
    []
  );
  const recommendedProducts = useMemo(() => {
    const matched = productsData.filter((p) =>
      exploredCategories.includes(p.category)
    );
    return (matched.length >= 4 ? matched : productsData).slice(0, 4);
  }, [exploredCategories]);
  const recentlyViewed = useMemo(
    () =>
      recentIds
        .map((id) => productsData.find((p) => p.id === id))
        .filter(Boolean),
    [recentIds]
  );

  const hasActiveFilters =
    activeCategory !== 'All' ||
    Boolean(activeCollection) ||
    searchQuery.trim().length > 0 ||
    priceRangeId !== 'all';

  return (
    <div id="top" className="min-h-screen bg-[#F4F6FA] text-[#0B1220]">
      {/* Section 1 & 2: Announcement Bar + Sticky Header */}
      <Header
        products={productsData}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        onSubmitSearch={handleSubmitSearch}
        onSelectCategory={handleSelectCategory}
        onSelectProduct={handleQuickView}
        onScrollToSection={scrollToSection}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <main>
        {/* Section 3: Cinematic Hero Carousel (with looping video support) */}
        <HeroCarousel
          onExploreSlide={handleExploreSlide}
          onQuickViewById={handleQuickViewById}
        />

        {/* Section 4: Shop by Category */}
        <CategoryGrid
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Section 5: Featured Deals */}
        <DealBanner
          deals={deals}
          onQuickView={handleQuickView}
          onAddToCart={handleAddToCart}
          onViewAllDeals={() => {
            setSortBy('discount');
            setActiveCategory('All');
            setActiveCollection(null);
            scrollToSection('catalogue');
          }}
        />

        {/* Section 6: Filterable Product Catalogue */}
        <section
          id="catalogue"
          aria-label="Product Catalogue"
          className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                {activeCollection
                  ? `Collection · ${activeCollection}`
                  : activeCategory === 'All'
                    ? 'Full Marketplace'
                    : `Category · ${activeCategory}`}
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                {searchQuery.trim()
                  ? `Results for "${searchQuery.trim()}"`
                  : activeCollection ||
                    (activeCategory === 'All'
                      ? 'Explore All Products'
                      : activeCategory)}
                <span className="ml-2.5 text-base font-semibold text-slate-400">
                  ({filteredProducts.length})
                </span>
              </h2>
            </div>

            {/* Price & Sort Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-xs">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#2563EB]" />
                <label htmlFor="price-filter" className="sr-only">
                  Filter by price
                </label>
                <select
                  id="price-filter"
                  value={priceRangeId}
                  onChange={(e) => setPriceRangeId(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-[#0B1220] outline-none"
                >
                  {PRICE_RANGES.map((range) => (
                    <option key={range.id} value={range.id}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-xs">
                <label htmlFor="sort-select" className="text-slate-400">
                  Sort:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-[#0B1220] outline-none"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-full bg-blue-50 px-3.5 py-2 text-xs font-bold text-[#2563EB] transition hover:bg-blue-100"
                >
                  Reset all
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onQuickView={handleQuickView}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#F4F6FA] text-slate-400">
                <SearchX className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B1220]">
                No matching products found
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-slate-500">
                Try clearing your search or expanding the price range filter to
                browse the full Nexora catalogue.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Show All Products
              </button>
            </div>
          )}
        </section>

        {/* Shop by Collection */}
        <section
          id="collections"
          aria-label="Shop by Collection"
          className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
        >
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Curated Setups
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              Shop by Collection
            </h2>
          </div>

          <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {COLLECTIONS.map((col) => (
              <button
                key={col.name}
                type="button"
                onClick={() => handleSelectCollection(col.name)}
                className={`group relative flex h-60 w-60 shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${col.gradient} p-5 text-left text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto`}
              >
                <div>
                  <h3 className="font-display text-lg font-extrabold leading-tight">
                    {col.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200/90">
                    {col.subtitle}
                  </p>
                </div>

                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-28 rounded-2xl object-cover shadow-2xl ring-2 ring-white/20 transition-transform duration-500 group-hover:scale-108 group-hover:-rotate-2"
                />

                <span className="relative z-10 inline-flex items-center gap-1 text-xs font-bold text-[#F59E0B]">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Trending Products */}
        <section
          id="trending"
          aria-label="Trending Products"
          className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 text-[#F59E0B]">
              <TrendingUp className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0B1220]">
                Trending Products
              </h2>
              <p className="text-xs text-slate-500">
                Most popular picks across the Nexora marketplace
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4 xl:gap-5">
            {trendingProducts.map((product) => (
              <ProductCard
                key={`trend-${product.id}`}
                product={product}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickView}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        </section>

        {/* Recommended for You */}
        <section
          aria-label="Recommended for You"
          className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-[#2563EB]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0B1220]">
                Recommended for You
              </h2>
              <p className="text-xs text-slate-500">
                Tailored to your recently explored categories (
                {exploredCategories.join(', ')})
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4 xl:gap-5">
            {recommendedProducts.map((product) => (
              <ProductCard
                key={`rec-${product.id}`}
                product={product}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickView}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        </section>

        {/* Recently Viewed (appears dynamically after opening Quick View) */}
        {recentlyViewed.length > 0 && (
          <section
            aria-label="Recently Viewed"
            className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
          >
            <div className="mb-6 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-200/70 text-[#0B1220]">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#0B1220]">
                  Recently Viewed
                </h2>
                <p className="text-xs text-slate-500">
                  Pick up right where you left off
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4 xl:gap-5">
              {recentlyViewed.map((product) => (
                <ProductCard
                  key={`recent-${product.id}`}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onQuickView={handleQuickView}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>
          </section>
        )}

        {/* Section 7: Customer Trust Strip */}
        <section
          aria-label="Customer Trust Guarantees"
          className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
        >
          <div className="grid gap-4 rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-xs sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
            {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#F4F6FA] text-[#2563EB]">
                  <Icon className="h-5.5 w-5.5" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#0B1220]">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-500">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-400">
            Illustrative store policies presented for the Nexora frontend demo.
          </p>
        </section>
      </main>

      {/* Section 8: Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenInfo={setInfoModalKey}
        onScrollToSection={scrollToSection}
      />

      {/* Section 9: Native-style Mobile Bottom Navigation */}
      <MobileNav
        onGoHome={() => {
          resetFilters();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoCategories={() => scrollToSection('categories')}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Overlays & Drawers */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onDemoCheckout={handleDemoCheckout}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        products={productsData}
        onClose={() => setWishlistOpen(false)}
        onMoveToCart={handleMoveToCart}
        onQuickView={handleQuickView}
      />

      <InfoModal modalKey={infoModalKey} onClose={() => setInfoModalKey(null)} />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
