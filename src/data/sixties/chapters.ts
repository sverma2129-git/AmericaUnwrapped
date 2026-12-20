import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-frontier';
import chapter02 from './chapters/02-marches';
import chapter03 from './chapters/03-voting';
import chapter04 from './chapters/04-society';
import chapter05 from './chapters/05-fracture';
import chapter06 from './chapters/06-movements';
import chapter07 from './chapters/07-backlash';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const SIXTIES_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'sixties' }));

export const SIXTIES_PARTS: PartDef[] = [
  { title: 'Promise', years: '1960–1965', firstChapter: 1 },
  { title: 'Turmoil', years: '1962–1968', firstChapter: 5 },
  { title: 'New claims and backlash', years: '1966–1975', firstChapter: 6 },
];
