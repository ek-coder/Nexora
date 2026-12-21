import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Headphones,
  RotateCcw,
  SearchX,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import productsData from './data/products.json';
import { COLLECTIONS, PRICE_TIERS } from './data/catalog';
import { useCart } from './context/CartContext';
import { useWishlist } from './context/WishlistContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getDiscountPercent } from './utils/format';

import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { CategoryGrid } from './components/CategoryGrid';
import { DealBanner } from './components/DealBanner';
import { FilterBar } from './components/FilterBar';
import { TrendingCarousel } from './components/TrendingCarousel';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { MobileNav } from './components/MobileNav';
import { InfoModal } from './components/InfoModal';
import { Footer } from './components/Footer';
import { ToastHost, notifyToast } from './components/Toast';

const INITIAL_VISIBLE_PRODUCTS = 8;
const TRENDING_LIMIT = 8;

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
  const { wishlistSet, toggleWishlist, removeFromWishlist } = useWishlist();
  const wishlistSetRef = useRef(wishlistSet);
  wishlistSetRef.current = wishlistSet;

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
  const [priceTierId, setPriceTierId] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_PRODUCTS);

  // Overlay state
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const lastScrollAt = useRef(0);

  // Defer search filtering so rapid typing stays instant without blocking UI
  const deferredSearchQuery = useDeferredValue(searchQuery);

  // Reset rendered product slice whenever active filters/search/sort change
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_PRODUCTS);
  }, [activeCategory, activeCollection, deferredSearchQuery, priceTierId, minRating, sortBy]);

  // Show slim non-blocking toast notification without re-rendering App
  const showToast = useCallback((message, type = 'success') => {
    notifyToast(message, type);
  }, []);

  // Scroll safely to any section (switches to instant jump on rapid clicks or reduced motion)
  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const now = Date.now();
    const rapid = now - lastScrollAt.current < 500;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    lastScrollAt.current = now;
    el.scrollIntoView({
      behavior: rapid || reduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  // Remember explored category for personalised recommendations
  const trackCategory = useCallback((category) => {
    if (!category || category === 'All') return;
    setExploredCategories((prev) =>
      [category, ...prev.filter((c) => c !== category)].slice(0, 3)
    );
  }, [setExploredCategories]);

  // Handlers
  const handleSelectCategory = useCallback((category, shouldScroll = true) => {
    setActiveCategory(category);
    setActiveCollection(null);
    trackCategory(category);
    if (shouldScroll) scrollToSection('catalogue');
  }, [trackCategory, scrollToSection]);

  const handleSelectCollection = useCallback((collectionName) => {
    setActiveCollection(collectionName);
    setActiveCategory('All');
    setSearchQuery('');
    scrollToSection('catalogue');
  }, [scrollToSection]);

  const handleSubmitSearch = useCallback((query) => {
    setSearchQuery(query);
    if (query) {
      setActiveCollection(null);
      scrollToSection('catalogue');
    }
  }, [scrollToSection]);

  const handleQuickView = useCallback((product) => {
    setQuickViewProduct(product);
    trackCategory(product.category);
    setRecentIds((prev) =>
      [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 4)
    );
  }, [trackCategory, setRecentIds]);

  const handleQuickViewById = useCallback((id) => {
    const found = productsData.find((p) => p.id === id);
    if (found) handleQuickView(found);
  }, [handleQuickView]);

  const handleExploreSlide = useCallback((slide) => {
    if (slide.collection) {
      handleSelectCollection(slide.collection);
    } else if (slide.category) {
      handleSelectCategory(slide.category);
    } else {
      scrollToSection('catalogue');
    }
  }, [handleSelectCollection, handleSelectCategory, scrollToSection]);

  const handleAddToCart = useCallback((product, quantity = 1) => {
    addToCart(product, quantity);
    showToast(`Added ${product.name} to cart`);
  }, [addToCart, showToast]);

  const handleToggleWishlist = useCallback((product) => {
    const saved = wishlistSetRef.current.has(product.id);
    toggleWishlist(product.id);
    showToast(
      saved
        ? `Removed ${product.name} from wishlist`
        : `Saved ${product.name} to wishlist`,
      'wishlist'
    );
  }, [toggleWishlist, showToast]);

  const handleMoveToCart = useCallback((product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    showToast(`Moved ${product.name} to cart`);
  }, [addToCart, removeFromWishlist, showToast]);

  const handleCheckout = useCallback(() => {
    clearCart();
    setCartOpen(false);
    showToast('Order placed successfully! Thank you for shopping with Nexora.', 'info');
  }, [clearCart, showToast]);

  const resetFilters = useCallback(() => {
    setActiveCategory('All');
    setActiveCollection(null);
    setSearchQuery('');
    setPriceTierId('all');
    setMinRating(0);
    setSortBy('popular');
  }, []);

  const handleViewAllDeals = useCallback(() => {
    setSortBy('discount');
    setActiveCategory('All');
    setActiveCollection(null);
    scrollToSection('catalogue');
  }, [scrollToSection]);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openWishlist = useCallback(() => setWishlistOpen(true), []);
  const closeWishlist = useCallback(() => setWishlistOpen(false), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);
  const closeInfoModal = useCallback(() => setInfoModalKey(null), []);
  const clearCollection = useCallback(() => setActiveCollection(null), []);
  const clearSearch = useCallback(() => setSearchQuery(''), []);

  // Filtered & sorted catalogue (uses deferred query for smooth rapid typing)
  const filteredProducts = useMemo(() => {
    const tier = PRICE_TIERS.find((t) => t.id === priceTierId) || PRICE_TIERS[0];
    const query = deferredSearchQuery.trim().toLowerCase();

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
      if (product.price < tier.min || product.price > tier.max) {
        return false;
      }
      if (product.rating < minRating) {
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
  }, [activeCategory, activeCollection, deferredSearchQuery, priceTierId, minRating, sortBy]);

  // Curated homepage sections
  const deals = useMemo(
    () => productsData.filter((p) => p.isDeal).slice(0, 5),
    []
  );
  // Order trending slider with featured/popular items first (capped at 8 to keep DOM lightweight)
  const trendingProducts = useMemo(
    () =>
      [...productsData]
        .sort(
          (a, b) => Number(b.isTrending) - Number(a.isTrending) || b.reviews - a.reviews
        )
        .slice(0, TRENDING_LIMIT),
    []
  );
  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );
  const remainingCount = Math.max(0, filteredProducts.length - visibleProducts.length);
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
        onOpenCart={openCart}
        onOpenWishlist={openWishlist}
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
          products={productsData}
        />

        {/* Section 5: Featured Deals (Dark Midnight Band) */}
        <DealBanner
          deals={deals}
          wishlistSet={wishlistSet}
          onQuickView={handleQuickView}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onViewAllDeals={handleViewAllDeals}
        />

        {/* Section 6: Filterable Product Catalogue */}
        <section
          id="catalogue"
          aria-label="Product Catalogue"
          className="mx-auto max-w-[1520px] scroll-mt-28 px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
                {activeCollection
                  ? `Collection · ${activeCollection}`
                  : activeCategory === 'All'
                    ? 'The Full Range'
                    : `Category · ${activeCategory}`}
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                {searchQuery.trim()
                  ? `Results for "${searchQuery.trim()}"`
                  : activeCollection ||
                    (activeCategory === 'All'
                      ? 'All Products'
                      : activeCategory)}
              </h2>
            </div>
          </div>

          <FilterBar
            activeCategory={activeCategory}
            activeCollection={activeCollection}
            searchQuery={searchQuery}
            priceTierId={priceTierId}
            minRating={minRating}
            sortBy={sortBy}
            resultCount={filteredProducts.length}
            onSelectCategory={handleSelectCategory}
            onClearCollection={clearCollection}
            onClearSearch={clearSearch}
            onPriceTierChange={setPriceTierId}
            onMinRatingChange={setMinRating}
            onSortChange={setSortBy}
            onResetAll={resetFilters}
          />

          {filteredProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    wishlisted={wishlistSet.has(product.id)}
                    onAddToCart={handleAddToCart}
                    onQuickView={handleQuickView}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
              {remainingCount > 0 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) => prev + INITIAL_VISIBLE_PRODUCTS)
                    }
                    className="rounded-full bg-[#0B1220] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#2563EB]"
                  >
                    Load More Products ({remainingCount} left)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredProducts.length)}
                    className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    Show All ({filteredProducts.length})
                  </button>
                </div>
              )}
            </>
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

        {/* Shop by Collection — Editorial Bento Grid */}
        <section
          id="collections"
          aria-label="Shop by Collection"
          className="mx-auto max-w-[1520px] scroll-mt-28 px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="mb-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
              Curated For You
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              Shop by Collection
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((col) => (
              <button
                key={col.name}
                type="button"
                onClick={() => handleSelectCollection(col.name)}
                className={`group relative flex h-56 flex-col justify-end overflow-hidden rounded-[24px] bg-[#0B1220] p-6 text-left text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:h-64 ${col.span}`}
              >
                <img
                  src={col.banner || col.image}
                  alt={col.name}
                  width="960"
                  height="540"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-tr ${col.gradient} transition-opacity duration-300 group-hover:opacity-90`}
                />
                <div className="relative z-10 max-w-md">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {col.name}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-slate-200 sm:text-base">
                    <span>{col.subtitle}</span>
                    <ArrowRight className="h-4.5 w-4.5 shrink-0 text-[#F59E0B] transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Trending Products — Manual Horizontal Slider (4.5 visible on desktop) */}
        <TrendingCarousel
          products={trendingProducts}
          wishlistSet={wishlistSet}
          onAddToCart={handleAddToCart}
          onQuickView={handleQuickView}
          onToggleWishlist={handleToggleWishlist}
        />

        {/* Recommended for You */}
        <section
          aria-label="Recommended for You"
          className="cv-auto mx-auto max-w-[1520px] px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-50 text-[#2563EB]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                Recommended for You
              </h2>
              <p className="text-xs text-slate-500 sm:text-sm">
                Tailored to your recently explored categories (
                {exploredCategories.join(', ')})
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {recommendedProducts.map((product) => (
              <ProductCard
                key={`rec-${product.id}`}
                product={product}
                wishlisted={wishlistSet.has(product.id)}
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
            className="mx-auto max-w-[1520px] px-4 pt-12 sm:px-6 lg:px-8"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-200/70 text-[#0B1220]">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
                  Recently Viewed
                </h2>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Pick up right where you left off
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {recentlyViewed.map((product) => (
                <ProductCard
                  key={`recent-${product.id}`}
                  product={product}
                  wishlisted={wishlistSet.has(product.id)}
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
          className="cv-auto mx-auto max-w-[1520px] px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="grid gap-5 rounded-[26px] border border-slate-200/80 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
            {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#F4F6FA] text-[#2563EB]">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#0B1220]">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-500">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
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
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onGoCategories={() => scrollToSection('categories')}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Overlays & Drawers */}
      <ProductModal
        product={quickViewProduct}
        onClose={closeQuickView}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={closeCart}
        onCheckout={handleCheckout}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        products={productsData}
        onClose={closeWishlist}
        onMoveToCart={handleMoveToCart}
        onQuickView={handleQuickView}
      />

      <InfoModal modalKey={infoModalKey} onClose={closeInfoModal} />

      <ToastHost />
    </div>
  );
}
