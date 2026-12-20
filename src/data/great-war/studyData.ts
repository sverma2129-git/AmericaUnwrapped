import { ChapterStudyData } from '@/types/study';
import { GW_NEUTRALITY_STUDY_DATA } from './study/01-neutrality';
import { GW_ENTRY_STUDY_DATA } from './study/02-entry';
import { GW_OVER_THERE_STUDY_DATA } from './study/03-over-there';
import { GW_HOME_FRONT_STUDY_DATA } from './study/04-home-front';
import { GW_DISSENT_STUDY_DATA } from './study/05-dissent';
import { GW_PEACE_STUDY_DATA } from './study/06-peace';
import { GW_AFTERMATH_STUDY_DATA } from './study/07-aftermath';

/** Study data for each chapter of this unit, by chapter id. */
export const GREAT_WAR_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [GW_NEUTRALITY_STUDY_DATA, GW_ENTRY_STUDY_DATA, GW_OVER_THERE_STUDY_DATA, GW_HOME_FRONT_STUDY_DATA, GW_DISSENT_STUDY_DATA, GW_PEACE_STUDY_DATA, GW_AFTERMATH_STUDY_DATA].map((d) => [d.chapterId, d]),
);
