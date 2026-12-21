import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Heart, Info, X } from 'lucide-react';

/* ==========================================================================
   Toast Notification
   Slim slide-in feedback banner for cart, wishlist, and order actions.
   ========================================================================== */
export function Toast({ toast, onClose }) {
  const Icon =
    toast?.type === 'wishlist'
      ? Heart
      : toast?.type === 'info'
        ? Info
        : CheckCircle2;

  return (
    <div className="pointer-events-none fixed bottom-[76px] left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 md:bottom-6 md:left-6 md:translate-x-0">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-[#0B1220] px-4 py-3 text-sm font-medium text-white shadow-xl ring-1 ring-white/10"
          >
            <Icon
              className={`h-4.5 w-4.5 shrink-0 ${
                toast.type === 'wishlist'
                  ? 'fill-[#F59E0B] text-[#F59E0B]'
                  : 'text-[#60A5FA]'
              }`}
            />
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
