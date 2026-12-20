import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-neutrality';
import chapter02 from './chapters/02-entry';
import chapter03 from './chapters/03-over-there';
import chapter04 from './chapters/04-home-front';
import chapter05 from './chapters/05-dissent';
import chapter06 from './chapters/06-peace';
import chapter07 from './chapters/07-aftermath';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const GREAT_WAR_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'great-war' }));

export const GREAT_WAR_PARTS: PartDef[] = [
  { title: 'Road to war', years: '1914–1917', firstChapter: 1 },
  { title: 'A nation at war', years: '1917–1919', firstChapter: 3 },
  { title: 'Peace and unrest', years: '1918–1920', firstChapter: 6 },
];
