import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'war-neutrality': { imageId: 'lusitania', focus: 'center 50%' },
  'war-entry': { imageId: 'zimmermann', focus: 'center 30%' },
  'war-over-there': { imageId: 'doughboys', focus: 'center 40%' },
  'war-home-front': { imageId: 'food-poster', focus: 'center 30%' },
  'war-dissent': { imageId: 'uncle-sam', focus: 'center 30%' },
  'war-peace': { imageId: 'big-four', focus: 'center 30%' },
  'war-aftermath': { imageId: 'flu-ward', focus: 'center 50%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'doughboys', focus: 'center 40%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'big-four', focus: 'center 30%' };
