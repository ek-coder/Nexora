import { ArrowRight, Clock3 } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { formatINR, getDiscountPercent } from '../utils/format';

/* ==========================================================================
   DealBanner
   Section 5: Full-width dark Midnight showcase strip with vibrant electric
   blue Deal of the Day card paired with elevated white product cards.
   ========================================================================== */
export function DealBanner({
  deals,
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

  return (
    <section
      id="featured-deals"
      aria-label="Featured Deals"
      className="mt-14 scroll-mt-40 bg-[#0B1220] py-14"
    >
      <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Vibrant Blue Deal of the Day Spotlight */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#0F172A] p-7 text-white shadow-2xl lg:col-span-4 lg:p-8">
            <Clock3
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 text-white/10"
            />
            <div className="relative z-10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FCD34D]">
                Demo Offer · Featured Deals
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                Deal of the Day
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/90">
                Handpicked savings from our demo catalogue — transparent
                discounts, no fake countdown timers.
              </p>
            </div>

            <div className="relative z-10 mt-8 rounded-2xl bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
                Biggest Spotlight
              </p>
              <h3 className="mt-1.5 font-display text-xl font-extrabold text-white">
                {spotlight.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-blue-100">
                {spotlightDiscount}% off · now{' '}
                <strong className="text-white">
                  {formatINR(spotlight.price)}
                </strong>
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onAddToCart(spotlight)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#0B1220] shadow-md transition hover:bg-[#FBBF24]"
                >
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onQuickView(spotlight)}
                  className="rounded-full bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/25"
                >
                  Specs
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onViewAllDeals}
              className="relative z-10 mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-blue-100 transition hover:text-white hover:underline"
            >
              View all discounted items
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right: Elevated Crisp White Deal Product Cards */}
          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {rest.slice(0, 3).map((product) => (
              <ProductCard
                key={`deal-${product.id}`}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
