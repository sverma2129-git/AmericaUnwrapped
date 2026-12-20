import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** This unit comes before the presidency, so the study guide groups it by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'rv-era-reform',
    name: 'Reform and protest (1763–1766)',
    doctrine: 'Britain tightens control',
    keyActions: 'The king closed the West to settlement, and Parliament passed the Sugar Act, the Currency Act and the Stamp Act. Colonists resisted the stamp tax until it was repealed.',
    turningPoint: 'The Stamp Act crisis of 1765.',
    examPitfall: 'Do not treat repeal as a settlement. The Declaratory Act kept Parliament’s claim.',
  },
  {
    id: 'rv-era-resistance',
    name: 'Resistance grows (1767–1774)',
    doctrine: 'Boycotts, committees and a congress',
    keyActions: 'The Townshend duties led to a new boycott, troops in Boston fired on a crowd, and the Tea Party brought the Coercive Acts. A Continental Congress met.',
    turningPoint: 'The Coercive Acts of 1774.',
    examPitfall: 'Remember that most colonists still hoped to stay in the empire in 1774.',
  },
  {
    id: 'rv-era-independence',
    name: 'War and independence (1775–1776)',
    doctrine: 'From petition to separation',
    keyActions: 'Fighting began at Lexington and Concord. Congress created an army, sent a last petition and then declared independence.',
    turningPoint: 'Common Sense in January 1776.',
    examPitfall: 'The war began more than a year before the Declaration.',
  },
  {
    id: 'rv-era-war',
    name: 'Winning the war (1776–1783)',
    doctrine: 'Survival and alliance',
    keyActions: 'Washington kept his army alive, Saratoga brought France in, and Yorktown ended major fighting. The war reshaped the lives of Loyalists, enslaved people, Native nations and women.',
    turningPoint: 'Saratoga in 1777.',
    examPitfall: 'Do not tell the war only as battles. Explain its effects on different groups.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: '1763', event: 'Proclamation of 1763', significance: 'The West is closed to colonial settlement.', chapterId: 'revolution-new-rules', presidencyId: 'rv-era-reform', highlight: true },
  { date: '1764', event: 'Sugar Act', significance: 'Trade law is enforced without juries.', chapterId: 'revolution-new-rules', presidencyId: 'rv-era-reform' },
  { date: '1765', event: 'Stamp Act', significance: 'The first direct tax sets off mass protest.', chapterId: 'revolution-stamp-act', presidencyId: 'rv-era-reform', highlight: true },
  { date: '1766', event: 'Declaratory Act', significance: 'Parliament claims power in all cases.', chapterId: 'revolution-stamp-act', presidencyId: 'rv-era-reform' },
  { date: '1767', event: 'Townshend Acts', significance: 'New duties revive the boycott.', chapterId: 'revolution-townshend', presidencyId: 'rv-era-resistance' },
  { date: '1770', event: 'Boston Massacre', significance: 'Troops and townspeople clash.', chapterId: 'revolution-townshend', presidencyId: 'rv-era-resistance', highlight: true },
  { date: '1773', event: 'Boston Tea Party', significance: 'Patriots destroy the tea.', chapterId: 'revolution-breaking', presidencyId: 'rv-era-resistance' },
  { date: '1774', event: 'Coercive Acts and First Continental Congress', significance: 'Punishment of one colony unites others.', chapterId: 'revolution-breaking', presidencyId: 'rv-era-resistance', highlight: true },
  { date: '1775', event: 'Lexington and Concord', significance: 'The war begins.', chapterId: 'revolution-breaking', presidencyId: 'rv-era-independence', highlight: true },
  { date: '1776', event: 'Declaration of Independence', significance: 'The colonies break with Britain.', chapterId: 'revolution-independence', presidencyId: 'rv-era-independence', highlight: true },
  { date: '1777', event: 'Saratoga', significance: 'France is persuaded to join.', chapterId: 'revolution-war', presidencyId: 'rv-era-war', highlight: true },
  { date: '1781', event: 'Yorktown', significance: 'Cornwallis surrenders.', chapterId: 'revolution-war', presidencyId: 'rv-era-war' },
  { date: '1783', event: 'Treaty of Paris', significance: 'Britain recognizes independence.', chapterId: 'revolution-war', presidencyId: 'rv-era-war', highlight: true },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did Britain tighten control of the colonies after 1763?',
    chapterId: 'revolution-new-rules',
    include: ['War debt', 'Frontier defense', 'Sugar Act'],
    sample: 'The Seven Years’ War left Britain with a large debt and a bigger empire. To pay for defense and prevent frontier wars, it closed the West and enforced trade laws more strictly.',
  },
  {
    question: 'How did colonists resist the Stamp Act?',
    chapterId: 'revolution-stamp-act',
    include: ['Resolutions', 'Boycotts', 'Sons of Liberty'],
    sample: 'Assemblies and the Stamp Act Congress stated that only representatives could tax. Merchants stopped importing, and crowds forced distributors to resign.',
  },
  {
    question: 'How did resistance change after 1767?',
    chapterId: 'revolution-townshend',
    include: ['Homespun', 'Signed lists', 'Committees of correspondence'],
    sample: 'Resistance drew in more people through boycotts that households joined. Committees then linked towns and colonies.',
  },
  {
    question: 'Why did the colonies declare independence in 1776?',
    chapterId: 'revolution-independence',
    include: ['War', 'The king’s response', 'Common Sense'],
    sample: 'Fighting had begun, the king called the colonists rebels, and Paine turned opinion against monarchy. Congress then voted to separate.',
  },
  {
    question: 'How did the Revolution affect groups who were not free or equal?',
    chapterId: 'revolution-society',
    include: ['Enslaved people', 'Native nations', 'Women'],
    sample: 'Some enslaved people gained freedom, mainly by joining the British. Native nations lost land after the war. Women took on new work but not equal rights.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Taxes and consent, 1763–1774',
    prompt: 'Evaluate the extent to which disagreement over representation caused the break between Britain and its colonies from 1763 to 1774.',
    thesis: 'Representation was at the center of the quarrel, though war debt, troops and punishment of Massachusetts turned argument into crisis.',
    evidence: ['The Stamp Act Congress', 'The Declaratory Act', 'The Townshend duties', 'The Coercive Acts'],
    commonErrors: ['Saying colonists objected to all taxes', 'Leaving out Parliament’s view', 'Skipping the years after 1770'],
    documents: [{ citationId: 'RV04' }, { citationId: 'RV05' }, { citationId: 'RV07' }, { imageId: 'bloody-massacre-1770' }, { citationId: 'RV10' }, { imageId: 'stamp-repeal-1766' }, { imageId: 'excise-man-1774' }],
  },
  {
    number: 2,
    theme: 'The case for independence, 1775–1776',
    prompt: 'Evaluate the extent to which new ideas led colonists to seek independence in 1775 and 1776.',
    thesis: 'Ideas about consent and natural rights mattered, but they won support once fighting and the king’s response closed the road to peace.',
    evidence: ['Lexington and Concord', 'Common Sense', 'The Olive Branch Petition', 'The Declaration'],
    commonErrors: ['Treating independence as the goal from the start', 'Leaving out the war', 'Quoting the Declaration without explaining it'],
    documents: [{ imageId: 'lexington-doolittle' }, { citationId: 'RV11' }, { imageId: 'common-sense-1776' }, { citationId: 'RV12' }, { citationId: 'RV13' }, { citationId: 'RV16' }, { imageId: 'declaration-trumbull' }],
  },
  {
    number: 3,
    theme: 'Liberty and its limits, 1775–1783',
    prompt: 'Evaluate the extent to which the American Revolution changed the lives of people who had little political power.',
    thesis: 'The war opened chances for some enslaved people and new roles for women, but slavery, unequal law and Native dispossession continued.',
    evidence: ['Dunmore’s offer', 'Black soldiers', 'Abigail Adams', 'Native alliances and losses'],
    commonErrors: ['Treating all Native nations alike', 'Claiming women won the vote', 'Ignoring those who sided with Britain'],
    documents: [{ citationId: 'RV17' }, { citationId: 'RV18' }, { citationId: 'RV19' }, { imageId: 'brant-stuart' }, { citationId: 'RV20' }, { imageId: 'deverger-soldiers' }, { imageId: 'edenton-ladies' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['RV01'],
      intro: 'Read the textbook authors’ argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the authors’ argument about what caused the Revolution.', model: 'They argue that its nearest cause was Britain’s attempt to reform the empire after the Seven Years’ War.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence that supports the argument.', model: 'The Stamp Act laid a direct tax and led to protest across the colonies.' },
        { label: 'c', prompt: 'Briefly explain ONE cause of the Revolution that came before 1763.', model: 'Colonists had long governed themselves through elected assemblies.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['RV19'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what Abigail Adams asked for.', model: 'She asked her husband to treat women better than earlier laws had when new laws were written.' },
        { label: 'b', prompt: 'Briefly explain ONE reason she raised the question in 1776.', model: 'Independence was coming, and new codes of law seemed likely.' },
        { label: 'c', prompt: 'Briefly explain ONE way the Revolution changed or did not change women’s position.', model: 'Women did not gain civic equality, though republican motherhood supported their education.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'bloody-massacre-1770',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe how the engraving shows the soldiers and the crowd.', model: 'Soldiers fire together at townspeople, who are shown as victims.' },
        { label: 'b', prompt: 'Briefly explain ONE reason the picture was made this way.', model: 'It was meant to stir anger at British troops and rule.' },
        { label: 'c', prompt: 'Briefly explain ONE way the evidence from the trial differs from the picture.', model: 'A jury acquitted six soldiers, which suggests the event was more confused than the picture shows.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'Between 1763 and 1783 thirteen colonies became an independent nation.',
    prompt: 'Evaluate the extent to which the American Revolution changed American society.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how deep the change was and for whom.' },
      { label: 'Context', hint: 'Colonial society within the British Empire.' },
      { label: 'Change', hint: 'The end of royal rule, republican ideas and northern emancipation.' },
      { label: 'Continuity', hint: 'Slavery, limits on voting and women’s legal position.' },
      { label: 'Complexity', hint: 'Compare the experience of two different groups.' },
    ],
  },
};
