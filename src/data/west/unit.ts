import { ECONOMY_2025 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { WEST_CHAPTERS, WEST_PARTS } from './chapters';
import { WEST_STUDY_DATA } from './studyData';
import { WEST_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const WEST_UNIT: UnitContent = {
  id: 'west',
  title: 'The West',
  shortTitle: 'The West',
  from: 1865,
  to: 1898,
  ap: { unit: 6, years: '1865–1898' },
  question: 'Who would shape the West, and who would pay for it?',
  description:
    'Native nations, Californios, Chinese workers, homesteaders, cowboys and farmers, told through treaties, laws and the words of people of the time, with a study guide for the unit test.',
  card: 'west',
  photo: UNIT_HERO,
  chapters: WEST_CHAPTERS,
  parts: WEST_PARTS,
  study: WEST_STUDY_DATA,
  timeline: WEST_TIMELINE,
  guide: {
    card: 'west-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'Who already lived there?', topics: [{ label: 'Californios', chapterId: 'west-peoples' }, { label: 'Fort Laramie', chapterId: 'west-peoples' }] },
      { question: 'Who was allowed to belong?', topics: [{ label: 'Chinese exclusion', chapterId: 'west-chinese' }, { label: 'Yick Wo', chapterId: 'west-chinese' }] },
      { question: 'What pulled people west?', topics: [{ label: 'Homesteads', chapterId: 'west-moving' }, { label: 'Railroads', chapterId: 'west-moving' }] },
      { question: 'How did markets remake the land?', topics: [{ label: 'Cattle drives', chapterId: 'west-cattle' }, { label: 'Barbed wire', chapterId: 'west-cattle' }] },
      { question: 'How did the West become a legend?', topics: [{ label: 'Wild West shows', chapterId: 'west-myth' }, { label: 'Turner', chapterId: 'west-myth' }] },
      { question: 'What did expansion cost Native nations?', topics: [{ label: 'The Dawes Act', chapterId: 'west-tribes' }, { label: 'Wounded Knee', chapterId: 'west-tribes' }] },
      { question: 'Why did farmers protest?', topics: [{ label: 'Falling prices', chapterId: 'west-farming' }, { label: 'The Alliances', chapterId: 'west-farming' }] },
    ],
    presidencies: PRESIDENCIES,
    presidentsDetail: 'Lincoln through Harrison.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [ECONOMY_2025],
    pastExamHeading: 'The West on past AP exams',
  },
  contentNote: 'This unit describes massacres and racist violence and quotes laws and speakers who used the prejudices of their time.',
  featured: {
    chapterId: 'west-tribes',
    question: 'What did one leader say when the fighting ended?',
    intro: 'In October 1877, after a long flight toward Canada, the Nez Perce leader known as Chief Joseph surrendered.',
  },
};
