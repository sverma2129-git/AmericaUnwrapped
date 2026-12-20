// The photo across the top of each chapter, from every unit, by chapter id.
import { CHAPTER_HEROES as VIETNAM_HEROES, type HeroPhoto } from '@/data/vietnam/heroes';
import { CHAPTER_HEROES as WATERGATE_HEROES } from '@/data/watergate/heroes';
import { CHAPTER_HEROES as REAGAN_HEROES } from '@/data/reagan/heroes';
import { CHAPTER_HEROES as CIVIL_WAR_HEROES } from '@/data/civil-war/heroes';
import { CHAPTER_HEROES as RECONSTRUCTION_HEROES } from '@/data/reconstruction/heroes';
import { CHAPTER_HEROES as WEST_HEROES } from '@/data/west/heroes';
import { CHAPTER_HEROES as GILDED_HEROES } from '@/data/gilded/heroes';
import { CHAPTER_HEROES as PROGRESSIVE_HEROES } from '@/data/progressive/heroes';
import { CHAPTER_HEROES as COLONIES_HEROES } from '@/data/colonies/heroes';
import { CHAPTER_HEROES as PROVINCIAL_HEROES } from '@/data/provincial/heroes';
import { CHAPTER_HEROES as REVOLUTION_HEROES } from '@/data/revolution/heroes';
import { CHAPTER_HEROES as GLOBALIZATION_HEROES } from '@/data/globalization/heroes';
import { CHAPTER_HEROES as SIXTIES_HEROES } from '@/data/sixties/heroes';
import { CHAPTER_HEROES as COLD_WAR_HEROES } from '@/data/cold-war/heroes';
import { CHAPTER_HEROES as WORLD_WAR_2_HEROES } from '@/data/world-war-2/heroes';
import { CHAPTER_HEROES as NEW_DEAL_HEROES } from '@/data/new-deal/heroes';
import { CHAPTER_HEROES as TWENTIES_HEROES } from '@/data/twenties/heroes';
import { CHAPTER_HEROES as GREAT_WAR_HEROES } from '@/data/great-war/heroes';
import { CHAPTER_HEROES as EMPIRE_HEROES } from '@/data/empire/heroes';
import { CHAPTER_HEROES as ANTEBELLUM_HEROES } from '@/data/antebellum/heroes';
import { CHAPTER_HEROES as JACKSON_HEROES } from '@/data/jackson/heroes';
import { CHAPTER_HEROES as JEFFERSON_HEROES } from '@/data/jefferson/heroes';
import { CHAPTER_HEROES as NEW_REPUBLIC_HEROES } from '@/data/new-republic/heroes';
import { mergeById } from './merge';

export type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = mergeById('chapter hero', [VIETNAM_HEROES, WATERGATE_HEROES, REAGAN_HEROES, CIVIL_WAR_HEROES, RECONSTRUCTION_HEROES, WEST_HEROES, GILDED_HEROES, PROGRESSIVE_HEROES, COLONIES_HEROES, PROVINCIAL_HEROES, REVOLUTION_HEROES, NEW_REPUBLIC_HEROES, JEFFERSON_HEROES, JACKSON_HEROES, ANTEBELLUM_HEROES, EMPIRE_HEROES, GREAT_WAR_HEROES, TWENTIES_HEROES, NEW_DEAL_HEROES, WORLD_WAR_2_HEROES, COLD_WAR_HEROES, SIXTIES_HEROES, GLOBALIZATION_HEROES]);
