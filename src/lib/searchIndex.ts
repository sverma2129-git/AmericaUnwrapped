import { PRESIDENT_LABELS, type UnitContent } from '@/types/unit';
import { UNITS, apPracticeHref, chapterCount, chapterHref, studyGuideHref, unitHref } from '@/data/units';
import { buildGlossaryEntries, splitPresidencyName, visualText } from '@/lib/study';
import type { SearchEntry } from '@/lib/search';

/** Plain text for matching and showing: no footnote markers, no italics marks. */
function plain(text: string): string {
  return text
    .replace(/\[\^[^\]]+\]/g, '')
    .replace(/\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Joins pieces as sentences, so a piece without its own full stop doesn't run into the next. */
function sentences(parts: string[]): string {
  return parts
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => (/[.?!”"]$/.test(p) ? p : `${p}.`))
    .join(' ');
}

/** The unit's own pages: the unit, its simulation and the parts of its study guide. */
function unitPages(unit: UnitContent): SearchEntry[] {
  const study = studyGuideHref(unit.id);
  const { guide, simulation } = unit;
  const presidents = guide.presidencies.map((p) => splitPresidencyName(p.name).name).join(', ');
  return [
    {
      t: `${unit.title}, ${unit.from}–${unit.to}`,
      k: 'Unit',
      u: unitHref(unit.id),
      s: `${unit.question} ${unit.chapters.length === 1 ? 'The chapter' : `All ${chapterCount(unit.chapters.length)}`}, the study guide${simulation ? ' and the simulation' : ''}.`,
    },
    ...(simulation ? [{ t: simulation.label, k: 'Simulation', u: simulation.href, s: simulation.detail }] : []),
    {
      t: `${unit.shortTitle} study guide`,
      k: 'Page',
      u: study,
      s: `Practice quiz, flashcards, glossary, writing practice, ${(guide.leaders ?? PRESIDENT_LABELS).label.toLowerCase()} and turning points for the ${unit.shortTitle.replace(/^The /, '')} unit test.`,
    },
    { t: 'Practice quiz', k: `${unit.shortTitle} study guide`, u: `${study}#quiz`, s: 'Answer practice questions, then read why. A quick review of ten questions, or all of them.' },
    { t: 'Flashcards', k: `${unit.shortTitle} study guide`, u: `${study}#flashcards`, s: 'Flip cards and sort them into Got it and Still learning.' },
    { t: 'Glossary', k: `${unit.shortTitle} study guide`, u: `${study}#glossary`, s: 'Every key term in the unit, with definitions.' },
    { t: 'Writing practice', k: `${unit.shortTitle} study guide`, u: `${study}#essays`, s: 'Short paragraph answers with samples.' },
    { t: 'AP exam practice', k: `${unit.shortTitle} unit`, u: apPracticeHref(unit.id), s: 'Source-based multiple choice, short answers, a long essay and document-based questions. Essay, DBQ, SAQ, LEQ.' },
    { t: `${(guide.leaders ?? PRESIDENT_LABELS).label} and turning points`, k: `${unit.shortTitle} study guide`, u: `${study}#presidents`, s: `${guide.presidentsDetail} ${presidents}.` },
  ];
}

const SITE_PAGES: SearchEntry[] = [
  { t: 'For teachers', k: 'Page', u: '/teachers', s: 'Links to post for your class, reading times and what each chapter asks.' },
  { t: 'About this site', k: 'Page', u: '/about', s: 'How the site is written, where the facts come from, quotations, sources and photo credits.' },
];

/**
 * Everything a student can search for, in the order results should tie-break.
 * Each chapter has one entry for the chapter as a whole and one per part of its
 * story, so a search lands on the right part of the page.
 */
export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  for (const unit of UNITS) entries.push(...unitEntries(unit));
  return [...entries, ...UNITS.flatMap(unitPages), ...SITE_PAGES];
}

/** A unit's chapters, their parts, key terms and timeline events. */
function unitEntries(unit: UnitContent): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const chapterById = new Map(unit.chapters.map((c) => [c.id, c]));

  for (const chapter of unit.chapters) {
    const study = unit.study[chapter.id];
    const base = chapterHref(chapter);
    entries.push({
      t: chapter.title,
      k: `${unit.shortTitle}, Chapter ${chapter.number}`,
      u: base,
      s: plain(
        sentences([
          `Chapter ${chapter.number}`,
          chapter.subtitle,
          study?.bigQuestion ?? '',
          chapter.summary,
          ...chapter.whatHappened.keyEvents.map((e) => sentences([e.date, e.title, e.detail])),
        ]),
      ),
    });

    if (chapter.layout === 'layered' && chapter.story) {
      for (const beat of chapter.story.beats) {
        entries.push({
          t: beat.headline,
          k: `${unit.shortTitle}, Chapter ${chapter.number}, ${beat.kicker}`,
          u: `${base}#beat-${beat.id}`,
          s: plain(sentences([beat.kicker, ...beat.body, ...visualText(beat.visual)])),
        });
      }
    } else {
      chapter.whatHappened.narrative.forEach((paragraph, idx) => {
        const section = chapter.whatHappened.sections?.[idx];
        entries.push({
          t: section?.heading ?? `${chapter.title}, part ${idx + 1}`,
          k: [unit.shortTitle, `Chapter ${chapter.number}`, section?.date].filter(Boolean).join(', '),
          u: `${base}#story-${idx + 1}`,
          s: plain(sentences([section?.date ?? '', paragraph])),
        });
      });
    }
  }

  for (const { term, chapter } of buildGlossaryEntries(unit.chapters, unit.study)) {
    entries.push({
      t: term.term,
      k: `Term, ${unit.shortTitle}, Chapter ${chapter.number}`,
      u: chapterHref(chapter),
      s: plain(sentences([term.definition, term.significance, term.examTip ?? ''])),
    });
  }

  for (const event of unit.timeline) {
    const chapter = chapterById.get(event.chapterRef);
    entries.push({
      t: event.title,
      k: `Timeline, ${unit.shortTitle}, ${event.dateStr}`,
      u: chapter ? chapterHref(chapter) : studyGuideHref(unit.id),
      s: plain(sentences([event.dateStr, event.summary])),
    });
  }

  return entries;
}
