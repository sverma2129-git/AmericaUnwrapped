import { ChapterStudyData } from '@/types/study';
import { PV_PEOPLE_STUDY_DATA } from './study/01-people';
import { PV_SLAVERY_STUDY_DATA } from './study/02-slavery';
import { PV_ECONOMIES_STUDY_DATA } from './study/03-economies';
import { PV_AWAKENING_STUDY_DATA } from './study/04-awakening';
import { PV_ENLIGHTENMENT_STUDY_DATA } from './study/05-enlightenment';
import { PV_CONTINENT_STUDY_DATA } from './study/06-continent';
import { PV_WAR_STUDY_DATA } from './study/07-seven-years-war';

/** Study data for each chapter of the colonial society unit, by chapter id. */
export const PROVINCIAL_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [PV_PEOPLE_STUDY_DATA, PV_SLAVERY_STUDY_DATA, PV_ECONOMIES_STUDY_DATA, PV_AWAKENING_STUDY_DATA, PV_ENLIGHTENMENT_STUDY_DATA, PV_CONTINENT_STUDY_DATA, PV_WAR_STUDY_DATA].map((d) => [d.chapterId, d]),
);
