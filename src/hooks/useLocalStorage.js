/* =========================================
   useLocalStorage Hook
   Persists state to localStorage with JSON
   ========================================= */
import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  const prefixedKey = `toolbox-${key}`;

  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(prefixedKey);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(prefixedKey, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage save failed:', e);
    }
  }, [prefixedKey, value]);

  return [value, setValue];
}
