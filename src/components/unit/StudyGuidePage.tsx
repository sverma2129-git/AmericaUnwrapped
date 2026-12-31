import React from 'react';
import CopyLinkButton from '@/components/common/CopyLinkButton';
import type { Metadata } from 'next';
import Link from 'next/link';
import UnitModes from './UnitModes';
import { PRESIDENT_LABELS, type UnitContent } from '@/types/unit';
import { chapterHref, getChapter, studyGuideHref, unitHref } from '@/data/units';
import { buildGlossaryEntries, collectQuizItems } from '@/lib/study';
import Figure from '@/components/common/Figure';
import { StudyFocusProvider } from '@/components/study/guide/StudyFocus';
import SectionBar from '@/components/study/guide/SectionBar';
import StartHere from '@/components/study/guide/StartHere';
import PresidentsExplorer from '@/components/study/guide/PresidentsExplorer';
import TurningPointsTimeline from '@/components/study/guide/TurningPointsTimeline';
import FlashcardStudy from '@/components/study/guide/FlashcardStudy';
import PracticeQuiz from '@/components/study/guide/PracticeQuiz';
import DbqOutlines from '@/components/study/guide/DbqOutlines';
import WritingPractice from '@/components/study/guide/WritingPractice';
import Glossary from '@/components/study/guide/Glossary';
import { canonical, socialMeta } from '@/lib/social';
import { LeqTask, SaqTask } from '@/components/vietnam/layered/CourseTasks';
import PhotoHero from '@/components/common/PhotoHero';

export function studyGuideMetadata(unit: UnitContent): Metadata {
  const questions = collectQuizItems(unit.chapters, unit.study).length;
  const terms = buildGlossaryEntries(unit.chapters, unit.study).length;
  const title = `${unit.shortTitle} study guide`;
  return {
    title,
    description: `Review the ${unit.shortTitle} unit from ${unit.from} to ${unit.to}: the ${(unit.guide.leaders ?? PRESIDENT_LABELS).label.toLowerCase()}, the turning points, ${terms} flashcards, a ${questions}-question practice quiz with explanations, writing practice and a searchable glossary.`,
    ...socialMeta(
      title,
      `A ${questions}-question practice quiz with explanations, flashcards, the turning points and writing practice for the ${unit.shortTitle} unit test. Free, no account.`,
      unit.guide.card,
    ),
    ...canonical(`/${unit.id}/study-guide`),
  };
}

const sectionsFor = (unit: UnitContent) => [
  { id: 'presidents', label: (unit.guide.leaders ?? PRESIDENT_LABELS).label },
  { id: 'turning-points', label: 'Turning points' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'quiz', label: 'Practice quiz' },
  ...(unit.guide.apExam ? [{ id: 'ap-exam', label: 'AP exam practice' }] : []),
  { id: 'essays', label: 'Writing' },
  { id: 'glossary', label: 'Glossary' },
];

function SectionHeader({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <header>
      <h2 id={`${id}-title`} className="font-display text-2xl font-bold tracking-tight text-navy">
        {title}
      </h2>
      {children && <p className="mt-2 max-w-[62ch] text-base text-ink-muted">{children}</p>}
    </header>
  );
}

