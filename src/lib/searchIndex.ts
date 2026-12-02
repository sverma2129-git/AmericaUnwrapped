import { VIETNAM_CHAPTERS } from '@/data/vietnam/chapters';
import { ALL_CHAPTERS_STUDY_DATA } from '@/data/vietnam/studyData';
import { VIETNAM_TIMELINE } from '@/data/vietnam/timeline';
import { buildGlossaryEntries } from '@/lib/study';
import type { SearchEntry } from '@/lib/search';

/** Plain text for matching and showing: no footnote markers, no italics marks. */
function plain(text: string): string {
  return text
    .replace(/\[\^[^\]]+\]/g, '')
    .replace(/\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const PAGES: SearchEntry[] = [
  {
    t: 'The President’s desk',
    k: 'Simulation',
    u: '/vietnam/presidents-desk',
    s: 'Play Lyndon Johnson and make four Vietnam War decisions from 1965 to 1968, then compare your road with what happened.',
  },
  {
    t: 'Study guide',
    k: 'Page',
    u: '/vietnam/study-guide',
    s: 'Practice quiz, flashcards, glossary, writing practice, presidents and turning points for the Vietnam War unit test.',
  },
  { t: 'Practice quiz', k: 'Study guide', u: '/vietnam/study-guide#quiz', s: 'Answer practice questions, then read why. Retry the ones you miss.' },
  { t: 'Flashcards', k: 'Study guide', u: '/vietnam/study-guide#flashcards', s: 'Flip cards and sort them into Got it and Still learning.' },
  { t: 'Glossary', k: 'Study guide', u: '/vietnam/study-guide#glossary', s: 'Every key term in the unit, with definitions.' },
  { t: 'Writing practice', k: 'Study guide', u: '/vietnam/study-guide#essays', s: 'Short paragraph answers with samples, plus longer prompts for AP classes. Essay, DBQ.' },
  { t: 'Presidents and turning points', k: 'Study guide', u: '/vietnam/study-guide#presidents', s: 'Truman, Eisenhower, Kennedy, Johnson, Nixon and Ford, and the events that changed the war.' },
  { t: 'For teachers', k: 'Page', u: '/teachers', s: 'Links to post for your class, reading times and what each chapter asks.' },
  { t: 'About this site', k: 'Page', u: '/about', s: 'How the site is written, where the facts come from, quotations, sources and photo credits.' },
];

/** Everything a student can search for, in the order results should tie-break. */
export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const chapterById = new Map(VIETNAM_CHAPTERS.map((c) => [c.id, c]));

  for (const chapter of VIETNAM_CHAPTERS) {
    const study = ALL_CHAPTERS_STUDY_DATA[chapter.id];
    const story =
      chapter.layout === 'layered' && chapter.story
        ? chapter.story.beats.flatMap((b) => [b.headline, ...b.body])
        : chapter.whatHappened.narrative;
    const parts = [
      `Chapter ${chapter.number}.`,
      chapter.subtitle,
      study?.bigQuestion ?? '',
      chapter.summary,
      ...story,
      ...chapter.whatHappened.keyEvents.map((e) => `${e.date}. ${e.title}. ${e.detail}`),
    ];
    entries.push({ t: chapter.title, k: `Chapter ${chapter.number}`, u: `/vietnam/${chapter.id}`, s: plain(parts.join(' ')) });
  }

  for (const { term, chapter } of buildGlossaryEntries(VIETNAM_CHAPTERS, ALL_CHAPTERS_STUDY_DATA)) {
    entries.push({
      t: term.term,
      k: `Term, Chapter ${chapter.number}`,
      u: `/vietnam/${chapter.id}`,
      s: plain([term.definition, term.significance, term.examTip ?? ''].join(' ')),
    });
  }

  for (const event of VIETNAM_TIMELINE) {
    const chapter = chapterById.get(event.chapterRef);
    entries.push({
      t: event.title,
      k: `Timeline, ${event.dateStr}`,
      u: chapter ? `/vietnam/${chapter.id}` : '/vietnam/study-guide',
      s: plain(`${event.dateStr}. ${event.summary}`),
    });
  }

  return [...entries, ...PAGES];
}
