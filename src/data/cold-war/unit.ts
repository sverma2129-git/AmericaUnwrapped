import { GOVERNMENT_2025 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { COLD_WAR_CHAPTERS, COLD_WAR_PARTS } from './chapters';
import { COLD_WAR_STUDY_DATA } from './studyData';
import { COLD_WAR_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const COLD_WAR_UNIT: UnitContent = {
  id: 'cold-war',
  title: 'The early Cold War and the 1950s',
  shortTitle: 'Cold War and the 1950s',
  from: 1945,
  to: 1961,
  ap: { unit: 8, years: '1945–1980' },
  question: 'How did a rivalry abroad shape life at home?',
  description: 'Containment, Korea and the arms race, the Red Scare, suburbs and the baby boom, rock and roll, the court fight against segregation and the Montgomery boycott, told through speeches, rulings and personal notes, with a study guide for the unit test.',
  card: 'cold-war',
  photo: UNIT_HERO,
  chapters: COLD_WAR_CHAPTERS,
  parts: COLD_WAR_PARTS,
  study: COLD_WAR_STUDY_DATA,
  timeline: COLD_WAR_TIMELINE,
  guide: {
    card: 'cold-war-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'Why did wartime allies split?',
        topics: [{ label: 'Containment', chapterId: 'cold-war-containment' }, { label: 'Korea', chapterId: 'cold-war-korea' }],
      },
      {
        question: 'What does fear do to freedom?',
        topics: [{ label: 'Red Scare', chapterId: 'cold-war-red-scare' }, { label: 'Arms', chapterId: 'cold-war-korea' }],
      },
      {
        question: 'Who shares prosperity?',
        topics: [{ label: 'Affluence', chapterId: 'cold-war-affluence' }, { label: 'Culture', chapterId: 'cold-war-culture' }],
      },
      {
        question: 'How does culture change?',
        topics: [{ label: 'Youth', chapterId: 'cold-war-culture' }, { label: 'Suburbs', chapterId: 'cold-war-affluence' }],
      },
      {
        question: 'Can law change society?',
        topics: [{ label: 'Brown', chapterId: 'cold-war-courts' }, { label: 'Boycott', chapterId: 'cold-war-montgomery' }],
      },
      {
        question: 'What can ordinary people do?',
        topics: [{ label: 'Boycott', chapterId: 'cold-war-montgomery' }, { label: 'Courage', chapterId: 'cold-war-red-scare' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four stages, from the split of the allies to the boycott.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [GOVERNMENT_2025],
    pastExamHeading: 'The early Cold War on past AP exams',
  },
  contentNote: 'This unit describes racist violence, including the murder of a child.',
  featured: {
    chapterId: 'cold-war-montgomery',
    question: 'How did a city’s walkers change its buses?',
    intro: 'A refusal, a boycott and 381 days on foot.',
  },
};
