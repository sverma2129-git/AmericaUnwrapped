import { SLAVERY_2024, WOMEN_2026 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { JACKSON_CHAPTERS, JACKSON_PARTS } from './chapters';
import { JACKSON_STUDY_DATA } from './studyData';
import { JACKSON_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const JACKSON_UNIT: UnitContent = {
  id: 'jackson',
  title: 'Jacksonian America',
  shortTitle: 'Jackson era',
  from: 1824,
  to: 1840,
  ap: { unit: 4, years: '1800–1848' },
  question: 'How democratic was America in the age of Andrew Jackson?',
  description: 'Wider voting, Jackson’s presidency, nullification, Indian removal, the bank war, the Panic of 1837, the Whigs and the limits of democracy, told through messages, court opinions, petitions and protests, with a study guide for the unit test.',
  card: 'jackson',
  photo: UNIT_HERO,
  chapters: JACKSON_CHAPTERS,
  parts: JACKSON_PARTS,
  study: JACKSON_STUDY_DATA,
  timeline: JACKSON_TIMELINE,
  guide: {
    card: 'jackson-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'Who could vote?',
        topics: [{ label: 'Wider suffrage', chapterId: 'jackson-democracy' }, { label: 'Lost rights', chapterId: 'jackson-limits' }],
      },
      {
        question: 'How strong was the president?',
        topics: [{ label: 'Rotation and vetoes', chapterId: 'jackson-white-house' }, { label: 'Bank war', chapterId: 'jackson-bank-war' }],
      },
      {
        question: 'Where did power lie?',
        topics: [{ label: 'Nullification', chapterId: 'jackson-nullification' }, { label: 'Worcester', chapterId: 'jackson-removal' }],
      },
      {
        question: 'What did majority rule cost?',
        topics: [{ label: 'Removal', chapterId: 'jackson-removal' }, { label: 'Exclusion', chapterId: 'jackson-limits' }],
      },
      {
        question: 'How did the economy shape politics?',
        topics: [{ label: 'Bank', chapterId: 'jackson-bank-war' }, { label: 'Panic', chapterId: 'jackson-whigs' }],
      },
      {
        question: 'What made a party?',
        topics: [{ label: 'Organization', chapterId: 'jackson-democracy' }, { label: 'Campaigns', chapterId: 'jackson-whigs' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from the election of 1824 to the Dorr Rebellion.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [SLAVERY_2024, WOMEN_2026],
    pastExamHeading: 'Jacksonian America on past AP exams',
  },
  contentNote: 'This unit describes forced removal of Native nations, slavery and racial exclusion.',
  featured: {
    chapterId: 'jackson-removal',
    question: 'What could the Supreme Court do when a president would not act?',
    intro: 'The Cherokee won their case and lost their homeland.',
  },
};
