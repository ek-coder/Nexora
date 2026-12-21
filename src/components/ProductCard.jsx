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
  Mobiles: 'from-[#EFF6FF] via-[#F4F6FA] to-[#DBEAFE]/70',
  Laptops: 'from-[#EEF2FF] via-[#F4F6FA] to-[#E0E7FF]/70',
  Audio: 'from-[#F1F5F9] via-[#E8EDF5] to-[#DBEAFE]/65',
  Wearables: 'from-[#FFFBEB] via-[#F4F6FA] to-[#FEF3C7]/75',
  Accessories: 'from-[#F1F5F9] via-[#E2E8F0]/70 to-[#DBEAFE]/55',
};

/* ==========================================================================
   ProductCard
   Vibrant, high-conversion card with rich studio-lit thumbnail backdrop,
   amber discount pill, curated label, 5-star strip, and Primary Blue CTA.
   ========================================================================== */
export function ProductCard({
  product,
  onAddToCart,
  onQuickView,
  onToggleWishlist,
}) {
  const { isWishlisted } = useWishlist();
  const [added, setAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isFreeDelivery = product.price >= FREE_DELIVERY_THRESHOLD;

  // Derive a single smart highlight badge (never duplicates discount text)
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
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26 }}
      className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-slate-200/75 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-slate-300/90 hover:shadow-xl hover:shadow-slate-900/8"
    >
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
            loading="lazy"
            className="h-full w-full rounded-[18px] object-cover shadow-xs transition-transform duration-500 ease-out group-hover:scale-106"
          />
        </button>

        {/* Top-Left Badges: Amber Discount + Optional Curated Label */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 && (
            <span className="rounded-full bg-[#F59E0B] px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-[#0B1220] shadow-sm">
              {discount}% OFF
            </span>
          )}
          {highlightTag && (
            <span className="rounded-full bg-[#0B1220]/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white backdrop-blur-xs">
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
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/75 text-[#0B1220] shadow-sm ring-1 ring-white/80 backdrop-blur-md transition hover:scale-105 hover:bg-white"
        >
          <Heart
            className={`h-4.5 w-4.5 transition-colors ${
              wishlisted ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-slate-600'
            }`}
          />
        </motion.button>

        {/* Floating Quick View Pill (revealed on hover) */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 translate-y-2 items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0B1220] opacity-0 shadow-md ring-1 ring-white/70 backdrop-blur-md transition-all duration-200 hover:bg-[#0B1220] hover:text-white hover:ring-[#0B1220] group-hover:translate-y-0 group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" />
          Quick View
        </button>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
          <span className="uppercase tracking-wider text-[#2563EB]">
            {product.category}
          </span>
          <span
            className={`inline-flex items-center gap-1 ${
              product.stock === 'In Stock'
                ? 'text-emerald-600'
                : 'text-[#B45309]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                product.stock === 'In Stock' ? 'bg-emerald-500' : 'bg-[#F59E0B]'
              }`}
            />
            {product.stock}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-1.5 text-left"
        >
          <h3 className="line-clamp-1 font-display text-[17px] font-extrabold text-[#0B1220] transition group-hover:text-[#2563EB]">
            {product.name}
          </h3>
        </button>
        <p className="mt-0.5 line-clamp-1 text-[13px] text-slate-500">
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
                className={`h-3.5 w-3.5 ${
                  star <= Math.round(product.rating)
                    ? 'fill-[#F59E0B] text-[#F59E0B]'
                    : 'fill-slate-200 text-slate-200'
                }`}
              />
            ))}
          </div>
          <span className="font-bold text-[#0B1220]">{product.rating}</span>
          <span className="text-slate-400">({product.reviews})</span>
        </div>

        {/* Price, Delivery Cue & Vibrant Primary Blue CTA */}
        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-xl font-extrabold leading-none text-[#0B1220]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs font-medium text-slate-400 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          {isFreeDelivery && (
            <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
              <Truck className="h-3.5 w-3.5" />
              Free delivery
            </p>
          )}

          <button
            type="button"
            onClick={handleAdd}
            className={`mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-sm font-bold text-white shadow-sm transition duration-200 active:scale-[0.98] ${
              added
                ? 'bg-emerald-600 shadow-emerald-600/20'
                : 'bg-[#2563EB] shadow-[#2563EB]/25 hover:bg-[#1D4ED8]'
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
