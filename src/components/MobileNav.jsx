import { Grid2X2, Heart, Home, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

/* ==========================================================================
   MobileNav
   Section 9: App-like fixed bottom navigation bar for small viewports.
   ========================================================================== */
export function MobileNav({
  onGoHome,
  onGoCategories,
  onOpenWishlist,
  onOpenCart,
}) {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  const items = [
    { key: 'home', label: 'Home', icon: Home, action: onGoHome },
    {
      key: 'categories',
      label: 'Categories',
      icon: Grid2X2,
      action: onGoCategories,
    },
    {
      key: 'wishlist',
      label: 'Wishlist',
      icon: Heart,
      badge: wishlistCount,
      badgeColor: 'bg-[#F59E0B] text-[#0B1220]',
      action: onOpenWishlist,
    },
    {
      key: 'cart',
      label: 'Cart',
      icon: ShoppingBag,
      badge: itemCount,
      badgeColor: 'bg-[#2563EB] text-white',
      action: onOpenCart,
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/70 bg-white/80 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(11,18,32,0.06)] backdrop-blur-xl backdrop-saturate-150 md:hidden"
    >
      <div className="grid h-16 grid-cols-4">
        {items.map(({ key, label, icon: Icon, badge, badgeColor, action }) => (
          <button
            key={key}
            type="button"
            onClick={action}
            className="relative flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-slate-600 transition active:scale-95 hover:text-[#2563EB]"
          >
            <span className="relative">
              <Icon className="h-5 w-5" />
              {badge > 0 && (
                <span
                  className={`absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-bold ${badgeColor}`}
                >
                  {badge}
                </span>
              )}
            </span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
