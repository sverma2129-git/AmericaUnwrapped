import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-native-america';
import chapter02 from './chapters/02-contact';
import chapter03 from './chapters/03-new-spain';
import chapter04 from './chapters/04-chesapeake';
import chapter05 from './chapters/05-new-england';
import chapter06 from './chapters/06-restoration';
import chapter07 from './chapters/07-british-empire';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const COLONIES_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'colonies' }));

export const COLONIES_PARTS: PartDef[] = [
  { title: 'Two worlds meet', years: 'Ancient times to 1692', firstChapter: 1 },
  { title: 'The English colonies', years: '1607–1742', firstChapter: 4 },
];
