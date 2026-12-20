import { ChapterStudyData } from '@/types/study';

export const PV_ENLIGHTENMENT_STUDY_DATA: ChapterStudyData = {
  chapterId: 'provincial-enlightenment',
  bigQuestion: 'How did reason, print and self-government grow in the colonies?',
  whyItMatters: 'Enlightenment ideas and strong assemblies gave colonists the tools and the experience to resist Britain after 1763.',
  whatYouWillLearn: ['What the Enlightenment taught.', 'How Benjamin Franklin put its ideas to work.', 'How the Zenger trial and colonial assemblies expanded colonists’ rights.'],
  briefing: {
    summary: 'The Enlightenment put reason and observation ahead of tradition. Benjamin Franklin, a Philadelphia printer and deist, founded a library in 1731 and a society for science in 1743. He also backed the lightning rod. In 1735 a New York jury freed the printer John Peter Zenger. His lawyer had argued that the truth is not libel. Colonies were royal, proprietary or charter, but each had an elected assembly. Assemblies controlled taxes and often fought royal governors. Many colonists believed that government rested on a social contract.',
    examTakeaways: [
      'Enlightenment: reason and observation, spread through print.',
      'Franklin: printer, deist, founder of public projects and scientist.',
      'Self-government: strong assemblies, wide white male voting and the Zenger trial.',
    ],
    keyTerms: [
      {
        id: 'pv-enlightenment',
        term: 'Enlightenment',
        definition: 'An eighteenth-century movement that valued reason, observation and science over tradition and blind faith.',
        significance: 'It shaped colonial ideas about knowledge and government.',
        examTip: 'Name Locke and Franklin as examples.',
      },
      {
        id: 'pv-deism',
        term: 'Deism',
        definition: 'The belief that God created the world but does not step into its daily events.',
        significance: 'Franklin and other educated colonists held it.',
        examTip: 'Contrast it with the emotional faith of the Great Awakening.',
      },
      {
        id: 'pv-franklin',
        term: 'Benjamin Franklin',
        imageId: 'franklin-feke',
        definition: 'A Philadelphia printer, writer and scientist who founded the Library Company and studied electricity.',
        significance: 'He was the best-known colonial example of the Enlightenment.',
        examTip: 'He appears again with the Albany Plan in 1754.',
      },
      {
        id: 'pv-zenger',
        term: 'Zenger trial',
        imageId: 'zenger-trial',
        definition: 'The 1735 New York case in which a jury freed a printer charged with libel for criticizing the governor.',
        significance: 'It became an early landmark for freedom of the press.',
        examTip: 'Explain the argument that truth is a defense against libel.',
      },
      {
        id: 'pv-assemblies',
        term: 'Colonial assemblies',
        definition: 'The elected lower houses of colonial government, which passed taxes and budgets.',
        significance: 'They gave colonists long experience of self-government.',
        examTip: 'Use their fights with royal governors as evidence of growing self-rule.',
      },
    ],
  },
  quiz: [
    { id: 'pv5-q1', question: 'How did Enlightenment thinkers say people should gain knowledge?', options: ['Through reason, experience and observation', 'Only through the teachings of scripture and church leaders', 'By obeying the king’s officials', 'From dreams and visions sent by God'], correctIndex: 0, rationale: 'They held that reason and observation, not tradition, were the paths to knowledge.', citationRef: 'pv5-1' },
    { id: 'pv5-q2', question: 'What did Franklin believe about God as a deist?', options: ['God chose who would be saved before birth', 'God spoke to each person directly through revival preachers', 'God made the world but did not step into daily events', 'God would soon end the world'], correctIndex: 2, rationale: 'Deists believed in a creator God who did not take part in daily events.', citationRef: 'pv5-1' },
    { id: 'pv5-q3', question: 'How did the lightning rod reflect Enlightenment ideas?', options: ['It came from a vision during a revival', 'It used observation and reason to solve a problem', 'It was a gift from the king to the colonies', 'It followed rules handed down in old church books from Rome'], correctIndex: 1, rationale: 'Franklin observed lightning, reasoned about it and used what he learned to protect buildings.', citationRef: 'pv5-1' },
    { id: 'pv5-q4', question: 'Why was the Zenger verdict important?', options: ['It ended all royal governors in New York', 'It made libel legal in every colony', 'It allowed royal governors to shut down any newspaper they wished', 'A jury freed a printer for printing true criticism'], correctIndex: 3, rationale: 'The jury accepted the argument that true criticism of the government was not libel.', citationRef: 'pv5-3' },
    { id: 'pv5-q5', question: 'What was the main difference between royal and charter colonies?', options: ['Who chose the governor', 'Whether the colony had a coast', 'Which crops the colony grew', 'Whether the colony allowed churches'], correctIndex: 0, rationale: 'The king chose royal governors, while charter colonists elected their own.', citationRef: 'pv5-2' },
    { id: 'pv5-q6', question: 'Why could colonial assemblies stand up to royal governors?', options: ['They could remove the king', 'They commanded the British army', 'They controlled taxes and budgets', 'They appointed the royal judges in London'], correctIndex: 2, rationale: 'Assemblies passed taxes and budgets, so governors needed them.', citationRef: 'pv5-2' },
    { id: 'pv5-q7', question: 'Franklin’s claim about libraries suggests that he believed', quoteId: 'PV08', options: ['only ministers should read books', 'knowledge should spread beyond the rich', 'farmers had no need to read', 'libraries should be run by the crown'], correctIndex: 1, rationale: 'He praised libraries for making tradesmen and farmers as well informed as gentlemen.', citationRef: 'PV08' },
    { id: 'pv5-s1', question: 'Which action of Franklin’s matches the claim in this passage?', quoteId: 'PV08', options: ['Founding a library in 1731', 'Serving as a royal governor', 'Leading the New Lights', 'Preaching outdoors in Philadelphia'], correctIndex: 0, rationale: 'Franklin founded a library in Philadelphia in 1731 so that ordinary readers could share books.', citationRef: 'PV08' },
    { id: 'pv5-s2', question: 'How did the Zenger verdict also show growing support for open discussion?', quoteId: 'PV08', options: ['A jury freed a printer who printed true criticism', 'The king ended all newspapers in New York', 'The assembly ordered every library closed', 'A governor won the right to jail critics'], correctIndex: 0, rationale: 'In 1735 a jury accepted that true criticism of the government was not libel.', citationRef: 'PV08' },
  ],
  flashcards: [
    { id: 'pv5-fc1', term: 'Library Company of Philadelphia', definition: 'The subscription library Franklin founded in 1731.', significance: 'It spread reading among ordinary colonists.' },
    { id: 'pv5-fc2', term: 'American Philosophical Society', definition: 'A society for science that Franklin founded in 1743.', significance: 'It encouraged the spirit of inquiry.' },
    { id: 'pv5-fc3', term: 'Andrew Hamilton', definition: 'The Philadelphia lawyer who defended Zenger in 1735.', significance: 'He argued that truth is a defense against libel.' },
    { id: 'pv5-fc4', term: 'Social contract', definition: 'The idea that people put government in place.', significance: 'Many colonists accepted it, following Locke.' },
  ],
};
