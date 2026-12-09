import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'rc-freedom': { imageId: 'freedmen-school', focus: 'center 45%' },
  'rc-johnson': { imageId: 'selling-a-freedman-1867', focus: 'center 45%' },
  'rc-congress': { imageId: 'impeachment-trial-1868', focus: 'center 45%' },
  'rc-voting': { imageId: 'first-vote-1867', focus: 'center 46%' },
  'rc-labor': { imageId: 'cotton-pickers', focus: 'center 50%' },
  'rc-violence': { imageId: 'klan-nast-1874', focus: 'center 20%' },
  'rc-end': { imageId: 'electoral-commission-1877', focus: 'center 50%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'black-congressmen-1872', focus: 'center 12%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'fifteenth-amendment-print', focus: 'center 40%' };
