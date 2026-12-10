import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-industry';
import chapter02 from './chapters/02-business';
import chapter03 from './chapters/03-labor';
import chapter04 from './chapters/04-immigrants';
import chapter05 from './chapters/05-city';
import chapter06 from './chapters/06-south';
import chapter07 from './chapters/07-populists';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const GILDED_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'gilded' }));

export const GILDED_PARTS: PartDef[] = [
  { title: 'Industry and labor', years: '1865–1901', firstChapter: 1 },
  { title: 'Cities, the South and politics', years: '1865–1900', firstChapter: 4 },
];
