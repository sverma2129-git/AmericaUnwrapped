import { ChapterStudyData } from '@/types/study';
import { REVOLUTION_STUDY_DATA } from './study/01-revolution-1981';
import { REAGANOMICS_STUDY_DATA } from './study/02-reaganomics';
import { BUILDUP_STUDY_DATA } from './study/03-cold-war-buildup';
import { MORNING_STUDY_DATA } from './study/04-morning-in-america';
import { IRAN_CONTRA_STUDY_DATA } from './study/05-iran-contra';
import { GORBACHEV_STUDY_DATA } from './study/06-gorbachev';
import { COLD_WAR_ENDS_STUDY_DATA } from './study/07-cold-war-ends';

/** Study data for each Reagan chapter, by chapter id. */
export const REAGAN_STUDY_DATA: Record<string, ChapterStudyData> = Object.fromEntries(
  [
    REVOLUTION_STUDY_DATA,
    REAGANOMICS_STUDY_DATA,
    BUILDUP_STUDY_DATA,
    MORNING_STUDY_DATA,
    IRAN_CONTRA_STUDY_DATA,
    GORBACHEV_STUDY_DATA,
    COLD_WAR_ENDS_STUDY_DATA,
  ].map((d) => [d.chapterId, d]),
);
