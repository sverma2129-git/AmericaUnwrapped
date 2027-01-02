import React from 'react';
import Link from 'next/link';
import { UNITS, chapterHref, getUnit, studyGuideHref, unitHref } from '@/data/units';
import { canonical, jsonLd, siteUrl, socialMeta } from '@/lib/social';
import { collectQuizItems } from '@/lib/study';
import WeakSpots, { type ChapterLookup } from '@/components/home/WeakSpots';
import { IMAGE_REGISTRY } from '@/data/site/images';
import Figure, { Thumb } from '@/components/common/Figure';
import UnitProgress from '@/components/home/UnitProgress';
import TryQuestion, { type SampleQuestion } from '@/components/home/TryQuestion';

const DESCRIPTION =
  'Free AP U.S. History review for every unit from 1491 to today: practice quizzes with source questions like the exam, short-answer and essay practice with scoring, and a list of what to review. Every fact traces to a source.';

export const metadata = {
  title: { absolute: 'AP U.S. History study guides and practice quizzes | America Unwrapped' },
  description: DESCRIPTION,
  ...socialMeta('America Unwrapped', DESCRIPTION, 'home-photo'),
  ...canonical('/'),
};

const textLink = 'font-semibold text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';

/** The broad periods that label the timeline and group the units. */
const PERIODS = [
  { id: 'colonial', title: 'Colonial America', years: '1491–1763', cover: 'colonies', units: ['colonies', 'provincial'] },
  { id: 'founding', title: 'Revolution and early republic', years: '1763–1840', cover: 'revolution', units: ['revolution', 'new-republic', 'jefferson', 'jackson'] },
  { id: 'civil-war', title: 'Slavery and the Civil War', years: '1820–1877', cover: 'civil-war', units: ['antebellum', 'civil-war', 'reconstruction'] },
  { id: 'industry', title: 'Industry and reform', years: '1865–1920', cover: 'gilded', units: ['west', 'gilded', 'empire', 'progressive', 'great-war'] },
  { id: 'crisis', title: 'Depression and world war', years: '1920–1945', cover: 'new-deal', units: ['twenties', 'new-deal', 'world-war-2'] },
  { id: 'modern', title: 'Modern America', years: '1945–today', cover: 'sixties', units: ['cold-war', 'sixties', 'vietnam', 'watergate', 'reagan', 'globalization'] },
];

/** Units the home page draws its sample questions from, spread across the course. */
const SAMPLE_UNITS = ['civil-war', 'colonies', 'progressive', 'revolution', 'vietnam', 'cold-war'];

