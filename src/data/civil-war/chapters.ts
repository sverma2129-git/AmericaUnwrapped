import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-expansion';
import chapter02 from './chapters/02-slavery-west';
import chapter03 from './chapters/03-secession';
import chapter04 from './chapters/04-war-begins';
import chapter05 from './chapters/05-emancipation';
import chapter06 from './chapters/06-turning-point';
import chapter07 from './chapters/07-victory';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const CIVIL_WAR_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'civil-war' }));

export const CIVIL_WAR_PARTS: PartDef[] = [
  { title: 'The road to war', years: '1844–1861', firstChapter: 1 },
  { title: 'The Civil War', years: '1861–1865', firstChapter: 4 },
];
