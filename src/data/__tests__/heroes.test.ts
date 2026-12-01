import { describe, expect, it } from 'vitest';
import { VIETNAM_CHAPTERS } from '@/data/vietnam/chapters';
import { CHAPTER_HEROES, STUDY_HERO, UNIT_HERO } from '@/data/vietnam/heroes';
import { IMAGE_REGISTRY } from '@/data/vietnam/images';

describe('page header photos', () => {
  it('gives every chapter one', () => {
    for (const chapter of VIETNAM_CHAPTERS) expect(CHAPTER_HEROES[chapter.id], chapter.id).toBeDefined();
  });

  it('only uses registered images', () => {
    for (const hero of [...Object.values(CHAPTER_HEROES), UNIT_HERO, STUDY_HERO]) {
      expect(IMAGE_REGISTRY[hero.imageId], hero.imageId).toBeDefined();
    }
  });
});
