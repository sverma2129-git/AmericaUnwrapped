import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'west-moving',
  number: 3,
  timeframe: '1859–1890',
  leadImageId: 'golden-spike-1869',
  title: 'Moving west',
  subtitle: 'Free land, railroads, Black settlers and silver mines',
  summary: 'Federal laws pulled people west. The Homestead Act offered land to settlers. Land grants and bonds helped build a railroad to the Pacific. Black Southerners moved to Kansas. Silver and gold drew miners, but large companies soon ran most of the big mines.',
  layout: 'layered',
  sideLabels: ['Opportunity', 'The catch'],
  story: {
    objectives: {
      ah1: [
        'Explain how the government helped people move west',
        'Describe why Black Southerners moved to Kansas',
        'Explain how mining changed from rush to business',
      ],
      apush: [
        'Explain how government policy encouraged westward settlement (Topic 6.2)',
        'Explain why migrants moved to rural and boomtown areas (Topic 6.3)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'homestead',
        imageId: 'sod-house-family',
        kicker: '1862',
        headline: 'Land for settlers',
        body: [
          'During the Civil War, Congress passed laws to fill the West with farms and railroads. The first was the Homestead Act of 1862. It offered 160 acres of public land, about the size of 120 football fields, to settlers.[^we3-1]',
          'A settler paid a small fee, built a home, plowed fields and lived on the land for five years. Then the land was theirs.[^we3-1][^we3-6] The law was open to “any person who is the head of a family, or who has arrived at the age of twenty-one years”.[^WE06] Settlers also had to be citizens or plan to become citizens.',
          'Married women could not file claims of their own.[^we3-6] Even so, hundreds of thousands of Americans used the law. Kansas had about 10,000 farms in 1860 and 239,000 by 1880.[^we3-6]',
        ],
        visual: { kind: 'quote', citationId: 'WE06' },
        checkId: 'we3-q1',
      },
      {
        id: 'railroad',
        imageId: 'golden-spike-1869',
        kicker: '1862–1869',
        headline: 'A railroad to the Pacific',
        body: [
          'Farms were useless without a way to ship crops. Another 1862 law backed a railroad to the Pacific Ocean.[^we3-2]',
          'The government paid companies for every mile they built and gave them huge strips of land beside the tracks.[^we3-2][^we3-6] From 1850 to 1871, railroad companies received more than 175 million acres of public land, an area larger than Texas.[^we3-6]',
          'The Central Pacific built east from California and the Union Pacific built west. In 1869 the two lines met in Utah, and the country had a railroad from coast to coast.[^we3-3]',
        ],
        checkId: 'we3-q2',
      },
      {
        id: 'exodusters',
        imageId: 'nicodemus-town',
        kicker: '1870s',
        headline: 'Out of the South',
        body: [
          'After the Civil War, most freed people in the South still worked someone else’s land. As tenant farmers, many could not earn enough to feed their families, and white violence was rising.[^we3-4]',
          'Kansas looked like a way out. It was linked with freedom because of the fight over slavery there in the 1850s, and the Homestead Act offered land.[^we3-4]',
          'Benjamin Singleton, known as Pap, had escaped slavery in Tennessee. After the war he urged freed people to move to Kansas and buy land. In 1873 he led a group of 300 there. Another group built the town of Nicodemus, which prospered until the railroad passed it by.[^we3-4]',
        ],
        checkId: 'we3-q3',
      },
      {
        id: 'newlife',
        kicker: '1879–1881',
        headline: 'The Exodusters',
        body: [
          'From 1879 to 1881, a much larger wave came. These migrants were called Exodusters, after the Exodus, the Bible story of the Hebrews escaping slavery in Egypt.[^we3-4]',
          'Most came up the rivers by steamboat. Many arrived sick with yellow fever and with little or no money. Kansas cities were overwhelmed, and the governor set up a relief group to give them food and shelter.[^we3-4]',
          'Starting over was hard, and many white Kansans did not want them. Still, Kansas went from about 17,000 Black residents in 1870 to more than 43,000 in 1880.[^we3-4]',
        ],
        checkId: 'we3-q4',
      },
      {
        id: 'comstock',
        imageId: 'comstock-town',
        kicker: '1859–1880s',
        headline: 'The Comstock',
        body: [
          'Gold and silver also drew people west. Prospectors rushed to Colorado in 1858, Nevada in 1859, Idaho, Montana and later the Black Hills.[^we3-6]',
          'In 1859 news of silver in Nevada drew crowds. This strike was called the Comstock Lode.[^we3-5] The best silver lay deep underground, and digging deep cost a great deal of money.[^we3-5]',
          'So bankers and large companies took control. Most mining companies never paid their owners a profit.[^we3-5] Often the people who got rich were the ones selling food, tools and lodging to the miners.[^we3-6]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'we3-q5',
      },
    ],
    debate: {
      question: 'Was the West a land of opportunity?',
      agreed: 'The government offered land, and many people moved to claim it.[^we3-1][^we3-4]',
      positions: [
        {
          label: 'Yes, for many',
          claim: 'Free land and new towns gave people a fresh start they could not get at home.',
          evidence: [
            'A small fee and five years could win 160 acres.[^we3-1]',
            'Black settlers built towns of their own.[^we3-4]',
          ],
        },
        {
          label: 'Often not',
          claim: 'Money and big companies decided who gained, and many newcomers struggled.',
          evidence: ['Exodusters often arrived poor and sick.[^we3-4]', 'Large companies controlled the Comstock.[^we3-5]'],
        },
      ],
    },
    evidence: ['WE06'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Silver is found at the Comstock', date: '1859' },
            { label: 'Congress passes the Homestead Act', date: '1862' },
            { label: 'The first railroad across the country is finished', date: '1869' },
            { label: 'Many Exodusters arrive in Kansas', date: '1879' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the government help people move west?',
          starters: ['The Homestead Act', 'Congress also', 'As a result'],
          checklist: ['Mentions free or cheap land', 'Mentions railroad aid'],
          model: 'The Homestead Act offered land for a small fee. Congress also gave railroads land and bonds. As a result, people and goods could move west.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Exodusters leave the South?',
          starters: ['In the South', 'Kansas offered', 'So'],
          checklist: ['Mentions poverty or violence', 'Mentions land or freedom'],
          model: 'In the South they faced poverty and violence. Kansas offered land and a name for freedom. So thousands moved there.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WE06',
          intro: 'Read this part of the Homestead Act, then answer the questions.',
          questions: [
            {
              id: 'we3-s1',
              question: 'Who could file a claim under this rule?',
              options: [
                'Only men who had served in Congress',
                'Only railroad companies',
                'Heads of families and adults of 21',
                'Only children born in the western territories',
              ],
              correctIndex: 2,
              rationale: 'The text names both groups.',
            },
            {
              id: 'we3-s2',
              question: 'What was the goal of the law?',
              options: [
                'To settle public land with farmers',
                'To close the West to newcomers',
                'To pay for a navy',
                'To return land to Native nations',
              ],
              correctIndex: 0,
              rationale: 'It offered land to people who would live on it.',
            },
            {
              id: 'we3-s3',
              question: 'Which group lost the most from this policy?',
              options: ['Eastern factory owners', 'Native nations on the Plains', 'European kings', 'Southern cotton merchants'],
              correctIndex: 1,
              rationale: 'Much public land had been Native land.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WE06',
          intro: 'Answer (a), (b), and (c) using the Homestead Act.',
          parts: [
            { label: 'a', prompt: 'Briefly describe who the law was open to.', model: 'Heads of families or anyone at least 21 years old.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE other federal action that aided settlement.',
              model: 'Congress gave land and bonds to build a railroad to the Pacific.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE limit on the opportunity the law offered.',
              model: 'Settlers needed money for tools and supplies, and dry land was hard to farm.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which federal policy drove settlement of the West from 1862 to 1890.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large the government’s role was.' },
            { label: 'Context', hint: 'The Civil War Congress.' },
            { label: 'Evidence one', hint: 'Land and railroad laws.' },
            { label: 'Evidence two', hint: 'Silver, violence in the South and other pulls.' },
            { label: 'Complexity', hint: 'Weigh policy against private motives.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Land and railroad laws encouraged settlement.[^we3-1][^we3-2]',
      'Black settlers and miners joined the movement west.[^we3-4][^we3-5]',
    ],
    keyEvents: [
      { date: '1859', title: 'Comstock silver', detail: 'A rush to Nevada begins.' },
      { date: '1862', title: 'Homestead Act', detail: 'Settlers may claim 160 acres.' },
      { date: '1869', title: 'Transcontinental railroad', detail: 'Two lines meet in Utah.' },
      { date: '1879', title: 'Exodusters', detail: 'A large wave reaches Kansas.' },
    ],
  },
  washington: {
    keyActors: ['Homesteaders', 'Exodusters', 'Miners'],
    strategicObjective: 'Own land or strike it rich.',
    underlyingAssumptions: ['Hard work would pay off.[^we3-1]'],
    internalDebates: ['Whether to go and where to settle.[^we3-4]'],
    homeFrontConstraints: ['Many had little money.[^we3-4]'],
  },
  hanoi: {
    keyActors: ['Congress', 'Railroad companies', 'Mining companies'],
    strategicObjective: 'Settle the land and profit from it.',
    underlyingAssumptions: ['Railroads and farms would build the nation.[^we3-2]'],
    internalDebates: ['How much public land to hand to companies.[^we3-2]'],
    homeFrontConstraints: ['Big projects needed huge sums.[^we3-5]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It offered land to settlers and aid to railroads.', date: '1862' },
    assumption: { premise: 'Settlement would follow the rails.', blindSpot: 'The land was already in use by Native nations.' },
    result: { immediate: 'Newcomers poured west.', counterAction: 'Native nations resisted the loss of their land.' },
    unintendedConsequence: 'Large companies gained great power in the West.',
    nextDecision: 'How would the open grasslands be used?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Who ruled the open range?',
    framing: 'Cattle and cowboys filled the grasslands for about twenty years. Chapter 4 rides with them.',
  },
  citations: ['WE06', 'we3-1', 'we3-2', 'we3-3', 'we3-4', 'we3-5', 'we3-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
