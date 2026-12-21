import { useEffect } from 'react';

/* ==========================================================================
   useScrollLock Hook
   Ultra-light, crash-safe scroll lock using standard overflow:hidden only.
   Avoids position:fixed and non-passive global touchmove listeners that can
   crash or stall mobile Chromium compositors after repeated modal toggles.
   ========================================================================== */
export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevPaddingRight = body.style.paddingRight;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevPaddingRight;
    };
  }, [isLocked]);
}
