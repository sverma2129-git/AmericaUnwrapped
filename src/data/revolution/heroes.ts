import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'revolution-new-rules': { imageId: 'proclamation-map-1763', focus: 'center 50%' },
  'revolution-stamp-act': { imageId: 'stamp-repeal-1766', focus: 'center 50%' },
  'revolution-townshend': { imageId: 'bloody-massacre-1770', focus: 'center 50%' },
  'revolution-breaking': { imageId: 'excise-man-1774', focus: 'center 40%' },
  'revolution-independence': { imageId: 'declaration-trumbull', focus: 'center 45%' },
  'revolution-war': { imageId: 'washington-delaware', focus: 'center 45%' },
  'revolution-society': { imageId: 'deverger-soldiers', focus: 'center 40%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'declaration-trumbull', focus: 'center 45%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'lexington-doolittle', focus: 'center 50%' };
