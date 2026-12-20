import { useEffect, useState } from 'react';

/* ==========================================================================
   useLocalStorage Hook
   Persists client state safely across refreshes and browser sessions.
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

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-mode write errors gracefully
    }
  }, [key, value]);

  return [value, setValue];
}
