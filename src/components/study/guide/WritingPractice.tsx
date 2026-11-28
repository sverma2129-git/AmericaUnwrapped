import React from 'react';
import Link from 'next/link';
import { getChapter } from '@/data/vietnam/chapters';
import { WRITING_PRACTICE } from '@/data/vietnam/studyGuide';

/**
 * Paragraph-length writing practice for regular classes. The sample answer starts
 * closed so the student writes first and then compares.
 */
export default function WritingPractice() {
  return (
    <div>
      <h3 className="font-display text-lg font-bold text-navy">Short answers</h3>
      <p className="mt-1 max-w-[62ch] text-ink-muted">
        For any U.S. History class. Write one paragraph on paper, then open the sample and compare.
      </p>
      <ol className="mt-5 grid gap-4 md:grid-cols-2">
        {WRITING_PRACTICE.map((item) => {
          const chapter = getChapter(item.chapterId);
          return (
            <li key={item.question} className="rounded-sm border border-rule bg-surface p-5">
              <p className="font-display text-base font-semibold leading-snug text-ink">{item.question}</p>
              {chapter && (
                <p className="mt-1 text-sm">
                  <Link href={`/vietnam/${chapter.id}`} className="text-ink-muted underline decoration-rule-strong underline-offset-4 hover:text-brand">
                    Chapter {chapter.number}: {chapter.title}
                  </Link>
                </p>
              )}
              <details className="group mt-3">
                <summary className="flex min-h-11 cursor-pointer list-none items-center text-sm font-semibold text-brand [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Show what to include and a sample</span>
                  <span className="hidden group-open:inline">Hide the sample</span>
                </summary>
                <p className="mt-2 text-sm font-semibold text-ink">A good answer includes</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-muted marker:text-brand">
                  {item.include.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm font-semibold text-ink">Sample answer</p>
                <p className="mt-1 text-base leading-relaxed text-ink">{item.sample}</p>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
