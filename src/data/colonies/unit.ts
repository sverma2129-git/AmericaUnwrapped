import type { UnitContent } from '@/types/unit';
import { COLONIES_CHAPTERS, COLONIES_PARTS } from './chapters';
import { COLONIES_STUDY_DATA } from './studyData';
import { COLONIES_TIMELINE } from './timeline';
import { STUDY_HERO, UNIT_HERO } from './heroes';
import { DBQ_PROMPTS, PRESIDENCIES, TURNING_POINTS, WRITING_PRACTICE, AP_EXAM } from './studyGuide';

export const COLONIES_UNIT: UnitContent = {
  id: 'colonies',
  title: 'Contact and the colonies',
  shortTitle: 'Colonies',
  from: 1491,
  to: 1700,
  ap: { unit: 1, years: '1491–1607' },
  question: 'What happened when Europeans, Africans and Native Americans met?',
  description:
    'Native America before 1492, the Columbian Exchange, New Spain, and the English colonies from Jamestown to the Glorious Revolution, told through letters, laws and pictures of the time, with a study guide for the unit test.',
  card: 'colonies',
  photo: UNIT_HERO,
  chapters: COLONIES_CHAPTERS,
  parts: COLONIES_PARTS,
  study: COLONIES_STUDY_DATA,
  timeline: COLONIES_TIMELINE,
  guide: {
    card: 'colonies-study-guide',
    hero: STUDY_HERO,
    bigIdeas: [
      { question: 'How did Native peoples live before 1492?', topics: [{ label: 'Maize', chapterId: 'colonies-native-america' }, { label: 'Cahokia', chapterId: 'colonies-native-america' }] },
      { question: 'What did contact change?', topics: [{ label: 'Columbian Exchange', chapterId: 'colonies-contact' }, { label: 'The Great Dying', chapterId: 'colonies-contact' }] },
      { question: 'How did Spain rule its empire?', topics: [{ label: 'Encomienda', chapterId: 'colonies-new-spain' }, { label: 'Pueblo Revolt', chapterId: 'colonies-new-spain' }] },
      { question: 'Why did Virginia turn to slavery?', topics: [{ label: 'Tobacco', chapterId: 'colonies-chesapeake' }, { label: 'Bacon’s Rebellion', chapterId: 'colonies-chesapeake' }] },
      { question: 'What did the Puritans want?', topics: [{ label: 'City upon a hill', chapterId: 'colonies-new-england' }, { label: 'Dissenters', chapterId: 'colonies-new-england' }] },
      { question: 'How did the later colonies differ?', topics: [{ label: 'Carolina', chapterId: 'colonies-restoration' }, { label: 'Pennsylvania', chapterId: 'colonies-restoration' }] },
      { question: 'How did England try to control its colonies?', topics: [{ label: 'Navigation Acts', chapterId: 'colonies-british-empire' }, { label: 'Glorious Revolution', chapterId: 'colonies-british-empire' }] },
    ],
    presidencies: PRESIDENCIES,
    leaders: { title: 'The eras', label: 'Eras', did: 'What happened' },
    presidentsDetail: 'Four eras, from Columbus to the Glorious Revolution.',
    turningPoints: TURNING_POINTS,
    writingPractice: WRITING_PRACTICE,
    dbqPrompts: DBQ_PROMPTS,
    apExam: AP_EXAM,
    pastExamQuestions: [],
    pastExamHeading: 'The colonies on past AP exams',
  },
  contentNote: 'This unit describes conquest, epidemics, massacres in war and the enslavement of Africans and Native Americans.',
  featured: {
    chapterId: 'colonies-new-england',
    question: 'What did John Winthrop hope Massachusetts would become?',
    intro: 'In 1630 the leader of the Puritan migration told the settlers what the world would be watching for.',
  },
};
