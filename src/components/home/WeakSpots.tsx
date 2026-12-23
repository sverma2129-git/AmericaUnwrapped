'use client';

import React, { useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { clearResults, parseResults, readStoredResults, subscribeResults, weakChapters } from '@/lib/progress';

export interface ChapterLookup {
  title: string;
  number: number;
  unitTitle: string;
  href: string;
  quizHref: string;
}

const textLink = 'font-semibold text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';

/**
 * The chapters a student is weakest in, from practice results kept on this
 * device. It shows nothing until there are results, so the page has no empty box.
 */
export default function WeakSpots({ chapters }: { chapters: Record<string, ChapterLookup> }) {
  const stored = useSyncExternalStore(subscribeResults, readStoredResults, () => null);
  const { weak, answered } = useMemo(() => {
    const results = parseResults(stored);
    const known = Object.fromEntries(Object.entries(results).filter(([, r]) => chapters[r.c]));
    return { weak: weakChapters(known), answered: Object.keys(known).length };
  }, [stored, chapters]);

  if (answered === 0) return null;

  return (
    <section aria-labelledby="weak-title" className="mb-14">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id="weak-title" className="font-serif text-2xl font-semibold text-ink">
          Review first
        </h2>
        <p className="text-sm text-ink-muted">
          From your {answered} {answered === 1 ? 'answer' : 'answers'} on this device.{' '}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Clear your practice results from this device?')) clearResults();
            }}
            className="cursor-pointer underline underline-offset-4 hover:text-ink"
          >
            Clear
          </button>
        </p>
      </div>
      {weak.length === 0 ? (
        <p className="mt-3 max-w-[62ch] text-base text-ink-muted">No chapter is below 70% yet. A chapter needs three answers before it shows here.</p>
      ) : (
        <ol className="mt-2">
          {weak.map((w) => {
            const c = chapters[w.chapterId];
            return (
              <li key={w.chapterId} className="grid gap-x-6 gap-y-1 border-b border-rule py-3 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-baseline">
                <p className="text-lg font-semibold leading-snug text-ink">
                  Chapter {c.number}: {c.title} <span className="text-base font-normal text-ink-muted">in {c.unitTitle}</span>
                </p>
                <p className="text-sm tabular-nums text-brand">
                  {w.right} of {w.total} right
                </p>
                <p className="flex gap-4 text-sm">
                  <Link href={c.href} className={textLink}>
                    Reread
                  </Link>
                  <Link href={c.quizHref} className={textLink}>
                    Quiz
                  </Link>
                </p>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
