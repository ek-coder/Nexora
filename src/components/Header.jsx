import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Grid2X2,
  Heart,
  Menu,
  Pause,
  Play,
  Search,
  ShoppingCart,
  Sparkles,
  X,
} from 'lucide-react';
import { ANNOUNCEMENTS, CATEGORIES } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { NexoraLogo } from './NexoraLogo';
import { SearchBar } from './SearchBar';

const NAV_LINKS = [
  { label: 'Mobiles', type: 'category', value: 'Mobiles' },
  { label: 'Laptops', type: 'category', value: 'Laptops' },
  { label: 'Audio', type: 'category', value: 'Audio' },
  { label: 'Wearables', type: 'category', value: 'Wearables' },
  { label: 'Deals', type: 'scroll', value: 'featured-deals', accent: true },
];

/* ==========================================================================
   Header
   Section 1 (Pausable Rotating Announcement Bar) + Section 2 (Refined
   Two-Tier Commercial Navbar inspired by JioMart & Reliance Digital).
   ========================================================================== */
export function Header({
  products,
  activeCategory,
  searchQuery,
  onSearchQueryChange,
  onSubmitSearch,
  onSelectCategory,
  onSelectProduct,
  onScrollToSection,
  onOpenCart,
  onOpenWishlist,
}) {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [tickerIdx, setTickerIdx] = useState(0);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Rotate top announcement bar smoothly unless paused
  useEffect(() => {
    if (tickerPaused) return;
    const timer = setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [tickerPaused]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentAnnouncement = ANNOUNCEMENTS[tickerIdx];

  const handleAnnouncementClick = () => {
    if (currentAnnouncement.action.type === 'category') {
      onSelectCategory(currentAnnouncement.action.value);
    } else {
      onScrollToSection(currentAnnouncement.action.target);
    }
  };

  return (
    <div className="sticky top-0 z-40">
      {/* ------------------------------------------------------------------
          Section 1: Slim Rotating Announcement Bar with Pause Toggle
          ------------------------------------------------------------------ */}
      <div className="bg-[#0B1220] text-white">
        <div className="mx-auto flex h-9 max-w-[1800px] items-center justify-center gap-3 px-4 sm:px-6 lg:px-10 xl:px-14">
          <AnimatePresence mode="wait">
            <motion.button
              key={currentAnnouncement.id}
              type="button"
              onClick={handleAnnouncementClick}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 truncate text-xs font-medium text-slate-200 transition hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
              <span className="truncate">{currentAnnouncement.text}</span>
              <span className="hidden shrink-0 font-semibold text-[#F59E0B] sm:inline">
                · {currentAnnouncement.cta}
              </span>
            </motion.button>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setTickerPaused((prev) => !prev)}
            aria-label={
              tickerPaused ? 'Resume announcements' : 'Pause announcements'
            }
            className="grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            {tickerPaused ? (
              <Play className="h-3 w-3" />
            ) : (
              <Pause className="h-3 w-3" />
            )}
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------------------
          Section 2: Two-Tier Commercial Navigation Bar
          ------------------------------------------------------------------ */}
      <header
        className={`border-b transition-all duration-200 ${
          scrolled
            ? 'border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md'
            : 'border-slate-200/60 bg-white'
        }`}
      >
        {/* Row 1: Logo · Generous Search · Wishlist & Cart */}
        <div className="mx-auto flex h-16 max-w-[1800px] items-center gap-4 px-4 sm:px-6 lg:gap-8 lg:px-10 xl:px-14">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="grid h-9.5 w-9.5 place-items-center rounded-xl text-[#0B1220] transition hover:bg-[#F4F6FA] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('All', false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group shrink-0"
              aria-label="Nexora Home"
            >
              <NexoraLogo />
            </a>
          </div>

          {/* Spacious Desktop Search */}
          <div className="hidden flex-1 md:block md:max-w-3xl">
            <SearchBar
              products={products}
              query={searchQuery}
              onQueryChange={onSearchQueryChange}
              onSelectProduct={onSelectProduct}
              onSubmitSearch={onSubmitSearch}
            />
          </div>

          {/* Utility Icons */}
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label="Toggle search bar"
              className="grid h-10 w-10 place-items-center rounded-full text-[#0B1220] transition hover:bg-[#F4F6FA] md:hidden"
            >
              {mobileSearchOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Search className="h-5 w-5" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Open wishlist (${wishlistCount} saved)`}
              className="relative grid h-10 w-10 place-items-center rounded-full text-[#0B1220] transition hover:bg-[#F4F6FA]"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-[#F59E0B] px-1 text-[10px] font-bold text-[#0B1220] shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart (${itemCount} items)`}
              className="relative flex h-10 items-center gap-2 rounded-full bg-[#0B1220] px-3.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
            >
              <ShoppingCart className="h-4.5 w-4.5" />
              <span className="hidden sm:inline">Cart</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white/20 px-1.5 text-[11px] font-bold text-white">
                {itemCount}
              </span>
            </button>
          </div>
        </div>

        {/* Row 2: Desktop Category Sub-nav with Blue "All Categories" Pill */}
        <div className="hidden border-t border-slate-100/90 lg:block">
          <div className="mx-auto flex h-12 max-w-[1800px] items-center gap-2 px-4 sm:px-6 lg:px-10 xl:px-14">
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                className="flex h-8.5 items-center gap-2 rounded-full bg-[#2563EB] px-4 text-xs font-bold text-white shadow-sm shadow-[#2563EB]/25 transition hover:bg-[#1D4ED8]"
              >
                <Grid2X2 className="h-3.5 w-3.5" />
                All Categories
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-[calc(100%+0.45rem)] w-[500px] rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xl shadow-slate-900/12"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Explore Categories
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCategory('All');
                          setMegaOpen(false);
                        }}
                        className="text-xs font-semibold text-[#2563EB] hover:underline"
                      >
                        View all products
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.name}
                          type="button"
                          onClick={() => {
                            onSelectCategory(cat.name);
                            setMegaOpen(false);
                          }}
                          className={`group flex items-center gap-3 rounded-2xl p-2.5 text-left transition ${
                            activeCategory === cat.name
                              ? 'bg-blue-50 ring-1 ring-[#2563EB]/30'
                              : 'bg-[#F4F6FA]/70 hover:bg-[#F4F6FA]'
                          }`}
                        >
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="h-11 w-11 rounded-xl bg-white object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#0B1220]">
                              {cat.name}
                            </p>
                            <p className="truncate text-[11px] text-slate-500">
                              {cat.tagline}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <nav className="ml-2 flex items-center gap-1" aria-label="Primary categories">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.type === 'category' && activeCategory === link.value;
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() =>
                      link.type === 'category'
                        ? onSelectCategory(link.value)
                        : onScrollToSection(link.value)
                    }
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-blue-50 text-[#2563EB]'
                        : link.accent
                          ? 'text-[#0B1220] hover:bg-amber-50'
                          : 'text-slate-600 hover:bg-[#F4F6FA] hover:text-[#0B1220]'
                    }`}
                  >
                    {link.accent && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                    )}
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile Expandable Search */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-visible border-t border-slate-100 bg-white px-4 pb-3 pt-2.5 md:hidden"
            >
              <SearchBar
                products={products}
                query={searchQuery}
                onQueryChange={onSearchQueryChange}
                onSelectProduct={(p) => {
                  setMobileSearchOpen(false);
                  onSelectProduct(p);
                }}
                onSubmitSearch={(q) => {
                  setMobileSearchOpen(false);
                  onSubmitSearch(q);
                }}
                autoFocus
              />
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#0B1220]/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile menu"
              className="fixed bottom-0 left-0 top-0 z-50 flex w-[82vw] max-w-xs flex-col bg-white shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <NexoraLogo />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#F4F6FA] text-[#0B1220]"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-4 py-5">
                <p className="mb-3 px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Shop by Category
                </p>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory('All');
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold ${
                      activeCategory === 'All'
                        ? 'bg-blue-50 text-[#2563EB]'
                        : 'text-[#0B1220] hover:bg-[#F4F6FA]'
                    }`}
                  >
                    All Categories
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => {
                        onSelectCategory(cat.name);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm font-semibold ${
                        activeCategory === cat.name
                          ? 'bg-blue-50 text-[#2563EB]'
                          : 'text-[#0B1220] hover:bg-[#F4F6FA]'
                      }`}
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-9 w-9 rounded-xl bg-[#F4F6FA] object-cover"
                      />
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>

                <p className="mb-3 mt-6 px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Explore
                </p>
                <div className="space-y-1">
                  {[
                    { label: 'Featured Deals', target: 'featured-deals' },
                    { label: 'Trending Now', target: 'trending' },
                    { label: 'Collections', target: 'collections' },
                  ].map((item) => (
                    <button
                      key={item.target}
                      type="button"
                      onClick={() => {
                        onScrollToSection(item.target);
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold text-slate-700 hover:bg-[#F4F6FA]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t border-slate-100 p-4 text-xs text-slate-500">
                Upgrade Your Everyday · Nexora Demo Store
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
