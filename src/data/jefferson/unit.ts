import { SLAVERY_2024, WOMEN_2026 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { JEFFERSON_CHAPTERS, JEFFERSON_PARTS } from './chapters';
import { JEFFERSON_STUDY_DATA } from './studyData';
import { JEFFERSON_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const JEFFERSON_UNIT: UnitContent = {
  id: 'jefferson',
  title: 'The Jeffersonian era',
  shortTitle: 'Jefferson era',
  from: 1800,
  to: 1825,
  ap: { unit: 4, years: '1800–1848' },
  question: 'How did a young republic grow, fight and argue between 1800 and 1825?',
  description: 'Jefferson, the Louisiana Purchase, Lewis and Clark, the embargo, Tecumseh, the War of 1812, the bank and the Marshall Court, Missouri and the Monroe Doctrine, told through speeches, treaties, court opinions and letters, with a study guide for the unit test.',
  card: 'jefferson',
  photo: UNIT_HERO,
  chapters: JEFFERSON_CHAPTERS,
  parts: JEFFERSON_PARTS,
  study: JEFFERSON_STUDY_DATA,
  timeline: JEFFERSON_TIMELINE,
  guide: {
    card: 'jefferson-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'How did daily life change?',
        topics: [{ label: 'Steam and mills', chapterId: 'jefferson-society' }, { label: 'Revivals', chapterId: 'jefferson-society' }],
      },
      {
        question: 'How far did government reach?',
        topics: [{ label: 'Cuts and courts', chapterId: 'jefferson-president' }, { label: 'Bank and McCulloch', chapterId: 'jefferson-national-market' }],
      },
      {
        question: 'What did expansion cost?',
        topics: [{ label: 'Louisiana', chapterId: 'jefferson-louisiana' }, { label: 'Native war', chapterId: 'jefferson-embargo' }],
      },
      {
        question: 'Did war unite the country?',
        topics: [{ label: 'War of 1812', chapterId: 'jefferson-war-of-1812' }, { label: 'Hartford protest', chapterId: 'jefferson-war-of-1812' }],
      },
      {
        question: 'Could slavery be contained?',
        topics: [{ label: 'Cotton gin', chapterId: 'jefferson-society' }, { label: 'Missouri', chapterId: 'jefferson-missouri-monroe' }],
      },
      {
        question: 'How should the nation face Europe?',
        topics: [{ label: 'Embargo', chapterId: 'jefferson-embargo' }, { label: 'Monroe Doctrine', chapterId: 'jefferson-missouri-monroe' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from the election of 1800 to the election of 1824.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [SLAVERY_2024, WOMEN_2026],
    pastExamHeading: 'The Jeffersonian era on past AP exams',
  },
  contentNote: 'This unit describes slavery and war against Native nations.',
  featured: {
    chapterId: 'jefferson-louisiana',
    question: 'Could Jefferson buy a territory the Constitution never mentioned?',
    intro: 'In 1803 a president who favored limited power doubled the country.',
  },
};
