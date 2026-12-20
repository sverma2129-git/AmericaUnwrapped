import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'new-republic-confederation': { imageId: 'seven-ranges-plat', focus: 'center 30%' },
  'new-republic-debts': { imageId: 'shays-shattuck-1787', focus: 'center 3%' },
  'new-republic-convention': { imageId: 'constitution-signing-christy', focus: 'center 40%' },
  'new-republic-ratification': { imageId: 'madison-vanderlyn', focus: 'center 25%' },
  'new-republic-hamilton': { imageId: 'first-bank-birch', focus: 'center 50%' },
  'new-republic-foreign': { imageId: 'washington-western-army', focus: 'center 50%' },
  'new-republic-election-1800': { imageId: 'jefferson-peale', focus: 'center 24%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'constitution-signing-christy', focus: 'center 40%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'washington-western-army', focus: 'center 50%' };
