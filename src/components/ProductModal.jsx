import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Heart, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useScrollLock } from '../hooks/useScrollLock';
import { formatINR, getDiscountPercent } from '../utils/format';

/* ==========================================================================
   ProductModal
   Section 4: Quick View modal with image zoom, full specs, quantity picker,
   wishlist toggle, Add to Cart, backdrop click & Escape key close.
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

  // Lock background page scroll reliably on laptop & mobile while modal is open
  useScrollLock(Boolean(product));

  // Close with Escape key
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 touch-none bg-[#0B1220]/60 backdrop-blur-xs"
          />

          {/* Modal Sheet (full-screen sheet on mobile, centered card on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            data-scroll-lock-allow
            className="relative z-10 grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto overscroll-contain rounded-t-[28px] bg-white shadow-2xl sm:grid-cols-2 sm:rounded-[28px]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-20 grid h-9.5 w-9.5 place-items-center rounded-full bg-white/90 text-[#0B1220] shadow-sm ring-1 ring-slate-200/80 transition hover:bg-[#0B1220] hover:text-white"
            >
              <X className="h-4.5 w-4.5" />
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
                className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                  zoomed ? 'scale-140 cursor-zoom-out' : 'scale-100 hover:scale-105'
                }`}
              />
              {getDiscountPercent(product.price, product.originalPrice) > 0 && (
                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#0B1220] px-3 py-1 text-xs font-bold text-white">
                  {getDiscountPercent(product.price, product.originalPrice)}% OFF
                </span>
              )}
              <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-slate-600 backdrop-blur-xs">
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
                <span className="text-emerald-600">{product.stock}</span>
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
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 font-bold text-[#B45309]">
                  <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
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
                    className={`h-5 w-5 ${
                      isWishlisted(product.id)
                        ? 'fill-[#F59E0B] text-[#F59E0B]'
                        : 'text-slate-600'
                    }`}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
