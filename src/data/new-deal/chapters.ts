import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-crash';
import chapter02 from './chapters/02-hard-times';
import chapter03 from './chapters/03-culture';
import chapter04 from './chapters/04-hoover';
import chapter05 from './chapters/05-hundred-days';
import chapter06 from './chapters/06-second';
import chapter07 from './chapters/07-limits';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const NEW_DEAL_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'new-deal' }));

export const NEW_DEAL_PARTS: PartDef[] = [
  { title: 'Collapse', years: '1929–1940', firstChapter: 1 },
  { title: 'Responses', years: '1929–1933', firstChapter: 3 },
  { title: 'The New Deal', years: '1933–1940', firstChapter: 5 },
];
