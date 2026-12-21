import { memo, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Heart, Info, X } from 'lucide-react';

/* Lightweight module-level pub/sub so rapid toasts never re-render App */
let listener = null;

export function notifyToast(message, type = 'success') {
  listener?.({ message, type });
}

/* ==========================================================================
   ToastHost
   Isolated, pure-opacity notification banner. Updates text in-place during
   rapid clicks so zero DOM nodes are remounted and App never re-renders.
   ========================================================================== */
export const ToastHost = memo(function ToastHost() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    listener = (next) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setToast(next);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        setToast(null);
      }, 2600);
    };
    return () => {
      listener = null;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!toast) return null;

  const Icon =
    toast.type === 'wishlist'
      ? Heart
      : toast.type === 'info'
        ? Info
        : CheckCircle2;

  return (
    <div className="pointer-events-none fixed bottom-[78px] left-3 right-3 z-50 mx-auto max-w-sm md:bottom-6 md:left-6 md:right-auto md:mx-0 md:max-w-md">
      <div
        role="status"
        aria-live="polite"
        style={{ backgroundColor: '#0B1220', color: '#FFFFFF' }}
        className="animate-fade-in pointer-events-auto flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-2xl ring-1 ring-white/15"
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
          onClick={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            setToast(null);
          }}
          aria-label="Dismiss notification"
          style={{ color: '#94A3B8' }}
          className="shrink-0 rounded-lg p-1 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
});