export default function HomePage() {
  // A unit left out of every period would vanish from the front page without a warning.
  const listed = PERIODS.flatMap((p) => p.units);
  const missing = UNITS.filter((u) => !listed.includes(u.id));
  if (missing.length) throw new Error(`Units missing from the home page: ${missing.map((u) => u.id).join(', ')}`);

  const chapterLookup: Record<string, ChapterLookup> = {};
  let questionCount = 0;
  for (const u of UNITS) {
    questionCount += collectQuizItems(u.chapters, u.study).length;
    for (const c of u.chapters) {
      chapterLookup[c.id] = { title: c.title, number: c.number, unitTitle: u.title, href: chapterHref(c), quizHref: `${studyGuideHref(u.id)}#quiz` };
    }
  }

  const bandPhoto = getUnit('sixties').photo;

  // One short question from the middle of each sample unit. Every other one starts with a picture, as many exam questions do.
  const samples: SampleQuestion[] = SAMPLE_UNITS.flatMap((id, i) => {
    const u = getUnit(id);
    const wantPicture = i % 2 === 0;
    const short = collectQuizItems(u.chapters, u.study).filter(
      ({ question: q }) => !q.quoteId && q.question.length < (wantPicture ? 190 : 150) && q.options.every((o) => o.length < (wantPicture ? 120 : 90)),
    );
    const fits = short.filter(({ question: q }) => Boolean(q.imageId) === wantPicture);
    const pool = fits.length ? fits : short;
    const found = pool[Math.floor(pool.length / 2)];
    if (!found) return [];
    const { imageId, ...question } = found.question;
    return [
      {
        ...question,
        unitTitle: u.title,
        quizHref: `${studyGuideHref(u.id)}#quiz`,
        figure: imageId ? <Figure imageId={imageId} variant="compact" priority={i === 0} /> : null,
      },
    ];
  });

  return (
    <div>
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

      {/* The exam question is the first thing on the page, set over a dark band like a sheet on a desk. */}
      <section className="bg-band text-band-ink">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-14 lg:px-8 lg:pt-20">
          <div className="pb-14 lg:pb-24">
            <h1 className="font-serif text-[clamp(2.75rem,6.4vw,4.25rem)] font-semibold leading-[1.02] tracking-tight text-band-ink">Study for AP U.S. History</h1>
            <p className="mt-8 max-w-[34ch] text-xl leading-relaxed text-band-ink/85">
              One practice quiz for every unit, with source questions like the exam&rsquo;s. Free, and no account.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href="#units" className="bg-marker px-6 py-3 text-base font-bold text-on-marker hover:bg-band-ink hover:text-band">
                Pick a unit
              </a>
              <Link href="/ap" className="font-semibold text-band-ink underline decoration-band-ink/40 underline-offset-4 hover:decoration-band-ink">
                How the units match the AP units
              </Link>
            </div>
            {/* A wide photo fills the space beside the tall question card. Phones skip it. */}
            <figure className="mt-12 hidden lg:block">
              <Thumb imageId={bandPhoto.imageId} focus={bandPhoto.focus} className="aspect-[16/9] w-full" priority />
              <figcaption className="mt-2.5 font-serif text-sm leading-relaxed text-band-ink/70">
                {IMAGE_REGISTRY[bandPhoto.imageId].creator}, {IMAGE_REGISTRY[bandPhoto.imageId].date}. {IMAGE_REGISTRY[bandPhoto.imageId].source}.
              </figcaption>
            </figure>
          </div>
          <div className="lg:-mb-16 lg:pb-0">
            <TryQuestion samples={samples} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-28">
        <WeakSpots chapters={chapterLookup} />

        <section id="units" aria-labelledby="units-title" className="scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 pb-6">
            <h2 id="units-title" className="font-serif text-3xl font-semibold text-ink">
              All {UNITS.length} units
            </h2>
            <p className="max-w-[44ch] text-base text-ink-muted">
              {questionCount.toLocaleString('en-US')} practice questions and {Object.keys(IMAGE_REGISTRY).length.toLocaleString('en-US')} photographs and documents, each with its source.
            </p>
          </div>
          {/* Six eras as pictures. Each one jumps to its units below. */}
          <ul className="mb-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {PERIODS.map((p) => {
              const photo = getUnit(p.cover).photo;
              return (
                <li key={p.id} className="group">
                  <a href={`#${p.id}`} className="block">
                    <span className="block overflow-hidden">
                      <Thumb
                        imageId={photo.imageId}
                        focus={photo.focus}
                        className="aspect-[4/5] w-full transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </span>
                    <span className="mt-3 block font-serif text-lg font-semibold leading-snug text-ink group-hover:underline">{p.title}</span>
                    <span className="block text-base text-ink-muted">{p.years}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          {PERIODS.map((p) => (
            <div key={p.id} id={p.id} className="grid scroll-mt-20 gap-x-12 border-t border-rule-strong py-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
              <div className="mb-3 lg:mb-0">
                <div className="lg:sticky lg:top-24">
                  <h3 className="font-serif text-2xl font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-base text-ink-muted">{p.years}</p>
                </div>
              </div>
              <ul>
                {p.units.map((id) => {
                  const u = getUnit(id);
                  const questions = collectQuizItems(u.chapters, u.study).length;
                  return (
                    <li
                      key={u.id}
                      className="group relative grid gap-x-8 gap-y-2 border-t border-rule py-5 first:border-t-0 first:pt-0 grid-cols-[6rem_minmax(0,1fr)] [&>*:not(img)]:col-start-2 lg:[&>*:not(img)]:col-start-auto lg:grid-cols-[7.5rem_minmax(0,1fr)_12rem_auto] lg:items-center"
                    >
                      <Thumb imageId={u.photo.imageId} focus={u.photo.focus} size="sm" className="row-span-3 aspect-[4/3] w-full self-start lg:row-span-1 lg:self-center" />
                      <div>
                        <h4 className="font-serif text-2xl font-semibold leading-tight text-ink">
                          {/* The link stretches over the whole row. */}
                          <Link href={unitHref(u.id)} className="after:absolute after:inset-0">
                            <span className="bg-linear-to-t from-marker to-marker bg-[length:0%_45%] bg-bottom bg-no-repeat transition-[background-size] duration-200 group-hover:bg-[length:100%_45%] motion-reduce:transition-none">
                              {u.title}
                            </span>
                          </Link>
                        </h4>
                        <p className="mt-1 text-base text-ink-muted">
                          {u.from}&ndash;{u.to}. {u.question}
                        </p>
                      </div>
                      <UnitProgress chapterIds={u.chapters.map((c) => c.id)} total={questions} barClass="bg-ink" />
                      <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                        <Link href={`${studyGuideHref(u.id)}#quiz`} className="bg-ink px-4 py-2 font-bold text-paper hover:bg-marker hover:text-on-marker">
                          Quiz<span className="sr-only"> for {u.title}</span>
                        </Link>
                        <Link href={studyGuideHref(u.id)} className={textLink}>
                          Study guide<span className="sr-only"> for {u.title}</span>
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </section>

        <section aria-label="More" className="mt-16 grid gap-8 sm:grid-cols-2">
          <Link href="/teachers" className="group">
            <span className="font-serif text-2xl font-semibold text-ink group-hover:underline">For teachers</span>
            <span className="mt-1 block text-base text-ink-muted">Links to post for your class, and what each chapter covers.</span>
          </Link>
          <Link href="/about" className="group">
            <span className="font-serif text-2xl font-semibold text-ink group-hover:underline">Where the facts come from</span>
            <span className="mt-1 block text-base text-ink-muted">A small number after a claim opens its source. Words in quotation marks are the source&rsquo;s own.</span>
          </Link>
        </section>
        <p className="mt-10 max-w-[70ch] text-sm text-ink-soft">
          AP is a trademark registered by the College Board, which is not involved with this site.
        </p>
      </div>
    </div>
  );
}
