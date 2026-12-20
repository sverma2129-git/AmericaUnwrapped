import { ChapterStudyData } from '@/types/study';
import { KW_CONTAINMENT_STUDY_DATA } from './study/01-containment';
import { KW_KOREA_STUDY_DATA } from './study/02-korea';
import { KW_RED_SCARE_STUDY_DATA } from './study/03-red-scare';
import { KW_AFFLUENCE_STUDY_DATA } from './study/04-affluence';
import { KW_CULTURE_STUDY_DATA } from './study/05-culture';
import { KW_COURTS_STUDY_DATA } from './study/06-courts';
import { KW_MONTGOMERY_STUDY_DATA } from './study/07-montgomery';

/** Study data for each chapter of this unit, by chapter id. */
export const COLD_WAR_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [KW_CONTAINMENT_STUDY_DATA, KW_KOREA_STUDY_DATA, KW_RED_SCARE_STUDY_DATA, KW_AFFLUENCE_STUDY_DATA, KW_CULTURE_STUDY_DATA, KW_COURTS_STUDY_DATA, KW_MONTGOMERY_STUDY_DATA].map((d) => [d.chapterId, d]),
);
