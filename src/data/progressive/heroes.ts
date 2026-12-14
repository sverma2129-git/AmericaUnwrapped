import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'progressive-muckrakers': { imageId: 'hine-mill-girl', focus: 'center 40%' },
  'progressive-women': { imageId: 'silent-sentinels', focus: 'center 40%' },
  'progressive-cities': { imageId: 'triangle-fire', focus: 'center 30%' },
  'progressive-colorline': { imageId: 'du-bois', focus: 'center 25%' },
  'progressive-roosevelt': { imageId: 'roosevelt-muir', focus: 'center 40%' },
  'progressive-1912': { imageId: 'bull-moose', focus: 'center 30%' },
  'progressive-wilson': { imageId: 'wilson-congress', focus: 'center 40%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'roosevelt-muir', focus: 'center 35%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'hetch-hetchy', focus: 'center 50%' };
