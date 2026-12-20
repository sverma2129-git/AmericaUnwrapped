import { ChapterStudyData } from '@/types/study';
import { ND_CRASH_STUDY_DATA } from './study/01-crash';
import { ND_HARD_TIMES_STUDY_DATA } from './study/02-hard-times';
import { ND_CULTURE_STUDY_DATA } from './study/03-culture';
import { ND_HOOVER_STUDY_DATA } from './study/04-hoover';
import { ND_HUNDRED_DAYS_STUDY_DATA } from './study/05-hundred-days';
import { ND_SECOND_STUDY_DATA } from './study/06-second';
import { ND_LIMITS_STUDY_DATA } from './study/07-limits';

/** Study data for each chapter of this unit, by chapter id. */
export const NEW_DEAL_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [ND_CRASH_STUDY_DATA, ND_HARD_TIMES_STUDY_DATA, ND_CULTURE_STUDY_DATA, ND_HOOVER_STUDY_DATA, ND_HUNDRED_DAYS_STUDY_DATA, ND_SECOND_STUDY_DATA, ND_LIMITS_STUDY_DATA].map((d) => [d.chapterId, d]),
);
