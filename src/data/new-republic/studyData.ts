import { ChapterStudyData } from '@/types/study';
import { NR_CONFEDERATION_STUDY_DATA } from './study/01-confederation';
import { NR_CRISIS_STUDY_DATA } from './study/02-crisis';
import { NR_CONVENTION_STUDY_DATA } from './study/03-convention';
import { NR_RATIFICATION_STUDY_DATA } from './study/04-ratification';
import { NR_HAMILTON_STUDY_DATA } from './study/05-hamilton';
import { NR_ABROAD_STUDY_DATA } from './study/06-abroad';
import { NR_ELECTION_1800_STUDY_DATA } from './study/07-election-1800';

/** Study data for each chapter of this unit, by chapter id. */
export const NEW_REPUBLIC_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [NR_CONFEDERATION_STUDY_DATA, NR_CRISIS_STUDY_DATA, NR_CONVENTION_STUDY_DATA, NR_RATIFICATION_STUDY_DATA, NR_HAMILTON_STUDY_DATA, NR_ABROAD_STUDY_DATA, NR_ELECTION_1800_STUDY_DATA].map((d) => [d.chapterId, d]),
);
