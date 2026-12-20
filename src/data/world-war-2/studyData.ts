import { ChapterStudyData } from '@/types/study';
import { WW_ISOLATION_STUDY_DATA } from './study/01-isolation';
import { WW_ENTRY_STUDY_DATA } from './study/02-entry';
import { WW_HOME_FRONT_STUDY_DATA } from './study/03-home-front';
import { WW_RIGHTS_STUDY_DATA } from './study/04-rights';
import { WW_INCARCERATION_STUDY_DATA } from './study/05-incarceration';
import { WW_EUROPE_STUDY_DATA } from './study/06-europe';
import { WW_PACIFIC_STUDY_DATA } from './study/07-pacific';

/** Study data for each chapter of this unit, by chapter id. */
export const WORLD_WAR_2_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [WW_ISOLATION_STUDY_DATA, WW_ENTRY_STUDY_DATA, WW_HOME_FRONT_STUDY_DATA, WW_RIGHTS_STUDY_DATA, WW_INCARCERATION_STUDY_DATA, WW_EUROPE_STUDY_DATA, WW_PACIFIC_STUDY_DATA].map((d) => [d.chapterId, d]),
);
