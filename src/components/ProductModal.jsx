import { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useScrollLock } from '../hooks/useScrollLock';
import { formatINR, getDiscountPercent } from '../utils/format';

/* ==========================================================================
   ProductModal
   Crash-safe Quick View modal using lightweight CSS keyframe animation
   (unmounts cleanly on close with zero lingering compositor layers).
   ========================================================================== */
export function ProductModal({ product, onClose, onAddToCart, onToggleWishlist }) {
  const { isWishlisted } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [added, setAdded] = useState(false);

  // Reset modal state when opening a new product
  useEffect(() => {
    setQuantity(1);
    setZoomed(false);
    setAdded(false);
  }, [product?.id]);

  // Clear "Added" feedback timer cleanly if modal closes early
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(timer);
  }, [added]);

  useScrollLock(Boolean(product));

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      {/* Dimmed Backdrop (solid opacity, no GPU blur) */}
      <div
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-[#0B1220]/65"
      />

      {/* Modal Sheet (full-width sheet on mobile, centered card on desktop) */}
      <div
        data-scroll-lock-allow
        className="animate-modal-in relative z-10 grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto overscroll-contain rounded-t-[28px] bg-white shadow-2xl sm:grid-cols-2 sm:rounded-[28px]"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          style={{ backgroundColor: '#FFFFFF', color: '#0B1220' }}
          className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full shadow-md ring-1 ring-slate-200 transition hover:bg-[#0B1220] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Zoomable Product Image */}
        <div
          onClick={() => setZoomed((prev) => !prev)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setZoomed((p) => !p)}
          aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
          className="relative aspect-square cursor-zoom-in overflow-hidden bg-[#F3F5F9] sm:aspect-auto sm:min-h-[460px]"
        >
          <img
            src={product.image}
            alt={product.name}
            width="480"
            height="480"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-300 ease-out ${
              zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
            }`}
          />
          {discount > 0 && (
            <span
              style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}
              className="pointer-events-none absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold"
            >
              {discount}% OFF
            </span>
          )}
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-slate-700 shadow-xs">
            {zoomed ? 'Click to reset zoom' : 'Click image to zoom'}
          </span>
        </div>

        {/* Right: Product Info & Actions */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="uppercase tracking-wider text-[#2563EB]">
              {product.category}
            </span>
            <span className="text-slate-300">•</span>
            <span style={{ color: '#059669' }}>{product.stock}</span>
          </div>

          <h2
            id="quick-view-title"
            className="mt-2 font-display text-2xl font-extrabold text-[#0B1220] sm:text-3xl"
          >
            {product.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-slate-500">
            {product.subtitle}
          </p>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span
              style={{ backgroundColor: '#FFFBEB', color: '#B45309' }}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-bold"
            >
              <Star
                style={{ fill: '#F59E0B', color: '#F59E0B' }}
                className="h-3.5 w-3.5"
              />
              {product.rating}
            </span>
            <span className="text-slate-500">
              {product.reviews} verified reviews
            </span>
          </div>

          {/* Price */}
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-extrabold text-[#0B1220]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-base text-slate-400 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          {/* Key Specifications */}
          <div className="mt-5 rounded-2xl bg-[#F4F6FA] p-4">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Key Specifications
            </p>
            <dl className="space-y-2 text-xs">
              {Object.entries(product.specs).map(([label, val]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-1.5 last:border-0 last:pb-0"
                >
                  <dt className="font-medium text-slate-500">{label}</dt>
                  <dd className="text-right font-semibold text-[#0B1220]">
                    {val}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quantity + CTA Row */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex h-11 items-center rounded-full border border-slate-200 bg-white px-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="grid h-8 w-8 place-items-center rounded-full text-slate-600 transition hover:bg-[#F4F6FA]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-bold text-[#0B1220]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="grid h-8 w-8 place-items-center rounded-full text-slate-600 transition hover:bg-[#F4F6FA]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              style={{
                backgroundColor: added ? '#059669' : '#2563EB',
                color: '#FFFFFF',
              }}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold shadow-sm transition hover:brightness-95"
            >
              {added ? (
                <>
                  <Check className="h-4.5 w-4.5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4.5 w-4.5" />
                  Add to Cart
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              aria-label="Toggle wishlist"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white transition hover:border-[#F59E0B] hover:bg-amber-50"
            >
              <Heart
                style={
                  isWishlisted(product.id)
                    ? { fill: '#F59E0B', color: '#F59E0B' }
                    : { color: '#475569' }
                }
                className="h-5 w-5"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
