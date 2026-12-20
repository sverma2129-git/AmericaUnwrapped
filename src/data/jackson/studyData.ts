import { ChapterStudyData } from '@/types/study';
import { JA_DEMOCRACY_STUDY_DATA } from './study/01-democracy';
import { JA_WHITE_HOUSE_STUDY_DATA } from './study/02-white-house';
import { JA_NULLIFICATION_STUDY_DATA } from './study/03-nullification';
import { JA_REMOVAL_STUDY_DATA } from './study/04-removal';
import { JA_BANK_STUDY_DATA } from './study/05-bank';
import { JA_WHIGS_STUDY_DATA } from './study/06-whigs';
import { JA_LIMITS_STUDY_DATA } from './study/07-limits';

/** Study data for each chapter of this unit, by chapter id. */
export const JACKSON_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [JA_DEMOCRACY_STUDY_DATA, JA_WHITE_HOUSE_STUDY_DATA, JA_NULLIFICATION_STUDY_DATA, JA_REMOVAL_STUDY_DATA, JA_BANK_STUDY_DATA, JA_WHIGS_STUDY_DATA, JA_LIMITS_STUDY_DATA].map((d) => [d.chapterId, d]),
);
