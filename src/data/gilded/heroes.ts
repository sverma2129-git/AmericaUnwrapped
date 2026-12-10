import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'gilded-industry': { imageId: 'steel-mill', focus: 'center 50%' },
  'gilded-business': { imageId: 'carnegie-portrait', focus: 'center 25%' },
  'gilded-labor': { imageId: 'homestead-1892', focus: 'center 50%' },
  'gilded-immigrants': { imageId: 'ellis-island', focus: 'center 40%' },
  'gilded-city': { imageId: 'brooklyn-bridge', focus: 'center 50%' },
  'gilded-south': { imageId: 'ida-wells', focus: 'center 25%' },
  'gilded-populists': { imageId: 'bryan-1896', focus: 'center 25%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'mulberry-street', focus: 'center 45%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'bosses-senate', focus: 'center 40%' };
