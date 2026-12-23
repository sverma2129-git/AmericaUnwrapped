'use client';

import React, { useMemo, useSyncExternalStore } from 'react';
import { parseResults, readStoredResults, subscribeResults } from '@/lib/progress';

/** How far a student is through one unit's quiz, from results kept on this device. */
export default function UnitProgress({ chapterIds, total, barClass }: { chapterIds: string[]; total: number; barClass: string }) {
  const stored = useSyncExternalStore(subscribeResults, readStoredResults, () => null);
  const { answered, right } = useMemo(() => {
    const ids = new Set(chapterIds);
    let answered = 0;
    let right = 0;
    for (const r of Object.values(parseResults(stored))) {
      if (!ids.has(r.c)) continue;
      answered += 1;
      if (r.ok) right += 1;
    }
    return { answered, right };
  }, [stored, chapterIds]);

  if (answered === 0) return <div aria-hidden="true" />;
  const pct = Math.round((right / answered) * 100);
  return (
    <div>
      <p className="text-sm tabular-nums text-ink">
        {answered} of {total} answered, {pct}% right
      </p>
      <div aria-hidden="true" className="mt-1.5 h-2 w-full bg-rule">
        <div className={`h-full ${barClass}`} style={{ width: `${Math.min(100, (answered / total) * 100)}%` }} />
      </div>
    </div>
  );
}
