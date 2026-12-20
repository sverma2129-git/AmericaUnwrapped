import { ChapterStudyData } from '@/types/study';
import { AB_PEOPLE_STUDY_DATA } from './study/01-people';
import { AB_TRANSPORT_STUDY_DATA } from './study/02-transport';
import { AB_FACTORY_STUDY_DATA } from './study/03-factory';
import { AB_COTTON_STUDY_DATA } from './study/04-cotton';
import { AB_SLAVERY_STUDY_DATA } from './study/05-slavery';
import { AB_REFORM_STUDY_DATA } from './study/06-reform';
import { AB_ABOLITION_STUDY_DATA } from './study/07-abolition';

/** Study data for each chapter of this unit, by chapter id. */
export const ANTEBELLUM_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [AB_PEOPLE_STUDY_DATA, AB_TRANSPORT_STUDY_DATA, AB_FACTORY_STUDY_DATA, AB_COTTON_STUDY_DATA, AB_SLAVERY_STUDY_DATA, AB_REFORM_STUDY_DATA, AB_ABOLITION_STUDY_DATA].map((d) => [d.chapterId, d]),
);
