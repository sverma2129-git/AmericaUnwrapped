import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-the-break-in';
import chapter02 from './chapters/02-hearings-and-tapes';
import chapter03 from './chapters/03-nixon-resigns';
import chapter04 from './chapters/04-ford-pardon-reforms';
import chapter05 from './chapters/05-gas-lines-inflation';
import chapter06 from './chapters/06-carter-hostages';
import chapter07 from './chapters/07-new-right-1980';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const WATERGATE_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'watergate' }));

export const WATERGATE_PARTS: PartDef[] = [
  { title: 'Watergate', years: '1972–1974', firstChapter: 1 },
  { title: 'After Watergate', years: '1974–1981', firstChapter: 4 },
];
