import type { UnitContent } from '@/types/unit';
import { GLOBALIZATION_CHAPTERS, GLOBALIZATION_PARTS } from './chapters';
import { GLOBALIZATION_STUDY_DATA } from './studyData';
import { GLOBALIZATION_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const GLOBALIZATION_UNIT: UnitContent = {
  id: 'globalization',
  title: 'The age of globalization',
  shortTitle: 'Globalization',
  from: 1989,
  to: 2015,
  ap: { unit: 9, years: '1980–Present' },
  question: 'How did a more connected world change American power, the economy and who belongs?',
  description: 'The fall of the Berlin Wall, the Gulf War, Clinton and free trade, the internet, September 11 and two wars, the Great Recession, Obama and health reform, and fights over immigration and marriage, told through speeches, reports, rulings and testimony, with a study guide for the unit test.',
  card: 'globalization',
  photo: UNIT_HERO,
  chapters: GLOBALIZATION_CHAPTERS,
  parts: GLOBALIZATION_PARTS,
  study: GLOBALIZATION_STUDY_DATA,
  timeline: GLOBALIZATION_TIMELINE,
  guide: {
    card: 'globalization-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'What does it mean to lead the world?',
        topics: [{ label: 'Cold War ends', chapterId: 'global-new-order' }, { label: 'Terror', chapterId: 'global-terror' }],
      },
      {
        question: 'Who gains from trade and tools?',
        topics: [{ label: 'Trade', chapterId: 'global-clinton' }, { label: 'Internet', chapterId: 'global-digital' }],
      },
      {
        question: 'When should government step in?',
        topics: [{ label: 'Crash', chapterId: 'global-recession' }, { label: 'Health', chapterId: 'global-change' }],
      },
      {
        question: 'How are safety and liberty balanced?',
        topics: [{ label: 'Security', chapterId: 'global-terror' }, { label: 'Rights', chapterId: 'global-disputes' }],
      },
      {
        question: 'Who belongs?',
        topics: [{ label: 'Disputes', chapterId: 'global-disputes' }, { label: 'Elections', chapterId: 'global-change' }],
      },
      {
        question: 'Why did politics split?',
        topics: [{ label: 'Impeachment', chapterId: 'global-digital' }, { label: 'Tea Party', chapterId: 'global-change' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four stages, from the fall of the wall to the fights of a new century.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [],
    pastExamHeading: 'Globalization on past AP exams',
  },
  contentNote: 'This unit describes terrorist attacks and deaths.',
  featured: { chapterId: 'global-terror', question: 'How did September 11 change the country?', intro: 'Attacks, new laws and two wars.' },
};
