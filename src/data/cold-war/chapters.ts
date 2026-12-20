import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-containment';
import chapter02 from './chapters/02-korea';
import chapter03 from './chapters/03-red-scare';
import chapter04 from './chapters/04-affluence';
import chapter05 from './chapters/05-culture';
import chapter06 from './chapters/06-courts';
import chapter07 from './chapters/07-montgomery';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const COLD_WAR_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'cold-war' }));

export const COLD_WAR_PARTS: PartDef[] = [
  { title: 'Rivalry abroad', years: '1945–1961', firstChapter: 1 },
  { title: 'Life at home', years: '1945–1960', firstChapter: 3 },
  { title: 'Civil rights', years: '1946–1956', firstChapter: 6 },
];
