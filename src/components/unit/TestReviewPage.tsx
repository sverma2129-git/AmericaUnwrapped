import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { UnitContent } from '@/types/unit';
import type { QuizItem } from '@/lib/study';
import { chapterHref, getChapter, studyGuideHref, unitHref } from '@/data/units';
import { canonical, socialMeta } from '@/lib/social';
import { StudyFocusProvider } from '@/components/study/guide/StudyFocus';
import PracticeQuiz from '@/components/study/guide/PracticeQuiz';
import CopyLinkButton from '@/components/common/CopyLinkButton';
import type { ReviewEntry, ReviewPeriod, ReviewPresident } from '@/data/progressive/testReview';

export interface TestReviewContent {
  periods: ReviewPeriod[];
  mixUps: { pair: string; tell: string }[];
  checkThese: string[];
  sources: { title: string; url: string }[];
  questions: { chapterId: string; question: QuizItem['question'] }[];
}

export function testReviewMetadata(unit: UnitContent, content: TestReviewContent): Metadata {
  const terms = content.periods.reduce((n, p) => n + p.entries.length, 0);
  const title = `${unit.shortTitle} test review`;
  const description = `Every ${unit.shortTitle} term for your test in time order: ${terms} people, books, laws and amendments, which president did what, and ${content.questions.length} practice questions.`;
  return {
    title,
    description,
    ...socialMeta(title, description, unit.guide.card),
    ...canonical(`/${unit.id}/test-review`),
  };
}

const KIND_LABEL: Record<ReviewEntry['kind'], string> = {
  person: 'Person',
  law: 'Law',
  book: 'Book',
  group: 'Group',
  event: 'Event',
  idea: 'Idea',
  amendment: 'Amendment',
  case: 'Court case',
};

const PRESIDENTS: { name: ReviewPresident; years: string; program: string }[] = [
  { name: 'Roosevelt', years: '1901–1909', program: 'Square Deal' },
  { name: 'Taft', years: '1909–1913', program: 'Carried on Roosevelt’s reforms' },
  { name: 'Wilson', years: '1913–1921', program: 'New Freedom' },
];

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-display text-2xl font-bold tracking-tight text-navy">
      {children}
    </h2>
  );
}

function Entry({ entry }: { entry: ReviewEntry }) {
  return (
    <li className="grid gap-x-6 gap-y-1 border-t border-rule py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
      <p className="text-sm font-semibold tabular-nums text-ink-muted">{entry.year ?? ''}</p>
      <div>
        <p className="text-base text-ink">
          <span className="font-semibold">
            {entry.kind === 'book' ? <cite className="not-italic">{entry.term}</cite> : entry.term}
          </span>
          {entry.author && <span className="text-ink-muted">, by {entry.author}</span>}
          <span className="ml-2 text-xs text-ink-muted">
            {KIND_LABEL[entry.kind]}
            {entry.president && ` · ${entry.president}`}
          </span>
        </p>
        <p className="mt-0.5 max-w-[68ch] text-base text-ink-muted">{entry.line}</p>
      </div>
    </li>
  );
}

