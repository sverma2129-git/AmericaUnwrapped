import { SLAVERY_2024, WOMEN_2026 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { NEW_REPUBLIC_CHAPTERS, NEW_REPUBLIC_PARTS } from './chapters';
import { NEW_REPUBLIC_STUDY_DATA } from './studyData';
import { NEW_REPUBLIC_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const NEW_REPUBLIC_UNIT: UnitContent = {
  id: 'new-republic',
  title: 'The Constitution and the new republic',
  shortTitle: 'New republic',
  from: 1776,
  to: 1801,
  ap: { unit: 3, years: '1754–1800' },
  question: 'How did a loose league of states become a nation with a strong government?',
  description: 'State constitutions, the Articles of Confederation, Shays’ Rebellion, the Constitution and the fight over it, Hamilton’s plan, the first parties and the election of 1800, told through laws, essays, speeches and pictures of the time, with a study guide for the unit test.',
  card: 'new-republic',
  photo: UNIT_HERO,
  chapters: NEW_REPUBLIC_CHAPTERS,
  parts: NEW_REPUBLIC_PARTS,
  study: NEW_REPUBLIC_STUDY_DATA,
  timeline: NEW_REPUBLIC_TIMELINE,
  guide: {
    card: 'new-republic-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'What did Americans fear in a government?',
        topics: [
          { label: 'State constitutions', chapterId: 'new-republic-confederation' },
          { label: 'The Articles', chapterId: 'new-republic-confederation' },
        ],
      },
      {
        question: 'Why did the Confederation give way?',
        topics: [{ label: 'Debt and trade', chapterId: 'new-republic-debts' }, { label: 'Shays’ Rebellion', chapterId: 'new-republic-debts' }],
      },
      {
        question: 'What did the delegates trade?',
        topics: [{ label: 'Representation', chapterId: 'new-republic-convention' }, { label: 'Slavery', chapterId: 'new-republic-convention' }],
      },
      {
        question: 'Could a large republic be free?',
        topics: [
          { label: 'Federalist and Antifederalist', chapterId: 'new-republic-ratification' },
          { label: 'Bill of Rights', chapterId: 'new-republic-ratification' },
        ],
      },
      {
        question: 'How far did federal power reach?',
        topics: [{ label: 'The bank', chapterId: 'new-republic-hamilton' }, { label: 'The whiskey tax', chapterId: 'new-republic-foreign' }],
      },
      {
        question: 'Could opponents share one nation?',
        topics: [
          { label: 'Sedition Act', chapterId: 'new-republic-election-1800' },
          { label: 'Election of 1800', chapterId: 'new-republic-election-1800' },
        ],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from the first state constitutions to Jefferson’s election.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [SLAVERY_2024, WOMEN_2026],
    pastExamHeading: 'The new republic on past AP exams',
  },
  contentNote: 'This unit describes slavery, the execution of enslaved rebels and war against Native nations.',
  featured: {
    chapterId: 'new-republic-ratification',
    question: 'Why did some Americans think a large country could not stay free?',
    intro: 'In 1787 a writer using the name Brutus warned against the new Constitution.',
  },
};
