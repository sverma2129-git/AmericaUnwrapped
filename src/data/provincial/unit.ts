import type { UnitContent } from '@/types/unit';
import { PROVINCIAL_CHAPTERS, PROVINCIAL_PARTS } from './chapters';
import { PROVINCIAL_STUDY_DATA } from './studyData';
import { PROVINCIAL_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const PROVINCIAL_UNIT: UnitContent = {
  id: 'provincial',
  title: 'Colonial society and empire',
  shortTitle: 'Colonial society',
  from: 1689,
  to: 1763,
  ap: { unit: 2, years: '1607–1754' },
  question: 'How did the colonies grow, and who would control the continent?',
  description:
    'Immigrants, slavery, trade, the Great Awakening, Franklin and the Enlightenment, and the wars that drove France from North America, told through letters, laws, sermons and pictures of the time, with a study guide for the unit test.',
  card: 'provincial',
  photo: UNIT_HERO,
  chapters: PROVINCIAL_CHAPTERS,
  parts: PROVINCIAL_PARTS,
  study: PROVINCIAL_STUDY_DATA,
  timeline: PROVINCIAL_TIMELINE,
  guide: {
    card: 'provincial-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'Why did the colonies grow so fast?', topics: [{ label: 'Immigration', chapterId: 'provincial-people' }, { label: 'Georgia', chapterId: 'provincial-people' }] },
      { question: 'How did slavery shape the colonies?', topics: [{ label: 'Slave codes', chapterId: 'provincial-slavery' }, { label: 'Stono Rebellion', chapterId: 'provincial-slavery' }] },
      { question: 'How did trade change colonial life?', topics: [{ label: 'Consumer revolution', chapterId: 'provincial-economies' }, { label: 'Sugar islands', chapterId: 'provincial-economies' }] },
      { question: 'What was the Great Awakening?', topics: [{ label: 'Whitefield', chapterId: 'provincial-awakening' }, { label: 'New Lights', chapterId: 'provincial-awakening' }] },
      { question: 'How did reason and self-rule spread?', topics: [{ label: 'Franklin', chapterId: 'provincial-enlightenment' }, { label: 'Zenger trial', chapterId: 'provincial-enlightenment' }] },
      { question: 'Who held power on the continent before 1754?', topics: [{ label: 'Iroquois', chapterId: 'provincial-continent' }, { label: 'Louisbourg', chapterId: 'provincial-continent' }] },
      { question: 'What did the Seven Years’ War change?', topics: [{ label: 'Albany Plan', chapterId: 'provincial-seven-years-war' }, { label: 'Treaty of Paris', chapterId: 'provincial-seven-years-war' }] },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from King William’s War to the Treaty of Paris.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [],
    pastExamHeading: 'Colonial society on past AP exams',
  },
  contentNote: 'This unit describes the slave trade, slave codes, executions and frontier raids.',
  featured: {
    chapterId: 'provincial-awakening',
    question: 'What did Benjamin Franklin see when George Whitefield came to Philadelphia?',
    intro: 'In 1739 a traveling preacher drew crowds so large that he had to preach in the fields.',
  },
};
