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
import { COLONIES_STUDY_DATA } from '@/data/colonies/studyData';
import { PROVINCIAL_STUDY_DATA } from '@/data/provincial/studyData';
import { REVOLUTION_STUDY_DATA } from '@/data/revolution/studyData';
import { GLOBALIZATION_STUDY_DATA } from '@/data/globalization/studyData';
import { SIXTIES_STUDY_DATA } from '@/data/sixties/studyData';
import { COLD_WAR_STUDY_DATA } from '@/data/cold-war/studyData';
import { WORLD_WAR_2_STUDY_DATA } from '@/data/world-war-2/studyData';
import { NEW_DEAL_STUDY_DATA } from '@/data/new-deal/studyData';
import { TWENTIES_STUDY_DATA } from '@/data/twenties/studyData';
import { GREAT_WAR_STUDY_DATA } from '@/data/great-war/studyData';
import { EMPIRE_STUDY_DATA } from '@/data/empire/studyData';
import { ANTEBELLUM_STUDY_DATA } from '@/data/antebellum/studyData';
import { JACKSON_STUDY_DATA } from '@/data/jackson/studyData';
import { JEFFERSON_STUDY_DATA } from '@/data/jefferson/studyData';
import { NEW_REPUBLIC_STUDY_DATA } from '@/data/new-republic/studyData';
import { mergeById } from './merge';

export const STUDY_DATA: Record<string, ChapterStudyData> = mergeById('chapter study', [VIETNAM_STUDY, WATERGATE_STUDY_DATA, REAGAN_STUDY_DATA, CIVIL_WAR_STUDY_DATA, RECONSTRUCTION_STUDY_DATA, WEST_STUDY_DATA, GILDED_STUDY_DATA, PROGRESSIVE_STUDY_DATA, COLONIES_STUDY_DATA, PROVINCIAL_STUDY_DATA, REVOLUTION_STUDY_DATA, NEW_REPUBLIC_STUDY_DATA, JEFFERSON_STUDY_DATA, JACKSON_STUDY_DATA, ANTEBELLUM_STUDY_DATA, EMPIRE_STUDY_DATA, GREAT_WAR_STUDY_DATA, TWENTIES_STUDY_DATA, NEW_DEAL_STUDY_DATA, WORLD_WAR_2_STUDY_DATA, COLD_WAR_STUDY_DATA, SIXTIES_STUDY_DATA, GLOBALIZATION_STUDY_DATA]);
