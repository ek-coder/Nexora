import { ArrowRight, Grid2X2 } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

/* ==========================================================================
   CategoryGrid
   Section 4: Dramatic full-bleed dark studio photography category cards
   with glowing color-tinted overlays, hover zoom, and live product counts.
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
      className="mx-auto max-w-[1520px] scroll-mt-28 px-4 pt-10 sm:px-6 lg:px-8"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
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
            className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#2563EB] shadow-sm ring-1 ring-slate-200/80 transition hover:bg-blue-50"
          >
            Show All Categories
          </button>
        )}
      </div>

      {/* Horizontal scroll rail on mobile, bold 5-card photographic strip on desktop */}
      <div className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 md:grid-cols-3 lg:grid-cols-6">
        {/* All Products Tile */}
        <button
          type="button"
          onClick={() => onSelectCategory('All', false)}
          style={
            activeCategory === 'All'
              ? {
                  background:
                    'linear-gradient(135deg, #2563EB 0%, #1D4ED8 55%, #0B1220 100%)',
                  color: '#FFFFFF',
                }
              : {
                  backgroundColor: '#FFFFFF',
                  color: '#0B1220',
                }
          }
          className={`group relative flex h-36 w-48 shrink-0 flex-col justify-between overflow-hidden rounded-[22px] p-4 text-left transition duration-300 sm:w-auto lg:h-40 ${
            activeCategory === 'All'
              ? 'shadow-xl ring-2 ring-[#2563EB]/40'
              : 'shadow-xs ring-1 ring-[#E2E8F0] hover:-translate-y-1 hover:shadow-xl'
          }`}
        >
          <span
            style={
              activeCategory === 'All'
                ? { backgroundColor: 'rgba(255,255,255,0.2)', color: '#FFFFFF' }
                : { backgroundColor: '#F4F6FA', color: '#2563EB' }
            }
            className="grid h-12 w-12 place-items-center rounded-2xl transition"
          >
            <Grid2X2 className="h-6 w-6" />
          </span>
          <div>
            <span className="block font-display text-xl font-extrabold">
              All Gear
            </span>
            <span
              style={{
                color: activeCategory === 'All' ? '#DBEAFE' : '#64748B',
              }}
              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold"
            >
              {countFor('All')} flagship items
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </button>

        {/* Full-Bleed Dark Studio Photographic Category Cards */}
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.name;
          return (
            <button
              key={category.name}
              type="button"
              onClick={() => onSelectCategory(category.name)}
              className={`group relative flex h-36 w-52 shrink-0 flex-col justify-end overflow-hidden rounded-[22px] bg-[#0B1220] p-4 text-left text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto lg:h-40 ${
                isActive
                  ? 'ring-3 ring-[#2563EB] ring-offset-2 ring-offset-[#F4F6FA]'
                  : 'ring-1 ring-white/10'
              }`}
            >
              <img
                src={category.image}
                alt={category.name}
                width="960"
                height="540"
                loading={category.name === 'Audio' || category.name === 'Mobiles' ? 'eager' : 'lazy'}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-112"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-tr ${category.tint} transition-opacity duration-300 group-hover:opacity-85`}
              />

              <span className="absolute right-4 top-4 rounded-full bg-[#0B1220]/75 px-2.5 py-0.5 text-[11px] font-bold text-white ring-1 ring-white/25">
                {countFor(category.name)}
              </span>

              <div className="relative z-10 flex items-end justify-between gap-2">
                <div>
                  <span className="block font-display text-xl font-extrabold tracking-tight">
                    {category.name}
                  </span>
                  <span className="text-xs font-medium text-slate-200/90">
                    {category.tagline}
                  </span>
                </div>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/25 transition group-hover:bg-[#F59E0B] group-hover:text-[#0B1220] group-hover:ring-[#F59E0B]">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
