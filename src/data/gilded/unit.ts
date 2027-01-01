import { ECONOMY_2025 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { GILDED_CHAPTERS, GILDED_PARTS } from './chapters';
import { GILDED_STUDY_DATA } from './studyData';
import { GILDED_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const GILDED_UNIT: UnitContent = {
  id: 'gilded',
  title: 'The Gilded Age',
  shortTitle: 'Gilded Age',
  from: 1865,
  to: 1900,
  ap: { unit: 6, years: '1865–1898' },
  question: 'Who gained from the new industrial America, and who paid for it?',
  description:
    'Railroads, trusts, strikes, immigrants, cities, Jim Crow and the Populists, told through laws, speeches and the words of people of the time, with a study guide for the unit test.',
  card: 'gilded',
  photo: UNIT_HERO,
  chapters: GILDED_CHAPTERS,
  parts: GILDED_PARTS,
  study: GILDED_STUDY_DATA,
  timeline: GILDED_TIMELINE,
  guide: {
    card: 'gilded-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'What made the new economy?', topics: [{ label: 'Railroads', chapterId: 'gilded-industry' }, { label: 'Electric power', chapterId: 'gilded-industry' }] },
      { question: 'How did big business grow?', topics: [{ label: 'Trusts', chapterId: 'gilded-business' }, { label: 'The Sherman Act', chapterId: 'gilded-business' }] },
      { question: 'Why did workers lose the great strikes?', topics: [{ label: 'Haymarket', chapterId: 'gilded-labor' }, { label: 'Pullman', chapterId: 'gilded-labor' }] },
      { question: 'Who were the new immigrants?', topics: [{ label: 'Ellis Island', chapterId: 'gilded-immigrants' }, { label: 'Neighborhoods', chapterId: 'gilded-immigrants' }] },
      { question: 'What was city life like?', topics: [{ label: 'Tenements', chapterId: 'gilded-city' }, { label: 'Machines', chapterId: 'gilded-city' }] },
      { question: 'Was the New South new?', topics: [{ label: 'Jim Crow', chapterId: 'gilded-south' }, { label: 'Plessy', chapterId: 'gilded-south' }] },
      { question: 'How did politics respond?', topics: [{ label: 'Populists', chapterId: 'gilded-populists' }, { label: '1896', chapterId: 'gilded-populists' }] },
    ],
    presidencies: PRESIDENCIES,
    presidentsDetail: 'Hayes through McKinley.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [ECONOMY_2025],
    pastExamHeading: 'The Gilded Age on past AP exams',
  },
  contentNote: 'This unit describes lynching and racist violence and quotes laws and speakers who used the language and prejudices of their time.',
  featured: {
    chapterId: 'gilded-south',
    question: 'What did one justice say when the Court allowed segregation?',
    intro: 'In 1896 the Supreme Court upheld a Louisiana law requiring separate train cars. One justice disagreed.',
  },
};
