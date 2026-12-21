import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';
import { ProductCard } from './ProductCard';

/* ==========================================================================
   TrendingCarousel
   Manual horizontal product rail displaying 4.5 products at once on desktop
   so shoppers can smoothly slide, swipe, or drag left/right to discover more.
   ========================================================================== */
export function TrendingCarousel({
  products,
  onAddToCart,
  onQuickView,
  onToggleWishlist,
}) {
  const railRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Sync arrow button availability with current scroll position
  const updateArrows = () => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [products.length]);

  const scrollByCards = (direction) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.65);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  // Smooth desktop mouse click-and-drag scrolling
  const handleMouseDown = (e) => {
    const el = railRef.current;
    if (!el || e.target.closest('button, a')) return;
    dragState.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
  };
  const handleMouseMove = (e) => {
    if (!dragState.current.active || !railRef.current) return;
    e.preventDefault();
    const x = e.pageX - railRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.15;
    railRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };
  const endDrag = () => {
    dragState.current.active = false;
  };

  return (
    <section
      id="trending"
      aria-label="Trending Products"
      className="mx-auto max-w-[1680px] scroll-mt-36 px-5 pt-18 sm:px-8 lg:px-10"
    >
      {/* Header + Manual Left / Right Controls */}
      <div className="mb-7 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-50 text-[#F59E0B] ring-1 ring-amber-200/70">
            <TrendingUp className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#F59E0B]">
              Hot Right Now
            </p>
            <h2 className="mt-0.5 font-display text-3xl font-extrabold text-[#0B1220] sm:text-4xl">
              Trending Products
            </h2>
          </div>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={!canPrev}
            aria-label="Slide trending products left"
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-[#0B1220] shadow-xs transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-[#0B1220]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={!canNext}
            aria-label="Slide trending products right"
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-[#0B1220] shadow-xs transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-[#0B1220]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Rail — 4.5 cards visible on desktop */}
      <div
        ref={railRef}
        onScroll={updateArrows}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className="no-scrollbar -mx-5 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 active:cursor-grabbing sm:-mx-8 sm:gap-5 sm:px-8 lg:mx-0 lg:px-0"
      >
        {products.map((product) => (
          <div
            key={`trend-${product.id}`}
            className="w-[74%] shrink-0 snap-start sm:w-[40%] md:w-[32%] lg:w-[calc((100%-5rem)/4.5)]"
          >
            <ProductCard
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              onToggleWishlist={onToggleWishlist}
            />
          </div>
        ))}
      </div>

      <p className="mt-1 text-right text-xs font-medium text-slate-400">
        Swipe or use arrows to browse more trending picks →
      </p>
    </section>
  );
}
