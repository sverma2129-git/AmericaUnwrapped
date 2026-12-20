import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'cold-war-containment': { imageId: 'airlift', focus: 'center 33%' },
  'cold-war-korea': { imageId: 'korea', focus: 'center' },
  'cold-war-red-scare': { imageId: 'mccarthy', focus: 'center 21%' },
  'cold-war-affluence': { imageId: 'levittown', focus: 'center' },
  'cold-war-culture': { imageId: 'elvis', focus: 'center' },
  'cold-war-courts': { imageId: 'little-rock', focus: 'center' },
  'cold-war-montgomery': { imageId: 'parks', focus: 'center 11%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'airlift', focus: 'center 33%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'little-rock', focus: 'center' };
