import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FREE_DELIVERY_THRESHOLD, formatINR } from '../utils/format';

/* ==========================================================================
   CartDrawer
   Section 3: Slide-over shopping cart with quantity controls, item removal,
   savings summary, free delivery progress bar, Clear Cart & checkout CTA.
   ========================================================================== */
export function CartDrawer({ isOpen, onClose, onCheckout }) {
  const {
    items,
    itemCount,
    subtotal,
    totalSavings,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  // Close with Escape key & prevent background scroll
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B1220]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 right-0 top-0 z-10 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#2563EB]" />
                <h2 className="font-display text-lg font-extrabold text-[#0B1220]">
                  Your Cart ({itemCount})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="rounded-full px-3 py-1 text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                  >
                    Clear Cart
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close cart"
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#F4F6FA] text-[#0B1220] transition hover:bg-slate-200"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Free Delivery Progress Bar */}
            {items.length > 0 && (
              <div className="border-b border-slate-100 bg-[#F4F6FA]/70 px-5 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1220]">
                  <Truck className="h-4 w-4 text-[#2563EB]" />
                  {remaining === 0 ? (
                    <span className="text-emerald-700">
                      Unlocked FREE delivery on this order!
                    </span>
                  ) : (
                    <span>
                      Add <strong>{formatINR(remaining)}</strong> more for FREE
                      delivery
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    style={{
                      width: `${progress}%`,
                      backgroundColor: remaining === 0 ? '#10B981' : '#2563EB',
                    }}
                    className="h-full rounded-full transition-all duration-300"
                  />
                </div>
              </div>
            )}

            {/* Cart Item List */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-[#F4F6FA] text-slate-400">
                    <ShoppingBag className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B1220]">
                    Your cart is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-slate-500">
                    Explore flagship mobiles, audio, laptops, and everyday
                    essentials to add items here.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-3.5 rounded-2xl border border-slate-100 bg-[#F4F6FA]/55 p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl bg-white object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-bold text-[#0B1220]">
                              {item.name}
                            </h3>
                            <p className="truncate text-xs text-slate-500">
                              {formatINR(item.price)} each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="rounded-lg p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-full border border-slate-200 bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="grid h-7 w-7 place-items-center rounded-full text-slate-600 hover:bg-[#F4F6FA]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold text-[#0B1220]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="grid h-7 w-7 place-items-center rounded-full text-slate-600 hover:bg-[#F4F6FA]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-extrabold text-[#0B1220]">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="border-t border-slate-200/80 bg-white p-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#0B1220]">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  {totalSavings > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Total Savings</span>
                      <span className="font-bold">
                        −{formatINR(totalSavings)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery</span>
                    <span className="font-semibold text-emerald-600">
                      {remaining === 0 ? 'FREE' : formatINR(99)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between border-t border-dashed border-slate-200 pt-3">
                  <span className="text-sm font-bold text-[#0B1220]">
                    Total Payable
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#0B1220]">
                    {formatINR(subtotal + (remaining === 0 ? 0 : 99))}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onCheckout}
                  className="mt-4 h-12 w-full rounded-full bg-[#2563EB] text-sm font-bold text-white shadow-lg shadow-[#2563EB]/25 transition hover:bg-[#1D4ED8]"
                >
                  Place Order
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 h-10 w-full rounded-full text-sm font-semibold text-slate-600 transition hover:bg-[#F4F6FA]"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
