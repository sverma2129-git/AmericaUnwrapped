import { GOVERNMENT_2025 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { WATERGATE_CHAPTERS, WATERGATE_PARTS } from './chapters';
import { WATERGATE_STUDY_DATA } from './studyData';
import { WATERGATE_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const WATERGATE_UNIT: UnitContent = {
  id: 'watergate',
  title: 'Watergate and the 1970s',
  shortTitle: 'Watergate',
  from: 1972,
  to: 1981,
  ap: { unit: 8, years: '1945–1980' },
  question: 'Why did Americans stop trusting their government?',
  description:
    'Watergate and the 1970s, told through the White House tapes, court exhibits and records of the time, with a study guide for the unit test.',
  card: 'watergate',
  photo: UNIT_HERO,
  chapters: WATERGATE_CHAPTERS,
  parts: WATERGATE_PARTS,
  study: WATERGATE_STUDY_DATA,
  timeline: WATERGATE_TIMELINE,
  guide: {
    card: 'watergate-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'How did a burglary become a White House scandal?',
        topics: [
          { label: 'The break-in', chapterId: 'watergate-break-in' },
          { label: 'The June 23 tape', chapterId: 'watergate-break-in' },
        ],
      },
      {
        question: 'How did investigators get to the truth?',
        topics: [
          { label: 'The Senate hearings', chapterId: 'watergate-hearings' },
          { label: 'The White House tapes', chapterId: 'watergate-hearings' },
        ],
      },
      {
        question: 'Why did Nixon resign?',
        topics: [
          { label: 'United States v. Nixon', chapterId: 'watergate-resignation' },
          { label: 'Articles of impeachment', chapterId: 'watergate-resignation' },
        ],
      },
      {
        question: 'Did the reforms rebuild trust?',
        topics: [
          { label: 'The pardon', chapterId: 'watergate-ford-reforms' },
          { label: 'The War Powers Resolution', chapterId: 'watergate-ford-reforms' },
        ],
      },
      {
        question: 'Why did prices and gas lines hurt trust in government?',
        topics: [
          { label: 'The 1973 oil embargo', chapterId: 'watergate-gas-lines' },
          { label: 'Stagflation', chapterId: 'watergate-gas-lines' },
        ],
      },
      {
        question: 'Did Carter fail, or were the problems too big?',
        topics: [
          { label: 'Camp David', chapterId: 'watergate-carter-hostages' },
          { label: 'The hostage crisis', chapterId: 'watergate-carter-hostages' },
        ],
      },
      {
        question: 'Did voters turn right in 1980, or turn against Carter?',
        topics: [
          { label: 'The Equal Rights Amendment', chapterId: 'watergate-new-right' },
          { label: 'The election of 1980', chapterId: 'watergate-new-right' },
        ],
      },
    ],
    presidencies: PRESIDENCIES,
    presidentsDetail: 'The presidents of the 1970s, and the events that shook trust in government.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [GOVERNMENT_2025],
    pastExamHeading: 'Watergate on past AP exams',
  },
  featured: {
    chapterId: 'watergate-break-in',
    question: 'What did Nixon say in private six days after the break-in?',
    intro: 'On June 23, 1972, a hidden system in the Oval Office recorded Nixon and his chief of staff planning how to slow the FBI.',
  },
  contentNote: 'Quotations from the White House tapes include mild swearing.',
};
