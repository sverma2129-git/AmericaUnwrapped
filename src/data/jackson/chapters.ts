import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-democracy';
import chapter02 from './chapters/02-white-house';
import chapter03 from './chapters/03-nullification';
import chapter04 from './chapters/04-removal';
import chapter05 from './chapters/05-bank';
import chapter06 from './chapters/06-whigs';
import chapter07 from './chapters/07-limits';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const JACKSON_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'jackson' }));

export const JACKSON_PARTS: PartDef[] = [
  { title: 'A new politics', years: '1824–1833', firstChapter: 1 },
  { title: 'Power tested', years: '1828–1839', firstChapter: 3 },
  { title: 'Parties and limits', years: '1834–1842', firstChapter: 6 },
];
