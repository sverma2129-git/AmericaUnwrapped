import { ChapterStudyData } from '@/types/study';
import { BREAK_IN_STUDY_DATA } from './study/01-the-break-in';
import { HEARINGS_STUDY_DATA } from './study/02-hearings-and-tapes';
import { RESIGNATION_STUDY_DATA } from './study/03-nixon-resigns';
import { FORD_REFORMS_STUDY_DATA } from './study/04-ford-pardon-reforms';
import { GAS_LINES_STUDY_DATA } from './study/05-gas-lines-inflation';
import { CARTER_STUDY_DATA } from './study/06-carter-hostages';
import { NEW_RIGHT_STUDY_DATA } from './study/07-new-right-1980';

/** Study data for each Watergate chapter, by chapter id. */
export const WATERGATE_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [
    BREAK_IN_STUDY_DATA,
    HEARINGS_STUDY_DATA,
    RESIGNATION_STUDY_DATA,
    FORD_REFORMS_STUDY_DATA,
    GAS_LINES_STUDY_DATA,
    CARTER_STUDY_DATA,
    NEW_RIGHT_STUDY_DATA,
  ].map((d) => [d.chapterId, d]),
);
