import { memo } from 'react';
import { ArrowRight, Check, Sparkles, Tag } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { formatINR, getDiscountPercent } from '../utils/format';

/* ==========================================================================
   DealBanner
   Section 5: Full-width dark Midnight showcase with a grand horizontal Deal
   of the Day spotlight banner sitting above 4 secondary deal cards.
   Uses lightweight CSS radial gradients instead of GPU-heavy blur-3xl layers.
   ========================================================================== */
export const DealBanner = memo(function DealBanner({
  deals,
  wishlistSet,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  onViewAllDeals,
}) {
  if (!deals.length) return null;

  const [spotlight, ...rest] = deals;
  const spotlightDiscount = getDiscountPercent(
    spotlight.price,
    spotlight.originalPrice
  );
  const savingsAmount = spotlight.originalPrice - spotlight.price;

  return (
    <section
      id="featured-deals"
      aria-label="Featured Deals"
      className="relative mt-12 scroll-mt-28 overflow-hidden bg-[#0B1220] py-12 lg:py-14"
      style={{
        backgroundImage:
          'radial-gradient(circle at 8% 12%, rgba(37,99,235,0.22) 0%, transparent 42%), radial-gradient(circle at 92% 90%, rgba(245,158,11,0.12) 0%, transparent 38%)',
      }}
    >
      <div className="relative mx-auto max-w-[1520px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F59E0B]">
              <Tag className="h-3.5 w-3.5" />
              Featured Deals
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
              Deal of the Day
            </h2>
          </div>
          <button
            type="button"
            onClick={onViewAllDeals}
            className="group inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-bold text-white ring-1 ring-white/20 transition hover:bg-white hover:text-[#0B1220]"
          >
            View all discounted items
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Grand Horizontal Deal of the Day Spotlight Card */}
        <div
          style={{
            background:
              'linear-gradient(135deg, #2563EB 0%, #1D4ED8 55%, #0F172A 100%)',
            color: '#FFFFFF',
          }}
          className="group grid items-center gap-6 overflow-hidden rounded-[26px] p-6 shadow-2xl ring-1 ring-white/15 sm:p-8 lg:grid-cols-12 lg:p-9"
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0B1220]">
                <Sparkles className="h-3.5 w-3.5" />
                {spotlight.dealTag || 'Deal of the Day'}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white ring-1 ring-white/25">
                Save {formatINR(savingsAmount)} ({spotlightDiscount}% OFF)
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {spotlight.name}
            </h3>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-blue-100/95 sm:text-base">
              {spotlight.description}
            </p>

            {/* Quick Spec Highlights */}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-blue-100 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#FCD34D]" />
                {spotlight.subtitle}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#FCD34D]" />
                Free delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#FCD34D]" />
                ★ {spotlight.rating} ({spotlight.reviews} reviews)
              </span>
            </div>

            {/* Price & Big CTAs */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                {formatINR(spotlight.price)}
              </span>
              <span className="text-lg text-blue-200/80 line-through">
                {formatINR(spotlight.originalPrice)}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(spotlight)}
                className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3 text-sm font-extrabold text-[#0B1220] shadow-lg transition hover:bg-[#FBBF24]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onQuickView(spotlight)}
                className="rounded-full bg-white/18 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/25 transition hover:bg-white/25"
              >
                View Full Specs
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onQuickView(spotlight)}
              aria-label={`Quick view ${spotlight.name}`}
              className="overflow-hidden rounded-[22px] bg-white p-3.5 shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
            >
              <img
                src={spotlight.image}
                alt={spotlight.name}
                width="480"
                height="480"
                loading="lazy"
                decoding="async"
                className="h-52 w-52 rounded-2xl object-cover sm:h-60 sm:w-60 lg:h-64 lg:w-64"
              />
            </button>
          </div>
        </div>

        {/* 4 Full-Size Secondary Deal Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
          {rest.slice(0, 4).map((product) => (
            <ProductCard
              key={`deal-${product.id}`}
              product={product}
              wishlisted={wishlistSet.has(product.id)}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
