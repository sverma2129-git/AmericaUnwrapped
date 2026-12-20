import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-people';
import chapter02 from './chapters/02-slavery';
import chapter03 from './chapters/03-economies';
import chapter04 from './chapters/04-awakening';
import chapter05 from './chapters/05-enlightenment';
import chapter06 from './chapters/06-continent';
import chapter07 from './chapters/07-seven-years-war';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const PROVINCIAL_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'provincial' }));

export const PROVINCIAL_PARTS: PartDef[] = [
  { title: 'People and work', years: '1672–1763', firstChapter: 1 },
  { title: 'Faith and reason', years: '1711–1754', firstChapter: 4 },
  { title: 'The struggle for the continent', years: '1688–1763', firstChapter: 6 },
];
