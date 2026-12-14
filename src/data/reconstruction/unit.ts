import type { UnitContent } from '@/types/unit';
import { RECONSTRUCTION_CHAPTERS, RECONSTRUCTION_PARTS } from './chapters';
import { RECONSTRUCTION_STUDY_DATA } from './studyData';
import { RECONSTRUCTION_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const RECONSTRUCTION_UNIT: UnitContent = {
  id: 'reconstruction',
  title: 'Reconstruction',
  shortTitle: 'Reconstruction',
  from: 1865,
  to: 1877,
  ap: { unit: 5, years: '1844–1877' },
  question: 'What would freedom mean after slavery?',
  description:
    'New amendments, new voters, a new system of farm labor and a violent backlash, told through laws, speeches and letters of the time, with a study guide for the unit test.',
  card: 'reconstruction',
  photo: UNIT_HERO,
  chapters: RECONSTRUCTION_CHAPTERS,
  parts: RECONSTRUCTION_PARTS,
  study: RECONSTRUCTION_STUDY_DATA,
  timeline: RECONSTRUCTION_TIMELINE,
  guide: {
    card: 'reconstruction-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'What did freedom need to be real?', topics: [{ label: 'The Freedmen’s Bureau', chapterId: 'rc-freedom' }, { label: 'Forty acres', chapterId: 'rc-freedom' }] },
      { question: 'Who should control Reconstruction?', topics: [{ label: 'Black Codes', chapterId: 'rc-johnson' }, { label: 'Impeachment', chapterId: 'rc-congress' }] },
      { question: 'Who counted as a citizen?', topics: [{ label: 'The 14th Amendment', chapterId: 'rc-congress' }, { label: 'The 15th Amendment', chapterId: 'rc-voting' }] },
      { question: 'Who got a voice?', topics: [{ label: 'Black officeholders', chapterId: 'rc-voting' }, { label: 'The suffrage split', chapterId: 'rc-voting' }] },
      { question: 'Could people be free without land?', topics: [{ label: 'Sharecropping', chapterId: 'rc-labor' }, { label: 'Crop liens', chapterId: 'rc-labor' }] },
      { question: 'Why did protection fail?', topics: [{ label: 'The Ku Klux Klan', chapterId: 'rc-violence' }, { label: 'Colfax and Cruikshank', chapterId: 'rc-violence' }] },
      { question: 'What ended, and what lasted?', topics: [{ label: 'The 1876 election', chapterId: 'rc-end' }, { label: 'The amendments', chapterId: 'rc-end' }] },
    ],
    presidencies: PRESIDENCIES,
    presidentsDetail: 'Johnson, Grant and Hayes.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [],
    pastExamHeading: 'Reconstruction on past AP exams',
  },
  contentNote: 'This unit describes deadly racist violence and quotes laws that use the racial terms of the time.',
  featured: {
    chapterId: 'rc-freedom',
    question: 'What did one freed man ask for?',
    intro: 'In August 1865, Jourdon Anderson answered a letter from the man who had enslaved him.',
  },
};
