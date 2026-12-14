import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'rc-labor',
  number: 5,
  timeframe: '1865–1877',
  leadImageId: 'cotton-pickers',
  title: 'Land and sharecropping',
  subtitle: 'Land given back, farming for a share and debt that carried over',
  summary:
    'Most freed people did not get land. President Johnson returned coastal land to its former owners. Many families became sharecroppers, who farmed another person’s land for part of the crop. They often borrowed supplies against the harvest and fell into debt. Many poor white farmers did too.',
  layout: 'layered',
  sideLabels: ['Landowners', 'Sharecroppers'],
  story: {
    objectives: {
      ah1: [
        'Explain why most freed people did not get land',
        'Describe how sharecropping worked',
        'Explain how debt kept farmers tied to the land',
      ],
      apush: [
        'Explain why planters kept most Southern land (Topic 5.11)',
        'Explain how sharecropping limited access to land for Black and poor white people (Topic 5.11)',
        'Use historical reasoning to connect pieces of evidence (Skill 6.C)',
      ],
    },
    beats: [
      {
        id: 'taken-back',
        kicker: 'Late 1865',
        headline: 'The land goes back',
        body: [
          'Sherman’s order had promised coastal plots to freed families. In the fall of 1865 President Johnson reversed it. He “returned most of the land along the South Carolina, Georgia, and Florida coasts to the planters who had originally owned it.”[^RC16] Freedmen’s Bureau agents told the families to go back to work for wages on the same plantations.[^rc5-3]',
          'Families who had begun to farm there lost their claims. On Edisto Island in South Carolina, freedmen answered that the government had promised them homesteads. They asked how they could forgive the men who had whipped them and their families, when those men still wanted to keep them helpless.[^rc5-3]',
        ],
        visual: { kind: 'quote', citationId: 'RC16' },
        checkId: 'rc5-q1',
      },
      {
        id: 'who-owned',
        kicker: '1865–1866',
        headline: 'Who owned the farms',
        body: [
          'One thing had not changed. After the war, “a majority of the agricultural riches were still in the hands of white landowners.”[^RC14] Planters had lost the enslaved people they had counted as property, worth about $3 billion before the war, but they kept the land.[^rc5-3]',
          'Planters needed workers but had little cash for wages. Freed people refused to work in gangs as they had under slavery, and many refused to live in the old slave cabins.[^rc5-1]',
        ],
        checkId: 'rc5-q2',
      },
      {
        id: 'shares',
        imageId: 'cotton-pickers',
        kicker: '1860s–1870s',
        headline: 'Farming for a share',
        body: [
          'A new system grew up. Planters split their land into small plots, and each family farmed one and paid for it with part of the crop. Most started with little, since “freedpeople had nothing but their ability to work to bring to the contract.”[^RC15][^rc5-3]',
          'A family that brought only labor got about a third of the crop. One with animals and tools might get half.[^rc5-1]',
        ],
        checkId: 'rc5-q3',
      },
      {
        id: 'debt',
        imageId: 'picking-cotton-photo',
        kicker: '1870s',
        headline: 'The debt trap',
        body: [
          'Farmers needed seed, food and tools long before harvest. Landlords and merchants lent them against the coming crop. This was called a crop lien.[^rc5-2]',
          'If the crop did not cover the debt, the rest carried over to the next year.[^rc5-2] A family could stay in debt for a very long time, tied to the same land.[^rc5-3] Southern cotton now also competed with new plantations in other parts of the world.[^rc5-3]',
        ],
        checkId: 'rc5-q4',
      },
      {
        id: 'both',
        kicker: '1870s',
        headline: 'Black and white farmers',
        body: [
          'Sharecropping was not only for freed people. Many poor white farmers entered the system too.[^rc5-1]',
          'It gave families more say over daily work than slavery had. It rarely gave them land of their own. Other laws were harsher. Vagrancy laws let police arrest Black men who had done nothing wrong, and states leased prisoners out as forced, unpaid workers, a system that lasted until World War II.[^rc5-3] For the South as a whole, the war and Reconstruction began a long era of deep poverty that lasted into the 1930s.[^rc5-3]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rc5-q5',
      },
    ],
    debate: {
      question: 'Was sharecropping a step toward freedom?',
      agreed: 'Freed people refused gang labor, and most farmed land they did not own.[^rc5-1][^RC14]',
      positions: [
        {
          label: 'A partial gain',
          claim: 'Families could work their own plots and escape the daily control of gang labor.',
          evidence: ['Freed people refused to work in gangs.[^rc5-1]', 'Each family farmed for its own share.[^rc5-1]'],
        },
        {
          label: 'A new trap',
          claim: 'Debt and a lack of land kept families dependent on the same class of owners.',
          evidence: ['Unpaid debt carried into the next year.[^rc5-2]', 'Farm wealth stayed with white landowners.[^RC14]'],
        },
      ],
    },
    evidence: ['RC14', 'RC15', 'RC16'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these steps of a sharecropping year in order.',
          items: [
            { label: 'A family agrees to farm a plot', date: 'Winter' },
            { label: 'It borrows seed and food', date: 'Spring' },
            { label: 'It tends the cotton', date: 'Summer' },
            { label: 'The crop is picked and divided', date: 'Fall' },
            { label: 'Any unpaid debt carries over', date: 'Next year' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did sharecropping work?',
          starters: ['A family farmed', 'At harvest', 'The problem was'],
          checklist: ['Mentions a share of the crop', 'Mentions debt'],
          model: 'A family farmed land that someone else owned. At harvest, they split the crop. The problem was that borrowed supplies often left them in debt.',
        },
        {
          kind: 'explain',
          prompt: 'Why did most freed people not get land?',
          starters: ['Johnson', 'Landowners', 'As a result'],
          checklist: ['Mentions land returned', 'Mentions who owned farms'],
          model: 'Johnson gave most of the coastal land back to former owners. Landowners kept most farm wealth. As a result, freed people had to work for others.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RC14',
          intro: 'Read this part of a state history, then answer the questions.',
          questions: [
            { id: 'rc5-s1', question: 'What continuity does the excerpt describe?', options: ['Planters still held most farm wealth', 'Slavery remained legal', 'Factories replaced farms', 'The army ran the plantations'], correctIndex: 0, rationale: 'Emancipation did not move land to freed people.' },
            { id: 'rc5-s2', question: 'Which system grew out of this condition?', options: ['The headright system', 'The putting-out system', 'Sharecropping', 'The encomienda system'], correctIndex: 2, rationale: 'Owners had land and workers had only labor.' },
            { id: 'rc5-s3', question: 'Which later movement drew on farmers’ debt?', options: ['Prohibition', 'Populism', 'The Red Scare', 'The Great Society'], correctIndex: 1, rationale: 'Indebted farmers organized in the 1880s and 1890s.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RC16',
          intro: 'Answer (a), (b), and (c) using the encyclopedia’s summary.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the action in the excerpt.', model: 'President Johnson returned most of the set-aside coastal land to its former owners.' },
            { label: 'b', prompt: 'Briefly explain ONE effect on freed families.', model: 'They lost their claims and had to work for landowners.' },
            { label: 'c', prompt: 'Briefly explain ONE way this shaped the South later.', model: 'Sharecropping spread, and many families stayed in debt.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Southern economy changed from 1865 to 1877.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it changed.' },
            { label: 'Context', hint: 'Plantation slavery before the war.' },
            { label: 'Change', hint: 'Wage and share contracts replace slavery.' },
            { label: 'Continuity', hint: 'Cotton and landowners stay central.' },
            { label: 'Complexity', hint: 'Include poor white farmers.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Most land set aside for freed people went back to former owners.[^RC16]',
      'Sharecropping spread, and debt often carried from year to year.[^rc5-1][^rc5-2]',
    ],
    keyEvents: [
      { date: 'Jan 1865', title: 'Land set aside', detail: 'Sherman reserves coastal land.' },
      { date: 'Fall 1865', title: 'Land returned', detail: 'Johnson gives most of it back.' },
      { date: '1860s', title: 'Sharecropping', detail: 'Families farm for part of the crop.' },
      { date: '1870s', title: 'Crop liens', detail: 'Debt ties many farmers to the land.' },
    ],
  },
  washington: {
    keyActors: ['Planters and other landowners', 'Furnishing merchants'],
    strategicObjective: 'Get the crop planted and picked with little cash.',
    underlyingAssumptions: ['Land should stay with its former owners.[^RC16]'],
    internalDebates: ['Whether to pay wages or shares.[^rc5-1]'],
    homeFrontConstraints: ['Owners had no money to pay wages.[^rc5-1]'],
  },
  hanoi: {
    keyActors: ['Freed families', 'Poor white farmers'],
    strategicObjective: 'Control their own work and one day own land.',
    underlyingAssumptions: ['A family plot was better than a gang.[^rc5-1]'],
    internalDebates: ['Which contract to sign.[^RC15]'],
    homeFrontConstraints: ['Most could offer only their labor.[^RC15]'],
  },
  causalChain: {
    decision: { actor: 'President Johnson', action: 'He returned land to former owners.', date: 'Fall 1865' },
    assumption: { premise: 'The old owners would restart the farm economy.', blindSpot: 'Workers without land would have little power.' },
    result: { immediate: 'Share farming spread.', counterAction: 'Families refused gang labor.' },
    unintendedConsequence: 'Long-lasting debt for Black and white farmers.',
    nextDecision: 'Could the vote protect them?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did opponents fight back?',
    framing: 'Black voting and officeholding drew violent attacks. Chapter 6 turns to the Ku Klux Klan and the courts.',
  },
  citations: ['RC14', 'RC15', 'RC16', 'rc5-1', 'rc5-2', 'rc5-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
