import { THREATS_2024 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { TWENTIES_CHAPTERS, TWENTIES_PARTS } from './chapters';
import { TWENTIES_STUDY_DATA } from './studyData';
import { TWENTIES_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const TWENTIES_UNIT: UnitContent = {
  id: 'twenties',
  title: 'The 1920s',
  shortTitle: 'The 1920s',
  from: 1920,
  to: 1929,
  ap: { unit: 7, years: '1890–1945' },
  question: 'Why was the decade of prosperity also a decade of conflict?',
  description: 'Cars and credit, movies and radio, flappers, the Harlem Renaissance, immigration quotas, the Klan, prohibition, the Scopes trial and Republican rule, told through speeches, essays and court fights, with a study guide for the unit test.',
  card: 'twenties',
  photo: UNIT_HERO,
  chapters: TWENTIES_CHAPTERS,
  parts: TWENTIES_PARTS,
  study: TWENTIES_STUDY_DATA,
  timeline: TWENTIES_TIMELINE,
  guide: {
    card: 'twenties-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'Who shared in the boom?',
        topics: [{ label: 'The consumer boom', chapterId: 'twenties-boom' }, { label: 'Business politics', chapterId: 'twenties-republicans' }],
      },
      {
        question: 'How do media shape a nation?',
        topics: [{ label: 'Screens and radio', chapterId: 'twenties-mass-culture' }, { label: 'New styles', chapterId: 'twenties-new-woman' }],
      },
      {
        question: 'Who counts as American?',
        topics: [{ label: 'Quotas and the Klan', chapterId: 'twenties-nativism' }, { label: 'Harlem', chapterId: 'twenties-new-negro' }],
      },
      {
        question: 'How fast can manners change?',
        topics: [{ label: 'Flappers', chapterId: 'twenties-new-woman' }, { label: 'Prohibition', chapterId: 'twenties-culture-war' }],
      },
      {
        question: 'What should government leave alone?',
        topics: [{ label: 'Dry laws', chapterId: 'twenties-culture-war' }, { label: 'Small government', chapterId: 'twenties-republicans' }],
      },
      {
        question: 'How do movements claim dignity?',
        topics: [{ label: 'The New Negro', chapterId: 'twenties-new-negro' }, { label: 'Women’s rights', chapterId: 'twenties-new-woman' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four strands of one decade: the boom, the new culture, the backlash and Republican rule.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [THREATS_2024],
    pastExamHeading: 'The 1920s on past AP exams',
  },
  contentNote: 'This unit describes racist groups, stereotypes and the execution of two men.',
  featured: {
    chapterId: 'twenties-new-negro',
    question: 'What made Harlem the center of a new movement?',
    intro: 'Migration, art and two rival paths to pride.',
  },
};
