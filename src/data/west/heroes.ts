import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'west-peoples': { imageId: 'plains-village', focus: 'center 55%' },
  'west-chinese': { imageId: 'chinese-railroad-workers', focus: 'center 50%' },
  'west-moving': { imageId: 'golden-spike-1869', focus: 'center 50%' },
  'west-cattle': { imageId: 'cowboy-herd', focus: 'center 50%' },
  'west-myth': { imageId: 'bierstadt-rockies', focus: 'center 50%' },
  'west-tribes': { imageId: 'chief-joseph', focus: 'center 25%' },
  'west-farming': { imageId: 'sod-house-family', focus: 'center 50%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'sod-house-family', focus: 'center 45%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'grange-print', focus: 'center 40%' };
