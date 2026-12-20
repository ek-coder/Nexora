/* ==========================================================================
   Formatting & Pricing Helpers
   ========================================================================== */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** Format a numeric amount as Indian Rupees (e.g. ₹24,990). */
export function formatINR(amount) {
  return inrFormatter.format(amount);
}

/** Calculate rounded percentage discount between MRP and selling price. */
export function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/** Free delivery threshold (in INR) shown in announcement bar and cart drawer. */
export const FREE_DELIVERY_THRESHOLD = 999;
