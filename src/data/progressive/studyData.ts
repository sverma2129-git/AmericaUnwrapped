import { ChapterStudyData } from '@/types/study';
import { PE_MUCKRAKERS_STUDY_DATA } from './study/01-muckrakers';
import { PE_WOMEN_STUDY_DATA } from './study/02-women';
import { PE_CITIES_STUDY_DATA } from './study/03-cities';
import { PE_COLORLINE_STUDY_DATA } from './study/04-colorline';
import { PE_ROOSEVELT_STUDY_DATA } from './study/05-roosevelt';
import { PE_ELECTION_STUDY_DATA } from './study/06-election-1912';
import { PE_WILSON_STUDY_DATA } from './study/07-wilson';

/** Study data for each chapter of the Progressive Era unit, by chapter id. */
export const PROGRESSIVE_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [PE_MUCKRAKERS_STUDY_DATA, PE_WOMEN_STUDY_DATA, PE_CITIES_STUDY_DATA, PE_COLORLINE_STUDY_DATA, PE_ROOSEVELT_STUDY_DATA, PE_ELECTION_STUDY_DATA, PE_WILSON_STUDY_DATA].map((d) => [d.chapterId, d]),
);
