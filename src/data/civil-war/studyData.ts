import { ChapterStudyData } from '@/types/study';
import { EXPANSION_STUDY_DATA } from './study/01-expansion';
import { SLAVERY_WEST_STUDY_DATA } from './study/02-slavery-west';
import { SECESSION_STUDY_DATA } from './study/03-secession';
import { WAR_BEGINS_STUDY_DATA } from './study/04-war-begins';
import { EMANCIPATION_STUDY_DATA } from './study/05-emancipation';
import { TURNING_POINT_STUDY_DATA } from './study/06-turning-point';
import { VICTORY_STUDY_DATA } from './study/07-victory';

/** Study data for each Civil War chapter, by chapter id. */
export const CIVIL_WAR_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [
    EXPANSION_STUDY_DATA,
    SLAVERY_WEST_STUDY_DATA,
    SECESSION_STUDY_DATA,
    WAR_BEGINS_STUDY_DATA,
    EMANCIPATION_STUDY_DATA,
    TURNING_POINT_STUDY_DATA,
    VICTORY_STUDY_DATA,
  ].map((d) => [d.chapterId, d]),
);
