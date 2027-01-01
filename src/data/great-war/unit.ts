import { THREATS_2024 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { GREAT_WAR_CHAPTERS, GREAT_WAR_PARTS } from './chapters';
import { GREAT_WAR_STUDY_DATA } from './studyData';
import { GREAT_WAR_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const GREAT_WAR_UNIT: UnitContent = {
  id: 'great-war',
  title: 'World War I',
  shortTitle: 'World War I',
  from: 1914,
  to: 1920,
  ap: { unit: 7, years: '1890–1945' },
  question: 'How did a war in Europe change the United States?',
  description: 'Neutrality, submarines, the Zimmermann telegram, the draft, the home front, limits on speech, Wilson’s peace plan, the League fight and the troubled year of 1919, told through speeches, laws, court rulings and letters, with a study guide for the unit test.',
  card: 'great-war',
  photo: UNIT_HERO,
  chapters: GREAT_WAR_CHAPTERS,
  parts: GREAT_WAR_PARTS,
  study: GREAT_WAR_STUDY_DATA,
  timeline: GREAT_WAR_TIMELINE,
  guide: {
    card: 'great-war-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'Why stay out?',
        topics: [{ label: 'Neutrality', chapterId: 'war-neutrality' }, { label: 'Trade', chapterId: 'war-neutrality' }],
      },
      { question: 'Why go in?', topics: [{ label: 'Submarines', chapterId: 'war-entry' }, { label: 'Ideals', chapterId: 'war-entry' }] },
      {
        question: 'Who fought?',
        topics: [{ label: 'The draft', chapterId: 'war-over-there' }, { label: 'Resisters', chapterId: 'war-over-there' }],
      },
      {
        question: 'What changed at home?',
        topics: [{ label: 'War boards', chapterId: 'war-home-front' }, { label: 'Migration', chapterId: 'war-home-front' }],
      },
      {
        question: 'What limits liberty?',
        topics: [{ label: 'Speech laws', chapterId: 'war-dissent' }, { label: 'The Court', chapterId: 'war-dissent' }],
      },
      { question: 'What kind of peace?', topics: [{ label: 'League', chapterId: 'war-peace' }, { label: 'Unrest', chapterId: 'war-aftermath' }] },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from the first shots in Europe to the election of 1920.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [THREATS_2024],
    pastExamHeading: 'World War I on past AP exams',
  },
  contentNote: 'This unit describes war deaths, disease, racist violence and limits on free speech.',
  featured: {
    chapterId: 'war-dissent',
    question: 'Could a citizen be jailed for speaking against a war?',
    intro: 'Wartime laws put free speech on trial.',
  },
};
