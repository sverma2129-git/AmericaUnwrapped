import UnitGallery from './UnitGallery';
import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { PRESIDENT_LABELS, type UnitContent } from '@/types/unit';
import { buildGlossary, collectQuizQuestions } from '@/lib/study';
import DocumentFacsimile from '@/components/common/DocumentFacsimile';
import { imageSrc } from '@/components/common/Figure';
import ContentsGrid from '@/components/vietnam/ContentsGrid';
import { IMAGE_REGISTRY } from '@/data/site/images';
import { apPracticeHref, chapterHref, getChapter, studyGuideHref, unitParts } from '@/data/units';
import { canonical, socialMeta } from '@/lib/social';

export function unitMetadata(unit: UnitContent): Metadata {
  return {
    title: { absolute: `${unit.title} for high school students | America Unwrapped` },
    description: unit.description,
    ...socialMeta(`${unit.title}, ${unit.from}–${unit.to}`, unit.description, unit.card),
    ...canonical(`/${unit.id}`),
  };
}

const textLink = 'font-medium text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';

/** A unit's own page: its photo and question, the simulation, the study tools and the chapters. */
export default function UnitPage({ unit }: { unit: UnitContent }) {
  const firstChapter = unit.chapters[0];
  const studyHref = studyGuideHref(unit.id);
  const featured = unit.featured && getChapter(unit, unit.featured.chapterId);
  const { guide, simulation } = unit;
  const quizCount = collectQuizQuestions(unit.chapters, unit.study).length;
  const termCount = buildGlossary(unit.study).length;
  const hero = IMAGE_REGISTRY[unit.photo.imageId];
  const deskPhoto = simulation && IMAGE_REGISTRY[simulation.imageId];

  const studyTools = [
    {
      title: 'Practice quiz',
      count: `${quizCount} questions`,
      detail: 'Answer, then read why. Retry the ones you miss.',
      action: 'Start the quiz',
      href: `${studyHref}#quiz`,
    },
    {
      title: 'Flashcards',
      count: `${termCount} terms`,
      detail: 'Flip, sort into Got it and Still learning, and come back to the hard ones.',
      action: 'Study the cards',
      href: `${studyHref}#flashcards`,
    },
    {
      title: 'Writing practice',
      count: `${guide.writingPractice.length} prompts`,
      detail: 'Short paragraph answers with samples.',
      action: 'Practice writing',
      href: `${studyHref}#essays`,
    },
    {
      title: `${(guide.leaders ?? PRESIDENT_LABELS).label} and turning points`,
      count: `${guide.turningPoints.length} turning points`,
      detail: guide.presidentsDetail,
      action: 'See the timeline',
      href: `${studyHref}#presidents`,
    },
  ];

  return (
    <>
      {/* The opening: one photograph, full width */}
      {/* The text sets the height when it needs more room than the photograph, so nothing is cut off. */}
      <section
        aria-labelledby="unit-title"
        className="relative isolate flex min-h-[max(34rem,80vh)] flex-col justify-end overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc(hero)}
          alt={hero.alt}
          fetchPriority="high"
          className="hero-zoom absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: unit.photo.focus }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        <div className="relative">
          <div className="hero-rise mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 lg:px-8">
            <p className="mb-3 text-base font-semibold text-white">
              {unit.title}, {unit.from}–{unit.to}{' '}
              <Link href="/ap" className="font-normal underline decoration-white/60 underline-offset-4 hover:decoration-white">
                (AP U.S. History Unit {unit.ap.unit})
              </Link>
            </p>
            {/* color is set inline because the base heading style is navy */}
            <h1
              id="unit-title"
              className="font-display max-w-[20ch] text-hero"
              style={{ color: '#fff' }}
            >
              {unit.question}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={chapterHref(firstChapter)}
                className="rounded-sm bg-brand px-6 py-3 text-base font-semibold text-white hover:bg-brand-hover"
              >
                Read the chapters
              </Link>
              <Link
                href={studyHref}
                className="rounded-sm border border-white/80 px-6 py-3 text-base font-semibold text-white hover:bg-white/10"
              >
                Study guide
              </Link>
              <Link
                href={`${studyHref}#quiz`}
                className="rounded-sm border border-white/80 px-6 py-3 text-base font-semibold text-white hover:bg-white/10"
              >
                Practice quiz
              </Link>
              <Link
                href={apPracticeHref(unit.id)}
                className="rounded-sm border border-white/80 px-6 py-3 text-base font-semibold text-white hover:bg-white/10"
              >
                AP exam practice
              </Link>
              {unit.testReview && (
                <Link
                  href={`/${unit.id}/test-review`}
                  className="rounded-sm border border-white/80 px-6 py-3 text-base font-semibold text-white hover:bg-white/10"
                >
                  Test tomorrow? Review every term
                </Link>
              )}
            </div>
            <p className="mt-5 max-w-[62ch] font-serif text-sm text-white">
              {hero.caption} Photo: {hero.creator}, {hero.date}.{' '}
              <a href={hero.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                Source record
              </a>
            </p>
          </div>
        </div>
      </section>

    <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8">
      {/* The simulation: the whole photograph is one link. */}
      {simulation && deskPhoto && (
      <section aria-labelledby="unit-desk" className="mb-20 sm:mb-28">
        <Link
          href={simulation.href}
          aria-label={`Play the simulation: ${simulation.label}`}
          aria-describedby="unit-desk-detail"
          className="group zoom-card relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-sm"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc(deskPhoto)}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_30%]"
          />
          <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/10" />
          <div className="p-5 sm:p-10">
            <h2 id="unit-desk" className="font-display max-w-[18ch] text-3xl" style={{ color: '#fff' }}>
              {simulation.title}
            </h2>
            <span id="unit-desk-detail" className="mt-3 block max-w-[48ch] text-lg text-white/90">
              {simulation.detail}
            </span>
            <span className="mt-5 inline-block rounded-sm bg-brand px-6 py-3 text-base font-semibold text-white group-hover:bg-brand-hover">
              Play the simulation
            </span>
          </div>
        </Link>
        <p className="mt-2 font-serif text-sm text-ink-muted">
          {deskPhoto.caption} Photo: {deskPhoto.creator}, {deskPhoto.date}.{' '}
          <a href={deskPhoto.sourceUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
            Source record
          </a>
        </p>
      </section>
      )}

      <section aria-labelledby="study-title">
        <div className="border-t-2 border-ink pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 id="study-title" className="font-display text-2xl font-bold text-navy">
              Studying for a class test?
            </h2>
          </div>
        </div>
        <ul className="mt-8 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
          {studyTools.map((tool) => (
            <li key={tool.title} className="border-b border-rule sm:odd:pr-6 sm:even:pl-6 lg:border-b-0 lg:border-l lg:pl-6 lg:pr-6 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
              <Link href={tool.href} className="group flex h-full flex-col py-6">
                <span className="text-sm text-ink-soft">{tool.count}</span>
                <span className="mt-2 font-display text-xl font-bold leading-snug text-navy group-hover:text-brand">{tool.title}</span>
                <span className="mt-2 flex-1 text-sm text-ink-muted">{tool.detail}</span>
                <span className="mt-5 text-sm font-semibold text-brand underline decoration-brand-rule underline-offset-4 group-hover:decoration-brand">
                  {tool.action}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[62ch] text-base text-ink">
          Taking the AP exam?{' '}
          <Link href={apPracticeHref(unit.id)} className={textLink}>
            Practice source questions, short answers and essays
          </Link>
        </p>
        <p className="mt-4 text-sm">
          <Link href="/teachers" className={textLink}>
            For teachers
          </Link>
        </p>
      </section>

      {unit.featured && featured?.featuredDocument && (
        <section aria-labelledby="unit-document" className="mt-20 grid gap-x-14 gap-y-8 border-t-2 border-ink pt-5 sm:mt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div>
            <h2 id="unit-document" className="font-display text-2xl font-bold text-navy">
              {unit.featured.question}
            </h2>
            <p className="mt-3 max-w-[44ch] text-base text-ink-muted">{unit.featured.intro}</p>
            <p className="mt-4">
              <Link href={chapterHref(featured)} className={textLink}>
                Read Chapter {featured.number}, {featured.title}
              </Link>
            </p>
          </div>
          <DocumentFacsimile doc={featured.featuredDocument} />
        </section>
      )}

      <section aria-labelledby="contents-title" className="mt-20 border-t-2 border-ink pt-5 sm:mt-28">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="contents-title" className="font-display text-2xl font-bold text-navy">
            The chapters
          </h2>
        </div>
        <div className="mt-6">
          <ContentsGrid parts={unitParts(unit)} />
        </div>
      </section>

      <UnitGallery unitId={unit.id} skip={[unit.photo.imageId, ...(simulation ? [simulation.imageId] : [])]} />
    </div>
    </>
  );
}