/** A unit's study guide: presidents (or eras), turning points, flashcards, quiz, writing and glossary. */
export default function StudyGuidePage({ unit }: { unit: UnitContent }) {
  const { guide } = unit;
  const quizItems = collectQuizItems(unit.chapters, unit.study);
  const glossary = buildGlossaryEntries(unit.chapters, unit.study);
  const chapterRefs = unit.chapters.map((c) => ({ unit: c.unit, id: c.id, number: c.number, title: c.title }));
  const chapterLink = (id: string) => {
    const c = getChapter(unit, id);
    return c && { href: chapterHref(c), number: c.number, title: c.title, imageId: c.leadImageId };
  };
  const reviewNotes = Object.fromEntries(
    unit.chapters.flatMap((c) => {
      const d = unit.study[c.id];
      return d ? [[c.id, { takeaways: d.briefing.examTakeaways, terms: [...d.briefing.keyTerms, ...d.flashcards] }]] : [];
    }),
  );
  const sourceBased = quizItems.filter((i) => i.question.imageId || i.question.quoteId).length;

  const counts = {
    chapters: unit.chapters.length,
    turningPoints: guide.turningPoints.length,
    terms: glossary.length,
    questions: quizItems.length,
    essays: guide.writingPractice.length + guide.dbqPrompts.length,
  };

  return (
    <StudyFocusProvider chapters={chapterRefs}>
      <PhotoHero photo={guide.hero}>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">{unit.shortTitle} study guide</h1>
      </PhotoHero>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-ink">
        {/* Orient: what the unit is, what the test asks, where to begin */}
        <header className="pt-8 pb-12 sm:pt-12 sm:pb-16">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href={unitHref(unit.id)} className="hover:text-brand">
                  {unit.shortTitle}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                Study guide
              </li>
            </ol>
          </nav>
          <UnitModes
            className="mt-4"
            current="guide"
            readHref={chapterHref(unit.chapters[0])}
            guideHref={studyGuideHref(unit.id)}
            quizHref={`${studyGuideHref(unit.id)}#quiz`}
          />
          {unit.testReview && (
            <p className="mt-3 text-base">
              <Link
                href={`/${unit.id}/test-review`}
                className="font-semibold text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand"
              >
                Test tomorrow? Review every term in time order, then take a practice test
              </Link>
            </p>
          )}
          <p className="mt-3 text-sm text-ink-muted">
            For AP classes, this is part of AP U.S. History Unit {unit.ap.unit} ({unit.ap.years}).{' '}
            <Link href="/ap" className="underline decoration-rule-strong underline-offset-4 hover:text-brand hover:decoration-brand">
              See how our units match the AP units
            </Link>
          </p>

          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
            <div>
              <h2 className="mt-4 font-display text-lg font-bold text-navy">What the test keeps asking</h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {guide.bigIdeas.map((idea) => (
                  <li key={idea.question} className="rounded-sm bg-parchment px-4 py-3">
                    <p className="font-display font-semibold text-ink">{idea.question}</p>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {idea.topics.map((t, i) => (
                        <React.Fragment key={t.label}>
                          {i > 0 && ', '}
                          <Link
                            href={chapterLink(t.chapterId)?.href ?? unitHref(unit.id)}
                            className="underline decoration-rule-strong underline-offset-4 hover:text-brand hover:decoration-brand"
                          >
                            {t.label}
                          </Link>
                        </React.Fragment>
                      ))}
                    </p>
                  </li>
                ))}
              </ul>
              <StartHere counts={counts} leadersTitle={(guide.leaders ?? PRESIDENT_LABELS).title} />
            </div>

            {/* After the start list on small screens, beside the intro on wide ones */}
            {guide.figureId && (
              <div className="max-w-md lg:max-w-none lg:mt-2">
                <Figure imageId={guide.figureId} />
              </div>
            )}
          </div>
        </header>

        <SectionBar sections={sectionsFor(unit)} />

        {/* Understand */}
        <section id="presidents" aria-labelledby="presidents-title" className="pt-14 sm:pt-20">
          <SectionHeader id="presidents" title={(guide.leaders ?? PRESIDENT_LABELS).title} />
          <div className="mt-8">
            <PresidentsExplorer presidencies={guide.presidencies} from={unit.from} to={unit.to} labels={guide.leaders} />
          </div>
        </section>

        <section id="turning-points" aria-labelledby="turning-points-title" className="pt-16 sm:pt-24">
          <SectionHeader id="turning-points" title="Turning points" />
          <div className="mt-10">
            <TurningPointsTimeline
              presidencies={guide.presidencies}
              turningPoints={guide.turningPoints.map((tp) => ({ ...tp, chapter: chapterLink(tp.chapterId) }))}
            />
          </div>
        </section>

        {/* Remember */}
        <section id="flashcards" aria-labelledby="flashcards-title" className="pt-16 sm:pt-24">
          <SectionHeader id="flashcards" title="Flashcards" />
          <div className="mt-6">
            <FlashcardStudy entries={glossary} />
          </div>
        </section>

        {/* Practice */}
        <section id="quiz" aria-labelledby="quiz-title" className="pt-16 sm:pt-24">
          <div className="-mx-4 sm:mx-0 bg-parchment px-4 py-10 sm:rounded-sm sm:px-10 sm:py-12">
            <SectionHeader id="quiz" title="Practice quiz">
              {counts.questions} questions. {sourceBased} start with a picture or a quotation, like the AP exam.
            </SectionHeader>
            <CopyLinkButton anchor="quiz" label="Copy link to the quiz" className="mt-4" />
            <div className="mt-8">
              <PracticeQuiz items={quizItems} notes={reviewNotes} />
            </div>
          </div>
        </section>

        {guide.apExam && (
          <section id="ap-exam" aria-labelledby="ap-exam-title" className="pt-16 sm:pt-24">
            <SectionHeader id="ap-exam" title="AP exam practice">
              The free-response section changed for the May 2027 exam. Each short-answer question now starts with a
              source: a historian&rsquo;s argument, then a primary source, then a picture or map. The long essay covers
              about half the course. These follow that format.
            </SectionHeader>
            <div className="mt-10 space-y-14">
              {guide.apExam.saqs.map((task, i) => (
                <SaqTask key={i} task={task} />
              ))}
              <LeqTask task={guide.apExam.leq} wide />
            </div>
          </section>
        )}

        <section id="essays" aria-labelledby="essays-title" className="pt-16 sm:pt-24">
          <SectionHeader id="essays" title="Writing practice" />
          <div className="mt-8">
            <WritingPractice prompts={guide.writingPractice.map((w) => ({ ...w, chapter: chapterLink(w.chapterId) }))} />
            <h3 className="mb-6 mt-14 font-display text-xl font-bold text-navy">For AP classes</h3>
            <DbqOutlines
              heading={guide.pastExamHeading}
              prompts={guide.dbqPrompts}
              pastQuestions={guide.pastExamQuestions}
              pastQuestionsUrl={guide.pastExamQuestionsUrl}
            />
          </div>
        </section>

        {/* Look up */}
        <section id="glossary" aria-labelledby="glossary-title" className="pt-16 sm:pt-24 pb-20">
          <SectionHeader id="glossary" title="Glossary" />
          <div className="mt-6">
            <Glossary entries={glossary} />
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
          <Link href={unitHref(unit.id)} className="font-semibold text-ink-muted hover:text-brand">
            Back to the {unit.shortTitle} unit
          </Link>
          <Link href={chapterHref(unit.chapters[0])} className="rounded-sm bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-hover">
            Start Chapter 1
          </Link>
        </footer>
      </div>
    </StudyFocusProvider>
  );
}
