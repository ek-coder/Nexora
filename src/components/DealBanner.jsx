import { ArrowRight, Tag } from 'lucide-react';
import { formatINR, getDiscountPercent } from '../utils/format';

/* ==========================================================================
   DealBanner
   Section 5: Featured Deals highlighting Deal of the Day, Best Value picks,
   and special catalogue savings — without fake countdown timers.
   ========================================================================== */
export function DealBanner({ deals, onQuickView, onAddToCart, onViewAllDeals }) {
  if (!deals.length) return null;

  const [spotlight, ...secondary] = deals;
  const spotlightDiscount = getDiscountPercent(
    spotlight.price,
    spotlight.originalPrice
  );

  return (
    <section
      id="featured-deals"
      aria-label="Featured Deals"
      className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
            <Tag className="h-3.5 w-3.5" />
            Demo Catalogue Offers
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
            Featured Deals
          </h2>
        </div>
        <button
          type="button"
          onClick={onViewAllDeals}
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
        >
          Sort by biggest discount
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Deal of the Day Spotlight Card */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0B1220] via-[#101C36] to-[#1E3A8A] p-7 text-white shadow-xl lg:col-span-6 lg:p-9">
          <div className="relative z-10 max-w-md">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-bold text-[#0B1220]">
                {spotlight.dealTag || 'Deal of the Day'}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
                Save {spotlightDiscount}%
              </span>
            </div>
            <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {spotlight.name}
            </h3>
            <p className="mt-2 text-sm text-slate-300">{spotlight.subtitle}</p>
            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-white">
                {formatINR(spotlight.price)}
              </span>
              <span className="text-base text-slate-400 line-through">
                {formatINR(spotlight.originalPrice)}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(spotlight)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0B1220] transition hover:bg-[#F59E0B]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onQuickView(spotlight)}
                className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
              >
                View Specs
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onQuickView(spotlight)}
            className="relative mt-6 self-end overflow-hidden rounded-2xl bg-white/95 p-3 shadow-2xl sm:mt-0 lg:absolute lg:bottom-7 lg:right-7"
            aria-label={`Quick view ${spotlight.name}`}
          >
            <img
              src={spotlight.image}
              alt={spotlight.name}
              loading="lazy"
              className="h-44 w-44 rounded-xl object-cover transition-transform duration-500 group-hover:scale-105 sm:h-52 sm:w-52"
            />
          </button>
        </div>

        {/* Secondary Best-Value Deal Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {secondary.slice(0, 4).map((product) => {
            const discount = getDiscountPercent(
              product.price,
              product.originalPrice
            );
            return (
              <div
                key={product.id}
                onClick={() => onQuickView(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onQuickView(product);
                  }
                }}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/70 bg-white p-4 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="relative h-22 w-22 shrink-0 overflow-hidden rounded-2xl bg-[#F4F6FA]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-108"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#2563EB]">
                      {discount}% OFF
                    </span>
                    <h4 className="mt-1.5 line-clamp-1 font-display text-sm font-bold text-[#0B1220]">
                      {product.name}
                    </h4>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                      {product.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-[#0B1220]">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#2563EB] group-hover:underline">
                    Shop →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
