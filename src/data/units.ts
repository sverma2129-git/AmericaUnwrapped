// The site's units and the lookups that span them. Server code only: this pulls
// in every unit's chapters, so client components get what they need as props.
import type { ChapterData } from '@/types/vietnam';
import type { UnitContent } from '@/types/unit';
import { VIETNAM_UNIT } from '@/data/vietnam/unit';
import { WATERGATE_UNIT } from '@/data/watergate/unit';
import { REAGAN_UNIT } from '@/data/reagan/unit';
import { CIVIL_WAR_UNIT } from '@/data/civil-war/unit';
import { RECONSTRUCTION_UNIT } from '@/data/reconstruction/unit';
import { WEST_UNIT } from '@/data/west/unit';
import { GILDED_UNIT } from '@/data/gilded/unit';
import { PROGRESSIVE_UNIT } from '@/data/progressive/unit';
import { STUDY_DATA } from '@/data/site/study';
import { chapterCount, chapterHref, studyGuideHref, unitHref } from '@/lib/unitPaths';

/** Every live unit, in the order of the history they cover. */
export const UNITS: UnitContent[] = [CIVIL_WAR_UNIT, RECONSTRUCTION_UNIT, WEST_UNIT, GILDED_UNIT, PROGRESSIVE_UNIT, VIETNAM_UNIT, WATERGATE_UNIT, REAGAN_UNIT];

/** The span of American history the site will cover, for the timeline on the home page. */
export const SITE_SPAN = { from: 1776, to: 2001 };

export function getUnit(id: string): UnitContent {
  const unit = UNITS.find((u) => u.id === id);
  if (!unit) throw new Error(`Unknown unit "${id}"`);
  return unit;
}

export function getChapter(unit: UnitContent, slug: string): ChapterData | undefined {
  return unit.chapters.find((c) => c.id === slug);
}

/** A chapter reduced to what lists, menus and cards show. */
export interface ChapterRef {
  unit: string;
  id: string;
  number: number;
  title: string;
  timeframe: string;
  leadImageId?: string;
  isLandmark?: boolean;
}

export function chapterRef(c: ChapterData): ChapterRef {
  return {
    unit: c.unit,
    id: c.id,
    number: c.number,
    title: c.title,
    timeframe: c.timeframe,
    leadImageId: c.leadImageId,
    isLandmark: c.isLandmark,
  };
}

export interface PartRef {
  number: number;
  title: string;
  years: string;
  chapters: ChapterRef[];
}

/** The unit's chapters grouped into its parts. */
export function unitParts(unit: UnitContent): PartRef[] {
  return unit.parts.map((def, i) => {
    const nextFirst = unit.parts[i + 1]?.firstChapter ?? Infinity;
    return {
      number: i + 1,
      title: def.title,
      years: def.years,
      chapters: unit.chapters.filter((c) => c.number >= def.firstChapter && c.number < nextFirst).map(chapterRef),
    };
  });
}

/** The next chapter as the end-of-chapter card shows it. */
export interface NextChapterRef extends ChapterRef {
  href: string;
  question: string;
}

/** Where a chapter sits in its unit: what the chapter page shows around the story. */
export interface ChapterPlace {
  unitTitle: string;
  count: number;
  part?: { number: number; title: string };
  prev?: ChapterRef & { href: string };
  next?: NextChapterRef;
  studyHref: string;
}

export function chapterPlace(unit: UnitContent, chapter: ChapterData): ChapterPlace {
  const prev = unit.chapters.find((c) => c.number === chapter.number - 1);
  const next = unit.chapters.find((c) => c.number === chapter.number + 1);
  const part = unitParts(unit).find((p) => p.chapters.some((c) => c.id === chapter.id));
  return {
    unitTitle: unit.title,
    count: unit.chapters.length,
    part: part && { number: part.number, title: part.title },
    prev: prev && { ...chapterRef(prev), href: chapterHref(prev) },
    next: next && {
      ...chapterRef(next),
      href: chapterHref(next),
      question: STUDY_DATA[next.id]?.bigQuestion ?? next.subtitle,
    },
    studyHref: studyGuideHref(unit.id),
  };
}

/** What the site header needs about each unit, small enough to send to the browser. */
export interface UnitNav {
  id: string;
  title: string;
  shortTitle: string;
  years: string;
  href: string;
  studyHref: string;
  parts: PartRef[];
}

export function unitNav(): UnitNav[] {
  return UNITS.map((u) => ({
    id: u.id,
    title: u.title,
    shortTitle: u.shortTitle,
    years: `${u.from}–${u.to}`,
    href: unitHref(u.id),
    studyHref: studyGuideHref(u.id),
    parts: unitParts(u),
  }));
}

export { chapterCount, chapterHref, studyGuideHref, unitHref };
