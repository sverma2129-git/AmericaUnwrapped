import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'empire-outward': { imageId: 'mahan-portrait', focus: 'center 40%' },
  'empire-spanish-war': { imageId: 'rough-riders', focus: 'center 40%' },
  'empire-debate': { imageId: 'expansion-cartoon', focus: 'center 50%' },
  'empire-philippines': { imageId: 'aguinaldo', focus: 'center 29%' },
  'empire-asia': { imageId: 'open-door-cartoon', focus: 'center 50%' },
  'empire-big-stick': { imageId: 'big-stick-cartoon', focus: 'center 6%' },
  'empire-dollars': { imageId: 'villa', focus: 'center 9%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'rough-riders', focus: 'center 40%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'great-white-fleet', focus: 'center 50%' };
