import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'cw-expansion': { imageId: 'buena-vista-1847', focus: 'center 45%' },
  'cw-slavery-west': { imageId: 'fugitive-slave-law-1850', focus: 'center 45%' },
  'cw-secession': { imageId: 'lincoln-inauguration-1861', focus: 'center 45%' },
  'cw-war-begins': { imageId: 'fort-sumter-1861', focus: 'center 50%' },
  'cw-emancipation': { imageId: 'freedom-seekers-1862', focus: 'center 45%' },
  'cw-turning-point': { imageId: 'draft-riot-1863', focus: 'center 45%' },
  'cw-victory': { imageId: 'richmond-ruins-1865', focus: 'center 55%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'colored-infantry-1864', focus: 'center 50%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'emancipation-reading', focus: 'center 40%' };
