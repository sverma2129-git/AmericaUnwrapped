import { ECONOMY_2025 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { PROGRESSIVE_CHAPTERS, PROGRESSIVE_PARTS } from './chapters';
import { PROGRESSIVE_STUDY_DATA } from './studyData';
import { PROGRESSIVE_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const PROGRESSIVE_UNIT: UnitContent = {
  id: 'progressive',
  title: 'The Progressive Era',
  shortTitle: 'Progressive Era',
  from: 1890,
  to: 1920,
  ap: { unit: 7, years: '1890–1945' },
  question: 'Could reform fix what industrial America had broken?',
  description:
    'Muckrakers, settlement houses, suffrage, prohibition, Du Bois and the NAACP, and three reform presidents, told through amendments, speeches and the words of people of the time, with a study guide for the unit test.',
  card: 'progressive',
  photo: UNIT_HERO,
  chapters: PROGRESSIVE_CHAPTERS,
  parts: PROGRESSIVE_PARTS,
  study: PROGRESSIVE_STUDY_DATA,
  testReview: true,
  timeline: PROGRESSIVE_TIMELINE,
  guide: {
    card: 'progressive-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'Who started the push for reform?', topics: [{ label: 'Muckrakers', chapterId: 'progressive-muckrakers' }, { label: 'Hull House', chapterId: 'progressive-muckrakers' }] },
      { question: 'How did women change politics?', topics: [{ label: 'Prohibition', chapterId: 'progressive-women' }, { label: 'The 19th Amendment', chapterId: 'progressive-women' }] },
      { question: 'How did cities and states change?', topics: [{ label: 'Direct primary', chapterId: 'progressive-cities' }, { label: 'The 17th Amendment', chapterId: 'progressive-cities' }] },
      { question: 'Who did reform leave out?', topics: [{ label: 'Disfranchisement', chapterId: 'progressive-colorline' }, { label: 'The NAACP', chapterId: 'progressive-colorline' }] },
      { question: 'What was the Square Deal?', topics: [{ label: 'Trusts', chapterId: 'progressive-roosevelt' }, { label: 'Conservation', chapterId: 'progressive-roosevelt' }] },
      { question: 'Why did 1912 matter?', topics: [{ label: 'Bull Moose Party', chapterId: 'progressive-1912' }, { label: 'New Freedom', chapterId: 'progressive-1912' }] },
      { question: 'What did Wilson change?', topics: [{ label: 'Income tax', chapterId: 'progressive-wilson' }, { label: 'Federal Reserve', chapterId: 'progressive-wilson' }] },
    ],
    presidencies: PRESIDENCIES,
    presidentsDetail: 'Theodore Roosevelt, Taft and Wilson.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [ECONOMY_2025],
    pastExamHeading: 'The Progressive Era on past AP exams',
  },
  contentNote: 'This unit describes a deadly factory fire, racist violence and laws that took away Black voting rights.',
  featured: {
    chapterId: 'progressive-colorline',
    question: 'What did Du Bois call the problem of the twentieth century?',
    intro: 'In 1903, while reformers spoke of democracy, a Black scholar named the problem they were ignoring.',
  },
};
