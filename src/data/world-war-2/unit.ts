import { THREATS_2024 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { WORLD_WAR_2_CHAPTERS, WORLD_WAR_2_PARTS } from './chapters';
import { WORLD_WAR_2_STUDY_DATA } from './studyData';
import { WORLD_WAR_2_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const WORLD_WAR_2_UNIT: UnitContent = {
  id: 'world-war-2',
  title: 'World War II',
  shortTitle: 'World War II',
  from: 1931,
  to: 1945,
  ap: { unit: 7, years: '1890–1945' },
  question: 'How did the war change the nation at home and its place in the world?',
  description: 'Neutrality, the road to Pearl Harbor, the home front, the fight for rights, Japanese American incarceration, victory in Europe and the Pacific and the atomic bomb, told through speeches, orders, court opinions and memories, with a study guide for the unit test.',
  card: 'world-war-2',
  photo: UNIT_HERO,
  chapters: WORLD_WAR_2_CHAPTERS,
  parts: WORLD_WAR_2_PARTS,
  study: WORLD_WAR_2_STUDY_DATA,
  timeline: WORLD_WAR_2_TIMELINE,
  guide: {
    card: 'world-war-2-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'When should a nation go to war?',
        topics: [{ label: 'Staying out', chapterId: 'ww2-isolation' }, { label: 'Drawn in', chapterId: 'ww2-entry' }],
      },
      {
        question: 'How does war change an economy?',
        topics: [{ label: 'Home front', chapterId: 'ww2-home-front' }, { label: 'Rights', chapterId: 'ww2-rights' }],
      },
      {
        question: 'Who is democracy for?',
        topics: [{ label: 'Rights', chapterId: 'ww2-rights' }, { label: 'Camps', chapterId: 'ww2-incarceration' }],
      },
      {
        question: 'What happens to liberty in wartime?',
        topics: [{ label: 'Removal', chapterId: 'ww2-incarceration' }, { label: 'Entry', chapterId: 'ww2-entry' }],
      },
      {
        question: 'How do alliances work?',
        topics: [{ label: 'Europe', chapterId: 'ww2-europe' }, { label: 'War aims', chapterId: 'ww2-entry' }],
      },
      {
        question: 'What limits should war have?',
        topics: [{ label: 'The bomb', chapterId: 'ww2-pacific' }, { label: 'Victory in Europe', chapterId: 'ww2-europe' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four stages, from neutrality to victory.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [THREATS_2024],
    pastExamHeading: 'World War II on past AP exams',
  },
  contentNote: 'This unit describes genocide, atomic bombing, forced removal and racist language from the period.',
  featured: {
    chapterId: 'ww2-home-front',
    question: 'How did a whole country go to war?',
    intro: 'Factories, ration books, war bonds and new workers.',
  },
};
