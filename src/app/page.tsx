import React from 'react';
import Link from 'next/link';
import { thumbSrc } from '@/components/common/Figure';
import { IMAGE_REGISTRY } from '@/data/site/images';
import { UNITS, chapterHref, getUnit, studyGuideHref, unitHref } from '@/data/units';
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

/** The broad periods that label the timeline and group the units. */
const PERIODS = [
  { id: 'colonial', title: 'Colonial America', years: '1491–1763', units: ['colonies', 'provincial'] },
  { id: 'founding', title: 'Revolution and early republic', years: '1763–1840', units: ['revolution', 'new-republic', 'jefferson', 'jackson'] },
  { id: 'civil-war', title: 'Slavery and the Civil War', years: '1820–1877', units: ['antebellum', 'civil-war', 'reconstruction'] },
  { id: 'industry', title: 'Industry and reform', years: '1865–1920', units: ['west', 'gilded', 'empire', 'progressive', 'great-war'] },
  { id: 'crisis', title: 'Depression and world war', years: '1920–1945', units: ['twenties', 'new-deal', 'world-war-2'] },
  { id: 'modern', title: 'Modern America', years: '1945–today', units: ['cold-war', 'sixties', 'vietnam', 'watergate', 'reagan', 'globalization'] },
];

const HERO_IMAGE = 'brooklyn-bridge';

export default function HomePage() {
  // A unit left out of every period would vanish from the front page without a warning.
  const listed = PERIODS.flatMap((p) => p.units);
  const missing = UNITS.filter((u) => !listed.includes(u.id));
  if (missing.length) throw new Error(`Units missing from the home page: ${missing.map((u) => u.id).join(', ')}`);

  const hero = IMAGE_REGISTRY[HERO_IMAGE];
  const pictures = [HERO_IMAGE, ...UNITS.map((u) => u.photo.imageId)].map((id) => IMAGE_REGISTRY[id]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-16 lg:px-8">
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
      <header className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <h1 className="font-display text-hero text-navy">U.S. history for high school students</h1>
          <p className="mt-6 max-w-[34ch] text-xl leading-snug text-ink-muted">
            The story from 1491 to the present, told with the pictures and records of the time.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={chapterHref(UNITS[0].chapters[0])}
              className="rounded-sm bg-brand px-5 py-3 text-base font-semibold text-white hover:bg-brand-hover"
            >
              Start at the beginning
            </Link>
            <a href="#units-title" className={textLink}>
              Find your unit
            </a>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbSrc(hero.file, 'md')}
          width={hero.width}
          height={hero.height}
          decoding="async"
          alt={hero.caption}
          className="aspect-[4/3] w-full rounded-sm object-cover"
        />
      </header>

      <nav aria-label="Periods" className="mt-14 sm:mt-20">
        <ol className="grid grid-cols-2 gap-x-1 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {PERIODS.map((p, i) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="group block">
                <span className={`block h-2 ${i % 2 ? 'bg-navy' : 'bg-brand'}`} />
                <span className="mt-3 block pr-3 text-base font-semibold leading-tight text-navy group-hover:text-brand">
                  {p.title}
                </span>
                <span className="mt-1 block text-sm tabular-nums text-ink-soft">{p.years}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <h2 id="units-title" className="sr-only">
        Units
      </h2>
      {PERIODS.map((p) => (
        <section key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="mt-16 border-t-2 border-ink pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 id={`${p.id}-title`} className="font-display text-2xl font-bold text-navy">
              {p.title}
            </h3>
            <p className="text-sm tabular-nums text-ink-soft">{p.years}</p>
          </div>
          <ul className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
            {p.units.map((id) => {
              const u = getUnit(id);
              const photo = IMAGE_REGISTRY[u.photo.imageId];
              return (
                <li key={u.id} className="group relative flex gap-4 sm:flex-col sm:gap-0">
                  <div className="zoom-photo h-24 w-28 shrink-0 overflow-hidden rounded-sm sm:h-auto sm:w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumbSrc(photo.file, 'md')}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      alt=""
                      className="h-full w-full object-cover sm:aspect-[3/2]"
                      style={{ objectPosition: u.photo.focus }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col sm:mt-3">
                    <h4 className="font-display text-xl font-semibold text-navy group-hover:text-brand">
                      {/* The link stretches over the whole card. */}
                      <Link href={unitHref(u.id)} className="after:absolute after:inset-0">
                        {u.title}
                      </Link>
                    </h4>
                    <p className="mt-1 text-sm tabular-nums text-ink-soft">
                      {u.from}–{u.to}
                    </p>
                    <p className="mt-2 hidden text-base text-ink-muted sm:block">{u.question}</p>
                    <Link href={studyGuideHref(u.id)} className={`relative mt-2 self-start text-sm ${textLink}`}>
                      Study guide<span className="sr-only">, {u.title}</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <details className="mt-20 border-t border-rule pt-6 text-sm text-ink-muted">
        <summary className="cursor-pointer font-medium text-ink">Picture credits for this page</summary>
        <ul className="mt-4 space-y-2">
          {pictures.map((photo, i) => (
            <li key={`${photo.file}-${i}`}>
              {photo.caption} Photo: {photo.creator}, {photo.date}.{' '}
              <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                Source record
              </a>
            </li>
          ))}
        </ul>
      </details>

      <section aria-label="More" className="mt-10 grid gap-8 border-t border-rule pt-8 sm:grid-cols-2">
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
