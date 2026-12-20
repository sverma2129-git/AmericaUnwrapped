import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-outward';
import chapter02 from './chapters/02-spanish-war';
import chapter03 from './chapters/03-debate-empire';
import chapter04 from './chapters/04-philippines';
import chapter05 from './chapters/05-asia';
import chapter06 from './chapters/06-big-stick';
import chapter07 from './chapters/07-dollars';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const EMPIRE_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'empire' }));

export const EMPIRE_PARTS: PartDef[] = [
  { title: 'Looking outward', years: '1867–1898', firstChapter: 1 },
  { title: 'A new empire', years: '1898–1902', firstChapter: 3 },
  { title: 'Power abroad', years: '1899–1917', firstChapter: 5 },
];
