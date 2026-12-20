import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'provincial-slavery',
  number: 2,
  timeframe: '1672–1758',
  leadImageId: 'old-plantation',
  title: 'Slavery in the colonies',
  subtitle: 'The Middle Passage, the slave codes and the fight for freedom',
  summary: 'After 1689 English merchants carried far more captive Africans to the colonies. One in five died on the Middle Passage. Virginia’s 1705 code made slavery a matter of law and race. In South Carolina, enslaved people grew rice under the task system and kept African ways alive. Enslaved people resisted, most famously in the Stono Rebellion of 1739, and colonists answered with harsher laws. Slavery reached the northern colonies too.',
  layout: 'layered',
  sideLabels: ['Enslavers', 'The enslaved'],
  story: {
    objectives: {
      ah1: [
        'Describe the Middle Passage',
        'Explain how slave codes controlled enslaved people',
        'Describe how enslaved people resisted',
      ],
      apush: [
        'Explain how the Atlantic slave trade grew after 1689 (Topic 2.4)',
        'Compare slavery in the Chesapeake, the Lowcountry and the North (Topic 2.7)',
        'Explain how enslaved people resisted and how colonists responded (Topic 2.7)',
      ],
    },
    beats: [
      {
        id: 'trade',
        kicker: '1672–1713',
        headline: 'A growing trade',
        body: [
          'The Royal African Company, created under King Charles II, held a monopoly on the English slave trade. From 1672 to 1713 it bought 125,000 captives on the coast of Africa.[^pv2-1]',
          'The monopoly ended in 1689. After that, many more English merchants joined the trade, and the number of captives grew sharply.[^pv2-1]',
          'Northern merchants joined in. By 1740 the small port of Newport, Rhode Island, had at least 150 ships in the slave trade.[^pv2-2]',
        ],
        checkId: 'pv2-q1',
      },
      {
        id: 'middle-passage',
        imageId: 'brookes-ship',
        kicker: '1750s',
        headline: 'The Middle Passage',
        body: [
          'The voyage from Africa to the Americas was called the Middle Passage. About one captive in five died on the way.[^pv2-1]',
          'Olaudah Equiano was carried across as a boy in the 1750s. Years later he wrote: “The closeness of the place, and the heat of the climate, added to the number in the ship, which was so crowded that each had scarcely room to turn himself, almost suffocated us.”[^PV05]',
          'Most survivors landed first in the West Indies. Some were then shipped on to the mainland colonies.[^pv2-1]',
        ],
        visual: { kind: 'quote', citationId: 'PV05' },
        checkId: 'pv2-q2',
      },
      {
        id: 'codes',
        kicker: '1705',
        headline: 'Virginia’s slave code',
        body: [
          'In 1705 Virginia passed its first full slave code. It said that servants brought in who had not been Christians at home would be slaves. Becoming Christian later would not free them.[^pv2-3]',
          'The law protected enslavers. It said: if a slave resisted punishment and “shall happen to be killed in such correction, it shall not be accounted felony.” A Black Virginian who struck a white colonist would be whipped.[^PV04][^pv2-2]',
          'By 1750 about 100,000 enslaved people lived in Virginia, at least 40 percent of the colony. Most worked in gangs from dawn to dusk under an overseer.[^pv2-2]',
        ],
        visual: { kind: 'quote', citationId: 'PV04' },
        checkId: 'pv2-q3',
      },
      {
        id: 'lowcountry',
        imageId: 'old-plantation',
        kicker: '1700s',
        headline: 'Rice and the Lowcountry',
        body: [
          'By 1750 South Carolina was the only mainland colony where most people were enslaved. Planters wanted Africans who already knew how to grow rice, a crop grown widely in West Africa.[^pv2-2]',
          'Many rice plantations used the task system. Once workers finished their set tasks for the day, they could tend their own gardens and sell what they grew.[^pv2-2]',
          'Many planters lived in Charleston to escape malaria in the rice swamps. With less watching and many new arrivals from Africa, enslaved people kept African ways alive. You can hear them in the Gullah language.[^pv2-2]',
        ],
        checkId: 'pv2-q4',
      },
      {
        id: 'stono',
        kicker: 'September 1739',
        headline: 'The Stono Rebellion',
        body: [
          'In September 1739 about eighty enslaved people in South Carolina rose up. They were led by a man named Jemmy, probably from the Kingdom of Kongo.[^pv2-1][^pv2-2]',
          'They marched south toward Spanish Florida, where Spain promised freedom at Fort Mose. They burned plantations and killed at least twenty white settlers. The militia defeated them. Many were executed, and others were sold to the West Indies.[^pv2-2][^pv2-1]',
          'In 1740 South Carolina passed the Negro Act. It barred enslaved people from gathering in groups, growing their own food, learning to write and traveling freely.[^pv2-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pv2-q5',
      },
      {
        id: 'north',
        kicker: '1712–1758',
        headline: 'Slavery in the North',
        body: [
          'Slavery was legal in the northern colonies too. In New York City, one person in five was enslaved. A revolt there in 1712 killed nine white colonists, and twenty-one enslaved people were executed.[^pv2-1][^pv2-2]',
          'In 1741 thirteen fires broke out in the city. White New Yorkers feared a slave plot, and about two hundred people were arrested. At least seventeen were executed, and seventy were sold to the West Indies. Little evidence shows that any plot existed.[^pv2-1]',
          'Some colonists began to object. By 1758 Pennsylvania Quakers expelled members who traded in slaves.[^pv2-2]',
        ],
        checkId: 'pv2-q6',
      },
    ],
    debate: {
      question: 'Why did slavery grow so fast after 1700?',
      agreed: 'The number of enslaved people in the colonies rose sharply in the 1700s.[^pv2-1][^pv2-2]',
      positions: [
        {
          label: 'Profit and supply',
          claim: 'Open trade and cash crops made enslaved labor cheap and profitable.',
          evidence: ['After 1689 any English merchant could join the trade.[^pv2-1]', 'Planters sought Africans who knew how to grow rice.[^pv2-2]'],
        },
        {
          label: 'Law and power',
          claim: 'Colonial laws built slavery around race and gave enslavers nearly total power.',
          evidence: ['Virginia’s 1705 code excused masters who killed while punishing.[^PV04]', 'South Carolina tightened its code after Stono.[^pv2-1]'],
        },
      ],
    },
    evidence: ['PV05', 'PV04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The trade monopoly ends', date: '1689' },
            { label: 'Virginia’s slave code', date: '1705' },
            { label: 'The Stono Rebellion', date: '1739' },
            { label: 'Fires and arrests in New York', date: '1741' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did slavery in South Carolina differ from slavery in Virginia?',
          starters: ['In Virginia', 'In South Carolina', 'This let'],
          checklist: ['Mentions gangs or the task system', 'Mentions African culture or Gullah'],
          model: 'In Virginia most enslaved people worked in gangs under an overseer. In South Carolina many worked under the task system on rice plantations. This let them keep gardens and more African ways.',
        },
        {
          kind: 'explain',
          prompt: 'How did South Carolina respond to the Stono Rebellion?',
          starters: ['After Stono', 'The law barred', 'Lawmakers hoped'],
          checklist: ['Mentions the Negro Act of 1740', 'Mentions one new limit'],
          model: 'After Stono the colony passed the Negro Act of 1740. The law barred enslaved people from gathering, growing food and learning to write. Lawmakers hoped to stop future revolts.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PV04',
          intro: 'Read this passage from Virginia’s 1705 law, then answer the questions.',
          questions: [
            {
              id: 'pv2-s1',
              question: 'This section of the law was mainly meant to',
              options: ['protect enslaved people from cruel masters', 'protect enslavers from being charged with crimes', 'free enslaved people who became Christians', 'end the slave trade into the colony of Virginia for good'],
              correctIndex: 1,
              rationale: 'It said a master who killed an enslaved person while punishing them had committed no felony.',
            },
            {
              id: 'pv2-s2',
              question: 'The 1705 law shows that by then Virginia treated slavery as',
              options: ['a short term of work like indentured servitude', 'a punishment for crimes', 'a lifelong status tied to race', 'a practice it was about to end'],
              correctIndex: 2,
              rationale: 'The code defined who would be slaves and gave enslavers power over them, setting slavery apart from servitude.',
            },
            {
              id: 'pv2-s3',
              question: 'Which later law most resembles this one in purpose?',
              options: ['The Toleration Act of 1689', 'The Negro Act of 1740', 'The Albany Plan of 1754', 'The Navigation Act of 1651'],
              correctIndex: 1,
              rationale: 'South Carolina’s Negro Act also tightened enslavers’ control over enslaved people.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PV05',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe conditions on the Middle Passage according to Equiano.', model: 'Captives were packed so tightly in the heat that they could hardly turn or breathe.' },
            { label: 'b', prompt: 'Briefly explain ONE reason the slave trade grew after 1689.', model: 'The Royal African Company lost its monopoly, so many more English merchants joined the trade.' },
            { label: 'c', prompt: 'Briefly explain ONE way enslaved people resisted slavery.', model: 'In the Stono Rebellion, enslaved people in South Carolina rose up and marched toward Spanish Florida.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which slavery differed across the regions of British North America from 1700 to 1760.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much slavery differed between regions.' },
            { label: 'Context', hint: 'The growth of the Atlantic slave trade after 1689.' },
            { label: 'Evidence one', hint: 'Tobacco gangs in Virginia and rice tasks in South Carolina.' },
            { label: 'Evidence two', hint: 'Slavery in New York and the slave trade from Newport.' },
            { label: 'Complexity', hint: 'Show what every region shared, such as harsh laws.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'After 1689 the slave trade grew sharply, and colonies wrote slave codes that tied slavery to race.[^pv2-1][^pv2-2]',
      'Enslaved people built communities and resisted, and colonists answered revolts and rumors with harsher laws and executions.[^pv2-1]',
    ],
    keyEvents: [
      { date: '1689', title: 'Trade opens', detail: 'The Royal African Company loses its monopoly.' },
      { date: '1705', title: 'Virginia code', detail: 'Virginia passes its first full slave code.' },
      { date: '1739', title: 'Stono Rebellion', detail: 'Enslaved people march toward Spanish Florida.' },
      { date: '1741', title: 'New York', detail: 'Fires lead to arrests and executions.' },
    ],
  },
  washington: {
    keyActors: ['Planters', 'Colonial assemblies', 'Slave traders'],
    strategicObjective: 'Get rich from enslaved labor and keep enslaved people under control.',
    underlyingAssumptions: ['Harsh laws would prevent revolts.[^pv2-1]'],
    internalDebates: ['Whether slavery fit with Christian belief, as Quakers asked.[^pv2-2]'],
    homeFrontConstraints: ['Enslaved people outnumbered whites in South Carolina.[^pv2-2]'],
  },
  hanoi: {
    keyActors: ['Enslaved Africans', 'Jemmy and the Stono rebels', 'Maroon communities'],
    strategicObjective: 'Survive, build families and win freedom where possible.',
    underlyingAssumptions: ['Spanish Florida offered a way to freedom.[^pv2-2]'],
    internalDebates: ['Whether to risk revolt, run away or build lives within slavery.[^pv2-1]'],
    homeFrontConstraints: ['Revolts brought brutal punishment and tighter laws.[^pv2-1]'],
  },
  causalChain: {
    decision: { actor: 'Stono rebels', action: 'They rose up and marched toward Spanish Florida.', date: '1739' },
    assumption: { premise: 'Spain would free them if they reached Fort Mose.', blindSpot: 'The militia caught them before they got far.' },
    result: { immediate: 'The militia killed or captured most of the rebels.', counterAction: 'South Carolina passed the Negro Act of 1740.' },
    unintendedConsequence: 'The revolt made enslavers across the colonies more fearful, as the panic in New York in 1741 showed.',
    nextDecision: 'How did trade and slavery change colonial economies?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did trade change colonial life?', framing: 'Slavery fed a booming Atlantic trade. The next chapter follows the goods, money and cities that trade created.' },
  citations: ['PV05', 'PV04', 'pv2-1', 'pv2-2', 'pv2-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
