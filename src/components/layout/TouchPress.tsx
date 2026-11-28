'use client';

import { useEffect } from 'react';

/** iPhones only show the pressed state of a button when the page listens for touches. */
export default function TouchPress() {
  useEffect(() => {
    const noop = () => {};
    document.addEventListener('touchstart', noop, { passive: true });
    return () => document.removeEventListener('touchstart', noop);
  }, []);
  return null;
}
