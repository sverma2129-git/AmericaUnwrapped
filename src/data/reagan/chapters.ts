import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-revolution-1981';
import chapter02 from './chapters/02-reaganomics';
import chapter03 from './chapters/03-cold-war-buildup';
import chapter04 from './chapters/04-morning-in-america';
import chapter05 from './chapters/05-iran-contra';
import chapter06 from './chapters/06-gorbachev';
import chapter07 from './chapters/07-cold-war-ends';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const REAGAN_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'reagan' }));

export const REAGAN_PARTS: PartDef[] = [
  { title: 'Reagan at home', years: '1981–1989', firstChapter: 1 },
  { title: 'The end of the Cold War', years: '1983–1991', firstChapter: 5 },
];
