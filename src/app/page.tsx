import React from 'react';
import Link from 'next/link';
import { thumbSrc } from '@/components/common/Figure';
import { IMAGE_REGISTRY } from '@/data/site/images';
import { SITE_SPAN, UNITS, chapterCount, chapterHref, studyGuideHref, unitHref } from '@/data/units';
import { canonical, jsonLd, siteUrl, socialMeta } from '@/lib/social';

export const metadata = {
  title: { absolute: 'America Unwrapped: U.S. history for high school students' },
  description: 'Free U.S. history units for high school students, built from the records of the time, each with a study guide.',
  ...socialMeta(
    'America Unwrapped',
    'Free U.S. history units for high school students, built from the records of the time, each with a study guide.',
    'home',
  ),
  ...canonical('/'),
};

const textLink = 'font-medium text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';

/**
 * The years before independence get a narrow stretch at the left of the
 * timeline, so the units after 1776 keep room for their names. A gap in the
 * line marks the change of scale.
 */
const BREAK_YEAR = 1776;
const BREAK_AT = 20;

/** Where a year falls on the home page timeline, as a percentage. */
const at = (year: number) =>
  year <= BREAK_YEAR
    ? ((year - SITE_SPAN.from) / (BREAK_YEAR - SITE_SPAN.from)) * BREAK_AT
    : BREAK_AT + ((year - BREAK_YEAR) / (SITE_SPAN.to - BREAK_YEAR)) * (100 - BREAK_AT);

const TICKS = [
  { year: 1491, wide: false },
  { year: 1776, wide: false },
  { year: 1850, wide: true },
  { year: 1900, wide: false },
  { year: 1950, wide: true },
  { year: 2001, wide: false },
];

/** Room one unit's name needs on a phone, as a percentage of the timeline's width. */
const LABEL_ROOM = 22;

