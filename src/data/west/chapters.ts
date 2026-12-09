import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-peoples';
import chapter02 from './chapters/02-chinese';
import chapter03 from './chapters/03-moving';
import chapter04 from './chapters/04-cattle';
import chapter05 from './chapters/05-myth';
import chapter06 from './chapters/06-tribes';
import chapter07 from './chapters/07-farming';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const WEST_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'west' }));

export const WEST_PARTS: PartDef[] = [
  { title: 'Peoples and newcomers', years: '1848–1890', firstChapter: 1 },
  { title: 'Image, conquest and farming', years: '1862–1893', firstChapter: 5 },
];
