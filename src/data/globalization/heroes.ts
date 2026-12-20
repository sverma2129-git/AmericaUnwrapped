import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'global-new-order': { imageId: 'wall', focus: 'center 11%' },
  'global-clinton': { imageId: 'clinton', focus: 'center 29%' },
  'global-digital': { imageId: 'oklahoma', focus: 'center' },
  'global-terror': { imageId: 'towers', focus: 'center' },
  'global-recession': { imageId: 'katrina', focus: 'center' },
  'global-change': { imageId: 'obama', focus: 'center 9%' },
  'global-disputes': { imageId: 'marriage', focus: 'center' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'wall', focus: 'center 11%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'towers', focus: 'center' };
