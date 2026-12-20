import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'twenties-boom': { imageId: 'model-t', focus: 'center' },
  'twenties-mass-culture': { imageId: 'lindbergh', focus: 'center 18%' },
  'twenties-new-woman': { imageId: 'flapper', focus: 'center 46%' },
  'twenties-new-negro': { imageId: 'harlem', focus: 'center' },
  'twenties-nativism': { imageId: 'klan-march', focus: 'center' },
  'twenties-culture-war': { imageId: 'speakeasy', focus: 'center 13%' },
  'twenties-republicans': { imageId: 'coolidge', focus: 'center 33%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'harlem', focus: 'center' };
export const STUDY_HERO: HeroPhoto = { imageId: 'model-t', focus: 'center' };
