import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-deal-hard-times',
  number: 2,
  timeframe: '1929–1940',
  leadImageId: 'migrant-mother',
  title: 'Hard times',
  subtitle: 'Joblessness, dust storms, discrimination and people on the move',
  summary: 'Millions lost jobs, homes and farms. Dust storms drove families west. Black Americans and Mexican Americans were hit especially hard.',
  layout: 'layered',
  sideLabels: ['Relief', 'Survival'],
  story: {
    objectives: {
      ah1: ['Explain unemployment', 'Explain the Dust Bowl', 'Explain unequal hardship'],
      apush: ['Explain effects of the Depression (Topic 7.9)', 'Explain migration (Topic 7.9)', 'Explain discrimination (Topic 7.9)'],
    },
    beats: [
      {
        id: 'jobs',
        imageId: 'breadline',
        kicker: 'No work',
        headline: 'Out of work',
        body: [
          'The numbers were staggering. Millions lost their jobs, and many who kept them worked fewer hours for less pay. A family that had felt secure could be poor within months.',
          'Families spent their savings, sold what they had and lost their homes.[^nd2-1] Some doubled up with relatives. Others built shacks on the edges of cities, which people mockingly called Hoovervilles. Lines formed at soup kitchens. Many people felt shame, as if the failure were their own, though the causes lay far beyond any one household.',
        ],
        checkId: 'nd2-q1',
      },
      {
        id: 'letter',
        kicker: '1934',
        headline: 'A letter',
        body: [
          'Many Americans wrote to the president and to Eleanor Roosevelt asking for help. Their letters are vivid sources. One woman wrote that “My salary could keep us going,” but a baby was coming.[^ND02] [^nd2-2]',
          'Her problem shows how thin the margin was. Some employers fired married or pregnant women, on the idea that jobs should go to men with families. A single paycheck could not be counted on. Letters like this also show a change in outlook. People had begun to expect that the federal government might help them.',
        ],
        visual: { kind: 'quote', citationId: 'ND02' },
        checkId: 'nd2-q2',
      },
      {
        id: 'dust',
        imageId: 'dust-storm',
        kicker: 'From 1931',
        headline: 'The Dust Bowl',
        body: [
          'Nature added a second disaster. On the southern Plains, farmers had plowed up grassland that held the soil in place. Then, beginning in 1931, came years of drought.[^nd2-1]',
          'The dry, loose earth turned to dust, and huge storms blew it away. In 1935 alone more than 850 million tons of topsoil were lost.[^nd2-1] Dust got into food, beds and lungs. Crops failed again and again. The region became known as the Dust Bowl. Human choices and weather together had made it.',
        ],
        checkId: 'nd2-q3',
      },
      {
        id: 'west',
        imageId: 'migrant-mother',
        kicker: 'On the road',
        headline: 'Going west',
        body: [
          'Many families gave up and left. Oklahoma alone lost about 440,000 people to migration.[^nd2-2] Many headed for California, hoping to find farm work.',
          'They found low pay, crowded camps and a cold welcome. Newcomers were mocked as Okies and accused of draining relief funds. An aid leader answered that “a transient population differs very little from the average static” one.[^ND14] [^nd2-2] The migrants were ordinary families who had lost their living. Their arrival also added to hard competition among farm workers.',
        ],
        checkId: 'nd2-q4',
      },
      {
        id: 'black',
        imageId: 'scottsboro',
        kicker: 'Unequal',
        headline: 'Race and work',
        body: [
          'The Depression hit Black Americans especially hard. Already kept in the lowest paid work, they were often the first to be fired. About half of Black workers had no job by 1932.[^nd2-1]',
          'Courts showed the same bias. In 1931 nine Black youths were arrested near Scottsboro, Alabama, on a false charge of rape. All white juries quickly convicted them.[^nd2-1] Years of appeals followed, and the Supreme Court ruled that defendants had been denied fair trials. The case drew attention around the world.',
        ],
        checkId: 'nd2-q5',
      },
      {
        id: 'deport',
        kicker: '1930–1932',
        headline: 'Sent away',
        body: [
          'With jobs scarce, some Americans blamed immigrants. Officials pushed many Mexicans and Mexican Americans to leave the country. Between 1930 and 1932, 54,000 people were deported, and 44,000 more left under pressure.[^nd2-2]',
          'Raids and threats spread fear. The drive broke up families and neighborhoods. It shows that hardship did not always bring people together. It could also be used to decide who belonged and who did not.',
        ],
        checkId: 'nd2-q6',
      },
    ],
    debate: {
      question: 'Was the Depression a shared hardship?',
      agreed: 'Many suffered, and some suffered far more.[^nd2-1]',
      positions: [
        {
          label: 'Shared',
          claim: 'Millions lost work and savings.',
          evidence: ['Unemployment was widespread.[^nd2-1]', 'Farms were lost.[^nd2-1]'],
        },
        {
          label: 'Unequal',
          claim: 'Race and status shaped who suffered.',
          evidence: ['Black joblessness was far higher.[^nd2-1]', 'Mexicans were deported.[^nd2-2]'],
        },
      ],
    },
    evidence: ['ND02', 'ND14'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Deportation drives begin', date: '1930' },
            { label: 'Drought begins on the plains', date: '1931' },
            { label: 'A woman writes to Eleanor Roosevelt', date: '1934' },
            { label: 'McCall testifies on migration', date: '1940' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did so many farmers leave the plains?',
          starters: ['Drought', 'The soil', 'So'],
          checklist: ['Mentions drought or dust', 'Mentions migration'],
          model: 'Drought ruined crops. The soil blew away. So many families moved.',
        },
        {
          kind: 'explain',
          prompt: 'Why was the burden unequal?',
          starters: ['Black workers', 'Also', 'So'],
          checklist: ['Names a group', 'Gives a reason'],
          model: 'Black workers were often fired first. Also Mexicans faced deportation. So some groups suffered more.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'ND02',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'nd2-s1',
              question: 'The writer is concerned about',
              options: ['supporting a family', 'buying shares in a large company', 'a vote on a high tariff in Congress', 'the price of seats at a movie theater'],
              correctIndex: 0,
              rationale: 'A family’s needs.',
            },
            {
              id: 'nd2-s2',
              question: 'The person she wrote to was',
              options: ['a mayor in a town near the writer', 'a banker who owned the local bank', 'a general who led the army camps', 'a first lady'],
              correctIndex: 3,
              rationale: 'Eleanor Roosevelt.',
            },
            {
              id: 'nd2-s3',
              question: 'Her letter shows that people',
              options: [
                'refused any aid from anyone at all',
                'turned to leaders for help',
                'believed that hard times had ended',
                'had never heard of the government',
              ],
              correctIndex: 1,
              rationale: 'Citizens asked for aid.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'ND02',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the problem the writer faced.',
              model: 'Her pay could not cover a growing family while her husband lacked work.',
            },
            { label: 'b', prompt: 'Briefly explain ONE environmental cause of hardship.', model: 'Drought and soil loss in the Dust Bowl.' },
            { label: 'c', prompt: 'Briefly explain ONE way hardship was unequal.', model: 'Black unemployment or Mexican deportation.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Depression hit all Americans alike.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how equal it was.' },
            { label: 'Context', hint: 'The crash.' },
            { label: 'Shared', hint: 'Lost jobs and savings.' },
            { label: 'Unequal', hint: 'Race, region and status.' },
            { label: 'Complexity', hint: 'Compare two groups.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Jobs and farms vanished, and families scrambled to survive.[^nd2-1]', 'Some groups carried far more of the load.[^nd2-1]'],
    keyEvents: [
      { date: '1931', title: 'Scottsboro', detail: 'Nine boys are arrested.' },
      { date: '1932', title: 'Joblessness', detail: 'Half of Black workers.' },
      { date: '1935', title: 'Dust', detail: 'Huge soil loss.' },
      { date: '1940', title: 'Testimony', detail: 'Migration is studied.' },
    ],
  },
  washington: {
    keyActors: ['Farm families'],
    strategicObjective: 'Keep their land or find new work.',
    underlyingAssumptions: ['The soil has failed.[^nd2-1]'],
    internalDebates: ['Whether to move.[^nd2-1]'],
    homeFrontConstraints: ['Debt and drought.[^nd2-1]'],
  },
  hanoi: {
    keyActors: ['Mexican Americans'],
    strategicObjective: 'Stay in their homes.',
    underlyingAssumptions: ['They had built lives here.[^nd2-2]'],
    internalDebates: ['How to resist pressure.[^nd2-2]'],
    homeFrontConstraints: ['Raids and deportation.[^nd2-2]'],
  },
  causalChain: {
    decision: { actor: 'Drought and debt', action: 'They struck the plains.', date: '1930s' },
    assumption: { premise: 'Farms would recover soon.', blindSpot: 'Many would be lost.' },
    result: { immediate: 'Dust storms spread.', counterAction: 'Families moved west.' },
    unintendedConsequence: 'Their pleas reached leaders.',
    nextDecision: 'How did culture respond?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did people make sense of it?', framing: 'Movies, songs and photographs told the story.' },
  citations: ['ND02', 'ND14', 'nd2-1', 'nd2-2', 'nd2-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
