import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'jefferson-society': { imageId: 'road-travel', focus: 'center 50%' },
  'jefferson-president': { imageId: 'jefferson-stuart', focus: 'center 23%' },
  'jefferson-louisiana': { imageId: 'lewis-clark-map', focus: 'center 50%' },
  'jefferson-embargo': { imageId: 'embargo-ograbme', focus: 'center 19%' },
  'jefferson-war-of-1812': { imageId: 'burning-washington', focus: 'center 50%' },
  'jefferson-national-market': { imageId: 'john-marshall', focus: 'center 15%' },
  'jefferson-missouri-monroe': { imageId: 'missouri-map', focus: 'center 50%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'new-orleans-battle', focus: 'center 40%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'lewis-clark-map', focus: 'center 50%' };
