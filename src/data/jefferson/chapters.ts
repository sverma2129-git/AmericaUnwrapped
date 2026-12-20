import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-society';
import chapter02 from './chapters/02-jefferson';
import chapter03 from './chapters/03-louisiana';
import chapter04 from './chapters/04-embargo';
import chapter05 from './chapters/05-war';
import chapter06 from './chapters/06-market';
import chapter07 from './chapters/07-nation';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const JEFFERSON_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'jefferson' }));

export const JEFFERSON_PARTS: PartDef[] = [
  { title: 'Jefferson’s America', years: '1800–1805', firstChapter: 1 },
  { title: 'Expansion and war', years: '1803–1815', firstChapter: 3 },
  { title: 'After the war', years: '1815–1825', firstChapter: 6 },
];
