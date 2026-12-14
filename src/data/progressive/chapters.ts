import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-muckrakers';
import chapter02 from './chapters/02-women';
import chapter03 from './chapters/03-cities';
import chapter04 from './chapters/04-colorline';
import chapter05 from './chapters/05-roosevelt';
import chapter06 from './chapters/06-election-1912';
import chapter07 from './chapters/07-wilson';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const PROGRESSIVE_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'progressive' }));

export const PROGRESSIVE_PARTS: PartDef[] = [
  { title: 'Reformers and the people', years: '1874–1920', firstChapter: 1 },
  { title: 'Reform reaches Washington', years: '1901–1916', firstChapter: 5 },
];
