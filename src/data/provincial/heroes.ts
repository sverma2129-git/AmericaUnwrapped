import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'provincial-people': { imageId: 'mitchell-map-1755', focus: 'center 45%' },
  'provincial-slavery': { imageId: 'old-plantation', focus: 'center 50%' },
  'provincial-economies': { imageId: 'fort-george-nyc', focus: 'center 50%' },
  'provincial-awakening': { imageId: 'squintum-1763', focus: 'center 40%' },
  'provincial-enlightenment': { imageId: 'franklin-feke', focus: 'center 30%' },
  'provincial-continent': { imageId: 'hendrick-1755', focus: 'center 25%' },
  'provincial-seven-years-war': { imageId: 'death-of-wolfe', focus: 'center 50%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'north-america-1763', focus: 'center 50%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'join-or-die', focus: 'center 50%' };
