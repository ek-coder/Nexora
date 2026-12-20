import { ArrowRight, Grid2X2 } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

/* ==========================================================================
   CategoryGrid
   Section 4: Bold photographic Shop by Category showcase cards with hover
   zoom, active ring highlight, and mobile horizontal rail.
   ========================================================================== */
export function CategoryGrid({ activeCategory, onSelectCategory, products }) {
  const countFor = (name) =>
    name === 'All'
      ? products.length
      : products.filter((p) => p.category === name).length;

  return (
    <section
      id="categories"
      aria-label="Shop by Category"
      className="mx-auto max-w-[1600px] scroll-mt-32 px-5 pt-14 sm:px-8 lg:px-12"
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
            Browse Essentials
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#0B1220] sm:text-4xl">
            Shop by Category
          </h2>
        </div>

        {activeCategory !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCategory('All', false)}
            className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#2563EB] shadow-sm ring-1 ring-slate-200/80 transition hover:bg-blue-50"
          >
            Show All Categories
          </button>
        )}
      </div>

      {/* Horizontal scroll on mobile, generous bold showcase cards on desktop */}
      <div className="no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-5">
        {/* All Products Tile */}
        <button
          type="button"
          onClick={() => onSelectCategory('All', false)}
          className={`group flex w-44 shrink-0 items-center gap-4 rounded-[26px] border p-4 text-left transition duration-200 sm:w-auto lg:flex-col lg:items-start lg:justify-between lg:p-5 ${
            activeCategory === 'All'
              ? 'border-[#2563EB] bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-lg shadow-[#2563EB]/25'
              : 'border-slate-200/80 bg-white text-[#0B1220] shadow-xs hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg'
          }`}
        >
          <span
            className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition lg:h-16 lg:w-16 ${
              activeCategory === 'All'
                ? 'bg-white/20 text-white'
                : 'bg-[#F4F6FA] text-[#2563EB] group-hover:bg-blue-50'
            }`}
          >
            <Grid2X2 className="h-7 w-7" />
          </span>
          <div className="min-w-0 lg:mt-4">
            <span className="block font-display text-lg font-extrabold">
              All Gear
            </span>
            <span
              className={`mt-0.5 inline-flex items-center gap-1 text-xs font-medium ${
                activeCategory === 'All' ? 'text-blue-100' : 'text-slate-500'
              }`}
            >
              {countFor('All')} products
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </button>

        {/* Individual Category Cards */}
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.name;
          return (
            <button
              key={category.name}
              type="button"
              onClick={() => onSelectCategory(category.name)}
              className={`group flex w-48 shrink-0 items-center gap-4 rounded-[26px] border bg-white p-3.5 text-left transition duration-200 sm:w-auto lg:flex-col lg:items-stretch lg:p-4 ${
                isActive
                  ? 'border-[#2563EB] shadow-lg shadow-[#2563EB]/15 ring-2 ring-[#2563EB]/20'
                  : 'border-slate-200/80 shadow-xs hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/8'
              }`}
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#F3F5F9] lg:aspect-[16/10] lg:h-auto lg:w-full">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                />
              </div>
              <div className="flex min-w-0 items-end justify-between gap-2 lg:mt-3.5">
                <div className="min-w-0">
                  <span
                    className={`block truncate font-display text-lg font-extrabold ${
                      isActive ? 'text-[#2563EB]' : 'text-[#0B1220]'
                    }`}
                  >
                    {category.name}
                  </span>
                  <span className="block truncate text-xs font-medium text-slate-500">
                    {category.tagline} · {countFor(category.name)}
                  </span>
                </div>
                <ArrowRight
                  className={`hidden h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 lg:block ${
                    isActive ? 'text-[#2563EB]' : 'text-slate-400'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
