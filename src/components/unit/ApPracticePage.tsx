import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import UnitModes from './UnitModes';
import type { UnitContent } from '@/types/unit';
import { apPracticeHref, chapterHref, studyGuideHref, unitHref } from '@/data/units';
import { collectQuizItems } from '@/lib/study';
import { StudyFocusProvider } from '@/components/study/guide/StudyFocus';
import PracticeQuiz from '@/components/study/guide/PracticeQuiz';
import DbqOutlines from '@/components/study/guide/DbqOutlines';
import { LeqTask, SaqTask } from '@/components/vietnam/layered/CourseTasks';
import PhotoHero from '@/components/common/PhotoHero';
import { canonical, socialMeta } from '@/lib/social';

const PAST_QUESTIONS_URL = 'https://apcentral.collegeboard.org/courses/ap-united-states-history/exam/past-exam-questions';
const textLink = 'font-semibold text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';
const heading = 'font-display text-2xl font-bold tracking-tight text-navy';

export function apPracticeMetadata(unit: UnitContent): Metadata {
  const title = `${unit.shortTitle} AP exam practice`;
  const description = `AP U.S. History practice for the ${unit.shortTitle.replace(/^The /, '')} unit: source-based multiple choice, short-answer questions, a long essay and document-based questions. Written independently.`;
  return {
    title,
    description,
    ...socialMeta(title, description, unit.guide.card),
    ...canonical(apPracticeHref(unit.id)),
  };
}

/** A unit's AP exam practice, kept apart from its study guide for class tests. */
export default function ApPracticePage({ unit }: { unit: UnitContent }) {
  const { guide } = unit;
  const sources = collectQuizItems(unit.chapters, unit.study).filter((i) => i.question.imageId || i.question.quoteId);
  const chapterRefs = unit.chapters.map((c) => ({ unit: c.unit, id: c.id, number: c.number, title: c.title }));
  const parts = [
    ...(sources.length ? [{ id: 'multiple-choice', label: 'Multiple choice' }] : []),
    ...(guide.apExam ? [{ id: 'short-answer', label: 'Short answer' }, { id: 'long-essay', label: 'Long essay' }] : []),
    { id: 'dbq', label: 'Document-based question' },
  ];

  return (
    <StudyFocusProvider chapters={chapterRefs}>
      <PhotoHero photo={guide.hero}>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">{unit.shortTitle} AP exam practice</h1>
      </PhotoHero>
      <div className="mx-auto max-w-6xl px-4 pb-20 text-ink sm:px-6 lg:px-8">
        <header className="pt-8 sm:pt-12">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href={unitHref(unit.id)} className="hover:text-brand">
                  {unit.shortTitle}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                AP exam practice
              </li>
            </ol>
          </nav>
          <UnitModes
            className="mt-4"
            current="ap"
            readHref={chapterHref(unit.chapters[0])}
            guideHref={studyGuideHref(unit.id)}
            quizHref={`${studyGuideHref(unit.id)}#quiz`}
            apHref={apPracticeHref(unit.id)}
          />
          <p className="mt-6 max-w-[62ch] font-serif text-xl leading-snug text-ink">
            This page is for the AP U.S. History exam. This unit is part of AP Unit {unit.ap.unit} ({unit.ap.years}).
          </p>
          <p className="mt-3 max-w-[62ch] text-base text-ink-muted">
            Studying for a class test instead?{' '}
            <Link href={studyGuideHref(unit.id)} className={textLink}>
              Use the study guide
            </Link>
            . These questions are our own, written independently of the College Board.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {parts.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`} className={`inline-block py-1.5 ${textLink}`}>
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </header>

        {sources.length > 0 && (
          <section id="multiple-choice" aria-labelledby="multiple-choice-title" className="scroll-mt-24 pt-16 sm:pt-24">
            <h2 id="multiple-choice-title" className={heading}>
              Multiple choice
            </h2>
            <p className="mt-2 max-w-[62ch] text-base text-ink-muted">
              {sources.length} questions. Each starts with a picture or a quotation, as the exam&rsquo;s do.
            </p>
            <div className="mt-8">
              <PracticeQuiz items={sources} showChapter={false} />
            </div>
          </section>
        )}

        {guide.apExam && (
          <>
            <section id="short-answer" aria-labelledby="short-answer-title" className="scroll-mt-24 pt-16 sm:pt-24">
              <h2 id="short-answer-title" className={heading}>
                Short answer
              </h2>
              <p className="mt-2 max-w-[62ch] text-base text-ink-muted">
                The free-response section changed for the May 2027 exam. Each short-answer question now starts with a
                source: a historian&rsquo;s argument, then a primary source, then a picture or map.
              </p>
              <div className="mt-10 space-y-14">
                {guide.apExam.saqs.map((task, i) => (
                  <SaqTask key={i} task={task} />
                ))}
              </div>
            </section>
            <section id="long-essay" aria-labelledby="long-essay-title" className="scroll-mt-24 pt-16 sm:pt-24">
              <h2 id="long-essay-title" className={heading}>
                Long essay
              </h2>
              <p className="mt-2 max-w-[62ch] text-base text-ink-muted">The long essay covers about half the course.</p>
              <div className="mt-10">
                <LeqTask task={guide.apExam.leq} wide />
              </div>
            </section>
          </>
        )}

        <section id="dbq" aria-labelledby="dbq-title" className="scroll-mt-24 pt-16 sm:pt-24">
          <h2 id="dbq-title" className={heading}>
            Document-based question
          </h2>
          <p className="mt-2 max-w-[62ch] text-base text-ink-muted">
            For real questions from past exams, see the{' '}
            <a href={PAST_QUESTIONS_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
              College Board&rsquo;s past exam questions
            </a>
            .
          </p>
          <div className="mt-8">
            <DbqOutlines
              heading={guide.pastExamHeading}
              prompts={guide.dbqPrompts}
              pastQuestions={guide.pastExamQuestions}
              pastQuestionsUrl={guide.pastExamQuestionsUrl}
            />
          </div>
        </section>
      </div>
    </StudyFocusProvider>
  );
}
