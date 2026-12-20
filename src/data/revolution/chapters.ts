import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-new-rules';
import chapter02 from './chapters/02-stamp-act';
import chapter03 from './chapters/03-townshend';
import chapter04 from './chapters/04-breaking';
import chapter05 from './chapters/05-independence';
import chapter06 from './chapters/06-war';
import chapter07 from './chapters/07-society';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const REVOLUTION_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'revolution' }));

export const REVOLUTION_PARTS: PartDef[] = [
  { title: 'The road to conflict', years: '1763–1773', firstChapter: 1 },
  { title: 'Break with Britain', years: '1773–1776', firstChapter: 4 },
  { title: 'War and its effects', years: '1775–1783', firstChapter: 6 },
];
