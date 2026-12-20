import { ChapterStudyData } from '@/types/study';
import { SX_FRONTIER_STUDY_DATA } from './study/01-frontier';
import { SX_MARCHES_STUDY_DATA } from './study/02-marches';
import { SX_VOTING_STUDY_DATA } from './study/03-voting';
import { SX_SOCIETY_STUDY_DATA } from './study/04-society';
import { SX_FRACTURE_STUDY_DATA } from './study/05-fracture';
import { SX_MOVEMENTS_STUDY_DATA } from './study/06-movements';
import { SX_BACKLASH_STUDY_DATA } from './study/07-backlash';

/** Study data for each chapter of this unit, by chapter id. */
export const SIXTIES_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [SX_FRONTIER_STUDY_DATA, SX_MARCHES_STUDY_DATA, SX_VOTING_STUDY_DATA, SX_SOCIETY_STUDY_DATA, SX_FRACTURE_STUDY_DATA, SX_MOVEMENTS_STUDY_DATA, SX_BACKLASH_STUDY_DATA].map((d) => [d.chapterId, d]),
);
