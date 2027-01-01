import { SLAVERY_2024, WOMEN_2026 } from '@/data/pastDbqs';
import type { UnitContent } from '@/types/unit';
import { ANTEBELLUM_CHAPTERS, ANTEBELLUM_PARTS } from './chapters';
import { ANTEBELLUM_STUDY_DATA } from './studyData';
import { ANTEBELLUM_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const ANTEBELLUM_UNIT: UnitContent = {
  id: 'antebellum',
  title: 'Markets, slavery and reform',
  shortTitle: 'Antebellum',
  from: 1820,
  to: 1860,
  ap: { unit: 4, years: '1800–1848' },
  question: 'How did markets, slavery and reform remake American life before the Civil War?',
  description: 'Immigration, canals and factories, the cotton South, life under slavery, the Second Great Awakening, reform, abolition and women’s rights, told through letters, speeches, narratives and declarations, with a study guide for the unit test.',
  card: 'antebellum',
  photo: UNIT_HERO,
  chapters: ANTEBELLUM_CHAPTERS,
  parts: ANTEBELLUM_PARTS,
  study: ANTEBELLUM_STUDY_DATA,
  timeline: ANTEBELLUM_TIMELINE,
  guide: {
    card: 'antebellum-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      {
        question: 'How did the economy grow?',
        topics: [{ label: 'Transport', chapterId: 'antebellum-transport' }, { label: 'Factories', chapterId: 'antebellum-factory' }],
      },
      {
        question: 'Who came and who was welcome?',
        topics: [{ label: 'Immigration', chapterId: 'antebellum-people' }, { label: 'Nativism', chapterId: 'antebellum-people' }],
      },
      {
        question: 'What did cotton cost?',
        topics: [{ label: 'Planter wealth', chapterId: 'antebellum-cotton' }, { label: 'Enslaved lives', chapterId: 'antebellum-slavery' }],
      },
      {
        question: 'How did people resist?',
        topics: [{ label: 'Strike', chapterId: 'antebellum-factory' }, { label: 'Revolt', chapterId: 'antebellum-slavery' }],
      },
      {
        question: 'Can society be made better?',
        topics: [{ label: 'Revival', chapterId: 'antebellum-reform' }, { label: 'Asylums', chapterId: 'antebellum-reform' }],
      },
      {
        question: 'Who is equal?',
        topics: [{ label: 'Abolition', chapterId: 'antebellum-abolition' }, { label: 'Women’s rights', chapterId: 'antebellum-abolition' }],
      },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from the first mills to the Seneca Falls convention.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [SLAVERY_2024, WOMEN_2026],
    pastExamHeading: 'Markets, slavery and reform on past AP exams',
  },
  contentNote: 'This unit describes slavery, sexual violence against enslaved women and anti-immigrant hostility.',
  featured: {
    chapterId: 'antebellum-abolition',
    question: 'Who did the words all men are created equal include?',
    intro: 'At Seneca Falls, women rewrote a famous line.',
  },
};
