import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-new-order';
import chapter02 from './chapters/02-clinton';
import chapter03 from './chapters/03-digital';
import chapter04 from './chapters/04-terror';
import chapter05 from './chapters/05-hardtimes';
import chapter06 from './chapters/06-change';
import chapter07 from './chapters/07-disputes';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const GLOBALIZATION_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'globalization' }));

export const GLOBALIZATION_PARTS: PartDef[] = [
  { title: 'After the Cold War', years: '1989–2000', firstChapter: 1 },
  { title: 'War and crisis', years: '2001–2008', firstChapter: 4 },
  { title: 'Change and dispute', years: '2008–2015', firstChapter: 6 },
];
