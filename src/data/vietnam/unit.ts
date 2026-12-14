import type { UnitContent } from '@/types/unit';
import { CHAPTER_PART_DEFS, VIETNAM_CHAPTERS } from './chapters';
import { ALL_CHAPTERS_STUDY_DATA } from './studyData';
import { VIETNAM_TIMELINE } from './timeline';
import { STUDY_HERO } from './heroes';
import {
  DBQ_PROMPTS,
  PAST_AP_QUESTIONS,
  PAST_AP_QUESTIONS_URL,
  PRESIDENCIES,
  TURNING_POINTS,
  WRITING_PRACTICE,
  AP_EXAM,
} from './studyGuide';

export const VIETNAM_UNIT: UnitContent = {
  id: 'vietnam',
  title: 'The Vietnam War',
  shortTitle: 'Vietnam War',
  from: 1945,
  to: 1975,
  ap: { unit: 8, years: '1945–1980' },
  question: 'Why did America lose in Vietnam?',
  description:
    'The Vietnam War from 1945 to 1975 in twelve chapters, told through the cables, letters and photographs of the time, with a study guide for the unit test.',
  card: 'site',
  photo: { imageId: 'frequent-wind-1975', focus: 'center 30%' },
  chapters: VIETNAM_CHAPTERS,
  parts: CHAPTER_PART_DEFS.map((p) => ({ ...p })),
  study: ALL_CHAPTERS_STUDY_DATA,
  timeline: VIETNAM_TIMELINE,
  guide: {
    card: 'study-guide',
    hero: STUDY_HERO,
    figureId: 'paris-signing-1973',
    bigIdeas: [
      {
        question: 'Why did the U.S. escalate?',
        topics: [
          { label: 'Domino Theory', chapterId: 'french-indochina-dien-bien-phu' },
          { label: 'Gulf of Tonkin', chapterId: 'gulf-of-tonkin' },
        ],
      },
      {
        question: 'Why did the war stall?',
        topics: [{ label: 'Guerrilla war and body counts', chapterId: 'americanization-attrition' }],
      },
      {
        question: 'Why did support at home fall apart?',
        topics: [{ label: 'Tet and the credibility gap', chapterId: 'tet-offensive' }],
      },
      {
        question: 'What changed afterward?',
        topics: [
          { label: 'Pentagon Papers', chapterId: 'memory-and-the-argument' },
          { label: 'War Powers Act', chapterId: 'gulf-of-tonkin' },
        ],
      },
    ],
    presidencies: PRESIDENCIES,
    presidentsDetail: 'Six presidents in order, and the events that changed the war.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: PAST_AP_QUESTIONS,
    pastExamQuestionsUrl: PAST_AP_QUESTIONS_URL,
    pastExamHeading: 'Vietnam on past AP exams',
  },
  featured: {
    chapterId: 'gulf-of-tonkin',
    question: 'Did the second Gulf of Tonkin attack happen?',
    intro: 'On August 4, 1964, U.S. ships reported a second attack. This is what the commander at sea cabled home.',
  },
  contentNote:
    'The unit covers war deaths, executions and the shooting of student protesters, and some photographs show the violence of war. Preview the chapters you plan to assign.',
  simulation: {
    href: '/vietnam/presidents-desk',
    title: 'You’re the president. What now?',
    detail: 'Lyndon Johnson’s Vietnam decisions, 1965 to 1968.',
    imageId: 'lbj-march-31-1968',
    label: 'The President’s desk',
  },
};
