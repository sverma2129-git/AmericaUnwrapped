import type { MetadataRoute } from 'next';
import { UNITS, apPracticeHref, chapterHref, studyGuideHref, unitHref } from '@/data/units';
import { siteUrl } from '@/lib/social';

// Written to sitemap.xml when the site is built.
export const dynamic = 'force-static';

/** Every page on the site, for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/ap',
    '/about',
    '/teachers',
    ...UNITS.flatMap((unit) => [
      unitHref(unit.id),
      studyGuideHref(unit.id),
      ...(unit.guide.apExam ? [apPracticeHref(unit.id)] : []),
      ...unit.chapters.map((chapter) => chapterHref(chapter)),
      ...(unit.simulation ? [unit.simulation.href] : []),
    ]),
  ];
  return [...new Set(paths)].map((path) => ({ url: siteUrl(path) }));
}
