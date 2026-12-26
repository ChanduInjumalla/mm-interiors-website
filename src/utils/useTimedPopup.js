import { useCallback, useEffect, useState } from 'react';

const INTERVAL = 15000;

const isDone = (key) => {
  try { return Boolean(sessionStorage.getItem(key)); } catch { return false; }
};

/* Never interrupt someone who is typing, or who has a menu or form open */
const isBusy = () =>
  document.hidden ||
  document.activeElement?.matches('input, select, textarea') ||
  getComputedStyle(document.body).overflowY === 'hidden';

/**
 * Opens a popup 15 seconds after the page loads, and again 15 seconds after
 * each time it is closed. It stops for the visit once `doneKey` is stored.
 */
export function useTimedPopup(doneKey) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) return undefined;
    const timer = setInterval(() => {
      if (isDone(doneKey)) clearInterval(timer);
      else if (!isBusy()) setIsOpen(true);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [isOpen, doneKey]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  return { isOpen, open, close };
}
