import { GOVERNMENT_2025 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { NEW_DEAL_CHAPTERS, NEW_DEAL_PARTS } from './chapters';
import { NEW_DEAL_STUDY_DATA } from './studyData';
import { NEW_DEAL_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const NEW_DEAL_UNIT: UnitContent = {
  id: 'new-deal',
  title: 'The Great Depression and the New Deal',
  shortTitle: 'Depression and New Deal',
  from: 1929,
  to: 1939,
  ap: { unit: 7, years: '1890–1945' },
  question: 'What should a government do when the economy fails?',
  description: 'The crash, joblessness and the Dust Bowl, culture in hard times, Hoover, the hundred days, Social Security and labor rights, the court fight and the limits of reform, told through speeches, letters and laws, with a study guide for the unit test.',
  card: 'new-deal',
  photo: UNIT_HERO,
  chapters: NEW_DEAL_CHAPTERS,
  parts: NEW_DEAL_PARTS,
  study: NEW_DEAL_STUDY_DATA,
  timeline: NEW_DEAL_TIMELINE,
  guide: {
    card: 'new-deal-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'Why do economies crash?',
        topics: [{ label: 'The crash', chapterId: 'new-deal-crash' }, { label: 'Hoover’s response', chapterId: 'new-deal-hoover' }],
      },
      {
        question: 'Who carries the cost of hard times?',
        topics: [{ label: 'Jobs and dust', chapterId: 'new-deal-hard-times' }, { label: 'Limits', chapterId: 'new-deal-limits' }],
      },
      {
        question: 'What can art do in a crisis?',
        topics: [{ label: 'Culture', chapterId: 'new-deal-culture' }, { label: 'Hard times', chapterId: 'new-deal-hard-times' }],
      },
      {
        question: 'What does government owe people?',
        topics: [{ label: 'Hoover', chapterId: 'new-deal-hoover' }, { label: 'Second New Deal', chapterId: 'new-deal-second' }],
      },
      {
        question: 'How fast can policy change?',
        topics: [{ label: 'Hundred days', chapterId: 'new-deal-hundred-days' }, { label: 'Court fight', chapterId: 'new-deal-limits' }],
      },
      {
        question: 'How do workers gain power?',
        topics: [{ label: 'Labor rights', chapterId: 'new-deal-second' }, { label: 'Early programs', chapterId: 'new-deal-hundred-days' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four stages, from the crash to the last New Deal laws.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [GOVERNMENT_2025],
    pastExamHeading: 'The Great Depression and New Deal on past AP exams',
  },
  contentNote: 'This unit describes hunger, racist injustice and police violence.',
  featured: {
    chapterId: 'new-deal-hundred-days',
    question: 'How did Washington try to end a banking panic?',
    intro: 'A bank holiday, a radio talk and a rush of laws.',
  },
};
