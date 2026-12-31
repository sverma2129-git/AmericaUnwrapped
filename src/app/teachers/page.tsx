import type { Metadata } from 'next';
import Link from 'next/link';
import CopyLinkButton from '@/components/common/CopyLinkButton';
import Disclosure from '@/components/common/Disclosure';
import type { UnitContent } from '@/types/unit';
import { UNITS, chapterCount, chapterHref, studyGuideHref, unitHref } from '@/data/units';
import { collectQuizQuestions, storyMinutes } from '@/lib/study';
import { canonical, socialMeta } from '@/lib/social';

const ONE_UNIT = UNITS.length === 1 ? UNITS[0] : undefined;

const DESCRIPTION = ONE_UNIT
  ? `The ${ONE_UNIT.shortTitle} unit at a glance for teachers: what each chapter asks, how long the reading takes, and links to post for your class.`
  : 'Every unit at a glance for teachers: what each chapter asks, how long the reading takes, and links to post for your class.';

export const metadata: Metadata = {
  title: 'For teachers',
  description: DESCRIPTION,
  ...socialMeta(ONE_UNIT ? `For teachers: the ${ONE_UNIT.shortTitle} unit` : 'For teachers', DESCRIPTION),
  ...canonical('/teachers'),
};

const textLink = 'font-medium text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';
const heading = 'font-display text-2xl font-bold text-navy';

/** Notes to paste into Google Classroom: the whole unit and its study guide. */
function notes(unit: UnitContent) {
  return [
    {
      title: 'The whole unit',
      message: `${unit.title}, ${unit.from}–${unit.to}, in ${chapterCount(unit.chapters.length)} told through the records of the time. Free, no account needed.`,
      path: unitHref(unit.id),
      label: 'Copy the unit note',
    },
    {
      title: 'The study guide',
      message: `${unit.shortTitle} study guide: practice questions, flashcards and a timeline. Free, no account needed.`,
      path: studyGuideHref(unit.id),
      label: 'Copy the study guide note',
    },
  ];
}

export default function TeachersPage() {
  const quizCount = UNITS.reduce((n, u) => n + collectQuizQuestions(u.chapters, u.study).length, 0);
  const many = UNITS.length > 1;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <header>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">For teachers</h1>
        <p className="mt-4 max-w-[46ch] font-serif text-xl leading-snug text-ink">
          {ONE_UNIT
            ? `${ONE_UNIT.title}, ${ONE_UNIT.from} to ${ONE_UNIT.to}, in ${chapterCount(ONE_UNIT.chapters.length)} with a study guide, for U.S. History and AP U.S. History classes.`
            : `${UNITS.length} units, each with a study guide, for U.S. History and AP U.S. History classes.`}
        </p>
        <p className="mt-4 max-w-[62ch] text-base text-ink-muted">
          Free. No ads, accounts or tracking.
        </p>
      </header>

      <div className="mt-12 divide-y divide-rule border-y border-rule">
        {UNITS.map((unit) => (
          <Disclosure key={unit.id} imageId={unit.photo.imageId} title={unit.title} detail={`${unit.from}–${unit.to}, ${chapterCount(unit.chapters.length)}`}>
            <section aria-labelledby={`post-title-${unit.id}`} className="rounded-sm bg-parchment px-5 py-8 sm:px-8">
              <h2 id={`post-title-${unit.id}`} className={heading}>
                {many ? `Post ${unit.title} for your class` : 'Post it for your class'}
              </h2>
              <p className="mt-2 max-w-[60ch] text-base text-ink-muted">
                Each button copies a note and link to paste into Google Classroom.
              </p>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {notes(unit).map((note) => (
                  <li key={note.path} className="flex flex-col rounded-sm border border-rule bg-surface p-5">
                    <h3 className="font-display text-lg font-bold text-navy">{note.title}</h3>
                    <p className="mt-2 flex-1 text-base text-ink">{note.message}</p>
                    <CopyLinkButton path={note.path} message={note.message} label={note.label} className="mt-4" />
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby={`chapters-title-${unit.id}`} className="mt-10">
              <h2 id={`chapters-title-${unit.id}`} className={heading}>
                {many ? `${unit.title}, chapter by chapter` : 'Chapter by chapter'}
              </h2>
              <p className="mt-2 max-w-[62ch] text-base text-ink-muted">
                Reading times cover the story only.
              </p>
              <ol className="mt-8 divide-y divide-rule border-y border-rule">
                {unit.chapters.map((chapter) => {
                  const study = unit.study[chapter.id];
                  return (
                    <li key={chapter.id} className="grid gap-x-8 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto]">
                      <div>
                        <h3 className="font-display text-lg font-bold text-navy">
                          <Link href={chapterHref(chapter)} className="hover:text-brand">
                            {chapter.number}. {chapter.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-base text-ink">{study?.bigQuestion ?? chapter.subtitle}</p>
                        <p className="mt-1 text-sm text-ink-muted">
                          {chapter.timeframe}. About {storyMinutes(chapter)} minutes of reading,{' '}
                          {study?.quiz.length ?? 0} practice questions.
                        </p>
                      </div>
                      <CopyLinkButton path={chapterHref(chapter)} context={chapter.title} className="content-start self-start" />
                    </li>
                  );
                })}
              </ol>
            </section>
          </Disclosure>
        ))}
      </div>

      <section aria-labelledby="know-title" className="mt-16">
        <h2 id="know-title" className={heading}>
          Before you assign it
        </h2>
        <ul className="reading mt-4 list-disc space-y-3 pl-5 text-ink marker:text-brand">
          {UNITS.filter((u) => u.contentNote).map((u) => (
            <li key={u.id}>{many ? `${u.title}: ${u.contentNote}` : u.contentNote}</li>
          ))}
          <li>Nothing is sent to you. To see how a student did, ask them to show you the results after the quiz.</li>
          <li>
            {many ? 'The study guides have' : 'The study guide has'} {quizCount} practice questions. They aren’t your test, so tell students which chapters
            yours covers.
          </li>
          <li>
            Footnotes name the sources. Check any source you plan to teach from, and see{' '}
            <Link href="/about" className={textLink}>
              About Us
            </Link>{' '}
            for how the site handles quotations.
          </li>
        </ul>
      </section>
    </div>
  );
}
