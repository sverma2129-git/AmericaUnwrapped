import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'ww2-isolation': { imageId: 'nye-protest', focus: 'center 13%' },
  'ww2-entry': { imageId: 'pearl-harbor', focus: 'center' },
  'ww2-home-front': { imageId: 'bomber-plant', focus: 'center 6%' },
  'ww2-rights': { imageId: 'tuskegee', focus: 'center 34%' },
  'ww2-incarceration': { imageId: 'manzanar', focus: 'center' },
  'ww2-europe': { imageId: 'dday', focus: 'center' },
  'ww2-pacific': { imageId: 'iwo-jima', focus: 'center' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'dday', focus: 'center' };
export const STUDY_HERO: HeroPhoto = { imageId: 'bomber-plant', focus: 'center 6%' };
