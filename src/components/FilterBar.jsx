import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  RotateCcw,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { CATEGORIES, RATING_OPTIONS, SORT_OPTIONS } from '../data/catalog';
import { formatINR } from '../utils/format';

/* ==========================================================================
   FilterBar
   Redesigned commercial filter & sort toolbar with:
   - Scrollable blue active category pills
   - Custom styled Sort dropdown popover (no clunky native <select>)
   - Custom interactive Price Range slider with blue progress fill
   - Custom Rating filter popover
   - Clear active filter chips row
   ========================================================================== */

/** Reusable animated custom dropdown replacing native <select> */
function CustomSelect({ label, icon: Icon, value, options, onChange, align = 'left' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const selected = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex h-10.5 items-center gap-2 rounded-full border bg-white px-4 text-sm font-semibold transition ${
          open
            ? 'border-[#2563EB] text-[#2563EB] ring-4 ring-[#2563EB]/10'
            : 'border-slate-200/90 text-[#0B1220] shadow-xs hover:border-slate-300 hover:bg-slate-50/70'
        }`}
      >
        {Icon && <Icon className="h-4 w-4 shrink-0 text-[#2563EB]" />}
        <span className="hidden text-xs font-medium text-slate-400 sm:inline">
          {label}:
        </span>
        <span className="whitespace-nowrap text-xs sm:text-sm">
          {selected.label}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#2563EB]' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className={`absolute top-[calc(100%+0.5rem)] z-30 min-w-[210px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl shadow-slate-900/12 ${
              align === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                      isSelected
                        ? 'bg-blue-50 font-bold text-[#2563EB]'
                        : 'font-medium text-[#0B1220] hover:bg-[#F4F6FA]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-[#2563EB]" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FilterBar({
  activeCategory,
  activeCollection,
  searchQuery,
  maxPrice,
  priceLimit,
  minRating,
  sortBy,
  resultCount,
  onSelectCategory,
  onClearCollection,
  onClearSearch,
  onMaxPriceChange,
  onMinRatingChange,
  onSortChange,
  onResetAll,
}) {
  const MIN_PRICE = 25000;
  const pricePercent = ((maxPrice - MIN_PRICE) / (priceLimit - MIN_PRICE)) * 100;

  // Build active filter chips so users always see & dismiss applied filters easily
  const chips = [];
  if (activeCategory !== 'All') {
    chips.push({
      id: 'cat',
      label: activeCategory,
      onRemove: () => onSelectCategory('All', false),
    });
  }
  if (activeCollection) {
    chips.push({
      id: 'col',
      label: activeCollection,
      onRemove: onClearCollection,
    });
  }
  if (searchQuery.trim()) {
    chips.push({
      id: 'q',
      label: `"${searchQuery.trim()}"`,
      onRemove: onClearSearch,
    });
  }
  if (maxPrice < priceLimit) {
    chips.push({
      id: 'price',
      label: `Under ${formatINR(maxPrice)}`,
      onRemove: () => onMaxPriceChange(priceLimit),
    });
  }
  if (minRating > 0) {
    chips.push({
      id: 'rating',
      label: `${minRating}+ ★`,
      onRemove: () => onMinRatingChange(0),
    });
  }

  return (
    <div className="mb-7 space-y-4">
      {/* Row 1: Category Quick Pills */}
      <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {['All', ...CATEGORIES.map((c) => c.name)].map((name) => {
          const isActive = activeCategory === name && !activeCollection;
          return (
            <button
              key={name}
              type="button"
              onClick={() => onSelectCategory(name, false)}
              className={`shrink-0 rounded-full px-4.5 py-2 text-sm font-semibold transition duration-200 ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25'
                  : 'border border-slate-200/80 bg-white text-slate-700 hover:border-[#2563EB]/40 hover:text-[#2563EB]'
              }`}
            >
              {name}
            </button>
          );
        })}

        <span className="ml-auto hidden shrink-0 text-xs font-semibold text-slate-500 sm:inline">
          {resultCount} {resultCount === 1 ? 'product' : 'products'}
        </span>
      </div>

      {/* Row 2: Unified Surface Toolbar (Price Slider + Custom Sort + Rating) */}
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between lg:px-5 lg:py-3.5">
        {/* Price Range Slider */}
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex items-center justify-between gap-2 sm:justify-start">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#2563EB]" />
              Price up to
            </span>
            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-extrabold text-[#2563EB] sm:hidden">
              {maxPrice >= priceLimit ? 'Any' : formatINR(maxPrice)}
            </span>
          </div>

          <div className="relative flex flex-1 items-center sm:max-w-md lg:max-w-lg">
            <input
              type="range"
              aria-label="Maximum price filter"
              min={MIN_PRICE}
              max={priceLimit}
              step={5000}
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #2563EB 0%, #2563EB ${pricePercent}%, #E2E8F0 ${pricePercent}%, #E2E8F0 100%)`,
              }}
              className="nexora-slider w-full"
            />
          </div>

          <span className="hidden min-w-[92px] rounded-full bg-blue-50 px-3 py-1 text-center text-xs font-extrabold text-[#2563EB] sm:inline-block">
            {maxPrice >= priceLimit ? 'Any Price' : formatINR(maxPrice)}
          </span>
        </div>

        {/* Custom Dropdowns: Rating & Sort */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0">
          <CustomSelect
            label="Rating"
            icon={Star}
            value={minRating}
            options={RATING_OPTIONS}
            onChange={onMinRatingChange}
          />
          <CustomSelect
            label="Sort"
            value={sortBy}
            options={SORT_OPTIONS}
            onChange={onSortChange}
            align="right"
          />
        </div>
      </div>

      {/* Row 3: Active Filter Chips */}
      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs">
          <span className="font-semibold text-slate-400">Active filters:</span>
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.onRemove}
              className="group inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 font-semibold text-[#2563EB] ring-1 ring-[#2563EB]/20 transition hover:bg-blue-100"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3 opacity-70 group-hover:opacity-100" />
            </button>
          ))}
          <button
            type="button"
            onClick={onResetAll}
            className="ml-1 inline-flex items-center gap-1 font-bold text-slate-500 transition hover:text-[#0B1220] hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
