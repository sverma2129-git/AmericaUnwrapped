import { ChapterStudyData } from '@/types/study';

export const CO_NEW_ENGLAND_STUDY_DATA: ChapterStudyData = {
  chapterId: 'colonies-new-england',
  bigQuestion: 'What kind of society did the Puritans build in New England?',
  whyItMatters: 'New England’s towns, faith and wars shaped ideas about self-rule and about who belonged.',
  whatYouWillLearn: ['Why the Pilgrims and Puritans came.', 'How New England differed from the Chesapeake.', 'Why King Philip’s War broke out.'],
  briefing: {
    summary: 'The Pilgrims signed the Mayflower Compact in 1620 and founded Plymouth. About 20,000 Puritans followed in the Great Migration of the 1630s, led by John Winthrop. New Englanders came as families, lived long lives and ran their own towns. Massachusetts banished dissenters such as Roger Williams and Anne Hutchinson. The Pequot War and King Philip’s War devastated the Native nations of the region.',
    examTakeaways: [
      'Faith: Puritans wanted a model godly society, not religious freedom for all.',
      'Society: families, towns and long lives set New England apart from the Chesapeake.',
      'Conflict: King Philip’s War broke Native power in southern New England.',
    ],
    keyTerms: [
      {
        id: 'co-mayflower-compact',
        term: 'Mayflower Compact',
        imageId: 'mayflower-compact-painting',
        definition: 'The 1620 agreement in which Pilgrim men promised to form a government and obey its laws.',
        significance: 'It is an early example of self-government by consent.',
        examTip: 'Pair it with the House of Burgesses as early steps toward self-rule.',
      },
      {
        id: 'co-puritans',
        term: 'Puritans',
        imageId: 'winthrop-portrait',
        definition: 'English Protestants who wanted to purify the Church of England.',
        significance: 'They founded Massachusetts Bay as a model godly community.',
        examTip: 'Do not confuse them with the Pilgrims, who left the church entirely.',
      },
      {
        id: 'co-great-migration',
        term: 'Great Migration',
        definition: 'The move of about 20,000 Puritans to New England between 1630 and 1640.',
        significance: 'It filled New England with families, not single young men.',
        examTip: 'Use it to compare New England with the Chesapeake.',
      },
      {
        id: 'co-hutchinson',
        term: 'Anne Hutchinson',
        definition: 'A Massachusetts woman banished in 1638 for challenging the colony’s ministers.',
        significance: 'Her trial showed the limits of Puritan tolerance.',
        examTip: 'Pair her with Roger Williams and the founding of Rhode Island.',
      },
      {
        id: 'co-king-philips-war',
        term: 'King Philip’s War',
        imageId: 'mystic-1638',
        definition: 'The 1675–1676 war between New England colonists and Native nations led by Metacom.',
        significance: 'It killed thousands and broke Native power in southern New England.',
        examTip: 'Compare it with Bacon’s Rebellion, which came the same year.',
      },
    ],
  },
  quiz: [
    { id: 'co5-q1', question: 'What idea does the Mayflower Compact express?', quoteId: 'CO04', options: ['Only the king could make any laws for a colony', 'Church leaders should rule without consent', 'Each family should live under its own laws', 'Settlers could govern themselves by agreement'], correctIndex: 3, rationale: 'The signers agreed to form a body politic and to obey the laws it made.', citationRef: 'CO04' },
    { id: 'co5-q2', question: 'Why did Winthrop tell settlers that the eyes of all people were upon them?', quoteId: 'CO05', options: ['He saw the colony as a model others would judge', 'He feared that Spanish ships would attack the town', 'He wanted the town built on high, safe ground', 'He hoped to draw traders from all over Europe'], correctIndex: 0, rationale: 'He wanted Massachusetts Bay to be an example to reformers in England.', citationRef: 'co5-1' },
    { id: 'co5-q7', question: 'Winthrop’s text comes from an 1838 printing. What does it show best?', quoteId: 'CO05', options: ['Winthrop’s hopes for the colony', 'How the colony actually turned out', 'What Native peoples thought of the Puritans', 'How many settlers came in 1630'], correctIndex: 0, rationale: 'It records what Winthrop wanted the colony to be, not what happened later.', citationRef: 'CO05' },
    { id: 'co5-s1', question: 'Which event best challenges the hopeful picture in this sermon?', quoteId: 'CO05', options: ['The Pilgrims signing the Mayflower Compact', 'The Great Migration of the 1630s', 'The founding of Plymouth in 1620', 'The banishment of Anne Hutchinson in 1638'], correctIndex: 3, rationale: 'Winthrop pictured a model community, but Massachusetts banished people who challenged its ministers.', citationRef: 'CO05' },
    { id: 'co5-q3', question: 'Why did New England’s population grow faster than the Chesapeake’s?', options: ['More ships sailed to Boston than to Virginia', 'The king paid English families to move north', 'Settlers came as families and lived longer', 'New England had many more enslaved workers'], correctIndex: 2, rationale: 'About 21,000 migrants grew to 91,000 people by 1700, while the Chesapeake lost many to disease.', citationRef: 'co5-1' },
    { id: 'co5-q4', question: 'What does the banishment of Roger Williams and Anne Hutchinson show about Massachusetts?', options: ['It welcomed people of every faith and background', 'Its leaders would not tolerate religious dissent', 'It had no laws or rules about religion at all', 'Its leaders wanted to rejoin the Church of England'], correctIndex: 1, rationale: 'The Puritans had fled persecution, but they punished people who challenged their leaders.', citationRef: 'co5-4' },
    { id: 'co5-q5', question: 'What was one major effect of King Philip’s War?', options: ['English settlers gave up their towns and sailed back home', 'Metacom ruled Plymouth as its new governor for years', 'New England ended its fur trade with the French', 'Native peoples lost much of their land and population'], correctIndex: 3, rationale: 'Native people fell from about a quarter of New England’s population in 1670 to about a tenth a decade later.', citationRef: 'co5-2' },
    { id: 'co5-q6', question: 'Which pairing best matches each region in the 1600s?', options: ['New England: large rice plantations; Chesapeake: fur trading posts', 'New England: a refuge for Catholics; Chesapeake: strict Puritan towns', 'New England: families in towns; Chesapeake: young servants growing tobacco', 'New England: tobacco farms worked by servants; Chesapeake: busy fishing towns'], correctIndex: 2, rationale: 'New England drew families who farmed their own land; the Chesapeake drew young men to work tobacco.', citationRef: 'co5-1' },
  ],
  flashcards: [
    { id: 'co5-fc1', term: 'Pilgrims', definition: 'Separatists who left the Church of England and founded Plymouth in 1620.', significance: 'They signed the Mayflower Compact.' },
    { id: 'co5-fc2', term: 'John Winthrop', definition: 'The first governor of Massachusetts Bay.', significance: 'He called the colony a city upon a hill.' },
    { id: 'co5-fc3', term: 'Roger Williams', definition: 'A minister banished from Massachusetts who founded Providence in 1636.', significance: 'Rhode Island offered religious freedom.' },
    { id: 'co5-fc4', term: 'Metacom', definition: 'The Wampanoag leader the English called King Philip.', significance: 'He led Native nations in the 1675 war.' },
  ],
};
