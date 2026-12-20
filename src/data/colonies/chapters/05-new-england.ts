import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'colonies-new-england',
  number: 5,
  timeframe: '1620–1676',
  leadImageId: 'mayflower-compact-painting',
  title: 'Pilgrims and Puritans in New England',
  subtitle: 'Building a godly society on Native land',
  summary: 'The Pilgrims landed at Plymouth in 1620, and thousands of Puritans followed to Massachusetts Bay. They came as families, seeking to build communities run by their faith. New England grew healthy and close-knit, but its leaders punished people who disagreed. As towns spread, wars with Native peoples in 1637 and 1675 ended in disaster for the Native nations of the region.',
  layout: 'layered',
  sideLabels: ['Puritan colonists', 'Native nations'],
  story: {
    objectives: {
      ah1: [
        'Explain why the Pilgrims and Puritans came to New England',
        'Compare New England with the Chesapeake',
        'Explain the causes and effects of King Philip’s War',
      ],
      apush: [
        'Explain how religion shaped the New England colonies (Topic 2.3)',
        'Compare the regions of British North America (Topic 2.3)',
        'Explain how conflict with Native peoples shaped colonial expansion (Topic 2.5)',
      ],
    },
    beats: [
      {
        id: 'pilgrims',
        imageId: 'mayflower-compact-painting',
        kicker: '1620',
        headline: 'The Pilgrims and the Mayflower Compact',
        body: [
          'The Pilgrims were separatists who insisted on leaving the Church of England entirely. In 1620 they sailed on the Mayflower. The ship was bound for Virginia but landed at Cape Cod.[^co5-1][^co5-4]',
          'Before going ashore, forty-one men aboard signed an agreement.[^co5-4] They promised to “covenant and combine ourselves together into a civil Body Politick, for our better Ordering and Preservation.” They would make their own laws and obey them.[^CO04]',
          'Disease had already emptied much of the coast. Between 1616 and 1618, European diseases killed three of every four Native people there.[^co5-3] In 1621 the Wampanoag leader Massasoit made peace with Plymouth.[^co5-4]',
        ],
        visual: { kind: 'quote', citationId: 'CO04' },
        checkId: 'co5-q1',
      },
      {
        id: 'puritans',
        imageId: 'winthrop-portrait',
        kicker: '1630',
        headline: 'A city upon a hill',
        body: [
          'The Puritans did not want to leave the Church of England. They wanted to purify it. They believed God had already chosen who would be saved, and they stressed reading the Bible.[^co5-1]',
          'When King Charles I cracked down on them, about 20,000 Puritans moved to New England between 1630 and 1640. Historians call this the Great Migration.[^co5-1]',
          'Their leader, John Winthrop, wanted Massachusetts Bay to be an example to reformers back in England. He wrote: “For wee must consider that wee shall be as a citty upon a hill. The eies of all people are uppon us.”[^CO05][^co5-1]',
        ],
        visual: { kind: 'quote', citationId: 'CO05' },
        checkId: 'co5-q2',
      },
      {
        id: 'towns',
        kicker: '1630s–1700',
        headline: 'Families, towns and long lives',
        body: [
          'Unlike Virginia’s young male servants, New England settlers usually came in families. The cold climate and rocky soil made large plantations impractical, so most men farmed their own land.[^co5-1]',
          'New England was also far healthier. About 21,000 migrants grew to 91,000 people by 1700. The Chesapeake received some 120,000 English migrants, yet had only 85,000 white colonists that year.[^co5-1]',
          'Each town ran its own affairs. Male property holders met and voted in town meetings.[^co5-1]',
        ],
        checkId: 'co5-q3',
      },
      {
        id: 'dissent',
        kicker: '1636–1638',
        headline: 'No room for dissent',
        body: [
          'The Puritans had fled persecution, but they did not believe in religious freedom for others. Massachusetts punished people who challenged its leaders.[^co5-1]',
          'Roger Williams, a minister, questioned the taking of Native land. He argued that the government could not punish people for their beliefs. Massachusetts banished him.[^co5-4] In 1636 he founded Providence after bargaining with Narragansett leaders for land. His colony, Rhode Island, offered freedom of religion and became a haven for Quakers and Jews.[^co5-2]',
          'Anne Hutchinson said the colony’s ministers taught a false version of the faith, and she claimed God spoke to her directly. That challenged the ministers’ authority. In 1638 she was tried and banished, and she settled near Williams.[^co5-4][^co5-2]',
        ],
        checkId: 'co5-q4',
      },
      {
        id: 'wars',
        imageId: 'mystic-1638',
        kicker: '1636–1676',
        headline: 'Two wars for New England',
        body: [
          'As towns spread, English colonists fenced land as private property. Their pigs ate the food deer depended on.[^co5-3] Native rivals fought over the fur and wampum trade, and the Puritans joined the Narragansett and Mohegan against the Pequot. In May 1637 Puritan soldiers burned the Pequot town at Mystic and killed several hundred people. Afterward Massachusetts sold hundreds of Native people into slavery in the West Indies.[^co5-2]',
          'In 1675 Plymouth executed three men who served Metacom, a Wampanoag leader the English called King Philip. War spread across New England, and Native forces destroyed half the frontier towns.[^co5-2][^co5-4] The English and their Native allies won, and Metacom was killed in August 1676.[^co5-2]',
          'In just fourteen months, 800 to 1,000 English colonists and at least 3,000 Native people died. Native people had been about a quarter of New England’s population in 1670. A decade later they were about a tenth.[^co5-2]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'co5-q5',
      },
    ],
    debate: {
      question: 'Did New England stand for freedom?',
      agreed: 'New Englanders ran their own towns and churches.[^co5-1]',
      positions: [
        {
          label: 'A school for self-rule',
          claim: 'Covenants and town meetings gave ordinary men a real voice.',
          evidence: ['The Mayflower Compact set up self-government.[^CO04]', 'Male property holders voted in town meetings.[^co5-1]'],
        },
        {
          label: 'Freedom for some',
          claim: 'Puritans denied freedom to dissenters and took Native land by force.',
          evidence: ['Massachusetts banished Williams and Hutchinson.[^co5-1]', 'King Philip’s War devastated Native nations.[^co5-2]'],
        },
      ],
    },
    evidence: ['CO04', 'CO05'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Mayflower Compact is signed', date: '1620' },
            { label: 'The Great Migration begins', date: '1630' },
            { label: 'Roger Williams founds Providence', date: '1636' },
            { label: 'King Philip’s War begins', date: '1675' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How was New England different from the Chesapeake?',
          starters: ['New England settlers came', 'They farmed', 'They also lived'],
          checklist: ['Mentions families', 'Mentions health or towns'],
          model: 'New England settlers came in families, while most Chesapeake settlers were young men. They farmed their own land in towns. They also lived longer, so the population grew fast.',
        },
        {
          kind: 'explain',
          prompt: 'Why was Roger Williams banished?',
          starters: ['Massachusetts leaders', 'Williams', 'Afterward'],
          checklist: ['Mentions dissent', 'Mentions Rhode Island'],
          model: 'Massachusetts leaders punished people who challenged them. Williams questioned the taking of Native land and said the government could not punish beliefs. Afterward, he founded Rhode Island, which allowed freedom of religion.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CO05',
          intro: 'Read these words from John Winthrop, then answer the questions.',
          questions: [
            {
              id: 'co5-s1',
              question: 'What did Winthrop mean by a city upon a hill?',
              options: ['A fort built for defense', 'A model community the world would watch', 'A trading post on high ground', 'A colony free of all religion'],
              correctIndex: 1,
              rationale: 'He wanted Massachusetts to be an example to reformers in England.',
            },
            {
              id: 'co5-s2',
              question: 'Which group was Winthrop most likely trying to inspire?',
              options: ['Puritan settlers', 'Virginia planters', 'Spanish priests', 'Native leaders'],
              correctIndex: 0,
              rationale: 'He led the Puritan settlers of Massachusetts Bay.',
            },
            {
              id: 'co5-s3',
              question: 'Which later development shows the limits of Winthrop’s vision?',
              options: ['The rise of town meetings', 'The growth of New England’s population', 'The banishment of Anne Hutchinson', 'The signing of the Mayflower Compact'],
              correctIndex: 2,
              rationale: 'The godly community had no room for people who questioned its leaders.',
            },
          ],
        },
        {
          kind: 'saq',
          citationIds: ['CO04', 'CO05'],
          intro: 'Answer (a), (b), and (c) using the two documents.',
          parts: [
            { label: 'a', prompt: 'Briefly describe ONE goal shared by the Pilgrims and Puritans.', model: 'Both wanted to build communities run by their faith and their own laws.' },
            { label: 'b', prompt: 'Briefly explain ONE way New England differed from the Chesapeake.', model: 'Settlers came as families and farmed their own land in towns, not as servants on plantations.' },
            { label: 'c', prompt: 'Briefly explain ONE effect of English expansion on Native peoples in New England.', model: 'King Philip’s War killed thousands of Native people and cut their share of the population sharply.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which religion shaped the development of the New England colonies from 1620 to 1676.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much religion mattered compared with land and climate.' },
            { label: 'Context', hint: 'Persecution of Puritans in England.' },
            { label: 'Evidence one', hint: 'The Mayflower Compact and Winthrop’s city upon a hill.' },
            { label: 'Evidence two', hint: 'Banishments and the founding of Rhode Island.' },
            { label: 'Complexity', hint: 'Weigh faith against the hunger for land in the Native wars.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Pilgrims and Puritans came to New England as families to build communities run by their faith.[^co5-1]',
      'Their towns grew fast, and wars in 1637 and 1675 devastated the Native nations of the region.[^co5-2]',
    ],
    keyEvents: [
      { date: '1620', title: 'Plymouth', detail: 'The Pilgrims sign the Mayflower Compact.' },
      { date: '1630', title: 'Massachusetts Bay', detail: 'Winthrop leads the Great Migration.' },
      { date: '1636', title: 'Providence', detail: 'Roger Williams founds Rhode Island.' },
      { date: '1675–1676', title: 'King Philip’s War', detail: 'War devastates New England’s Native nations.' },
    ],
  },
  washington: {
    keyActors: ['John Winthrop', 'Puritan ministers', 'Town meetings'],
    strategicObjective: 'Build a godly society as an example to England.',
    underlyingAssumptions: ['God had chosen them for a special mission.[^CO05]'],
    internalDebates: ['How much disagreement a godly colony could allow.[^co5-1]'],
    homeFrontConstraints: ['Growing families needed more land.[^co5-3]'],
  },
  hanoi: {
    keyActors: ['The Wampanoag', 'The Pequot', 'The Narragansett'],
    strategicObjective: 'Keep their land and their place in the fur trade.',
    underlyingAssumptions: ['Land could be shared for use, not fenced and sold.[^co5-3]'],
    internalDebates: ['Whether to ally with the English or resist them.[^co5-2]'],
    homeFrontConstraints: ['Epidemics had already killed most coastal peoples.[^co5-3]'],
  },
  causalChain: {
    decision: { actor: 'Puritan leaders', action: 'They founded Massachusetts Bay as a godly community.', date: '1630' },
    assumption: { premise: 'A model society would inspire England.', blindSpot: 'Growing towns would need Native land.' },
    result: { immediate: 'New England grew fast and healthy.', counterAction: 'Native nations fought back in 1675.' },
    unintendedConsequence: 'Dissenters founded rival colonies with more religious freedom.',
    nextDecision: 'What colonies would England add after 1660?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What kind of colonies came next?', framing: 'After 1660 King Charles II handed out huge new colonies to his friends. Chapter 6 follows New York, the Carolinas and Pennsylvania.' },
  citations: ['CO04', 'CO05', 'co5-1', 'co5-2', 'co5-3', 'co5-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
