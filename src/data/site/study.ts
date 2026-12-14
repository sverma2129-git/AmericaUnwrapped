// Study data (big question, takeaways, key terms, quiz) for every chapter on the site, by chapter id.
import type { ChapterStudyData } from '@/types/study';
import { ALL_CHAPTERS_STUDY_DATA as VIETNAM_STUDY } from '@/data/vietnam/studyData';
import { WATERGATE_STUDY_DATA } from '@/data/watergate/studyData';
import { REAGAN_STUDY_DATA } from '@/data/reagan/studyData';
import { CIVIL_WAR_STUDY_DATA } from '@/data/civil-war/studyData';
import { RECONSTRUCTION_STUDY_DATA } from '@/data/reconstruction/studyData';
import { WEST_STUDY_DATA } from '@/data/west/studyData';
import { GILDED_STUDY_DATA } from '@/data/gilded/studyData';
import { PROGRESSIVE_STUDY_DATA } from '@/data/progressive/studyData';
import { mergeById } from './merge';

export const STUDY_DATA: Record<string, ChapterStudyData> = mergeById('chapter study', [VIETNAM_STUDY, WATERGATE_STUDY_DATA, REAGAN_STUDY_DATA, CIVIL_WAR_STUDY_DATA, RECONSTRUCTION_STUDY_DATA, WEST_STUDY_DATA, GILDED_STUDY_DATA, PROGRESSIVE_STUDY_DATA]);
