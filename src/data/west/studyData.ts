import { ChapterStudyData } from '@/types/study';
import { PEOPLES_STUDY_DATA } from './study/01-peoples';
import { CHINESE_STUDY_DATA } from './study/02-chinese';
import { MOVING_STUDY_DATA } from './study/03-moving';
import { CATTLE_STUDY_DATA } from './study/04-cattle';
import { MYTH_STUDY_DATA } from './study/05-myth';
import { TRIBES_STUDY_DATA } from './study/06-tribes';
import { FARMING_STUDY_DATA } from './study/07-farming';

/** Study data for each chapter of the West unit, by chapter id. */
export const WEST_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [PEOPLES_STUDY_DATA, CHINESE_STUDY_DATA, MOVING_STUDY_DATA, CATTLE_STUDY_DATA, MYTH_STUDY_DATA, TRIBES_STUDY_DATA, FARMING_STUDY_DATA].map((d) => [d.chapterId, d]),
);
