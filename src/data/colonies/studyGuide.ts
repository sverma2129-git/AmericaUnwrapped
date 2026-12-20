import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** This unit comes before the presidency, so the study guide groups it by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'co-era-conquest',
    name: 'Contact and conquest (1492–1565)',
    doctrine: 'Spain builds an empire',
    keyActions: 'Columbus reached the Caribbean, Spain and Portugal divided new lands at Tordesillas, and Cortés and Pizarro toppled the Aztec and Inca. Disease killed most Native people.',
    turningPoint: 'The fall of Tenochtitlán in 1521.',
    examPitfall: 'Do not credit Spanish weapons alone. Native allies and smallpox did much of the work.',
  },
  {
    id: 'co-era-outposts',
    name: 'Rival outposts (1565–1607)',
    doctrine: 'Spain moves north',
    keyActions: 'Spain founded St. Augustine in Florida and sent Oñate into New Mexico, where his soldiers attacked Acoma Pueblo. France began planting posts in Canada.',
    turningPoint: 'The founding of St. Augustine in 1565.',
    examPitfall: 'Remember that Spain, not England, founded the oldest European settlement in the continental United States.',
  },
  {
    id: 'co-era-founding',
    name: 'The English colonies begin (1607–1660)',
    doctrine: 'Tobacco in the south, faith in the north',
    keyActions: 'England founded Jamestown, Plymouth, Massachusetts Bay, Maryland and Rhode Island. France founded Quebec, and the Dutch founded New Netherland.',
    turningPoint: 'The House of Burgesses and the first Africans in Virginia, both in 1619.',
    examPitfall: 'Do not mix up the Pilgrims, who left the Church of England, with the Puritans, who wanted to reform it.',
  },
  {
    id: 'co-era-restoration',
    name: 'Restoration and empire (1660–1700)',
    doctrine: 'England fills the coast and tightens control',
    keyActions: 'Charles II granted the Carolinas, New York and Pennsylvania. Virginia wrote slavery into law. Wars and revolts shook Virginia, New England and New Mexico, and colonists overthrew the Dominion of New England.',
    turningPoint: 'Bacon’s Rebellion in 1676.',
    examPitfall: 'Slavery did not arrive fully formed in 1619. Virginia’s laws made it lifelong and inherited only in the 1660s.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: '1492', event: 'Columbus reaches the Caribbean', significance: 'The Columbian Exchange begins.', chapterId: 'colonies-contact', presidencyId: 'co-era-conquest', highlight: true },
  { date: '1494', event: 'Treaty of Tordesillas', significance: 'Spain and Portugal divide new lands.', chapterId: 'colonies-contact', presidencyId: 'co-era-conquest' },
  { date: '1521', event: 'Tenochtitlán falls', significance: 'Spain begins an empire in Mexico.', chapterId: 'colonies-new-spain', presidencyId: 'co-era-conquest', highlight: true },
  { date: '1565', event: 'St. Augustine founded', significance: 'Spain plants an outpost in Florida.', chapterId: 'colonies-new-spain', presidencyId: 'co-era-outposts' },
  { date: '1598', event: 'Oñate enters New Mexico', significance: 'Spain moves into Pueblo lands.', chapterId: 'colonies-new-spain', presidencyId: 'co-era-outposts' },
  { date: '1607', event: 'Jamestown founded', significance: 'The first lasting English colony.', chapterId: 'colonies-chesapeake', presidencyId: 'co-era-founding', highlight: true },
  { date: '1619', event: 'House of Burgesses meets; Africans arrive', significance: 'Self-rule and slavery both take root in Virginia.', chapterId: 'colonies-chesapeake', presidencyId: 'co-era-founding', highlight: true },
  { date: '1620', event: 'Mayflower Compact', significance: 'Settlers agree to govern themselves.', chapterId: 'colonies-new-england', presidencyId: 'co-era-founding' },
  { date: '1630', event: 'Massachusetts Bay founded', significance: 'The Great Migration of Puritans begins.', chapterId: 'colonies-new-england', presidencyId: 'co-era-founding' },
  { date: '1662', event: 'Virginia slavery law', significance: 'Slavery passes from mother to child.', chapterId: 'colonies-chesapeake', presidencyId: 'co-era-restoration' },
  { date: '1675', event: 'King Philip’s War', significance: 'Native power in southern New England is broken.', chapterId: 'colonies-new-england', presidencyId: 'co-era-restoration' },
  { date: '1676', event: 'Bacon’s Rebellion', significance: 'Virginia planters turn toward slavery.', chapterId: 'colonies-chesapeake', presidencyId: 'co-era-restoration', highlight: true },
  { date: '1680', event: 'Pueblo Revolt', significance: 'The Pueblo drive Spain out of New Mexico.', chapterId: 'colonies-new-spain', presidencyId: 'co-era-restoration', highlight: true },
  { date: '1681', event: 'Pennsylvania founded', significance: 'A Quaker colony offers religious freedom.', chapterId: 'colonies-restoration', presidencyId: 'co-era-restoration' },
  { date: '1689', event: 'Dominion of New England overthrown', significance: 'The Glorious Revolution reaches America.', chapterId: 'colonies-british-empire', presidencyId: 'co-era-restoration', highlight: true },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did so many Native people die after 1492?',
    chapterId: 'colonies-contact',
    include: ['Columbian Exchange', 'Immunity', 'Smallpox'],
    sample: 'The Columbian Exchange carried European diseases such as smallpox to the Americas. Native people had no immunity, so epidemics killed most of them within a few generations.',
  },
  {
    question: 'How did Spain build and run its empire?',
    chapterId: 'colonies-new-spain',
    include: ['Encomienda', 'Silver', 'Missions'],
    sample: 'Spain conquered the Aztec and Inca and forced Native people to work under the encomienda. Silver made Spain rich, and priests built missions to convert Native peoples.',
  },
  {
    question: 'Compare New England and the Chesapeake in the 1600s.',
    chapterId: 'colonies-new-england',
    include: ['Families', 'Tobacco', 'Indentured servants'],
    sample: 'New England drew families who farmed their own land and lived long lives. The Chesapeake drew young indentured servants to grow tobacco, and many died young.',
  },
  {
    question: 'Why did Virginia turn from servants to slaves?',
    chapterId: 'colonies-chesapeake',
    include: ['Bacon’s Rebellion', '1662 law', 'Indentured servants'],
    sample: 'Former indentured servants who wanted land joined Bacon’s Rebellion. Planters then turned to enslaved Africans, and laws like the 1662 act made slavery lifelong and inherited.',
  },
  {
    question: 'How did England try to control its colonies?',
    chapterId: 'colonies-british-empire',
    include: ['Navigation Acts', 'Dominion of New England', 'Glorious Revolution'],
    sample: 'England passed the Navigation Acts to control colonial trade. James II created the Dominion of New England, but colonists overthrew it during the Glorious Revolution.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Contact and conquest, 1491–1607',
    prompt: 'Evaluate the extent to which contact with Europeans changed Native societies in the Americas from 1491 to 1607.',
    thesis: 'Contact brought disease, conquest and forced labor that destroyed great empires, though Native peoples also allied with, resisted and outlasted the newcomers.',
    evidence: ['The Columbian Exchange', 'The fall of Tenochtitlán', 'The encomienda', 'Las Casas'],
    commonErrors: ['Crediting Spanish weapons alone', 'Treating Native peoples as all alike', 'Forgetting disease'],
    documents: [{ citationId: 'CO01' }, { citationId: 'CO02' }, { imageId: 'codex-smallpox' }, { citationId: 'CO03' }, { imageId: 'tenochtitlan-1524' }, { imageId: 'lienzo-tlaxcala' }, { imageId: 'secotan-village' }],
  },
  {
    number: 2,
    theme: 'Labor in the English colonies, 1607–1700',
    prompt: 'Evaluate the extent to which labor systems shaped the development of the English colonies from 1607 to 1700.',
    thesis: 'Tobacco and rice drew servants and then enslaved Africans to the southern colonies, while New England families farmed their own land.',
    evidence: ['Indentured servants', 'The headright system', 'Bacon’s Rebellion', 'The 1662 Virginia law'],
    commonErrors: ['Saying slavery was fixed in 1619', 'Leaving out New England', 'Forgetting Carolina'],
    documents: [{ citationId: 'CO06' }, { citationId: 'CO07' }, { citationId: 'CO10' }, { imageId: 'jamestown-map' }, { citationId: 'CO04' }, { citationId: 'CO11' }, { citationId: 'CO12' }],
  },
  {
    number: 3,
    theme: 'Religion and the colonies, 1620–1701',
    prompt: 'Evaluate the extent to which religion shaped the founding of the English colonies from 1620 to 1701.',
    thesis: 'Faith drove the founding of New England, Maryland and Pennsylvania, but those colonies disagreed sharply about how much religious freedom to allow.',
    evidence: ['The Mayflower Compact', 'Winthrop’s city upon a hill', 'Roger Williams', 'Penn’s Charter of Privileges'],
    commonErrors: ['Saying the Puritans wanted religious freedom for all', 'Leaving out Maryland', 'Forgetting profit as a motive'],
    documents: [{ citationId: 'CO04' }, { citationId: 'CO05' }, { imageId: 'winthrop-portrait' }, { citationId: 'CO08' }, { imageId: 'penn-treaty' }, { citationId: 'CO12' }, { imageId: 'penn-portrait' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['CO10'],
      intro: 'Read the textbook authors’ argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the authors’ argument about Bacon’s Rebellion.', model: 'They argue that the rebellion sped Virginia’s shift from indentured servants to racial slavery.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence that supports their argument.', model: 'Black and white servants fought together in the rebellion, and afterward planters bought more enslaved Africans.' },
        { label: 'c', prompt: 'Briefly explain ONE other cause of the growth of slavery in the Chesapeake.', model: 'In 1672 the Royal African Company began carrying large numbers of enslaved Africans to the English colonies.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['CO05'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe Winthrop’s hope for Massachusetts Bay.', model: 'He hoped it would be a model godly community that people in England would watch and follow.' },
        { label: 'b', prompt: 'Briefly explain ONE way New England society differed from the Chesapeake.', model: 'New Englanders came as families and farmed their own land, while the Chesapeake relied on young servants growing tobacco.' },
        { label: 'c', prompt: 'Briefly explain ONE way Massachusetts fell short of the ideal of a united community.', model: 'Its leaders banished dissenters such as Roger Williams and Anne Hutchinson.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'codex-smallpox',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the picture shows.', model: 'It shows Nahua people sick and dying of smallpox after the Spanish arrived in Mexico.' },
        { label: 'b', prompt: 'Briefly explain ONE reason the disease spread so fast.', model: 'Native people had never been exposed to smallpox, so they had no immunity.' },
        { label: 'c', prompt: 'Briefly explain ONE way the epidemics affected the Spanish conquest.', model: 'Smallpox swept Tenochtitlán during the siege and helped Cortés take the city in 1521.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'In the 1600s, English colonists settled along the Atlantic coast for many different reasons.',
    prompt: 'Evaluate the relative importance of the reasons English colonists settled in North America from 1607 to 1700.',
    reasoning: 'Causation',
    scaffold: [
      { label: 'Thesis', hint: 'Rank the reasons: profit, faith, land and escape from hardship.' },
      { label: 'Context', hint: 'Spain’s wealth and England’s religious conflicts.' },
      { label: 'Profit', hint: 'Joint-stock companies, tobacco and the headright system.' },
      { label: 'Faith', hint: 'Pilgrims, Puritans, Catholics in Maryland and Quakers in Pennsylvania.' },
      { label: 'Complexity', hint: 'Show how motives mixed, even within one colony.' },
    ],
  },
};
