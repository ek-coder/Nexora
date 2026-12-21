import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, SearchX, X } from 'lucide-react';
import { formatINR } from '../utils/format';

/* ==========================================================================
   SearchBar
   Intelligent live search with product thumbnails, prices, Quick View click,
   Enter-to-filter catalogue action, and graceful empty state.
   ========================================================================== */
export function SearchBar({
  products,
  query,
  onQueryChange,
  onSelectProduct,
  onSubmitSearch,
  placeholder = 'Search products...',
  autoFocus = false,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close suggestions dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.subtitle.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      )
      .slice(0, 6);
  }, [products, query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsOpen(false);
    onSubmitSearch(query.trim());
  };

  const handleSelect = (product) => {
    setIsOpen(false);
    onSelectProduct(product);
  };

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit} role="search" aria-label="Search products">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-4 h-4.5 w-4.5 text-slate-600" />
          <input
            type="text"
            value={query}
            autoFocus={autoFocus}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              onQueryChange(e.target.value);
              setIsOpen(true);
            }}
            placeholder={placeholder}
            aria-label="Search products"
            className="h-10.5 w-full rounded-full border border-slate-300/90 bg-slate-100/95 pl-11 pr-10 text-sm font-medium text-[#0B1220] placeholder-slate-500 shadow-xs outline-none transition duration-200 hover:border-slate-400/90 hover:bg-white focus:border-[#2563EB] focus:bg-white focus:shadow-sm focus:ring-4 focus:ring-[#2563EB]/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                onQueryChange('');
                onSubmitSearch('');
              }}
              aria-label="Clear search"
              className="absolute right-2.5 rounded-full p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-[#0B1220]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </form>

      {/* Live Suggestions Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
            className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-900/15 md:bg-white/95 md:backdrop-blur-xl"
          >
            {suggestions.length > 0 ? (
              <>
                <ul className="divide-y divide-slate-100" role="listbox">
                  {suggestions.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(product)}
                        className="flex w-full items-center gap-3.5 px-3.5 py-2.5 text-left transition hover:bg-[#F4F6FA]"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-12 w-12 shrink-0 rounded-xl bg-[#F4F6FA] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#0B1220]">
                            {product.name}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {product.category} · {product.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-bold text-[#0B1220]">
                          {formatINR(product.price)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex w-full items-center justify-between bg-[#F4F6FA] px-4 py-2.5 text-xs font-semibold text-[#2563EB] transition hover:bg-blue-50"
                >
                  <span>View all results for &ldquo;{query.trim()}&rdquo;</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-8 text-center">
                <span className="mb-2.5 grid h-11 w-11 place-items-center rounded-full bg-[#F4F6FA] text-slate-400">
                  <SearchX className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-[#0B1220]">
                  No products found for &ldquo;{query.trim()}&rdquo;
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Try searching for Headphones, MacBook, Galaxy, or Watch.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
