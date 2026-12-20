import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-boom';
import chapter02 from './chapters/02-mass-culture';
import chapter03 from './chapters/03-new-woman';
import chapter04 from './chapters/04-new-negro';
import chapter05 from './chapters/05-nativism';
import chapter06 from './chapters/06-culture-war';
import chapter07 from './chapters/07-republicans';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const TWENTIES_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'twenties' }));

export const TWENTIES_PARTS: PartDef[] = [
  { title: 'A new consumer culture', years: '1920–1929', firstChapter: 1 },
  { title: 'New voices', years: '1919–1929', firstChapter: 3 },
  { title: 'Backlash and politics', years: '1920–1928', firstChapter: 5 },
];
