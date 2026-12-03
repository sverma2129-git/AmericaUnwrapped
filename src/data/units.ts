import { CHAPTER_COUNT, VIETNAM_CHAPTERS } from '@/data/vietnam/chapters';

/** One unit of the site, such as the Vietnam War. Only units that are live go here. */
export interface Unit {
  id: string;
  title: string;
  /** First and last year the unit covers. */
  from: number;
  to: number;
  /** The question the unit answers. */
  question: string;
  /** Image registry id for the unit's photo. */
  imageId: string;
  chapters: number;
  href: string;
  startHref: string;
  studyHref: string;
}

/** The span of American history the site will cover, for the timeline on the home page. */
export const SITE_SPAN = { from: 1776, to: 2001 };

export const UNITS: Unit[] = [
  {
    id: 'vietnam',
    title: 'The Vietnam War',
    from: 1945,
    to: 1975,
    question: 'Why did America lose in Vietnam?',
    imageId: 'frequent-wind-1975',
    chapters: CHAPTER_COUNT,
    href: '/vietnam',
    startHref: `/vietnam/${VIETNAM_CHAPTERS[0].id}`,
    studyHref: '/vietnam/study-guide',
  },
];
