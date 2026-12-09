import { ChapterStudyData } from '@/types/study';
import { FREEDOM_STUDY_DATA } from './study/01-freedom';
import { JOHNSON_STUDY_DATA } from './study/02-johnson';
import { CONGRESS_STUDY_DATA } from './study/03-congress';
import { VOTING_STUDY_DATA } from './study/04-voting';
import { LABOR_STUDY_DATA } from './study/05-labor';
import { VIOLENCE_STUDY_DATA } from './study/06-violence';
import { END_STUDY_DATA } from './study/07-end';

/** Study data for each Reconstruction chapter, by chapter id. */
export const RECONSTRUCTION_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [
    FREEDOM_STUDY_DATA,
    JOHNSON_STUDY_DATA,
    CONGRESS_STUDY_DATA,
    VOTING_STUDY_DATA,
    LABOR_STUDY_DATA,
    VIOLENCE_STUDY_DATA,
    END_STUDY_DATA,
  ].map((d) => [d.chapterId, d]),
);
