'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Lands on the part of a page named in the address (#beat-august-4) after the
 * page has finished laying out. Chapters grow as their maps and photos render,
 * so the browser's own jump can stop short; this makes it again, twice.
 */
export default function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const jump = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      // Instant, not smooth: a smooth scroll across a long chapter can stop partway.
      document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    const timers = [window.setTimeout(jump, 150), window.setTimeout(jump, 700)];
    window.addEventListener('hashchange', jump);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('hashchange', jump);
    };
  }, [pathname]);

  return null;
}
