import { ChapterStudyData } from '@/types/study';
import { GZ_NEW_ORDER_STUDY_DATA } from './study/01-new-order';
import { GZ_CLINTON_STUDY_DATA } from './study/02-clinton';
import { GZ_DIGITAL_STUDY_DATA } from './study/03-digital';
import { GZ_TERROR_STUDY_DATA } from './study/04-terror';
import { GZ_HARDTIMES_STUDY_DATA } from './study/05-hardtimes';
import { GZ_CHANGE_STUDY_DATA } from './study/06-change';
import { GZ_DISPUTES_STUDY_DATA } from './study/07-disputes';

/** Study data for each chapter of this unit, by chapter id. */
export const GLOBALIZATION_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [GZ_NEW_ORDER_STUDY_DATA, GZ_CLINTON_STUDY_DATA, GZ_DIGITAL_STUDY_DATA, GZ_TERROR_STUDY_DATA, GZ_HARDTIMES_STUDY_DATA, GZ_CHANGE_STUDY_DATA, GZ_DISPUTES_STUDY_DATA].map((d) => [d.chapterId, d]),
);
