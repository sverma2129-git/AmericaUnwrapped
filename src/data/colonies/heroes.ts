import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'colonies-native-america': { imageId: 'secotan-village', focus: 'center 45%' },
  'colonies-contact': { imageId: 'columbus-landing', focus: 'center 45%' },
  'colonies-new-spain': { imageId: 'st-augustine-1589', focus: 'center 50%' },
  'colonies-chesapeake': { imageId: 'jamestown-map', focus: 'center 45%' },
  'colonies-new-england': { imageId: 'mayflower-compact-painting', focus: 'center 40%' },
  'colonies-restoration': { imageId: 'penn-treaty', focus: 'center 40%' },
  'colonies-british-empire': { imageId: 'new-amsterdam', focus: 'center 50%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'waldseemuller-1507', focus: 'center 50%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'tenochtitlan-1524', focus: 'center 50%' };