/** A one-page review for a unit test: every term in time order, then practice. */
export default function TestReviewPage({ unit, content }: { unit: UnitContent; content: TestReviewContent }) {
  const all = content.periods.flatMap((p) => p.entries);
  const books = all.filter((e) => e.kind === 'book' && e.author);
  const byPresident = PRESIDENTS.map((p) => ({ ...p, items: all.filter((e) => e.president === p.name && e.kind !== 'idea') }));
  const items: QuizItem[] = content.questions.flatMap(({ chapterId, question }) => {
    const c = getChapter(unit, chapterId);
    return c ? [{ question, chapter: { unit: c.unit, id: c.id, number: c.number, title: c.title } }] : [];
  });
  const chapterRefs = unit.chapters.map((c) => ({ unit: c.unit, id: c.id, number: c.number, title: c.title }));
  const jump = [
    { id: 'in-order', label: 'In time order' },
    { id: 'presidents', label: 'Which president?' },
    { id: 'books', label: 'Who wrote it?' },
    { id: 'mix-ups', label: 'Easy to mix up' },
    { id: 'practice', label: 'Practice test' },
  ];

  return (
    <StudyFocusProvider chapters={chapterRefs}>
      <div className="mx-auto max-w-5xl px-4 pb-24 pt-8 text-ink sm:px-6 sm:pt-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href={unitHref(unit.id)} className="hover:text-brand">
                {unit.shortTitle}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              Test review
            </li>
          </ol>
        </nav>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy">{unit.shortTitle} test review</h1>
        <p className="mt-4 max-w-[62ch] text-lg text-ink-muted">
          Every term you are likely to see on a {unit.shortTitle} test, in the order it happened. Each one says who or
          what it was, when, which president, and why it mattered. Then test yourself with {items.length} practice
          questions.
        </p>
        <nav aria-label="On this page" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {jump.map((j) => (
              <li key={j.id}>
                <a href={`#${j.id}`} className="inline-block rounded-sm border border-rule px-3 py-1.5 text-sm font-medium hover:border-brand hover:text-brand">
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="in-order" className="pt-14">
          <SectionTitle id="in-order">In time order</SectionTitle>
          <ol className="mt-6 space-y-12">
            {content.periods.map((p) => (
              <li key={p.id} id={p.id} className="scroll-mt-24">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {p.title} <span className="font-normal text-ink-muted">({p.years})</span>
                </h3>
                <p className="mt-2 max-w-[68ch] text-base text-ink">{p.intro}</p>
                <ul className="mt-4">
                  {p.entries.map((e) => (
                    <Entry key={`${p.id}-${e.term}`} entry={e} />
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="presidents" className="pt-16">
          <SectionTitle id="presidents">Which president?</SectionTitle>
          <p className="mt-2 max-w-[62ch] text-base text-ink-muted">Tests often ask which president signed a law or led a fight.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {byPresident.map((p) => (
              <div key={p.name} className="rounded-sm bg-parchment px-5 py-4">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {p.name} <span className="font-normal text-ink-muted">{p.years}</span>
                </h3>
                <p className="text-sm text-ink-muted">{p.program}</p>
                <ul className="mt-3 space-y-1.5 text-base">
                  {p.items.map((e) => (
                    <li key={e.term}>
                      {e.term}
                      {e.year && <span className="text-ink-muted"> ({e.year})</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="books" className="pt-16">
          <SectionTitle id="books">Who wrote it?</SectionTitle>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-base">
              <thead>
                <tr className="border-b border-rule-strong text-sm text-ink-muted">
                  <th scope="col" className="py-2 pr-4 font-semibold">Book</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Author</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Year</th>
                  <th scope="col" className="py-2 font-semibold">About</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b) => (
                  <tr key={b.term} className="border-b border-rule align-top">
                    <th scope="row" className="py-2 pr-4 font-semibold">
                      <cite className="not-italic">{b.term}</cite>
                    </th>
                    <td className="py-2 pr-4">{b.author}</td>
                    <td className="py-2 pr-4 tabular-nums">{b.year}</td>
                    <td className="py-2 text-ink-muted">{b.line.split('. ')[0].replace(/\.$/, '')}.</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="mix-ups" className="pt-16">
          <SectionTitle id="mix-ups">Easy to mix up</SectionTitle>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {content.mixUps.map((m) => (
              <div key={m.pair} className="rounded-sm border border-rule px-4 py-3">
                <dt className="font-semibold text-ink">{m.pair}</dt>
                <dd className="mt-1 text-base text-ink-muted">{m.tell}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 font-display text-lg font-semibold text-ink">Dates and names to double-check</h3>
          <p className="mt-1 max-w-[62ch] text-base text-ink-muted">
            Some study sheets give these differently. This is what the textbooks say.
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-base">
            {content.checkThese.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="practice" className="pt-16">
          <div className="-mx-4 bg-parchment px-4 py-10 sm:mx-0 sm:rounded-sm sm:px-10 sm:py-12">
            <SectionTitle id="practice">Practice test</SectionTitle>
            <p className="mt-2 max-w-[62ch] text-base text-ink-muted">
              {items.length} questions like the ones on a class test. Check each answer to see why it is right.
            </p>
            <CopyLinkButton anchor="practice" label="Copy link to the practice test" className="mt-4" />
            <div className="mt-8">
              <PracticeQuiz items={items} />
            </div>
          </div>
        </section>

        <section aria-labelledby="more" className="pt-16">
          <SectionTitle id="more">Go deeper</SectionTitle>
          <ul className="mt-4 space-y-2 text-base">
            {unit.chapters.map((c) => (
              <li key={c.id}>
                <Link href={chapterHref(c)} className="underline decoration-rule-strong underline-offset-4 hover:text-brand">
                  Chapter {c.number}: {c.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href={studyGuideHref(unit.id)} className="underline decoration-rule-strong underline-offset-4 hover:text-brand">
                The full study guide, with flashcards and writing practice
              </Link>
            </li>
          </ul>
          <h3 className="mt-10 text-sm font-semibold text-ink">Sources</h3>
          <ul className="mt-2 space-y-1 text-sm text-ink-muted">
            {content.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-brand">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </StudyFocusProvider>
  );
}
