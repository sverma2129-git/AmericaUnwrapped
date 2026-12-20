import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-people';
import chapter02 from './chapters/02-transport';
import chapter03 from './chapters/03-factory';
import chapter04 from './chapters/04-cotton';
import chapter05 from './chapters/05-slavery';
import chapter06 from './chapters/06-reform';
import chapter07 from './chapters/07-abolition';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const ANTEBELLUM_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'antebellum' }));

export const ANTEBELLUM_PARTS: PartDef[] = [
  { title: 'A market society', years: '1807–1860', firstChapter: 1 },
  { title: 'The slave South', years: '1793–1860', firstChapter: 4 },
  { title: 'Revival and reform', years: '1800–1848', firstChapter: 6 },
];
