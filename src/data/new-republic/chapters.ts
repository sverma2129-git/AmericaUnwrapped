import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-confederation';
import chapter02 from './chapters/02-crisis';
import chapter03 from './chapters/03-convention';
import chapter04 from './chapters/04-ratification';
import chapter05 from './chapters/05-hamilton';
import chapter06 from './chapters/06-abroad';
import chapter07 from './chapters/07-election-1800';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const NEW_REPUBLIC_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'new-republic' }));

export const NEW_REPUBLIC_PARTS: PartDef[] = [
  { title: 'A new government is tried', years: '1776–1787', firstChapter: 1 },
  { title: 'The Constitution', years: '1787–1791', firstChapter: 3 },
  { title: 'The 1790s', years: '1789–1801', firstChapter: 5 },
];
