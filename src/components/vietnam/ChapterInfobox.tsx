import React from 'react';
import { CHAPTER_COUNT, getChapterPart } from '@/data/vietnam/chapters';
import { ALL_CHAPTERS_STUDY_DATA } from '@/data/vietnam/studyData';
import { storyMinutes } from '@/lib/study';
import type { ChapterData } from '@/types/vietnam';

/** First few names from a list, without repeats, for a compact row. */
function names(...lists: string[][]): string[] {
  return Array.from(new Set(lists.flat()));
}

/**
 * The chapter at a glance, set like an encyclopedia infobox: a title bar and a
 * few ruled rows of plain facts. Everything comes from the chapter's own data.
 */
export default function ChapterInfobox({ chapter }: { chapter: ChapterData }) {
  const part = getChapterPart(chapter);
  const study = ALL_CHAPTERS_STUDY_DATA[chapter.id];
  const washington = names(chapter.washington.keyActors).slice(0, 3);
  const hanoi = names(chapter.hanoi.keyActors).filter((n) => !washington.includes(n)).slice(0, 3);
  const terms = (study?.briefing.keyTerms ?? []).map((t) => t.term.replace(/\s*\([^)]*\)\s*$/, '')).slice(0, 3);

  const rows: { label: string; value: string }[] = [
    { label: 'Years', value: chapter.timeframe },
    { label: 'Chapter', value: `${chapter.number} of ${CHAPTER_COUNT}${part ? `, in Part ${part.number}: ${part.title}` : ''}` },
    { label: 'Reading', value: `About ${storyMinutes(chapter)} minutes` },
    washington.length ? { label: 'Washington', value: washington.join(', ') } : null,
    hanoi.length ? { label: 'Hanoi', value: hanoi.join(', ') } : null,
    terms.length ? { label: 'Key terms', value: terms.join(', ') } : null,
  ].filter((r): r is { label: string; value: string } => r !== null);

  return (
    <aside aria-label="Chapter facts" className="rounded-sm border border-rule bg-surface">
      <p className="border-b border-rule bg-navy-tint px-4 py-2.5 text-center font-display text-base font-bold leading-snug text-navy">
        {chapter.title}
      </p>
      <dl className="divide-y divide-rule text-sm">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 px-4 py-2.5">
            <dt className="font-semibold text-ink">{row.label}</dt>
            <dd className="text-ink-muted">{row.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
