// Addresses inside a unit. Pure functions, safe to use in client components.

/** The unit's own page, such as /vietnam. */
export const unitHref = (unitId: string) => `/${unitId}`;

/** The unit's study guide. */
export const studyGuideHref = (unitId: string) => `/${unitId}/study-guide`;

/** The unit's AP exam practice. */
export const apPracticeHref = (unitId: string) => `/ap/${unitId}`;

/** A chapter's page, such as /vietnam/gulf-of-tonkin. */
export const chapterHref = (chapter: { unit: string; id: string }) => `/${chapter.unit}/${chapter.id}`;

/** "1 chapter" or "12 chapters". */
export function chapterCount(n: number): string {
  return `${n} ${n === 1 ? 'chapter' : 'chapters'}`;
}
