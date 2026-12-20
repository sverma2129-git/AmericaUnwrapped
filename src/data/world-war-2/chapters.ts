import { ChapterData } from '@/types/vietnam';
import type { PartDef } from '@/types/unit';
import chapter01 from './chapters/01-isolation';
import chapter02 from './chapters/02-entry';
import chapter03 from './chapters/03-home-front';
import chapter04 from './chapters/04-rights';
import chapter05 from './chapters/05-incarceration';
import chapter06 from './chapters/06-europe';
import chapter07 from './chapters/07-pacific';

/** Each chapter lives in ./chapters/; this module orders them and marks their unit. */
export const WORLD_WAR_2_CHAPTERS: ChapterData[] = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07]
  .sort((a, b) => a.number - b.number)
  .map((c) => ({ ...c, unit: 'world-war-2' }));

export const WORLD_WAR_2_PARTS: PartDef[] = [
  { title: 'Road to war', years: '1921–1941', firstChapter: 1 },
  { title: 'The home front', years: '1941–1945', firstChapter: 3 },
  { title: 'Winning the war', years: '1942–1945', firstChapter: 6 },
];
