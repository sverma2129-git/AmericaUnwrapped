import React from 'react';
import Link from 'next/link';
import type { PresidencySummary, TurningPoint } from '@/types/studyGuide';
import { splitPresidencyName } from '@/lib/study';
import { Thumb } from '@/components/common/Figure';
import { IMAGE_REGISTRY } from '@/data/site/images';

/** A link to the chapter that teaches something, when there is one. */
export type ChapterLink = { href: string; number: number; title: string; imageId?: string } | undefined;

/**
 * The eleven turning points on one vertical line, grouped under the
 * presidency each happened in, so the timeline reads as a progression
 * through administrations rather than a list of dates.
 */
export default function TurningPointsTimeline({
  presidencies,
  turningPoints,
}: {
  presidencies: PresidencySummary[];
  turningPoints: (TurningPoint & { chapter: ChapterLink })[];
}) {
  const groups = presidencies.map((p) => ({
    ...p,
    ...splitPresidencyName(p.name),
    events: turningPoints.filter((tp) => tp.presidencyId === p.id),
  })).filter((g) => g.events.length > 0);

  // Several turning points can share a chapter. Its picture goes with the first only.
  const illustrated = new Set(
    groups.flatMap((g) => g.events).filter((tp, i, all) => all.findIndex((o) => o.chapter?.href === tp.chapter?.href) === i),
  );

  return (
    <ol className="relative">
      {groups.map((g) => (
        <li key={g.id} id={`turning-points-${g.id}`} >
          <div className="grid grid-cols-[1fr] sm:grid-cols-[7rem_1fr] sm:gap-x-8">
            <div className="hidden sm:block text-sm tabular-nums text-ink-soft pt-1 text-right">
              {g.start}–{String(g.end).slice(2)}
            </div>
            <div className="border-l-2 border-ink pl-5 sm:pl-8 pb-4">
              <h3 className="font-display text-lg font-bold text-navy leading-snug">
                {g.name}
                <span className="sm:hidden ml-2 text-sm font-normal tabular-nums text-ink-soft">
                  {g.start}–{String(g.end).slice(2)}
                </span>
              </h3>
            </div>
          </div>

          <ol>
            {g.events.map((tp) => {
              const { chapter } = tp;
              return (
                <li key={tp.event} className="grid grid-cols-[1fr] sm:grid-cols-[7rem_1fr] sm:gap-x-8">
                  <div className="hidden sm:block pt-0.5 text-right">
                    <span className="text-sm font-semibold tabular-nums text-brand font-mono">{tp.date}</span>
                  </div>
                  <div className="relative border-l-2 border-rule pl-5 sm:pl-8 pb-8">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 ${
                        tp.highlight ? 'border-brand bg-brand' : 'border-rule-strong bg-paper'
                      }`}
                    />
                    <p className="sm:hidden text-sm font-semibold tabular-nums text-brand font-mono">{tp.date}</p>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="font-display text-base sm:text-base font-semibold text-ink leading-snug">{tp.event}</h4>
                      {tp.highlight && <span className="text-sm font-medium text-brand">Often on the test</span>}
                    </div>
                    <p className="mt-1 max-w-[62ch] font-serif text-base leading-relaxed text-ink-muted">{tp.significance}</p>
                    {chapter?.imageId && illustrated.has(tp) && (
                      <figure className="mt-3 max-w-md">
                        <Thumb imageId={chapter.imageId} className="aspect-[16/9] w-full rounded-sm" />
                        <figcaption className="mt-1.5 font-serif text-sm leading-relaxed text-ink-soft">
                          {IMAGE_REGISTRY[chapter.imageId]?.caption}
                        </figcaption>
                      </figure>
                    )}
                    {chapter && (
                      <Link
                        href={chapter.href}
                        className="mt-2 inline-block text-sm font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-brand hover:text-brand"
                      >
                        Chapter {chapter.number}: {chapter.title}
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </li>
      ))}
    </ol>
  );
}
