import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'antebellum-people': { imageId: 'irish-emigrants', focus: 'center 50%' },
  'antebellum-transport': { imageId: 'canal-boats', focus: 'center 50%' },
  'antebellum-factory': { imageId: 'lowell-mills', focus: 'center 50%' },
  'antebellum-cotton': { imageId: 'cotton-plantation', focus: 'center 50%' },
  'antebellum-slavery': { imageId: 'douglass-young', focus: 'center 29%' },
  'antebellum-reform': { imageId: 'drunkards-progress', focus: 'center 50%' },
  'antebellum-abolition': { imageId: 'garrison-portrait', focus: 'center 27%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'lowell-mills', focus: 'center 50%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'canal-boats', focus: 'center 50%' };
