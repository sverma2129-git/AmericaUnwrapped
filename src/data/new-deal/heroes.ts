import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'new-deal-crash': { imageId: 'stock-crowd', focus: 'center' },
  'new-deal-hard-times': { imageId: 'migrant-mother', focus: 'center 29%' },
  'new-deal-culture': { imageId: 'wpa-mural', focus: 'center' },
  'new-deal-hoover': { imageId: 'bonus-army', focus: 'center' },
  'new-deal-hundred-days': { imageId: 'fireside', focus: 'center' },
  'new-deal-second': { imageId: 'social-security', focus: 'center 0%' },
  'new-deal-limits': { imageId: 'court-bill', focus: 'center 19%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'migrant-mother', focus: 'center 29%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'fireside', focus: 'center' };
