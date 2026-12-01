/** The photo across the top of each page, with the part to keep in view when cropped. */
export interface HeroPhoto {
  imageId: string;
  focus: string;
}

export const CHAPTER_HEROES: Record<string, HeroPhoto> = {
  'french-indochina-dien-bien-phu': { imageId: 'dien-bien-phu-wounded-1954', focus: 'center 40%' },
  'geneva-south-vietnam': { imageId: 'passage-to-freedom-1954', focus: 'center 35%' },
  'kennedy-and-diem': { imageId: 'jfk-laos-1961', focus: 'center 25%' },
  'gulf-of-tonkin': { imageId: 'lbj-tonkin-signing-1964', focus: 'center 30%' },
  'americanization-attrition': { imageId: 'da-nang-1965', focus: 'center 28%' },
  'the-secret-war': { imageId: 'ranch-hand', focus: 'center' },
  'tet-offensive': { imageId: 'hue-1968', focus: 'center 70%' },
  'nixon-and-vietnamization': { imageId: 'nixon-cambodia-1970', focus: 'center 30%' },
  'paris-peace-accords': { imageId: 'paris-signing-1973', focus: 'center' },
  'the-collapse': { imageId: 'frequent-wind-1975', focus: 'center 30%' },
  'aftermath-1975': { imageId: 'vietnam-memorial-wall', focus: 'center' },
  'memory-and-the-argument': { imageId: 'memorial-dedication-1982', focus: 'center' },
};

export const UNIT_HERO: HeroPhoto = { imageId: 'ia-drang-1965', focus: 'center 40%' };
export const STUDY_HERO: HeroPhoto = { imageId: 'mcnamara-map-1965', focus: 'center 25%' };
