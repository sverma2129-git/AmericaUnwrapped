import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { UnitContent } from '@/types/unit';
import { chapterPlace, chapterRef, getChapter } from '@/data/units';
import ChapterNavBar from '@/components/vietnam/ChapterNavBar';
import ChapterContent from '@/components/vietnam/ChapterContent';
import LayeredChapter from '@/components/vietnam/layered/LayeredChapter';
import { canonical, jsonLd, siteUrl, socialMeta } from '@/lib/social';

export type ChapterParams = Promise<{ slug: string }>;

/** One static page per chapter. */
export function chapterParams(unit: UnitContent) {
  return unit.chapters.map((chapter) => ({ slug: chapter.id }));
}

export async function chapterMetadata(unit: UnitContent, params: ChapterParams): Promise<Metadata> {
  const chapter = getChapter(unit, (await params).slug);
  if (!chapter) return { title: 'Chapter not found' };
  const title = `Chapter ${chapter.number}: ${chapter.title}`;
  return {
    title,
    description: chapter.summary,
    ...socialMeta(title, chapter.subtitle, chapter.id),
    ...canonical(`/${unit.id}/${chapter.id}`),
  };
}

/** A chapter in either layout, with the running head above it. */
export default async function ChapterPage({ unit, params }: { unit: UnitContent; params: ChapterParams }) {
  const chapter = getChapter(unit, (await params).slug);
  if (!chapter) notFound();

  const place = chapterPlace(unit, chapter);
  const study = unit.study[chapter.id];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        // Structured data so search engines can show the chapter as a free lesson.
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@type': 'LearningResource',
            name: `Chapter ${chapter.number}: ${chapter.title}`,
            description: chapter.summary,
            url: siteUrl(`/${unit.id}/${chapter.id}`),
            inLanguage: 'en-US',
            educationalLevel: 'High school',
            learningResourceType: 'Lesson',
            isAccessibleForFree: true,
            isPartOf: { '@type': 'CreativeWorkSeries', name: unit.title, url: siteUrl(`/${unit.id}`) },
            publisher: { '@type': 'Organization', name: 'America Unwrapped' },
          }),
        }}
      />
      <ChapterNavBar chapter={chapterRef(chapter)} place={place} />
      <div className="w-full">
        {chapter.layout === 'layered' && chapter.story ? (
          <LayeredChapter chapter={chapter} study={study} place={place} />
        ) : (
          <ChapterContent chapter={chapter} study={study} place={place} />
        )}
      </div>
    </div>
  );
}
