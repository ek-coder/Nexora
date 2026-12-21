import { useEffect } from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useScrollLock } from '../hooks/useScrollLock';
import { formatINR } from '../utils/format';

/* ==========================================================================
   WishlistDrawer
   Crash-safe slide-over wishlist drawer using lightweight CSS animations.
   ========================================================================== */
export function WishlistDrawer({
  isOpen,
  products,
  onClose,
  onMoveToCart,
  onQuickView,
}) {
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
    >
      <div
        onClick={onClose}
        className="animate-fade-in fixed inset-0 bg-[#0B1220]/60"
      />

      <aside className="animate-drawer-in fixed bottom-0 right-0 top-0 z-10 flex w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Heart
              style={{ fill: '#F59E0B', color: '#F59E0B' }}
              className="h-5 w-5"
            />
            <h2 className="font-display text-lg font-extrabold text-[#0B1220]">
              Saved Wishlist ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="grid h-9 w-9 place-items-center rounded-full bg-[#F4F6FA] text-[#0B1220] transition hover:bg-slate-200"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div
          data-scroll-lock-allow
          className="flex-1 overflow-y-auto overscroll-contain px-5 py-4"
        >
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span
                style={{ backgroundColor: '#FFFBEB', color: '#F59E0B' }}
                className="mb-4 grid h-16 w-16 place-items-center rounded-full"
              >
                <Heart className="h-7 w-7" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B1220]">
                No saved items yet
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-slate-500">
                Tap the heart icon on any product to bookmark it for later.
                Saved items stay in your browser automatically.
              </p>
              <button
                type="button"
                onClick={onClose}
                style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}
                className="mt-6 rounded-full px-6 py-2.5 text-sm font-semibold transition hover:brightness-125"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {savedProducts.map((product) => (
                <li
                  key={product.id}
                  className="flex gap-3.5 rounded-2xl border border-slate-100 bg-[#F4F6FA]/55 p-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product);
                    }}
                    className="shrink-0 overflow-hidden rounded-xl bg-white"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      width="80"
                      height="80"
                      decoding="async"
                      className="h-20 w-20 object-cover transition hover:scale-105"
                    />
                  </button>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-[#0B1220]">
                          {product.name}
                        </h3>
                        <p className="text-sm font-extrabold text-[#2563EB]">
                          {formatINR(product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="rounded-lg p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}
                      className="mt-auto inline-flex h-8.5 w-fit items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition hover:brightness-125"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Move to Cart
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
