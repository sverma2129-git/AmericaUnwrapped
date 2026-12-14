import type { UnitContent } from '@/types/unit';
import { REAGAN_CHAPTERS, REAGAN_PARTS } from './chapters';
import { REAGAN_STUDY_DATA } from './studyData';
import { REAGAN_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const REAGAN_UNIT: UnitContent = {
  id: 'reagan',
  title: 'Reagan and the end of the Cold War',
  shortTitle: 'Reagan',
  from: 1981,
  to: 1991,
  ap: { unit: 9, years: '1980–present' },
  question: 'How did the Reagan years change America and the world?',
  description:
    'The 1980s at home and abroad, told through speeches, reports and records of the time, with a study guide for the unit test.',
  card: 'reagan',
  photo: UNIT_HERO,
  chapters: REAGAN_CHAPTERS,
  parts: REAGAN_PARTS,
  study: REAGAN_STUDY_DATA,
  timeline: REAGAN_TIMELINE,
  guide: {
    card: 'reagan-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'How much did Reagan change in his first year?', topics: [{ label: 'The tax cut', chapterId: 'reagan-revolution' }, { label: 'The PATCO strike', chapterId: 'reagan-revolution' }] },
      { question: 'Did Reaganomics work?', topics: [{ label: 'Inflation and recession', chapterId: 'reagan-reaganomics' }, { label: 'Deficits and debt', chapterId: 'reagan-reaganomics' }] },
      { question: 'Did a hard line make the world safer?', topics: [{ label: 'The missile defense plan', chapterId: 'reagan-cold-war-buildup' }, { label: 'Beirut and Grenada', chapterId: 'reagan-cold-war-buildup' }] },
      { question: 'Who did morning in America include?', topics: [{ label: 'The 1984 election', chapterId: 'reagan-morning-in-america' }, { label: 'AIDS and the drug war', chapterId: 'reagan-morning-in-america' }] },
      { question: 'How much did the president know?', topics: [{ label: 'The Boland Amendment', chapterId: 'reagan-iran-contra' }, { label: 'Arms for hostages', chapterId: 'reagan-iran-contra' }] },
      { question: 'Who made the thaw happen?', topics: [{ label: 'Gorbachev’s reforms', chapterId: 'reagan-gorbachev' }, { label: 'The Reykjavik summit', chapterId: 'reagan-gorbachev' }] },
      { question: 'Why did the Cold War end?', topics: [{ label: 'The INF Treaty', chapterId: 'reagan-cold-war-ends' }, { label: 'The Berlin Wall', chapterId: 'reagan-cold-war-ends' }] },
    ],
    presidencies: PRESIDENCIES,
    presidentsDetail: 'The two presidents of the unit, and the events that ended the Cold War.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [],
    pastExamHeading: 'The 1980s on past AP exams',
  },
  featured: {
    chapterId: 'reagan-iran-contra',
    question: 'What did Reagan say he had been wrong about?',
    intro: 'On March 4, 1987, the president told the country that what he had said four months earlier was not true.',
  },
};
