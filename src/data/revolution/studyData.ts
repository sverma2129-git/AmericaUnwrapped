import { ChapterStudyData } from '@/types/study';
import { RV_NEW_RULES_STUDY_DATA } from './study/01-new-rules';
import { RV_STAMP_ACT_STUDY_DATA } from './study/02-stamp-act';
import { RV_TOWNSHEND_STUDY_DATA } from './study/03-townshend';
import { RV_BREAKING_STUDY_DATA } from './study/04-breaking';
import { RV_INDEPENDENCE_STUDY_DATA } from './study/05-independence';
import { RV_WAR_STUDY_DATA } from './study/06-war';
import { RV_SOCIETY_STUDY_DATA } from './study/07-society';

/** Study data for each chapter of the American Revolution unit, by chapter id. */
export const REVOLUTION_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [RV_NEW_RULES_STUDY_DATA, RV_STAMP_ACT_STUDY_DATA, RV_TOWNSHEND_STUDY_DATA, RV_BREAKING_STUDY_DATA, RV_INDEPENDENCE_STUDY_DATA, RV_WAR_STUDY_DATA, RV_SOCIETY_STUDY_DATA].map((d) => [d.chapterId, d]),
);
