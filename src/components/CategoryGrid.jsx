import { Grid2X2 } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

/* ==========================================================================
   CategoryGrid
   Section 4: Shop by Category with rounded photography tiles, hover zoom,
   active highlight, mobile horizontal rail, and Clear All option.
   ========================================================================== */
export function CategoryGrid({ activeCategory, onSelectCategory }) {
  return (
    <section
      id="categories"
      aria-label="Shop by Category"
      className="mx-auto max-w-[1800px] scroll-mt-40 px-4 pt-12 sm:px-6 lg:px-10 xl:px-14"
    >
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Browse Essentials
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl">
            Shop by Category
          </h2>
        </div>

        {activeCategory !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCategory('All', false)}
            className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#2563EB] shadow-sm ring-1 ring-slate-200/80 transition hover:bg-blue-50"
          >
            Clear filter
          </button>
        )}
      </div>

      {/* Horizontally scrollable rail on mobile, clean grid on desktop */}
      <div className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-4 sm:overflow-visible sm:px-0">
        {/* All Categories Tile */}
        <button
          type="button"
          onClick={() => onSelectCategory('All', false)}
          className={`group flex w-28 shrink-0 flex-col items-center rounded-3xl border bg-white p-3.5 text-center transition duration-200 sm:w-auto ${
            activeCategory === 'All'
              ? 'border-[#2563EB] shadow-md shadow-[#2563EB]/12 ring-2 ring-[#2563EB]/15'
              : 'border-slate-200/70 shadow-xs hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md'
          }`}
        >
          <span
            className={`grid h-16 w-16 place-items-center rounded-2xl transition-colors sm:h-20 sm:w-20 lg:h-24 lg:w-24 ${
              activeCategory === 'All'
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#F4F6FA] text-[#0B1220] group-hover:bg-blue-50 group-hover:text-[#2563EB]'
            }`}
          >
            <Grid2X2 className="h-7 w-7" />
          </span>
          <span className="mt-3 text-sm font-bold text-[#0B1220]">All</span>
          <span className="text-[11px] text-slate-500">Everything</span>
        </button>

        {/* Individual Category Tiles */}
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.name;
          return (
            <button
              key={category.name}
              type="button"
              onClick={() => onSelectCategory(category.name)}
              className={`group flex w-28 shrink-0 flex-col items-center rounded-3xl border bg-white p-3.5 text-center transition duration-200 sm:w-auto ${
                isActive
                  ? 'border-[#2563EB] shadow-md shadow-[#2563EB]/12 ring-2 ring-[#2563EB]/15'
                  : 'border-slate-200/70 shadow-xs hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md'
              }`}
            >
              <div className="h-16 w-16 overflow-hidden rounded-2xl bg-[#F4F6FA] sm:h-20 sm:w-20 lg:h-24 lg:w-24">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span
                className={`mt-3 text-sm font-bold ${
                  isActive ? 'text-[#2563EB]' : 'text-[#0B1220]'
                }`}
              >
                {category.name}
              </span>
              <span className="text-[11px] text-slate-500">
                {category.tagline}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
