import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';
import { ProductCard } from './ProductCard';

/* ==========================================================================
   TrendingCarousel
   Lightweight horizontal slider showing 4.5 products on desktop and smooth
   native momentum swiping on mobile with rAF-throttled scroll checks.
   ========================================================================== */
export const TrendingCarousel = memo(function TrendingCarousel({
  products,
  wishlistSet,
  onAddToCart,
  onQuickView,
  onToggleWishlist,
}) {
  const railRef = useRef(null);
  const rafRef = useRef(0);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  const handleScroll = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      updateArrows();
    });
  }, [updateArrows]);

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows, { passive: true });
    return () => {
      window.removeEventListener('resize', updateArrows);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [products.length, updateArrows]);

  const scrollByCards = (direction) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.65);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  // Smooth desktop mouse click-and-drag scrolling (touch uses native momentum)
  const handleMouseDown = (e) => {
    if (e.button !== 0 || e.target.closest('button, a')) return;
    const el = railRef.current;
    if (!el) return;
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
    const walk = (x - dragState.current.startX) * 1.1;
    railRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };
  const endDrag = () => {
    dragState.current.active = false;
  };

  return (
    <section
      id="trending"
      aria-label="Trending Products"
      className="cv-auto mx-auto max-w-[1520px] scroll-mt-28 px-4 pt-12 sm:px-6 lg:px-8"
    >
      {/* Header + Left / Right Controls (visible on both mobile and desktop) */}
      <div className="mb-5 flex items-end justify-between gap-3 sm:mb-7">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#FFFBEB] text-[#F59E0B] ring-1 ring-[#FDE68A] sm:h-12 sm:w-12">
            <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" />
          </span>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F59E0B]">
              Hot Right Now
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
              Trending Products
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={!canPrev}
            aria-label="Slide trending products left"
            className="grid h-9 w-9 place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#0B1220] shadow-xs transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={!canNext}
            aria-label="Slide trending products right"
            className="grid h-9 w-9 place-items-center rounded-full border border-[#E2E8F0] bg-white text-[#0B1220] shadow-xs transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>

      {/* Smooth Touch-Momentum Horizontal Rail (4.5 visible on desktop) */}
      <div
        ref={railRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className="no-scrollbar -mx-4 flex cursor-grab snap-x snap-proximity gap-3.5 overflow-x-auto overscroll-x-contain px-4 pb-3 active:cursor-grabbing sm:-mx-6 sm:gap-4 sm:px-6 lg:mx-0 lg:px-0"
      >
        {products.map((product) => (
          <div
            key={`trend-${product.id}`}
            className="w-[72%] shrink-0 snap-start sm:w-[40%] md:w-[31%] lg:w-[calc((100%-4rem)/4.5)]"
          >
            <ProductCard
              product={product}
              wishlisted={wishlistSet.has(product.id)}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              onToggleWishlist={onToggleWishlist}
            />
          </div>
        ))}
      </div>

      <p className="mt-1 text-right text-xs font-medium text-[#64748B]">
        Swipe or use arrows to browse more trending picks →
      </p>
    </section>
  );
});
