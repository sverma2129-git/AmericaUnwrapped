'use client';

import React from 'react';
import Link from 'next/link';
import type { PartRef } from '@/data/units';
import { chapterHref } from '@/lib/unitPaths';
import { useReadChapters } from '@/lib/readingProgress';
import { Thumb } from '@/components/common/Figure';

/** A time period set as plain, quiet text, e.g. 1965–1967. */
export function PeriodBadge({ children }: { children: React.ReactNode; tone?: 'plain' | 'navy' }) {
  return <span className="text-sm tabular-nums text-ink-soft">{children}</span>;
}

/**
 * The home page table of contents. A rail across the top shows the four parts
 * of the story and how much of each the student has read; below it, each part
 * gets a divider and a row of chapter cards with photo, period and progress.
 */
export default function ContentsGrid({ parts }: { parts: PartRef[] }) {
  const read = useReadChapters();
  const chapters = parts.flatMap((p) => p.chapters);
  const readCount = chapters.filter((c) => read.includes(c.id)).length;
  const nextUp = chapters.find((c) => !read.includes(c.id));

  return (
    <div>
      {/* Progress and where to pick up */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        {readCount > 0 && (
          <p className="text-sm text-ink-muted" aria-live="polite">
            You’ve read {readCount} of {chapters.length} chapters.
          </p>
        )}
        {readCount > 0 && nextUp && (
          <Link href={chapterHref(nextUp)} className="rounded-sm bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover">
            Continue with Chapter {nextUp.number}
          </Link>
        )}
      </div>

      {/* The rail: one segment per part, one notch per chapter */}
      <ol
        aria-label="The parts of the story"
        className="mt-5 grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${parts.length}, minmax(0, 1fr))` }}
      >
        {parts.map((part) => (
          <li key={part.number}>
            <a href={`#part-${part.number}`} className="group block">
              <span className="flex gap-0.5" aria-hidden="true">
                {part.chapters.map((c) => (
                  <span key={c.id} className={`h-2 flex-1 ${read.includes(c.id) ? 'bg-brand' : 'bg-navy/80 group-hover:bg-navy'}`} />
                ))}
              </span>
              <span className="mt-2 block font-mono text-xs text-ink-muted">Part {part.number}</span>
              <span className="block text-sm font-semibold leading-snug text-navy group-hover:text-brand">{part.title}</span>
            </a>
          </li>
        ))}
      </ol>

      {/* Parts and chapter cards */}
      <div className="mt-14 space-y-14">
        {parts.map((part) => (
          <section key={part.number} id={`part-${part.number}`} aria-labelledby={`part-title-${part.number}`}>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-rule-strong pt-4">
              <h3 id={`part-title-${part.number}`} className="font-display text-xl font-bold text-navy">
                Part {part.number}: {part.title}
              </h3>
              <PeriodBadge>{part.years}</PeriodBadge>
            </div>
            <ol className={`mt-7 grid gap-x-6 gap-y-10 sm:grid-cols-2 ${part.chapters.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
              {part.chapters.map((ch) => {
                const done = read.includes(ch.id);
                return (
                  <li key={ch.id}>
                    <Link
                      href={chapterHref(ch)}
                      className="zoom-photo group flex h-full flex-col"
                    >
                      {ch.leadImageId && (
                        <span className="block overflow-hidden rounded-sm">
                          <Thumb imageId={ch.leadImageId} className="aspect-[16/9] w-full" />
                        </span>
                      )}
                      <span className="flex flex-1 flex-col pt-3">
                        <span className="flex items-baseline gap-2 text-sm text-ink-soft">
                          <span className="font-semibold tabular-nums text-brand">Chapter {ch.number}</span>
                          <PeriodBadge>{ch.timeframe}</PeriodBadge>
                          {done && <span className="ml-auto text-xs font-semibold text-success">Read ✓</span>}
                        </span>
                        <span className="mt-1.5 font-display text-xl font-bold leading-snug text-navy group-hover:text-brand">{ch.title}</span>
                        {ch.isLandmark && <span className="mt-1.5 text-sm text-ink-muted">A turning point</span>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
