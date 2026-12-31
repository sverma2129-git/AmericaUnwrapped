import type { UnitContent } from '@/types/unit';
import { CIVIL_WAR_CHAPTERS, CIVIL_WAR_PARTS } from './chapters';
import { CIVIL_WAR_STUDY_DATA } from './studyData';
import { CIVIL_WAR_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const CIVIL_WAR_UNIT: UnitContent = {
  id: 'civil-war',
  title: 'The Civil War',
  shortTitle: 'Civil War',
  from: 1844,
  to: 1865,
  ap: { unit: 5, years: '1844–1877' },
  question: 'Why did Americans go to war with each other?',
  description:
    'Expansion, the fight over slavery and four years of war, told through laws, speeches and letters of the time, with a study guide for the unit test.',
  card: 'civil-war',
  photo: UNIT_HERO,
  chapters: CIVIL_WAR_CHAPTERS,
  simulation: {
    href: '/civil-war/fort-sumter',
    title: 'You’re the president. What now?',
    detail: 'Lincoln’s decisions at Fort Sumter, March and April 1861.',
    imageId: 'fort-sumter-1861',
    label: 'Fort Sumter',
  },
  parts: CIVIL_WAR_PARTS,
  study: CIVIL_WAR_STUDY_DATA,
  timeline: CIVIL_WAR_TIMELINE,
  guide: {
    card: 'civil-war-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'Why did a bigger country become a more divided one?', topics: [{ label: 'The war with Mexico', chapterId: 'cw-expansion' }, { label: 'The Wilmot Proviso', chapterId: 'cw-expansion' }] },
      { question: 'Why did compromise fail?', topics: [{ label: 'The Fugitive Slave Act', chapterId: 'cw-slavery-west' }, { label: 'Dred Scott', chapterId: 'cw-slavery-west' }] },
      { question: 'Why did Southern states leave?', topics: [{ label: 'The 1860 election', chapterId: 'cw-secession' }, { label: 'Secession declarations', chapterId: 'cw-secession' }] },
      { question: 'What was each side fighting for?', topics: [{ label: 'Fort Sumter', chapterId: 'cw-war-begins' }, { label: 'Lincoln’s letter to Greeley', chapterId: 'cw-war-begins' }] },
      { question: 'Who freed the enslaved?', topics: [{ label: 'The Emancipation Proclamation', chapterId: 'cw-emancipation' }, { label: 'Black soldiers', chapterId: 'cw-emancipation' }] },
      { question: 'When did the war turn?', topics: [{ label: 'Gettysburg and Vicksburg', chapterId: 'cw-turning-point' }, { label: 'The draft riots', chapterId: 'cw-turning-point' }] },
      { question: 'What did the war settle, and what did it leave open?', topics: [{ label: 'Appomattox', chapterId: 'cw-victory' }, { label: 'The 13th Amendment', chapterId: 'cw-victory' }] },
    ],
    presidencies: PRESIDENCIES,
    presidentsDetail: 'Polk, the four presidents of the 1850s and Lincoln.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [],
    pastExamHeading: 'The Civil War era on past AP exams',
  },
  contentNote: 'This unit shows slavery, racist language in quoted sources and one photograph of soldiers killed at Gettysburg.',
  featured: {
    chapterId: 'cw-secession',
    question: 'What did the states say when they left?',
    intro: 'In January 1861, Mississippi wrote down its reasons for leaving the Union.',
  },
};
