import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'jackson-democracy': { imageId: 'county-election', focus: 'center 50%' },
  'jackson-white-house': { imageId: 'king-andrew', focus: 'center 16%' },
  'jackson-nullification': { imageId: 'calhoun', focus: 'center 27%' },
  'jackson-removal': { imageId: 'removal-map', focus: 'center 50%' },
  'jackson-bank-war': { imageId: 'bank-monster', focus: 'center 50%' },
  'jackson-whigs': { imageId: 'log-cabin', focus: 'center 50%' },
  'jackson-limits': { imageId: 'forten-portrait', focus: 'center 40%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'jackson-portrait', focus: 'center 23%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'county-election', focus: 'center 50%' };
