'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import type { ChapterPlace, ChapterRef } from '@/data/units';
import { markChapterRead } from '@/lib/readingProgress';

/**
 * The running head of a chapter: where you are in the book, the next and
 * previous chapters, and a thin line showing how far through the chapter you
 * have read. The full table of contents lives in the site header.
 */
export default function ChapterNavBar({ chapter: currentChapter, place }: { chapter: ChapterRef; place: ChapterPlace }) {
  const { prev, next } = place;
  const barRef = useRef<HTMLDivElement>(null);
  const chapterId = currentChapter.id;

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      if (progress > 0.8) markChapterRead(chapterId);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [chapterId]);

  return (
    <nav id="chapter-bar" aria-label="Chapter" className="sticky top-14 z-30 border-b border-rule bg-paper">
      <div className="mx-auto flex h-11 max-w-6xl items-center justify-between gap-4 px-4 text-sm sm:px-6 lg:px-8">
        <p className="flex min-w-0 items-baseline gap-1.5 text-ink-muted">
          <Link href={place.unitHref} className="min-w-0 truncate font-medium text-ink hover:text-brand">
            {place.unitTitle}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="shrink-0 whitespace-nowrap">
            Chapter {currentChapter.number} of {place.count}
          </span>
          <span className="hidden truncate md:inline">
            : <span className="font-medium text-ink">{currentChapter.title}</span>
          </span>
        </p>
        <div className="flex shrink-0 items-center gap-5 font-medium">
          <Link href={place.studyHref} className="hidden text-brand hover:text-brand-hover sm:inline">
            Study guide
          </Link>
          <Link href={`${place.studyHref}#quiz`} className="hidden text-brand hover:text-brand-hover sm:inline">
            Practice quiz
          </Link>
          {prev && (
            <Link href={prev.href} className="hidden text-ink-muted hover:text-brand sm:inline" aria-label={`Previous: Chapter ${prev.number}, ${prev.title}`}>
              Previous
            </Link>
          )}
          {next && (
            <Link href={next.href} className="text-ink hover:text-brand" aria-label={`Next: Chapter ${next.number}, ${next.title}`}>
              Next<span className="hidden sm:inline"> chapter</span>
            </Link>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="h-0.5 w-full">
        <div ref={barRef} className="h-full w-full origin-left bg-brand" style={{ transform: 'scaleX(0)' }} />
      </div>
    </nav>
  );
}
