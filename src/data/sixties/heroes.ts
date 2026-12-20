import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'sixties-frontier': { imageId: 'kennedy', focus: 'center' },
  'sixties-marches': { imageId: 'march', focus: 'center' },
  'sixties-voting': { imageId: 'signing', focus: 'center' },
  'sixties-great-society': { imageId: 'appalachia', focus: 'center' },
  'sixties-fracture': { imageId: 'kerner', focus: 'center' },
  'sixties-movements': { imageId: 'now', focus: 'center 0%' },
  'sixties-backlash': { imageId: 'nixon', focus: 'center' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'march', focus: 'center' };
export const STUDY_HERO: HeroPhoto = { imageId: 'signing', focus: 'center' };
