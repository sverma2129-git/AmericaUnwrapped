import { ChapterStudyData } from '@/types/study';
import { EM_OUTWARD_STUDY_DATA } from './study/01-outward';
import { EM_SPANISH_WAR_STUDY_DATA } from './study/02-spanish-war';
import { EM_DEBATE_EMPIRE_STUDY_DATA } from './study/03-debate-empire';
import { EM_PHILIPPINES_STUDY_DATA } from './study/04-philippines';
import { EM_ASIA_STUDY_DATA } from './study/05-asia';
import { EM_BIG_STICK_STUDY_DATA } from './study/06-big-stick';
import { EM_DOLLARS_STUDY_DATA } from './study/07-dollars';

/** Study data for each chapter of this unit, by chapter id. */
export const EMPIRE_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [EM_OUTWARD_STUDY_DATA, EM_SPANISH_WAR_STUDY_DATA, EM_DEBATE_EMPIRE_STUDY_DATA, EM_PHILIPPINES_STUDY_DATA, EM_ASIA_STUDY_DATA, EM_BIG_STICK_STUDY_DATA, EM_DOLLARS_STUDY_DATA].map((d) => [d.chapterId, d]),
);
