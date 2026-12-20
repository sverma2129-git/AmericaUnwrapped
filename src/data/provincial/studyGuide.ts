import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** This unit comes before the presidency, so the study guide groups it by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'pv-era-wars',
    name: 'Wars and slave codes (1689–1713)',
    doctrine: 'Empire at war, slavery in law',
    keyActions: 'Britain fought France in King William’s War and Queen Anne’s War, and raiders struck Deerfield. The slave trade opened to all English merchants, and Virginia passed its 1705 slave code.',
    turningPoint: 'The end of the Royal African Company’s monopoly in 1689.',
    examPitfall: 'Do not treat these wars as purely European. Colonists and Native allies did most of the fighting in America.',
  },
  {
    id: 'pv-era-growth',
    name: 'Peace and growth (1713–1739)',
    doctrine: 'More people, more goods, new ideas',
    keyActions: 'Germans and Scots-Irish poured in, colonists bought British goods on credit, and Franklin built his printing business. Georgia was founded, a jury freed Zenger, and revival began in Northampton.',
    turningPoint: 'The Northampton revival of 1734.',
    examPitfall: 'Do not say Georgia was founded as a slave colony. Its trustees first banned slavery.',
  },
  {
    id: 'pv-era-revival',
    name: 'Revival, revolt and war (1739–1754)',
    doctrine: 'Awakening and unrest',
    keyActions: 'Whitefield drew huge crowds, and churches split. Enslaved people rose at Stono, and New York executed many after the 1741 fires. Britain fought Spain and France, and New Englanders took Louisbourg.',
    turningPoint: 'The Stono Rebellion of 1739.',
    examPitfall: 'Remember that slavery was legal and important in the northern colonies too.',
  },
  {
    id: 'pv-era-war',
    name: 'The Seven Years’ War (1754–1763)',
    doctrine: 'Britain wins a continent',
    keyActions: 'Washington’s fight in the Ohio Valley began the war, and the Albany Plan failed. After early defeats, Pitt’s spending and new Native allies helped Britain take Quebec and win the Treaty of Paris.',
    turningPoint: 'The fall of Quebec in 1759.',
    examPitfall: 'The war began in America in 1754, two years before fighting started in Europe.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: '1689', event: 'Royal African Company loses its monopoly', significance: 'The slave trade grows sharply.', chapterId: 'provincial-slavery', presidencyId: 'pv-era-wars', highlight: true },
  { date: '1704', event: 'Raid on Deerfield', significance: 'Frontier towns learn to fear raids and captivity.', chapterId: 'provincial-continent', presidencyId: 'pv-era-wars' },
  { date: '1705', event: 'Virginia slave code', significance: 'Slavery is tied to race in law.', chapterId: 'provincial-slavery', presidencyId: 'pv-era-wars', highlight: true },
  { date: '1713', event: 'Queen Anne’s War ends', significance: 'France loses Acadia and Newfoundland.', chapterId: 'provincial-continent', presidencyId: 'pv-era-wars' },
  { date: '1731', event: 'Library Company founded', significance: 'Franklin spreads reading in Philadelphia.', chapterId: 'provincial-enlightenment', presidencyId: 'pv-era-growth' },
  { date: '1732', event: 'Georgia chartered', significance: 'A refuge for the poor and a buffer against Spain.', chapterId: 'provincial-people', presidencyId: 'pv-era-growth' },
  { date: '1734', event: 'Northampton revival', significance: 'The Great Awakening begins in New England.', chapterId: 'provincial-awakening', presidencyId: 'pv-era-growth', highlight: true },
  { date: '1735', event: 'Zenger trial', significance: 'A jury frees a printer who criticized the governor.', chapterId: 'provincial-enlightenment', presidencyId: 'pv-era-growth', highlight: true },
  { date: '1739', event: 'Whitefield’s tour', significance: 'Revival spreads across the colonies.', chapterId: 'provincial-awakening', presidencyId: 'pv-era-revival' },
  { date: '1739', event: 'Stono Rebellion', significance: 'South Carolina answers with the Negro Act.', chapterId: 'provincial-slavery', presidencyId: 'pv-era-revival', highlight: true },
  { date: '1745', event: 'Louisbourg taken', significance: 'A colonial victory later undone by treaty.', chapterId: 'provincial-continent', presidencyId: 'pv-era-revival' },
  { date: '1751', event: 'Franklin’s essay on population', significance: 'He predicts the colonies will rival Britain in numbers.', chapterId: 'provincial-people', presidencyId: 'pv-era-revival' },
  { date: '1754', event: 'Albany Plan and Fort Necessity', significance: 'The war begins, and union fails.', chapterId: 'provincial-seven-years-war', presidencyId: 'pv-era-war', highlight: true },
  { date: '1759', event: 'Quebec falls', significance: 'New France collapses.', chapterId: 'provincial-seven-years-war', presidencyId: 'pv-era-war' },
  { date: '1763', event: 'Treaty of Paris', significance: 'France leaves the mainland, and Britain faces a huge debt.', chapterId: 'provincial-seven-years-war', presidencyId: 'pv-era-war', highlight: true },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did the colonial population grow so fast in the 1700s?',
    chapterId: 'provincial-people',
    include: ['Cheap land', 'Early marriage', 'Immigration'],
    sample: 'Cheap land let colonists marry young and raise large families. At the same time, Germans and Scots-Irish arrived by the hundreds of thousands, many as servants.',
  },
  {
    question: 'Compare slavery in Virginia and South Carolina.',
    chapterId: 'provincial-slavery',
    include: ['Gang system', 'Task system', 'Gullah'],
    sample: 'Virginia’s enslaved people grew tobacco in gangs under overseers. In South Carolina many grew rice under the task system and kept more African culture, as Gullah shows.',
  },
  {
    question: 'How did the Great Awakening challenge authority?',
    chapterId: 'provincial-awakening',
    include: ['Whitefield', 'New Lights', 'Old Lights'],
    sample: 'Whitefield and other preachers told ordinary people they could find faith themselves. Churches split between New Lights and Old Lights, and people learned to judge their leaders.',
  },
  {
    question: 'How did colonists gain experience in self-government before 1754?',
    chapterId: 'provincial-enlightenment',
    include: ['Assemblies', 'Royal governors', 'Zenger trial'],
    sample: 'Elected assemblies controlled taxes and fought royal governors for power. The Zenger trial showed that a colonial jury would defend a printer who criticized the governor.',
  },
  {
    question: 'How did the Seven Years’ War change North America?',
    chapterId: 'provincial-seven-years-war',
    include: ['Treaty of Paris', 'War debt', 'Native nations'],
    sample: 'In the Treaty of Paris France gave up its mainland empire. Britain was left with a huge war debt, and Native nations lost the chance to play one empire against another.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Slavery and resistance, 1689–1763',
    prompt: 'Evaluate the extent to which slavery shaped colonial society in British North America from 1689 to 1763.',
    thesis: 'Slavery grew into the labor system, legal code and chief fear of every colony, though it took different forms in the Chesapeake, the Lowcountry and the North.',
    evidence: ['The end of the monopoly in 1689', 'The 1705 Virginia code', 'The Stono Rebellion', 'The 1741 New York fires'],
    commonErrors: ['Treating slavery as only a southern institution', 'Ignoring resistance', 'Forgetting the slave trade from northern ports'],
    documents: [{ citationId: 'PV05' }, { imageId: 'brookes-ship' }, { citationId: 'PV04' }, { imageId: 'old-plantation' }, { citationId: 'PV13' }, { citationId: 'PV03' }, { citationId: 'PV01' }],
  },
  {
    number: 2,
    theme: 'New ideas in the colonies, 1730–1760',
    prompt: 'Evaluate the extent to which the Great Awakening and the Enlightenment changed colonial attitudes toward authority from 1730 to 1760.',
    thesis: 'Both movements taught colonists to judge for themselves, the revivals by faith and the Enlightenment by reason, though neither yet questioned British rule.',
    evidence: ['Edwards and Whitefield', 'New Lights and Old Lights', 'Franklin and the Library Company', 'The Zenger trial'],
    commonErrors: ['Treating the two movements as the same', 'Claiming colonists wanted independence by 1750', 'Leaving out print'],
    documents: [{ citationId: 'PV06' }, { citationId: 'PV07' }, { imageId: 'squintum-1763' }, { citationId: 'PV08' }, { imageId: 'franklin-feke' }, { imageId: 'zenger-trial' }, { imageId: 'faithful-narrative-1737' }],
  },
  {
    number: 3,
    theme: 'The struggle for the continent, 1689–1763',
    prompt: 'Evaluate the extent to which the Seven Years’ War changed relations among Britain, its colonies and Native nations from 1754 to 1763.',
    thesis: 'The war removed France and left Britain in control, but it created a war debt and ended the balance of power that had protected Native nations.',
    evidence: ['The Albany Plan', 'Braddock’s defeat', 'The Treaty of Easton', 'The Treaty of Paris'],
    commonErrors: ['Leaving out Native nations', 'Forgetting the war debt', 'Saying the Albany Plan was adopted'],
    documents: [{ imageId: 'join-or-die' }, { citationId: 'PV10' }, { citationId: 'PV11' }, { citationId: 'PV09' }, { imageId: 'north-america-1763' }, { imageId: 'hendrick-1755' }, { imageId: 'death-of-wolfe' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['PV14'],
      intro: 'Read the textbook authors’ argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the authors’ argument about the effects of the Great Awakening.', model: 'They argue that by urging people to question the world, the revivals gave colonists a language of individualism that returned in the call for independence.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence that supports their argument.', model: 'New Lights broke from Old Light ministers, showing that ordinary people were willing to challenge leaders.' },
        { label: 'c', prompt: 'Briefly explain ONE other development before 1763 that encouraged colonists to question authority.', model: 'The Enlightenment taught people to trust reason and observation over tradition.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['PV01'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what Mittelberger saw at the docks of Philadelphia.', model: 'Poor immigrants who could not pay their fare were sold into service, and parents sold their children’s labor.' },
        { label: 'b', prompt: 'Briefly explain ONE reason so many Europeans came to the colonies anyway.', model: 'Cheap land offered poor newcomers the hope of owning a farm after their service ended.' },
        { label: 'c', prompt: 'Briefly explain ONE way the growth of immigration changed colonial society.', model: 'Germans and Scots-Irish made the colonies more diverse, and some English colonists, such as Franklin, feared them.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'join-or-die',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the message of the cartoon.', model: 'It warns that the colonies, like a snake cut into pieces, must join together or die.' },
        { label: 'b', prompt: 'Briefly explain ONE reason the cartoon appeared in 1754.', model: 'War with France was beginning, and delegates were meeting at Albany to discuss a colonial union.' },
        { label: 'c', prompt: 'Briefly explain ONE reason the colonies did not unite in 1754.', model: 'The assemblies would not give up power to a government with a president general named by the crown.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'Between 1700 and 1763 the British colonies grew in people, wealth and confidence.',
    prompt: 'Evaluate the extent to which British North American colonists developed a shared identity from 1700 to 1763.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how far colonists saw themselves as one people, and whether they still felt British.' },
      { label: 'Context', hint: 'Growth, immigration and salutary neglect.' },
      { label: 'Ties among colonies', hint: 'Whitefield’s tours, print and the Albany Plan.' },
      { label: 'Ties to Britain', hint: 'British goods, Protestant wars with France and pride in victory in 1763.' },
      { label: 'Complexity', hint: 'Show the divisions of region, religion, class and slavery.' },
    ],
  },
};
