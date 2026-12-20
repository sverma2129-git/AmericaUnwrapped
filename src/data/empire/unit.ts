import type { UnitContent } from '@/types/unit';
import { EMPIRE_CHAPTERS, EMPIRE_PARTS } from './chapters';
import { EMPIRE_STUDY_DATA } from './studyData';
import { EMPIRE_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const EMPIRE_UNIT: UnitContent = {
  id: 'empire',
  title: 'Becoming a world power',
  shortTitle: 'World power',
  from: 1867,
  to: 1917,
  ap: { unit: 7, years: '1890–1945' },
  question: 'Why did the United States build an empire, and what did it cost?',
  description: 'Sea power, Hawaii, the war with Spain, the Philippine war, the Open Door, the Panama Canal and dollar diplomacy, told through speeches, platforms, newspapers and laws, with a study guide for the unit test.',
  card: 'empire',
  photo: UNIT_HERO,
  chapters: EMPIRE_CHAPTERS,
  parts: EMPIRE_PARTS,
  study: EMPIRE_STUDY_DATA,
  timeline: EMPIRE_TIMELINE,
  guide: {
    card: 'empire-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'Why expand?',
        topics: [{ label: 'Markets', chapterId: 'empire-outward' }, { label: 'Sea power', chapterId: 'empire-outward' }],
      },
      {
        question: 'What starts a war?',
        topics: [{ label: 'The press', chapterId: 'empire-spanish-war' }, { label: 'The Maine', chapterId: 'empire-spanish-war' }],
      },
      {
        question: 'Can a republic rule colonies?',
        topics: [{ label: 'Treaty of Paris', chapterId: 'empire-debate' }, { label: 'Opposition', chapterId: 'empire-debate' }],
      },
      {
        question: 'What did empire cost?',
        topics: [{ label: 'Philippine war', chapterId: 'empire-philippines' }, { label: 'Civilian deaths', chapterId: 'empire-philippines' }],
      },
      {
        question: 'How did power reach Asia?',
        topics: [{ label: 'Open Door', chapterId: 'empire-asia' }, { label: 'The fleet', chapterId: 'empire-asia' }],
      },
      {
        question: 'Who polices the hemisphere?',
        topics: [{ label: 'Panama', chapterId: 'empire-big-stick' }, { label: 'Interventions', chapterId: 'empire-dollars' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from the purchase of Alaska to the eve of the First World War.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [],
    pastExamHeading: 'American imperialism on past AP exams',
  },
  contentNote: 'This unit describes war deaths and quotes racist ideas that were used to defend empire.',
  featured: {
    chapterId: 'empire-debate',
    question: 'Could a republic rule people who had not agreed to it?',
    intro: 'The fight over the Philippines split the country.',
  },
};
