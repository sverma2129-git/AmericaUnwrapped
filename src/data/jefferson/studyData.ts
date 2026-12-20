import { ChapterStudyData } from '@/types/study';
import { JE_SOCIETY_STUDY_DATA } from './study/01-society';
import { JE_JEFFERSON_STUDY_DATA } from './study/02-jefferson';
import { JE_LOUISIANA_STUDY_DATA } from './study/03-louisiana';
import { JE_EMBARGO_STUDY_DATA } from './study/04-embargo';
import { JE_WAR_STUDY_DATA } from './study/05-war';
import { JE_MARKET_STUDY_DATA } from './study/06-market';
import { JE_NATION_STUDY_DATA } from './study/07-nation';

/** Study data for each chapter of this unit, by chapter id. */
export const JEFFERSON_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [JE_SOCIETY_STUDY_DATA, JE_JEFFERSON_STUDY_DATA, JE_LOUISIANA_STUDY_DATA, JE_EMBARGO_STUDY_DATA, JE_WAR_STUDY_DATA, JE_MARKET_STUDY_DATA, JE_NATION_STUDY_DATA].map((d) => [d.chapterId, d]),
);
