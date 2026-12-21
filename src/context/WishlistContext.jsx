import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/* ==========================================================================
   Wishlist Context
   Saves favourite product IDs persistently in localStorage.
   ========================================================================== */
const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useLocalStorage('nexora_wishlist_v1', []);

  const wishlistSet = useMemo(() => new Set(wishlistIds), [wishlistIds]);

  const isWishlisted = useCallback(
    (id) => wishlistSet.has(id),
    [wishlistSet]
  );

  const toggleWishlist = useCallback(
    (id) => {
      setWishlistIds((prev) =>
        prev.includes(id)
          ? prev.filter((itemId) => itemId !== id)
          : [...prev, id]
      );
    },
    [setWishlistIds]
  );

  const removeFromWishlist = useCallback(
    (id) => {
      setWishlistIds((prev) => prev.filter((itemId) => itemId !== id));
    },
    [setWishlistIds]
  );

  const value = useMemo(
    () => ({
      wishlistIds,
      wishlistSet,
      wishlistCount: wishlistIds.length,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
    }),
    [wishlistIds, wishlistSet, isWishlisted, toggleWishlist, removeFromWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
