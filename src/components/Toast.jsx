import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Heart, Info, X } from 'lucide-react';

/* ==========================================================================
   Toast Notification
   Viewport-safe feedback banner using explicit left/right insets (never
   overflows mobile edges even with long product names or order messages).
   ========================================================================== */
export function Toast({ toast, onClose }) {
  const Icon =
    toast?.type === 'wishlist'
      ? Heart
      : toast?.type === 'info'
        ? Info
        : CheckCircle2;

  return (
    <div className="pointer-events-none fixed bottom-[78px] left-3 right-3 z-50 mx-auto max-w-sm md:bottom-6 md:left-6 md:right-auto md:mx-0 md:max-w-md">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}
            className="pointer-events-auto flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-2xl ring-1 ring-white/15"
          >
            <Icon
              style={
                toast.type === 'wishlist'
                  ? { fill: '#F59E0B', color: '#F59E0B' }
                  : { color: '#60A5FA' }
              }
              className="h-4.5 w-4.5 shrink-0"
            />
            <span className="min-w-0 flex-1 break-words leading-snug">
              {toast.message}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              style={{ color: '#94A3B8' }}
              className="shrink-0 rounded-lg p-1 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
