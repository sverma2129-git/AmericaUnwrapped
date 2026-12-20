import { ChapterStudyData } from '@/types/study';

export const PV_WAR_STUDY_DATA: ChapterStudyData = {
  chapterId: 'provincial-seven-years-war',
  bigQuestion: 'How did the Seven Years’ War change North America?',
  whyItMatters: 'Britain’s victory removed France from the mainland but left a debt that set Britain and the colonies on the road to revolution.',
  whatYouWillLearn: ['Why the war began in the Ohio Valley.', 'What the Albany Plan proposed and why it failed.', 'How the Treaty of Paris changed the continent.'],
  briefing: {
    summary: 'Virginia planters and France both claimed the Ohio Valley, and in 1754 George Washington’s men fired the first shots. That summer the Albany Congress proposed one government for the colonies, but the colonies thought it gave the crown too much power and Britain thought it too democratic. Britain lost badly at first, including Braddock’s defeat in 1755. William Pitt poured money into the war, Native nations switched sides at Easton, and Britain took Quebec in 1759. In the 1763 Treaty of Paris France gave up its mainland empire, but Britain had spent more than £140 million.',
    examTakeaways: [
      'Causes: rival claims to the Ohio Valley, and Washington’s fight in 1754.',
      'Union: the Albany Plan failed but showed early thinking about colonial unity.',
      'Results: Britain won a continent and a huge debt, and Native nations lost their balance of power.',
    ],
    keyTerms: [
      {
        id: 'pv-seven-years-war',
        term: 'Seven Years’ War',
        imageId: 'death-of-wolfe',
        definition: 'The war of 1754 to 1763 between Britain and France, called the French and Indian War in America.',
        significance: 'Britain won, and France left the North American mainland.',
        examTip: 'It is the turning point between AP Units 2 and 3.',
      },
      {
        id: 'pv-albany-plan',
        term: 'Albany Plan of Union',
        imageId: 'join-or-die',
        definition: 'The 1754 proposal for one general government of the colonies, with a council chosen by the assemblies and a president general named by the king.',
        significance: 'No colony adopted it, but it was the first major plan to unite the colonies.',
        examTip: 'Pair it with the Join or Die cartoon.',
      },
      {
        id: 'pv-ohio-company',
        term: 'Ohio Company',
        definition: 'A company of Virginia planters formed in 1748 to claim land in the Ohio Valley.',
        significance: 'Its claims clashed with France’s and helped start the war.',
        examTip: 'Use it to show that land hunger drove the conflict.',
      },
      {
        id: 'pv-pitt',
        term: 'William Pitt',
        definition: 'The British leader who took charge of the war effort in 1757 and poured money into it.',
        significance: 'His spending turned the war in Britain’s favor.',
        examTip: 'Link his spending to the debt that followed.',
      },
      {
        id: 'pv-paris-1763',
        term: 'Treaty of Paris (1763)',
        imageId: 'north-america-1763',
        definition: 'The treaty in which France gave up its mainland North American empire, Britain gained all land east of the Mississippi and Florida, and Spain gained the land to the west.',
        significance: 'It ended the French threat to the colonies.',
        examTip: 'Explain how it removed the colonies’ need for British protection.',
      },
    ],
  },
  quiz: [
    { id: 'pv7-q1', question: 'Why did fighting break out in the Ohio Valley?', options: ['Spain invaded Virginia from Florida', 'Virginians and the French both claimed the land', 'The Iroquois attacked Philadelphia', 'Parliament placed a heavy new tax on colonial tobacco exports'], correctIndex: 1, rationale: 'The Ohio Company and France claimed the same land, and France built Fort Duquesne to hold it.', citationRef: 'pv7-1' },
    { id: 'pv7-q2', question: 'What did the Join or Die cartoon urge the colonies to do?', options: ['Break away from the British Empire', 'Make a separate peace with France and its Native allies', 'Send more soldiers to Europe', 'Join together or be destroyed one by one'], correctIndex: 3, rationale: 'The snake cut into pieces showed that the divided colonies could not survive alone.', citationRef: 'pv7-2' },
    { id: 'pv7-q3', question: 'Why did both the colonies and Britain reject the Albany Plan?', options: ['Each side thought it gave the other too much power', 'Both sides wanted France to govern the colonies', 'The Iroquois refused to sign any treaty that year', 'The plan left out the largest colony of all, Virginia'], correctIndex: 0, rationale: 'The assemblies saw too much power for the crown, and England saw too much for the people.', citationRef: 'PV11' },
    { id: 'pv7-q4', question: 'Why did Braddock’s march on Fort Duquesne fail?', options: ['He refused to fight the French', 'He marched to the wrong fort', 'He lost Native allies and was ambushed', 'The colonies sent him too many troops'], correctIndex: 2, rationale: 'Braddock offended possible Native allies, and the French and their allies ambushed his army.', citationRef: 'pv7-3' },
    { id: 'pv7-q5', question: 'What turned the war in Britain’s favor after 1757?', options: ['France stopped sending ships to Canada', 'Pitt spent heavily and won new Native allies', 'Spain joined the war as an ally of Britain against France', 'Washington captured Quebec by himself'], correctIndex: 1, rationale: 'Pitt poured in money, and at Easton in 1758 the Iroquois, Delaware and Shawnee sided with Britain.', citationRef: 'pv7-1' },
    { id: 'pv7-q6', question: 'How did winning the war create a new problem for Britain?', options: ['France took back Canada two years later', 'The colonies refused to celebrate the victory', 'Spain seized all the land east of the Mississippi', 'It had a huge war debt to pay'], correctIndex: 3, rationale: 'Britain spent more than £140 million and wanted the colonies to help pay for their defense.', citationRef: 'pv7-6' },
    { id: 'pv7-q7', question: 'The Albany Plan’s call for one general government most directly foreshadowed', quoteId: 'PV10', options: ['the Treaty of Paris of 1763', 'the Great Awakening', 'later efforts to unite the colonies', 'the split between New Lights and Old Lights in the churches'], correctIndex: 2, rationale: 'It was the first important plan to treat the colonies as one whole under one government.', citationRef: 'pv7-2' },
    { id: 'pv7-s1', question: 'What event in 1754 made the need for a plan like this clear?', quoteId: 'PV10', options: ['The signing of the Treaty of Paris', 'The shots fired by Washington’s men in the Ohio Valley', 'The overthrow of James II', 'The founding of Georgia'], correctIndex: 1, rationale: 'Fighting began in the Ohio Valley in 1754, and the Albany Congress met that summer to ask for unity.', citationRef: 'PV10' },
    { id: 'pv7-s2', question: 'Which feature of the plan was meant to ease colonial fears?', quoteId: 'PV10', options: ['The king would pick every colony’s governor', 'Each colony could keep its own constitution', 'Britain would pay for the war alone', 'The colonies would end their assemblies'], correctIndex: 1, rationale: 'The plan let each colony keep its present constitution, but the colonies still thought the crown held too much power.', citationRef: 'PV10' },
  ],
  flashcards: [
    { id: 'pv7-fc1', term: 'Fort Necessity', definition: 'The fort where Washington surrendered to the French in July 1754.', significance: 'His defeat helped start a world war.' },
    { id: 'pv7-fc2', term: 'Edward Braddock', definition: 'The British general killed in an ambush near Fort Duquesne in 1755.', significance: 'His defeat showed the cost of ignoring Native allies.' },
    { id: 'pv7-fc3', term: 'Treaty of Easton', definition: 'The 1758 agreement in which the Iroquois, Delaware and Shawnee sided with Britain.', significance: 'It helped turn the war.' },
    { id: 'pv7-fc4', term: 'James Wolfe', definition: 'The British general who defeated Montcalm outside Quebec in 1759.', significance: 'His victory led to the fall of New France.' },
  ],
};
