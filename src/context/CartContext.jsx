import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

/* ==========================================================================
   Cart Context
   Manages cart items, deduplication, quantities, totals, and localStorage.
   ========================================================================== */
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('nexora_cart_v1', []);

  // Add product or increment quantity without creating duplicate entries
  const addToCart = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          subtitle: product.subtitle,
          category: product.category,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.image,
          quantity,
        },
      ];
    });
  }, [setItems]);

  // Update item quantity; removes item when quantity drops to 0 or below
  const updateQuantity = useCallback((id, quantity) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }, [setItems]);

  const removeFromCart = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, [setItems]);

  const clearCart = useCallback(() => setItems([]), [setItems]);

  // Derived totals memoized for performance
  const summary = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const mrpTotal = items.reduce(
      (sum, item) => sum + item.originalPrice * item.quantity,
      0
    );
    return {
      itemCount,
      subtotal,
      totalSavings: Math.max(0, mrpTotal - subtotal),
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      ...summary,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [items, summary, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
