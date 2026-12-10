import { ChapterStudyData } from '@/types/study';
import { GA_INDUSTRY_STUDY_DATA } from './study/01-industry';
import { GA_BUSINESS_STUDY_DATA } from './study/02-business';
import { GA_LABOR_STUDY_DATA } from './study/03-labor';
import { GA_IMMIGRANTS_STUDY_DATA } from './study/04-immigrants';
import { GA_CITY_STUDY_DATA } from './study/05-city';
import { GA_SOUTH_STUDY_DATA } from './study/06-south';
import { GA_POPULISTS_STUDY_DATA } from './study/07-populists';

/** Study data for each chapter of the Gilded Age unit, by chapter id. */
export const GILDED_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [GA_INDUSTRY_STUDY_DATA, GA_BUSINESS_STUDY_DATA, GA_LABOR_STUDY_DATA, GA_IMMIGRANTS_STUDY_DATA, GA_CITY_STUDY_DATA, GA_SOUTH_STUDY_DATA, GA_POPULISTS_STUDY_DATA].map((d) => [d.chapterId, d]),
);
