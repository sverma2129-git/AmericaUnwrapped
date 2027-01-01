'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { COUNTER_API, COUNTER_HOST, COUNTER_NAMESPACE, TOTAL_KEY, pageKey } from '@/lib/analytics';

/** Adds one to the total and to this page's counter on each page view of the published site. */
export default function VisitCounter() {
  const pathname = usePathname();

  useEffect(() => {
    if (!COUNTER_NAMESPACE || window.location.hostname !== COUNTER_HOST) return;
    for (const key of [TOTAL_KEY, pageKey(pathname)]) {
      fetch(`${COUNTER_API}/hit/${COUNTER_NAMESPACE}/${key}`, {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        keepalive: true,
      }).catch(() => {}); // A lost count must never affect the page.
    }
  }, [pathname]);

  return null;
}
