import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Eye, Heart, Plus, Star, Truck } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import {
  FREE_DELIVERY_THRESHOLD,
  formatINR,
  getDiscountPercent,
} from '../utils/format';

/* Category-specific studio spotlight tints to make every card thumbnail pop */
const CATEGORY_BACKDROPS = {
  Mobiles: 'from-[#EFF6FF] via-[#F4F6FA] to-[#DBEAFE]',
  Laptops: 'from-[#EEF2FF] via-[#F4F6FA] to-[#E0E7FF]',
  Audio: 'from-[#F1F5F9] via-[#E8EDF5] to-[#DBEAFE]',
  Wearables: 'from-[#FFFBEB] via-[#F4F6FA] to-[#FEF3C7]',
  Accessories: 'from-[#F1F5F9] via-[#E2E8F0] to-[#DBEAFE]',
};

/* ==========================================================================
   ProductCard
   Vibrant card using explicit universal hex colors for buttons/badges so
   every mobile browser renders "Added ✓" cleanly with zero white-out bug.
   ========================================================================== */
export function ProductCard({
  product,
  onAddToCart,
  onQuickView,
  onToggleWishlist,
  eager = false,
}) {
  const { isWishlisted } = useWishlist();
  const [added, setAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isFreeDelivery = product.price >= FREE_DELIVERY_THRESHOLD;

  const highlightTag =
    product.dealTag || (product.isTrending ? 'Best Seller' : null);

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
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-xl">
      {/* Image Area with Subtle Category-Tinted Studio Spotlight */}
      <div
        className={`relative aspect-[4/3.1] overflow-hidden bg-gradient-to-br ${
          CATEGORY_BACKDROPS[product.category] || 'from-[#F1F5F9] to-[#E2E8F0]'
        }`}
      >
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="block h-full w-full p-2"
        >
          <img
            src={product.image}
            alt={product.name}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full rounded-[16px] bg-[#E8EDF5] object-cover shadow-xs transition-transform duration-500 ease-out group-hover:scale-106"
          />
        </button>

        {/* Top-Left Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 && (
            <span
              style={{ backgroundColor: '#F59E0B', color: '#0B1220' }}
              className="rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide shadow-sm"
            >
              {discount}% OFF
            </span>
          )}
          {highlightTag && (
            <span
              style={{ backgroundColor: 'rgba(11,18,32,0.9)', color: '#FFFFFF' }}
              className="rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide"
            >
              {highlightTag}
            </span>
          )}
        </div>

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
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-[#0B1220] shadow-sm ring-1 ring-slate-200/70 transition hover:scale-105 hover:bg-white md:bg-white/85 md:ring-white md:backdrop-blur-md"
        >
          <Heart
            style={
              wishlisted
                ? { fill: '#F59E0B', color: '#F59E0B' }
                : { color: '#475569' }
            }
            className="h-4.5 w-4.5 transition-colors"
          />
        </motion.button>

        {/* Floating Quick View Pill (revealed on hover on desktop) */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 translate-y-2 items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0B1220] opacity-0 shadow-md ring-1 ring-white transition-all duration-200 hover:bg-[#0B1220] hover:text-white group-hover:translate-y-0 group-hover:opacity-100 sm:flex md:backdrop-blur-md"
        >
          <Eye className="h-3.5 w-3.5" />
          Quick View
        </button>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
          <span className="uppercase tracking-wider text-[#2563EB]">
            {product.category}
          </span>
          <span
            style={{
              color: product.stock === 'In Stock' ? '#059669' : '#B45309',
            }}
            className="inline-flex items-center gap-1"
          >
            <span
              style={{
                backgroundColor:
                  product.stock === 'In Stock' ? '#10B981' : '#F59E0B',
              }}
              className="h-1.5 w-1.5 rounded-full"
            />
            {product.stock}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-1.5 text-left"
        >
          <h3 className="line-clamp-1 font-display text-[15px] font-extrabold text-[#0B1220] transition group-hover:text-[#2563EB] sm:text-[17px]">
            {product.name}
          </h3>
        </button>
        <p className="mt-0.5 line-clamp-1 text-xs text-[#64748B] sm:text-[13px]">
          {product.subtitle}
        </p>

        {/* Full 5-Star Rating Strip */}
        <div className="mt-2 flex items-center gap-1.5 text-xs">
          <div
            className="flex items-center gap-0.5"
            aria-label={`Rated ${product.rating} out of 5`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                style={
                  star <= Math.round(product.rating)
                    ? { fill: '#F59E0B', color: '#F59E0B' }
                    : { fill: '#E2E8F0', color: '#E2E8F0' }
                }
                className="h-3.5 w-3.5"
              />
            ))}
          </div>
          <span className="font-bold text-[#0B1220]">{product.rating}</span>
          <span className="text-[#94A3B8]">({product.reviews})</span>
        </div>

        {/* Price, Delivery Cue & Universal-Hex Add to Cart Button */}
        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-lg font-extrabold leading-none text-[#0B1220] sm:text-xl">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs font-medium text-[#94A3B8] line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          {isFreeDelivery && (
            <p
              style={{ color: '#059669' }}
              className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold"
            >
              <Truck className="h-3.5 w-3.5" />
              Free delivery
            </p>
          )}

          <button
            type="button"
            onClick={handleAdd}
            style={{
              backgroundColor: added ? '#059669' : '#2563EB',
              color: '#FFFFFF',
            }}
            className="mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-sm font-bold shadow-sm transition duration-200 hover:brightness-95 active:scale-[0.98]"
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
    </article>
  );
}
