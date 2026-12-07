import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { UNITS, chapterPlace, unitNav, unitParts } from '@/data/units';
import { IMAGE_REGISTRY } from '@/data/site/images';
import { CHAPTER_HEROES } from '@/data/site/heroes';
import { chapterHref } from '@/lib/unitPaths';

describe('units', () => {
  it('have unique ids', () => {
    const ids = UNITS.map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('have chapter ids that are unique across the site', () => {
    const ids = UNITS.flatMap((u) => u.chapters.map((c) => c.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(UNITS.map((u) => [u.id, u] as const))('%s: chapters belong to the unit and are numbered 1 to n', (id, unit) => {
    expect(unit.chapters.length).toBeGreaterThan(0);
    unit.chapters.forEach((c, i) => {
      expect(c.unit).toBe(id);
      expect(c.number).toBe(i + 1);
      expect(chapterHref(c)).toBe(`/${id}/${c.id}`);
    });
  });

  it.each(UNITS.map((u) => [u.id, u] as const))('%s: every chapter sits in exactly one part', (_id, unit) => {
    const inParts = unitParts(unit).flatMap((p) => p.chapters.map((c) => c.id));
    expect(inParts).toEqual(unit.chapters.map((c) => c.id));
    expect(unitParts(unit).every((p) => p.chapters.length > 0)).toBe(true);
  });

  it.each(UNITS.map((u) => [u.id, u] as const))('%s: every chapter has study data, a hero photo and a link preview card', (_id, unit) => {
    for (const c of unit.chapters) {
      expect(unit.study[c.id], c.id).toBeDefined();
      expect(IMAGE_REGISTRY[CHAPTER_HEROES[c.id]?.imageId], c.id).toBeDefined();
      expect(existsSync(join(process.cwd(), 'public/og', `${c.id}.jpg`)), c.id).toBe(true);
    }
  });

  it.each(UNITS.map((u) => [u.id, u] as const))('%s: unit photos, cards and study guide links resolve', (_id, unit) => {
    expect(IMAGE_REGISTRY[unit.photo.imageId]).toBeDefined();
    expect(IMAGE_REGISTRY[unit.guide.hero.imageId]).toBeDefined();
    if (unit.guide.figureId) expect(IMAGE_REGISTRY[unit.guide.figureId]).toBeDefined();
    if (unit.simulation) expect(IMAGE_REGISTRY[unit.simulation.imageId]).toBeDefined();
    for (const card of [unit.card, unit.guide.card]) {
      expect(existsSync(join(process.cwd(), 'public/og', `${card}.jpg`)), card).toBe(true);
    }
    const chapterIds = new Set(unit.chapters.map((c) => c.id));
    const linked = [
      ...unit.guide.bigIdeas.flatMap((b) => b.topics.map((t) => t.chapterId)),
      ...unit.guide.turningPoints.map((t) => t.chapterId),
      ...unit.guide.writingPractice.map((w) => w.chapterId),
      ...(unit.featured ? [unit.featured.chapterId] : []),
    ];
    for (const id of linked) expect(chapterIds.has(id), id).toBe(true);
  });

  it('give each image file a home in its unit folder', () => {
    for (const image of Object.values(IMAGE_REGISTRY)) {
      expect(existsSync(join(process.cwd(), 'public/images', image.dir, image.file)), image.id).toBe(true);
    }
  });

  it('link the last chapter of a unit to its study guide, not the next unit', () => {
    for (const unit of UNITS) {
      const last = unit.chapters[unit.chapters.length - 1];
      const place = chapterPlace(unit, last);
      expect(place.next).toBeUndefined();
      expect(place.studyHref).toBe(`/${unit.id}/study-guide`);
    }
  });

  it('send the header only chapter titles, not chapter text', () => {
    const json = JSON.stringify(unitNav());
    expect(json.length).toBeLessThan(5000 * UNITS.length);
  });
});
