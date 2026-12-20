import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'rc-end',
  number: 7,
  timeframe: '1873–1877',
  leadImageId: 'electoral-commission-1877',
  title: 'The end of Reconstruction',
  subtitle: 'Hard times, court rulings, a disputed election and troops pulled back',
  summary:
    'A depression and scandals weakened the Republicans. The Supreme Court narrowed the new amendments. The 1876 election was so close that both sides claimed it. Rutherford B. Hayes became president and removed troops that protected Republican governments. White Democrats took control, and Black rights were steadily stripped away.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Reasons to pull back', 'What was lost'],
  story: {
    objectives: {
      ah1: [
        'Explain why Northern support faded',
        'Describe the disputed election of 1876',
        'Explain what happened after the troops left',
      ],
      apush: [
        'Explain how Southern resistance and fading Northern will ended Reconstruction (Topic 5.10)',
        'Explain continuity and change in ideas of who counted as American (Topic 5.11)',
        'Compare the arguments of two sources (Skill 3.C)',
      ],
    },
    beats: [
      {
        id: 'grant',
        kicker: '1868–1872',
        headline: 'Grant and the bloody shirt',
        body: [
          'In 1868 the Republicans ran the war hero Ulysses S. Grant for president. His supporters waved the bloody shirt. They reminded voters of the war’s terrible toll and tied the Democrats to the Confederacy. Grant won easily, helped by new Black voters in the South.[^rc7-8][^rc7-9]',
          'Scandals soon hit the people around him. In 1869 two speculators, Jay Gould and James Fisk, tried to corner the gold market, buying up gold to drive its price up. The government broke their scheme by selling $4 million in gold, but the crash on Black Friday hurt Grant’s name. In 1872 the public learned of the Crédit Mobilier scandal. Railroad builders had overcharged the government and paid members of Congress with cash and stock.[^rc7-7][^rc7-9]',
          'That year some Republicans broke away and called themselves Liberal Republicans. They opposed Grant’s use of federal power to protect Black rights and wanted to leave the South to local self-government, which meant white rule. They and the Democrats both nominated the editor Horace Greeley. Grant won 56 percent of the vote.[^rc7-8]',
        ],
        checkId: 'rc7-q8',
      },
      {
        id: 'hard-times',
        kicker: '1873–1875',
        headline: 'Hard times',
        body: [
          'In September 1873 a big bank, Jay Cooke and Company, went bankrupt. Its failure set off a depression that lasted six years. In the South, loans dried up and wages fell. In New York, police broke up a crowd of more than 7,000 jobless people who asked the government for work.[^rc7-6] Scandals in Grant’s government hurt the Republicans too. In 1875 officials uncovered the Whiskey Ring, distillers who cheated on federal liquor taxes with help from federal agents. Grant himself was never investigated.[^rc7-1][^rc7-7]',
          'Many Northern voters now cared more about jobs and prices than about the South. Democrats won control of the House in 1874.[^rc7-6] In the South, Democrats who called themselves Redeemers promised rule by white men, and by 1871 they had already taken back Tennessee, Virginia and Georgia.[^rc7-6]',
          'Hard times also set off a fight over money. During the war the government had printed paper dollars called greenbacks. Many people now wanted more of them, saying more money would help end the depression. Grant believed money should be backed by gold. He vetoed a bill to add greenbacks, and in 1875 he signed the Specie Resumption Act, which put the currency back on gold and slowly took greenbacks out of use.[^rc7-7]',
        ],
        checkId: 'rc7-q1',
      },
      {
        id: 'courts',
        kicker: '1873–1883',
        headline: 'Narrower rights',
        body: [
          'In 1873 the Supreme Court read one part of the 14th Amendment very narrowly. It left most civil rights to the states.[^rc7-2]',
          'Congress passed one more civil rights law in 1875, covering places such as railroads and restaurants. The Court struck it down in 1883.[^rc7-3] That same year, 1875, Mississippi Democrats carried out the Mississippi Plan, a campaign of violence to keep Black men from voting. The governor asked Washington for help, and none came.[^rc7-6]',
        ],
        checkId: 'rc7-q2',
      },
      {
        id: 'election',
        imageId: 'electoral-commission-1877',
        kicker: '1876–1877',
        headline: 'The disputed election',
        body: [
          'In 1876 Democrat Samuel Tilden got about 250,000 more votes than Republican Rutherford B. Hayes. But Tilden was one electoral vote short. Both parties claimed Florida, Louisiana and South Carolina, and one vote in Oregon.[^rc7-4] In those states, white Democrats used violence and fraud without fear of punishment.[^rc7-6]',
          'Congress set up a special commission. It voted 8 to 7, along party lines, to give the election to Hayes.[^rc7-4][^rc7-6] Democrats agreed to accept him in a deal known as the Compromise of 1877. In return, the last federal troops would leave the South, and the South would get economic help.[^rc7-6]',
        ],
        checkId: 'rc7-q3',
      },
      {
        id: 'troops',
        imageId: 'hayes-inauguration-1877',
        kicker: '1877',
        headline: 'The troops pull back',
        body: [
          'In his first speech Hayes hoped to “wipe out in our political affairs the color line and the distinction between North and South”.[^RC21]',
          'In April 1877 he removed the troops guarding Republican governments in Louisiana and South Carolina.[^rc7-5][^rc7-6] Democrats had pledged to respect Black rights.[^rc7-5] But “white southerners soon broke their promises.”[^RC22]',
        ],
        visual: { kind: 'quote', citationId: 'RC22' },
        checkId: 'rc7-q4',
      },
      {
        id: 'legacy',
        kicker: 'After 1877',
        headline: 'What was left',
        body: [
          'Over the next twenty years, poll taxes, reading tests, threats and violence kept most Black Southerners from voting.[^rc7-5]',
          'But the 14th and 15th Amendments stayed in the Constitution. Of those who fought for them, the National Archives says that “they effectively articulated arguments and offered dissenting opinions that would be the basis for change in the 20th century.”[^RC23]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rc7-q5',
      },
    ],
    debate: {
      question: 'Did Reconstruction fail?',
      agreed: 'Black rights were stripped away after 1877, but the amendments remained.[^rc7-5][^RC23]',
      positions: [
        {
          label: 'It failed',
          claim: 'Within a generation, most Black Southerners had lost the vote and never gained land.',
          evidence: ['Taxes, tests and violence ended most Black voting.[^rc7-5]', 'The pledges made in 1877 were broken.[^RC22]'],
        },
        {
          label: 'It left a foundation',
          claim: 'Its amendments gave later generations the legal tools to win rights.',
          evidence: ['Reconstruction’s arguments shaped change in the 20th century.[^RC23]', 'The 1875 law showed what Congress once tried to do.[^rc7-3]'],
        },
      ],
    },
    evidence: ['RC21', 'RC22', 'RC23'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'A financial panic starts a depression', date: '1873' },
            { label: 'Congress passes a last civil rights act', date: '1875' },
            { label: 'Tilden and Hayes both claim victory', date: '1876' },
            { label: 'Hayes takes office and removes troops', date: '1877' },
            { label: 'The Court strikes down the 1875 law', date: '1883' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Reconstruction end?',
          starters: ['Northerners', 'Southern opponents', 'Finally'],
          checklist: ['Mentions fading Northern support', 'Mentions Southern resistance', 'Mentions 1877'],
          model: 'Northerners grew tired and worried about the economy. Southern opponents used violence. Finally, Hayes removed the troops in 1877.',
        },
        {
          kind: 'explain',
          prompt: 'What lasted from Reconstruction?',
          starters: ['The amendments', 'Later', 'This shows'],
          checklist: ['Mentions the 14th or 15th Amendment', 'Mentions later civil rights'],
          model: 'The amendments stayed in the Constitution. Later, people used them to fight segregation. This shows that the gains were blocked, not erased.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RC21',
          intro: 'Read this part of Hayes’s inaugural address, then answer the questions.',
          questions: [
            { id: 'rc7-s1', question: 'What goal does Hayes state?', options: ['To keep the army in the South', 'To heal divisions of race and region', 'To raise the tariff', 'To expand into the Caribbean'], correctIndex: 1, rationale: 'He speaks of the color line and North and South.' },
            { id: 'rc7-s2', question: 'What is the historical situation of this speech?', options: ['A disputed election had just been settled', 'The war had just begun', 'Lincoln had just been elected', 'The Great Depression had begun'], correctIndex: 0, rationale: 'He took office after the 1876 dispute.' },
            { id: 'rc7-s3', question: 'Which later development most challenges his hope?', options: ['The first transcontinental railroad', 'The Homestead Act', 'The purchase of Alaska', 'Segregation and loss of Black voting'], correctIndex: 3, rationale: 'The color line hardened after 1877.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RC23',
          intro: 'Answer (a), (b), and (c) using the National Archives’ summary.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim in the excerpt.', model: 'Arguments made during Reconstruction later became the basis for change in the 1900s.' },
            { label: 'b', prompt: 'Briefly explain ONE reason the change was delayed.', model: 'Courts, state laws and violence stripped away rights after 1877.' },
            { label: 'c', prompt: 'Briefly explain ONE later change that supports the claim.', model: 'Courts used the 14th Amendment against school segregation in 1954.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Reconstruction changed what it meant to be an American.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed and for how long.' },
            { label: 'Context', hint: 'Slavery and Dred Scott.' },
            { label: 'Change', hint: 'Citizenship, equal protection and voting.' },
            { label: 'Continuity', hint: 'Segregation and limits on women.' },
            { label: 'Complexity', hint: 'Link the amendments to the 20th century.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The promises break',
    dateline: '1877',
    location: 'The American South',
    quote: 'white southerners soon broke their promises.',
    quoteCitationId: 'RC22',
    quoteSpeaker: 'Miller Center, University of Virginia',
    quoteContext: 'A summary of what followed the removal of troops',
  },
  whatHappened: {
    narrative: [
      'Depression and scandal weakened support for Reconstruction.[^rc7-1]',
      'After the disputed 1876 election, Hayes removed the troops, and Black rights were stripped away.[^rc7-4][^rc7-5]',
    ],
    keyEvents: [
      { date: '1873', title: 'Panic and depression', detail: 'Northern attention turns to the economy.' },
      { date: '1875', title: 'Civil Rights Act', detail: 'Congress bans discrimination in public places.' },
      { date: '1876', title: 'Disputed election', detail: 'Hayes and Tilden both claim victory.' },
      { date: '1877', title: 'Troops removed', detail: 'The last Republican state governments fall.' },
    ],
  },
  washington: {
    keyActors: ['Rutherford B. Hayes', 'Samuel Tilden', 'The Supreme Court'],
    strategicObjective: 'Settle the election and end the conflict over the South.',
    underlyingAssumptions: ['Southern leaders would keep their pledges.[^rc7-5]'],
    internalDebates: ['When to remove the troops.[^rc7-5]'],
    homeFrontConstraints: ['Voters were focused on hard times.[^rc7-1]'],
  },
  hanoi: {
    keyActors: ['Black voters', 'Southern Republicans'],
    strategicObjective: 'Keep the vote and the rights won since 1865.',
    underlyingAssumptions: ['The amendments should be enforced.[^RC23]'],
    internalDebates: ['How to resist without federal help.[^rc7-5]'],
    homeFrontConstraints: ['Armed threats and new voting rules.[^rc7-5]'],
  },
  causalChain: {
    decision: { actor: 'President Hayes', action: 'He removed troops from two state capitals.', date: '1877' },
    assumption: { premise: 'Pledges would protect Black citizens.', blindSpot: 'No one would enforce the pledges.' },
    result: { immediate: 'Democrats took control.', counterAction: 'Black citizens kept organizing and going to court.' },
    unintendedConsequence: 'Decades of segregation and lost votes.',
    nextDecision: 'When would the country return to these promises?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Who would shape the West?',
    framing: 'While Reconstruction ended in the South, settlers, railroads and the army pushed west. That is a later unit.',
  },
  citations: ['RC21', 'RC22', 'RC23', 'rc7-1', 'rc7-2', 'rc7-3', 'rc7-4', 'rc7-5', 'rc7-6', 'rc7-7', 'rc7-8', 'rc7-9'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
