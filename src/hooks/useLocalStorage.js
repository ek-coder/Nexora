import { useEffect, useRef, useState } from 'react';

/* ==========================================================================
   useLocalStorage Hook
   Persists client state safely with debounced writes so rapid cart/wishlist
   taps never block the main thread with synchronous JSON serialization.
   Flushes pending writes on pagehide/unmount so no updates are lost.
   ========================================================================== */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const latestRef = useRef(value);
  const timerRef = useRef(null);
  const firstRenderRef = useRef(true);
  latestRef.current = value;

  useEffect(() => {
    // Skip redundant write on initial mount (value was just read or defaulted)
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      try {
        window.localStorage.setItem(key, JSON.stringify(latestRef.current));
      } catch {
        // Ignore storage quota or private-mode write errors gracefully
      }
    }, 250);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [key, value]);

  // Flush any pending write before tab closes or unmounts
  useEffect(() => {
    const flush = () => {
      if (!timerRef.current) return;
      clearTimeout(timerRef.current);
      timerRef.current = null;
      try {
        window.localStorage.setItem(key, JSON.stringify(latestRef.current));
      } catch {
        // Ignore storage write errors gracefully
      }
    };
    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [key]);

  return [value, setValue];
}
