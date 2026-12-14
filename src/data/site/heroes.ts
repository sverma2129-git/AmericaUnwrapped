// The photo across the top of each chapter, from every unit, by chapter id.
import { CHAPTER_HEROES as VIETNAM_HEROES, type HeroPhoto } from '@/data/vietnam/heroes';
import { CHAPTER_HEROES as WATERGATE_HEROES } from '@/data/watergate/heroes';
import { CHAPTER_HEROES as REAGAN_HEROES } from '@/data/reagan/heroes';
import { CHAPTER_HEROES as CIVIL_WAR_HEROES } from '@/data/civil-war/heroes';
import { CHAPTER_HEROES as RECONSTRUCTION_HEROES } from '@/data/reconstruction/heroes';
import { CHAPTER_HEROES as WEST_HEROES } from '@/data/west/heroes';
import { CHAPTER_HEROES as GILDED_HEROES } from '@/data/gilded/heroes';
import { CHAPTER_HEROES as PROGRESSIVE_HEROES } from '@/data/progressive/heroes';
import { mergeById } from './merge';

export type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = mergeById('chapter hero', [VIETNAM_HEROES, WATERGATE_HEROES, REAGAN_HEROES, CIVIL_WAR_HEROES, RECONSTRUCTION_HEROES, WEST_HEROES, GILDED_HEROES, PROGRESSIVE_HEROES]);
