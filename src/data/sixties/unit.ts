import { GOVERNMENT_2025 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { SIXTIES_CHAPTERS, SIXTIES_PARTS } from './chapters';
import { SIXTIES_STUDY_DATA } from './studyData';
import { SIXTIES_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const SIXTIES_UNIT: UnitContent = {
  id: 'sixties',
  title: 'Civil rights, the Great Society and protest',
  shortTitle: 'The sixties',
  from: 1960,
  to: 1975,
  ap: { unit: 8, years: '1945–1980' },
  question: 'How far did the 1960s expand freedom, and why did they divide the country?',
  description: 'Kennedy and Cuba, sit-ins and marches, the Civil Rights and Voting Rights Acts, the Great Society, protest and riots, new rights movements and the turn to Nixon, told through laws, rulings, speeches and testimony, with a study guide for the unit test.',
  card: 'sixties',
  photo: UNIT_HERO,
  chapters: SIXTIES_CHAPTERS,
  simulation: {
    href: '/sixties/missile-crisis',
    title: 'You’re the president. What now?',
    detail: 'Kennedy’s decisions in the Cuban Missile Crisis, October 1962.',
    imageId: 'missile-site',
    label: 'Thirteen days in October',
  },
  parts: SIXTIES_PARTS,
  study: SIXTIES_STUDY_DATA,
  timeline: SIXTIES_TIMELINE,
  guide: {
    card: 'sixties-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'How did protest change law?',
        topics: [{ label: 'Marches', chapterId: 'sixties-marches' }, { label: 'Laws', chapterId: 'sixties-voting' }],
      },
      {
        question: 'What should government do?',
        topics: [{ label: 'Great Society', chapterId: 'sixties-great-society' }, { label: 'Kennedy', chapterId: 'sixties-frontier' }],
      },
      {
        question: 'Why did the country divide?',
        topics: [{ label: 'Unrest', chapterId: 'sixties-fracture' }, { label: 'Backlash', chapterId: 'sixties-backlash' }],
      },
      {
        question: 'Who else claimed rights?',
        topics: [{ label: 'Movements', chapterId: 'sixties-movements' }, { label: 'Protest', chapterId: 'sixties-fracture' }],
      },
      {
        question: 'How does media shape politics?',
        topics: [{ label: 'Debate', chapterId: 'sixties-frontier' }, { label: 'Convention', chapterId: 'sixties-backlash' }],
      },
      {
        question: 'What limits did reform face?',
        topics: [{ label: 'Voting', chapterId: 'sixties-voting' }, { label: 'Cities', chapterId: 'sixties-fracture' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four stages, from the New Frontier to the turn to the right.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [GOVERNMENT_2025],
    pastExamHeading: 'The 1960s on past AP exams',
  },
  contentNote: 'This unit describes racist violence, assassination and drug use.',
  featured: { chapterId: 'sixties-voting', question: 'How did protest become law?', intro: 'The Civil Rights Act, Selma and the vote.' },
};
