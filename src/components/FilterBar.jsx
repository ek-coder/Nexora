import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  RotateCcw,
  Star,
  X,
} from 'lucide-react';
import { CATEGORIES, PRICE_TIERS, RATING_OPTIONS, SORT_OPTIONS } from '../data/catalog';

/* ==========================================================================
   FilterBar
   Clean, laptop-friendly filter & sort toolbar featuring:
   - Bold category pills
   - Segmented Budget Tier selector (replaces awkward range slider)
   - Animated custom Rating & Sort dropdown popovers
   - Dismissible active filter chips with Clear All
   ========================================================================== */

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
        className={`flex h-11.5 items-center gap-2 rounded-full border bg-white px-4.5 text-sm font-semibold transition ${
          open
            ? 'border-[#2563EB] text-[#2563EB] ring-4 ring-[#2563EB]/10'
            : 'border-slate-200/90 text-[#0B1220] shadow-xs hover:border-slate-300 hover:bg-slate-50/70'
        }`}
      >
        {Icon && <Icon className="h-4 w-4 shrink-0 text-[#2563EB]" />}
        <span className="hidden text-xs font-medium text-slate-400 sm:inline">
          {label}:
        </span>
        <span className="whitespace-nowrap">{selected.label}</span>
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
            className={`absolute top-[calc(100%+0.5rem)] z-30 min-w-[225px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-2xl shadow-slate-900/14 ${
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
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-sm transition ${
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
  priceTierId,
  minRating,
  sortBy,
  resultCount,
  onSelectCategory,
  onClearCollection,
  onClearSearch,
  onPriceTierChange,
  onMinRatingChange,
  onSortChange,
  onResetAll,
}) {
  const activeTier = PRICE_TIERS.find((t) => t.id === priceTierId) || PRICE_TIERS[0];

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
  if (priceTierId !== 'all') {
    chips.push({
      id: 'price',
      label: activeTier.label,
      onRemove: () => onPriceTierChange('all'),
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
    <div className="mb-8 space-y-4">
      {/* Row 1: Category Quick Pills */}
      <div className="no-scrollbar -mx-5 flex items-center gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {['All', ...CATEGORIES.map((c) => c.name)].map((name) => {
          const isActive = activeCategory === name && !activeCollection;
          return (
            <button
              key={name}
              type="button"
              onClick={() => onSelectCategory(name, false)}
              className={`shrink-0 rounded-full px-5.5 py-2.5 text-sm font-bold transition duration-200 ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25'
                  : 'border border-slate-200/80 bg-white text-slate-700 hover:border-[#2563EB]/40 hover:text-[#2563EB]'
              }`}
            >
              {name}
            </button>
          );
        })}

        <span className="ml-auto hidden shrink-0 text-sm font-semibold text-slate-500 sm:inline">
          Showing <strong className="text-[#0B1220]">{resultCount}</strong>{' '}
          {resultCount === 1 ? 'product' : 'products'}
        </span>
      </div>

      {/* Row 2: Elevated Toolbar (Budget Segmented Control + Custom Dropdowns) */}
      <div className="flex flex-col gap-4 rounded-[26px] border border-slate-200/80 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between lg:px-5 lg:py-4">
        {/* Segmented Budget Selector */}
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-2xl bg-[#F4F6FA] p-1.5">
          {PRICE_TIERS.map((tier) => {
            const isSelected = priceTierId === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onPriceTierChange(tier.id)}
                className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition duration-200 ${
                  isSelected
                    ? 'bg-[#0B1220] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white/70 hover:text-[#0B1220]'
                }`}
              >
                {tier.label}
              </button>
            );
          })}
        </div>

        {/* Custom Rating & Sort Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0">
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
        <div className="flex flex-wrap items-center gap-2.5 pt-0.5 text-sm">
          <span className="font-semibold text-slate-400">Active filters:</span>
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={chip.onRemove}
              className="group inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-[#2563EB] ring-1 ring-[#2563EB]/20 transition hover:bg-blue-100"
            >
              <span>{chip.label}</span>
              <X className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100" />
            </button>
          ))}
          <button
            type="button"
            onClick={onResetAll}
            className="ml-1 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-[#0B1220] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
