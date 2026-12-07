import type { HeroPhoto } from '@/data/vietnam/heroes';

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'watergate-break-in': { imageId: 'watergate-complex-1973', focus: 'center 60%' },
  'watergate-hearings': { imageId: 'watergate-complex-1973', focus: 'center 60%' },
  'watergate-resignation': { imageId: 'nixon-transcripts-1974', focus: 'center 45%' },
  'watergate-ford-reforms': { imageId: 'ford-pardon-signing-1974', focus: 'center 45%' },
  'watergate-gas-lines': { imageId: 'gas-shortage-1973', focus: 'center 45%' },
  'watergate-carter-hostages': { imageId: 'camp-david-sadat-begin-1978', focus: 'center 40%' },
  'watergate-new-right': { imageId: 'reagan-youngstown-1980', focus: 'center 30%' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'nixon-haldeman-1972', focus: 'center 40%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'watergate-complex-1973', focus: 'center 55%' };
