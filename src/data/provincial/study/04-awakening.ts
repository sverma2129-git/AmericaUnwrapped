import { ChapterStudyData } from '@/types/study';

export const PV_AWAKENING_STUDY_DATA: ChapterStudyData = {
  chapterId: 'provincial-awakening',
  bigQuestion: 'How did the Great Awakening change religion in the colonies?',
  whyItMatters: 'The revivals taught ordinary colonists to judge leaders for themselves, a habit that later shaped politics.',
  whatYouWillLearn: ['Why ministers wanted a revival.', 'How Edwards and Whitefield preached.', 'How the revivals split churches.'],
  briefing: {
    summary: 'By the early 1700s many ministers feared that faith had grown weak. Revivals began in New Jersey and in Jonathan Edwards’s Northampton church in 1734. George Whitefield drew huge outdoor crowds from 1739, preaching that anyone could be born again. The message reached women, the young and the poor. Churches split between New Lights and Old Lights, Baptists and Methodists grew, and New Lights founded new colleges. The revivals faded by the 1760s but left a habit of questioning authority.',
    examTakeaways: [
      'Causes: fears that faith had grown cold and formal.',
      'Leaders: Edwards’s fiery sermons and Whitefield’s outdoor preaching.',
      'Effects: split churches, new denominations and colleges, and more questioning of authority.',
    ],
    keyTerms: [
      {
        id: 'pv-great-awakening',
        term: 'Great Awakening',
        definition: 'A wave of Protestant revivals in the 1730s and 1740s that stressed personal, emotional faith.',
        significance: 'It split churches and gave ordinary people a bigger voice in religion.',
        examTip: 'Compare it with the Enlightenment, which also challenged authority.',
      },
      {
        id: 'pv-edwards',
        term: 'Jonathan Edwards',
        imageId: 'faithful-narrative-1737',
        definition: 'A Massachusetts minister whose 1734 revival and 1741 sermon Sinners in the Hands of an Angry God helped start the Great Awakening.',
        significance: 'His vivid sermons made listeners feel their need for grace.',
        examTip: 'Quote his sermon to show the emotional style of the revivals.',
      },
      {
        id: 'pv-whitefield',
        term: 'George Whitefield',
        imageId: 'whitefield-portrait',
        definition: 'An Anglican preacher who traveled through the colonies from 1739, drawing huge outdoor crowds.',
        significance: 'He made the revival a shared experience across the colonies.',
        examTip: 'Use Franklin’s description as evidence of his effect.',
      },
      {
        id: 'pv-new-lights',
        term: 'New Lights and Old Lights',
        imageId: 'squintum-1763',
        definition: 'New Lights supported the revivals; Old Lights, including most leading ministers, opposed them as disorder.',
        significance: 'The split weakened established churches.',
        examTip: 'Explain how the split encouraged people to choose their own churches.',
      },
      {
        id: 'pv-itinerant',
        term: 'Itinerant preachers',
        definition: 'Ministers who traveled from place to place instead of serving one church.',
        significance: 'They carried the revival far beyond any single congregation.',
        examTip: 'Whitefield is the best example.',
      },
    ],
  },
  quiz: [
    { id: 'pv4-q1', question: 'Why did many ministers want a revival in the early 1700s?', options: ['They wanted to end the Church of England', 'They feared faith had grown weak and formal', 'They hoped to convert all Catholics in France', 'They were ordered to by the king'], correctIndex: 1, rationale: 'Ministers worried that the grandchildren of the first settlers had let their faith grow cold.', citationRef: 'pv4-2' },
    { id: 'pv4-q2', question: 'What was Edwards trying to do with sermons like Sinners in the Hands of an Angry God?', options: ['Teach his listeners about the new science of Isaac Newton', 'Persuade listeners to join the army', 'Convince listeners to obey the king', 'Make listeners feel their need for God’s grace'], correctIndex: 3, rationale: 'He used vivid pictures of hell so listeners would seek God’s grace.', citationRef: 'pv4-1' },
    { id: 'pv4-q3', question: 'Why did Whitefield preach in the fields outside Philadelphia?', options: ['Local ministers would not let him use their pulpits', 'He was banned from Philadelphia by law', 'Preaching outdoors was the custom for all Anglican ministers', 'He wanted to avoid large crowds'], correctIndex: 0, rationale: 'Local clergy shut their pulpits to him, so he preached outdoors.', citationRef: 'pv4-3' },
    { id: 'pv4-q4', question: 'Why did the revival message appeal to women, the young and the poor?', options: ['It gave them the right to vote', 'It promised every convert a farm of their own in the West', 'It said anyone could find faith in their own heart', 'It required years of study at college'], correctIndex: 2, rationale: 'Preachers taught a personal faith that did not depend on rank or learning.', citationRef: 'pv4-1' },
    { id: 'pv4-q5', question: 'What divided New Lights from Old Lights?', options: ['Whether the colonies ought to break away from Britain now', 'Whether the emotional revivals were good or harmful', 'Whether to translate the Bible into German', 'Whether Catholics should be allowed to vote'], correctIndex: 1, rationale: 'New Lights backed the revivals, while Old Lights saw them as disorder.', citationRef: 'pv4-1' },
    { id: 'pv4-q6', question: 'How might the Great Awakening have helped prepare colonists for revolution?', options: ['It made colonists loyal to the Church of England', 'It ended all disagreements between churches', 'It convinced Britain to lower colonial taxes', 'It taught people to question those in authority'], correctIndex: 3, rationale: 'Historians argue that the revivals gave colonists a language of individualism that returned in the call for independence.', citationRef: 'pv4-2' },
    { id: 'pv4-q7', question: 'Why is Franklin’s description useful evidence of Whitefield’s effect?', quoteId: 'PV07', options: ['He was a New Light minister himself', 'He traveled with Whitefield across England', 'He did not share Whitefield’s beliefs but saw his effect', 'He wrote it down on the same day that he heard the sermon'], correctIndex: 2, rationale: 'Franklin, a deist, was an outside observer, yet he described a whole town changed by the revival.', citationRef: 'PV07' },
    { id: 'pv4-s1', question: 'Which practice helped Whitefield reach so many people?', quoteId: 'PV07', options: ['Preaching outdoors to huge crowds', 'Printing laws that required church attendance', 'Speaking only in the colonial assemblies', 'Preaching only to ministers'], correctIndex: 0, rationale: 'Many ministers closed their pulpits to him, so he spoke in fields and drew crowds of thousands.', citationRef: 'PV07' },
    { id: 'pv4-s2', question: 'Which lasting effect of the revivals does this passage help explain?', quoteId: 'PV07', options: ['The end of all colonial churches', 'A split between New Lights and Old Lights', 'A new law that banned preaching', 'Britain’s control of every pulpit'], correctIndex: 1, rationale: 'Churches split over the revivals, and Baptist and Methodist groups grew.', citationRef: 'PV07' },
  ],
  flashcards: [
    { id: 'pv4-fc1', term: 'Theodorus Frelinghuysen', definition: 'A Dutch Reformed minister who began a revival in New Jersey.', significance: 'He inspired Gilbert Tennent and the Presbyterian revival.' },
    { id: 'pv4-fc2', term: 'James Davenport', definition: 'A New Light preacher who urged followers to burn books in the early 1740s.', significance: 'His excesses turned many against the revivals.' },
    { id: 'pv4-fc3', term: 'Sinners in the Hands of an Angry God', definition: 'Jonathan Edwards’s famous sermon of 1741.', significance: 'It shows the frightening style of revival preaching.' },
    { id: 'pv4-fc4', term: 'Dr. Squintum', definition: 'A mocking nickname for Whitefield in a 1763 British cartoon.', significance: 'It shows how critics saw the revivals.' },
  ],
};
