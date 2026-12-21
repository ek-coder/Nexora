import { useEffect } from 'react';

/* ==========================================================================
   useScrollLock Hook
   Crash-safe, debounce-batched scroll lock for rapid open/close interactions.
   Avoids thrashing <body> overflow on rapid modal/drawer toggles and never
   mutates <html> overflow or position:fixed.
   ========================================================================== */
let openOverlayCount = 0;
let unlockTimer = null;

export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked) return;

    if (unlockTimer !== null) {
      clearTimeout(unlockTimer);
      unlockTimer = null;
    }

    openOverlayCount += 1;
    if (openOverlayCount === 1 && document.body.style.overflow !== 'hidden') {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      openOverlayCount = Math.max(0, openOverlayCount - 1);
      if (openOverlayCount === 0) {
        // Delay unlock slightly so rapid close->reopen never thrashes root scroll container
        unlockTimer = setTimeout(() => {
          unlockTimer = null;
          if (openOverlayCount === 0) {
            document.body.style.overflow = '';
          }
        }, 120);
      }
    };
  }, [isLocked]);
}
