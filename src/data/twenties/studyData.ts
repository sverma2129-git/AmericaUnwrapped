import { ChapterStudyData } from '@/types/study';
import { TW_BOOM_STUDY_DATA } from './study/01-boom';
import { TW_MASS_CULTURE_STUDY_DATA } from './study/02-mass-culture';
import { TW_NEW_WOMAN_STUDY_DATA } from './study/03-new-woman';
import { TW_NEW_NEGRO_STUDY_DATA } from './study/04-new-negro';
import { TW_NATIVISM_STUDY_DATA } from './study/05-nativism';
import { TW_CULTURE_WAR_STUDY_DATA } from './study/06-culture-war';
import { TW_REPUBLICANS_STUDY_DATA } from './study/07-republicans';

/** Study data for each chapter of this unit, by chapter id. */
export const TWENTIES_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [TW_BOOM_STUDY_DATA, TW_MASS_CULTURE_STUDY_DATA, TW_NEW_WOMAN_STUDY_DATA, TW_NEW_NEGRO_STUDY_DATA, TW_NATIVISM_STUDY_DATA, TW_CULTURE_WAR_STUDY_DATA, TW_REPUBLICANS_STUDY_DATA].map((d) => [d.chapterId, d]),
);
