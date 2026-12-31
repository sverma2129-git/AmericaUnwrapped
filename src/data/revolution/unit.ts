import type { UnitContent } from '@/types/unit';
import { REVOLUTION_CHAPTERS, REVOLUTION_PARTS } from './chapters';
import { REVOLUTION_STUDY_DATA } from './studyData';
import { REVOLUTION_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const REVOLUTION_UNIT: UnitContent = {
  id: 'revolution',
  title: 'The American Revolution',
  shortTitle: 'Revolution',
  from: 1763,
  to: 1783,
  ap: { unit: 3, years: '1754–1800' },
  question: 'Why did the colonies break away, and what did the war change?',
  description:
    'New taxes, boycotts, the Boston Massacre, the Tea Party, the Declaration of Independence and the war for it, told through laws, letters, pamphlets and pictures of the time, with a study guide for the unit test.',
  card: 'revolution',
  photo: UNIT_HERO,
  chapters: REVOLUTION_CHAPTERS,
  simulation: {
    href: '/revolution/trenton',
    title: 'You’re the general. What now?',
    detail: 'Washington’s decisions in the winter of 1776, from the retreat to Trenton.',
    imageId: 'washington-delaware',
    label: 'Winter 1776',
  },
  parts: REVOLUTION_PARTS,
  study: REVOLUTION_STUDY_DATA,
  timeline: REVOLUTION_TIMELINE,
  guide: {
    card: 'revolution-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'Why did Britain change course in 1763?', topics: [{ label: 'War debt', chapterId: 'revolution-new-rules' }, { label: 'Proclamation of 1763', chapterId: 'revolution-new-rules' }] },
      { question: 'What did colonists mean by no taxation without representation?', topics: [{ label: 'Stamp Act', chapterId: 'revolution-stamp-act' }, { label: 'Townshend duties', chapterId: 'revolution-townshend' }] },
      { question: 'How did resistance become organized?', topics: [{ label: 'Boycotts', chapterId: 'revolution-townshend' }, { label: 'Continental Congress', chapterId: 'revolution-breaking' }] },
      { question: 'Why independence?', topics: [{ label: 'Common Sense', chapterId: 'revolution-independence' }, { label: 'The Declaration', chapterId: 'revolution-independence' }] },
      { question: 'How did the Americans win?', topics: [{ label: 'Saratoga', chapterId: 'revolution-war' }, { label: 'Yorktown', chapterId: 'revolution-war' }] },
      { question: 'Who was left out of liberty?', topics: [{ label: 'Enslaved people', chapterId: 'revolution-society' }, { label: 'Native nations', chapterId: 'revolution-society' }, { label: 'Women', chapterId: 'revolution-society' }] },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from the Proclamation of 1763 to the Treaty of Paris.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [],
    pastExamHeading: 'The American Revolution on past AP exams',
  },
  contentNote: 'This unit describes war, mob violence, the killing of Native families and slavery.',
  featured: {
    chapterId: 'revolution-society',
    question: 'What did Abigail Adams ask her husband to do in 1776?',
    intro: 'As Congress moved toward independence, she wrote to him about the laws he might soon make.',
  },
};
