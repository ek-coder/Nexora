import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Eye, Heart, Plus, Star } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { formatINR, getDiscountPercent } from '../utils/format';

/* ==========================================================================
   ProductCard
   High-conversion product card with image zoom, discount badge, wishlist
   heart pulse, Quick View trigger, rating, stock badge, and "Added ✓" state.
   ========================================================================== */
export function ProductCard({ product, onAddToCart, onQuickView, onToggleWishlist }) {
  const { isWishlisted } = useWishlist();
  const [added, setAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  // Brief confirmation state on Add to Cart button
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(timer);
  }, [added]);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(product, 1);
    setAdded(true);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/75 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/8"
    >
      {/* Image Area */}
      <div className="relative aspect-square overflow-hidden bg-[#F3F5F9]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="block h-full w-full"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-107"
          />
        </button>

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#0B1220] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
            {discount}% OFF
          </span>
        )}

        {/* Wishlist Heart */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-[#0B1220] shadow-sm backdrop-blur-xs transition hover:scale-105 hover:bg-white"
        >
          <Heart
            className={`h-4.5 w-4.5 transition-colors ${
              wishlisted ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-slate-600'
            }`}
          />
        </motion.button>

        {/* Floating Quick View Pill (revealed on hover on desktop) */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 translate-y-2 items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0B1220] opacity-0 shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#0B1220] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" />
          Quick View
        </button>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
          <span className="uppercase tracking-wider text-[#2563EB]">
            {product.category}
          </span>
          <span
            className={
              product.stock === 'In Stock'
                ? 'text-emerald-600'
                : 'text-[#B45309]'
            }
          >
            {product.stock}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-1.5 text-left"
        >
          <h3 className="line-clamp-1 font-display text-base font-bold text-[#0B1220] transition group-hover:text-[#2563EB]">
            {product.name}
          </h3>
        </button>
        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
          {product.subtitle}
        </p>

        {/* Rating */}
        <div className="mt-2.5 flex items-center gap-1.5 text-xs">
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-0.5 font-bold text-[#B45309]">
            <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
            {product.rating}
          </span>
          <span className="text-slate-400">({product.reviews})</span>
        </div>

        {/* Price & Action */}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-lg font-extrabold text-[#0B1220]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-sm font-semibold transition duration-200 ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-[#0B1220] text-white hover:bg-[#2563EB]'
            }`}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
