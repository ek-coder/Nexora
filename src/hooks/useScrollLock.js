import { useEffect } from 'react';

/* ==========================================================================
   useScrollLock Hook
   Crash-safe background scroll lock for desktop and mobile (avoids Chromium
   "Aw, Snap!" bug caused by toggling position:fixed on <body> during exit).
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

    // Prevent wheel/touch scrolling on the dimmed backdrop behind overlays
    const preventOutsideScroll = (e) => {
      if (!e.target.closest?.('[data-scroll-lock-allow]')) {
        e.preventDefault();
      }
    };

    document.addEventListener('touchmove', preventOutsideScroll, {
      passive: false,
    });
    document.addEventListener('wheel', preventOutsideScroll, { passive: false });

    return () => {
      document.removeEventListener('touchmove', preventOutsideScroll);
      document.removeEventListener('wheel', preventOutsideScroll);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevPaddingRight;
    };
  }, [isLocked]);
}
