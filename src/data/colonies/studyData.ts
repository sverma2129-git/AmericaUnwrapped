import { ChapterStudyData } from '@/types/study';
import { CO_NATIVE_STUDY_DATA } from './study/01-native-america';
import { CO_CONTACT_STUDY_DATA } from './study/02-contact';
import { CO_NEW_SPAIN_STUDY_DATA } from './study/03-new-spain';
import { CO_CHESAPEAKE_STUDY_DATA } from './study/04-chesapeake';
import { CO_NEW_ENGLAND_STUDY_DATA } from './study/05-new-england';
import { CO_RESTORATION_STUDY_DATA } from './study/06-restoration';
import { CO_EMPIRE_STUDY_DATA } from './study/07-british-empire';

/** Study data for each chapter of the colonies unit, by chapter id. */
export const COLONIES_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [CO_NATIVE_STUDY_DATA, CO_CONTACT_STUDY_DATA, CO_NEW_SPAIN_STUDY_DATA, CO_CHESAPEAKE_STUDY_DATA, CO_NEW_ENGLAND_STUDY_DATA, CO_RESTORATION_STUDY_DATA, CO_EMPIRE_STUDY_DATA].map((d) => [d.chapterId, d]),
);