/** Units close enough that their names would collide share one label. */
function labelGroups() {
  const groups: { units: typeof UNITS; from: number; to: number }[] = [];
  for (const unit of [...UNITS].sort((a, b) => a.from - b.from)) {
    const last = groups.at(-1);
    if (last && (at(unit.from) + at(unit.to)) / 2 - (at(last.from) + at(last.to)) / 2 < LABEL_ROOM) {
      last.units.push(unit);
      last.to = Math.max(last.to, unit.to);
    } else {
      groups.push({ units: [unit], from: unit.from, to: unit.to });
    }
  }
  return groups;
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 sm:pt-20 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@type': 'WebSite',
            name: 'America Unwrapped',
            url: siteUrl('/'),
            description: metadata.description,
            inLanguage: 'en-US',
          }),
        }}
      />
      <header>
        <h1 className="font-display max-w-[18ch] text-hero text-navy">U.S. history for high school students</h1>
      </header>

      {/* The span of American history, with each live unit placed on it */}
      <section aria-labelledby="span-title" className="mt-16 sm:mt-20">
        <h2 id="span-title" className="sr-only">
          Units on the timeline
        </h2>
        <div className="relative h-16">
          <div className="absolute left-0 top-7 h-px bg-rule-strong" style={{ width: `${BREAK_AT - 1}%` }} />
          <div className="absolute right-0 top-7 h-px bg-rule-strong" style={{ left: `${BREAK_AT}%` }} />
          {TICKS.map((t) => (
            <div
              key={t.year}
              className={`absolute top-5 ${t.wide ? 'hidden sm:block' : ''}`}
              style={{ left: `${at(t.year)}%` }}
            >
              <div className="h-4 w-px bg-rule-strong" />
              <span
                className={`absolute top-6 whitespace-nowrap text-sm tabular-nums text-ink-soft ${
                  t.year === SITE_SPAN.from ? 'left-0' : t.year === SITE_SPAN.to ? 'right-0' : '-translate-x-1/2'
                }`}
              >
                {t.year}
              </span>
            </div>
          ))}
          {UNITS.map((u) => (
            <Link
              key={u.id}
              href={unitHref(u.id)}
              aria-label={`${u.title}, ${u.from} to ${u.to}`}
              className="absolute top-5 h-4 rounded-sm border-x border-paper bg-brand hover:bg-brand-hover"
              style={{ left: `${at(u.from)}%`, width: `${at(u.to) - at(u.from)}%` }}
            />
          ))}
          {labelGroups().map((g, index) => {
            const middle = (at(g.from) + at(g.to)) / 2;
            // A label near the right end lines up with the end of its bars instead of centering.
            const nearEnd = middle > 100 - LABEL_ROOM;
            return (
              <p
                key={g.from}
                className={`absolute bottom-full hidden whitespace-nowrap text-sm font-semibold text-brand sm:block ${index % 2 ? 'mb-1 xl:-mb-4' : '-mb-4'} ${nearEnd ? '' : '-translate-x-1/2'}`}
                style={nearEnd ? { right: `${100 - at(g.to)}%` } : { left: `${middle}%` }}
              >
                {g.units.map((u, i) => (
                  <React.Fragment key={u.id}>
                    {i > 0 && ', '}
                    <Link href={unitHref(u.id)} className="hover:underline">
                      {u.shortTitle}
                    </Link>
                  </React.Fragment>
                ))}
              </p>
            );
          })}
        </div>
        {/* On a phone the names do not fit above the bars, so they are listed below. */}
        <ul className="mt-6 space-y-2 text-sm sm:hidden">
          {labelGroups().map((g) => (
            <li key={g.from}>
              <span className="tabular-nums text-ink-soft">
                {g.from}–{g.to}:{' '}
              </span>
              {g.units.map((u, i) => (
                <React.Fragment key={u.id}>
                  {i > 0 && ', '}
                  <Link href={unitHref(u.id)} className="font-semibold text-brand hover:underline">
                    {u.shortTitle}
                  </Link>
                </React.Fragment>
              ))}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="units-title" className="mt-14 border-t-2 border-ink pt-5">
        <h2 id="units-title" className="font-display text-2xl font-bold text-navy">
          Units
        </h2>
        <ul className="mt-8 space-y-16">
          {UNITS.map((u, unitIndex) => {
            const photo = IMAGE_REGISTRY[u.photo.imageId];
            return (
              <li key={u.id} className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center">
                <figure>
                  <Link href={unitHref(u.id)} className="zoom-photo block overflow-hidden rounded-sm" tabIndex={-1} aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumbSrc(photo.file, 'md')}
                      width={photo.width}
                      height={photo.height}
                      loading={unitIndex === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      alt=""
                      className="aspect-[16/10] w-full object-cover"
                      style={{ objectPosition: u.photo.focus }}
                    />
                  </Link>
                  <figcaption className="mt-2 text-sm text-ink-muted">
                    {photo.caption} Photo: {photo.creator}, {photo.date}.{' '}
                    <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                      Source record
                    </a>
                  </figcaption>
                </figure>
                <div>
                  <p className="text-sm tabular-nums text-ink-soft">
                    {u.from}–{u.to}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-navy">
                    <Link href={unitHref(u.id)} className="hover:text-brand">
                      {u.title}
                    </Link>
                  </h3>
                  <p className="mt-3 font-display text-xl leading-snug text-ink">{u.question}</p>
                  <p className="mt-3 text-base text-ink-muted">
                    {chapterCount(u.chapters.length)}, a study guide{u.simulation ? ' and a simulation' : ''}.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={chapterHref(u.chapters[0])}
                      className="rounded-sm bg-brand px-5 py-3 text-base font-semibold text-white hover:bg-brand-hover"
                    >
                      Start reading
                    </Link>
                    <Link href={studyGuideHref(u.id)} className={textLink}>
                      Study guide
                    </Link>
                    <Link href={unitHref(u.id)} className={textLink}>
                      All chapters
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-label="More" className="mt-20 grid gap-8 border-t border-rule pt-8 sm:grid-cols-2">
        <Link href="/teachers" className="group">
          <span className="font-display text-xl font-bold text-navy group-hover:text-brand">For teachers</span>
          <span className="mt-1 block text-base text-ink-muted">Links to post for your class, and what each chapter covers.</span>
        </Link>
        <Link href="/about" className="group">
          <span className="font-display text-xl font-bold text-navy group-hover:text-brand">About</span>
          <span className="mt-1 block text-base text-ink-muted">How the site is written, and where the facts and images come from.</span>
        </Link>
      </section>
    </div>
  );
}
