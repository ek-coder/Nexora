import { useEffect } from 'react';

/* ==========================================================================
   useScrollLock Hook
   Minimal, crash-safe scroll lock toggling a class on <body> only.
   Never mutates <html> overflow or position:fixed, eliminating Chromium
   compositor crashes across desktop, mobile, and embedded webviews.
   ========================================================================== */
let openOverlayCount = 0;

export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked) return;

    openOverlayCount += 1;
    if (openOverlayCount === 1) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      openOverlayCount = Math.max(0, openOverlayCount - 1);
      if (openOverlayCount === 0) {
        document.body.style.overflow = '';
      }
    };
  }, [isLocked]);
}
