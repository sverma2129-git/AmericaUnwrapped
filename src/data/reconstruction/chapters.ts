import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-freedom';
import chapter02 from './chapters/02-johnson';
import chapter03 from './chapters/03-congress';
import chapter04 from './chapters/04-voting';
import chapter05 from './chapters/05-labor';
import chapter06 from './chapters/06-violence';
import chapter07 from './chapters/07-end';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const RECONSTRUCTION_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'reconstruction' }));

export const RECONSTRUCTION_PARTS: PartDef[] = [
  { title: 'Rebuilding the nation', years: '1865–1870', firstChapter: 1 },
  { title: 'Limits and the end', years: '1865–1877', firstChapter: 5 },
];
