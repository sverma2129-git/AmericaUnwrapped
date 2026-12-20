import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'antebellum-people',
  number: 1,
  timeframe: '1820–1860',
  leadImageId: 'irish-emigrants',
  title: 'A growing people',
  subtitle: 'Immigrants, crowded cities and a backlash against newcomers',
  summary: 'Millions of immigrants came between 1820 and 1860, most from Ireland and Germany. Cities grew fast. Many Irish took unskilled work, while many Germans farmed. Some native born Americans turned against them, above all against Catholics.',
  layout: 'layered',
  sideLabels: ['Newcomers', 'Nativists'],
  story: {
    objectives: {
      ah1: ['Explain why immigrants came', 'Compare Irish and German settlement', 'Explain the rise of nativism'],
      apush: [
        'Explain the causes of immigration (Topic 4.5)',
        'Explain how immigration changed society (Topic 4.6)',
        'Explain the roots of nativism (Topic 4.6)',
      ],
    },
    beats: [
      {
        id: 'millions',
        kicker: '1820–1860',
        headline: 'Millions arrive',
        body: [
          'Between 1820 and 1860 more than five million immigrants arrived in the United States. By the Civil War nearly one in eight Americans had been born abroad, a large change for a country whose free population had mostly been born on its own soil.[^ab1-1]',
          'They came for several reasons. A strong American economy offered work, and cheap western land offered the hope of a farm. Hardship at home pushed many to leave.[^ab1-1] Newcomers did not spread evenly. Most settled in the North, where jobs in cities, canals, railroads and factories were growing, and this added to the North’s advantage in population over the South.',
        ],
        checkId: 'ab1-q1',
      },
      {
        id: 'irish',
        imageId: 'irish-emigrants',
        kicker: 'Ireland',
        headline: 'Fleeing hunger',
        body: [
          'The Irish came in growing numbers. More than 250,000 arrived between 1820 and 1840. After 1840 a disease destroyed the potato crop that fed much of rural Ireland, and famine drove a far larger wave. About 1.7 million Irish came between 1840 and 1860.[^ab1-1]',
          'Most were Catholic and very poor. With little money to buy land or travel inland, they tended to stay in coastal cities such as New York and Boston and took hard, unskilled jobs.[^ab1-1] Men dug canals and laid track, and many women worked as servants or in mills. Employers welcomed cheap labor, while some native workers resented the competition.',
        ],
        checkId: 'ab1-q2',
      },
      {
        id: 'germans',
        kicker: 'Germany',
        headline: 'Families and farms',
        body: [
          'German immigration followed a somewhat different pattern. More than 1.5 million Germans came in these decades, fleeing poor harvests, economic change and, for some, political disappointment after the failed revolutions of 1848. Many arrived as families with some money and useful skills.[^ab1-1]',
          'Those resources let them move inland. Many bought farms in the Old Northwest, and others practiced trades in growing towns such as St. Louis and Milwaukee.[^ab1-1] They often settled near one another and kept their language, churches, newspapers and customs. Germans included Catholics, Protestants and Jews, so they were less easily treated as one group than the Irish were.',
        ],
        checkId: 'ab1-q3',
      },
      {
        id: 'voice',
        kicker: 'One traveler',
        headline: 'Far from home',
        body: [
          'Numbers can hide what the move felt like. Rebecca Burlend left England with her family to farm in Illinois. She later remembered that on arriving she felt like “an alien among strangers.”[^ab1-3] [^AB01]',
          'Her words describe a common experience. Newcomers left relatives, familiar customs and often any hope of return. They had to find land or work, shelter and friends in a place where they did not know the rules. Many relied on family and on others from the same homeland.[^ab1-3]',
        ],
        visual: { kind: 'quote', citationId: 'AB01' },
        checkId: 'ab1-q4',
      },
      {
        id: 'cities',
        kicker: 'Urban growth',
        headline: 'Cities swell',
        body: [
          'Cities grew at a remarkable pace. New York had about 33,000 people in 1790, 200,000 by 1820 and 270,000 by 1825.[^ab1-2] Its harbor and, after the Erie Canal, its link to the West made it the country’s leading center of trade.',
          'Newcomers crowded into seaports and filled the workforce that commerce and manufacturing needed.[^ab1-1] Housing could not keep up. Poor families packed into crowded buildings with bad water and little sanitation, and disease spread quickly.',
        ],
        checkId: 'ab1-q5',
      },
      {
        id: 'nativism',
        imageId: 'know-nothing',
        kicker: 'Backlash',
        headline: 'Nativism',
        body: [
          'Many native born Protestants viewed the newcomers with alarm. They feared that immigrants would lower wages, increase crime and poverty and vote as blocs. Anti-Catholic feeling was especially strong, since some claimed Catholics would put the pope’s authority ahead of republican government.[^ab1-1] This hostility is called nativism.',
          'In the 1850s it became a political party, the American Party, whose members were known as the Know Nothings. They wanted to limit the political power of immigrants and Catholics, including by making citizenship slower to obtain. The party won elections for a short time before the conflict over slavery split it.[^ab1-1] Immigration itself declined after 1855.',
        ],
        checkId: 'ab1-q6',
      },
    ],
    debate: {
      question: 'Did immigration strengthen or divide the nation?',
      agreed: 'Millions came and some Americans pushed back.[^ab1-1]',
      positions: [
        {
          label: 'Strength',
          claim: 'Newcomers supplied labor and skills.',
          evidence: ['Irish workers filled city jobs.[^ab1-1]', 'Germans brought trades.[^ab1-1]'],
        },
        {
          label: 'Division',
          claim: 'Fear of difference split Americans.',
          evidence: ['Nativists targeted Catholics.[^ab1-1]', 'A party formed around it.[^ab1-1]'],
        },
      ],
    },
    evidence: ['AB01', 'AB02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Irish immigration rises', date: '1820 to 1840' },
            { label: 'Famine brings a huge wave', date: 'the 1840s' },
            { label: 'The Know Nothings organize', date: 'the 1850s' },
            { label: 'Immigration falls', date: 'after 1855' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Irish and German immigrants settle differently?',
          starters: ['Irish', 'Germans', 'So'],
          checklist: ['Mentions money or skills', 'Mentions city or farm'],
          model: 'Irish newcomers often had little money. Germans more often had savings and trades. So more Irish stayed in cities and more Germans moved inland.',
        },
        {
          kind: 'explain',
          prompt: 'Why did nativism grow?',
          starters: ['As', 'Many', 'This'],
          checklist: ['Mentions immigration', 'Mentions religion'],
          model: 'As immigrants arrived in large numbers, many Protestants feared Catholics. This fear fed a political movement.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'AB01',
          intro: 'Read this memory of arrival, then answer the questions.',
          questions: [
            {
              id: 'ab1-s1',
              question: 'The writer mainly expresses',
              options: ['joy at owning a large plantation', 'anger at a new tariff law', 'loneliness in a new land', 'pride in an army victory'],
              correctIndex: 2,
              rationale: 'She calls herself a stranger.',
            },
            {
              id: 'ab1-s2',
              question: 'Which wider trend does her move belong to?',
              options: [
                'The forced removal of Native nations to lands in the West',
                'The slave trade from the Upper South',
                'The return of settlers to England',
                'A large flow of Europeans to the United States',
              ],
              correctIndex: 3,
              rationale: 'She was one of millions.',
            },
            {
              id: 'ab1-s3',
              question: 'A limit of this source is that it',
              options: [
                'was written by a leader of the Know Nothing party',
                'describes a factory strike in Lowell',
                'gives one family’s view written later',
                'comes from a court ruling',
              ],
              correctIndex: 2,
              rationale: 'It is a single recollection.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'AB02',
          intro: 'Answer (a), (b), and (c) using the claim and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the authors’ claim.', model: 'Nativists feared Catholics and wanted to limit immigration.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE cause of the large immigration.',
              model: 'Famine in Ireland or chances in the American economy.',
            },
            { label: 'c', prompt: 'Briefly explain ONE political result of nativism.', model: 'The American Party, or Know Nothings, was formed.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which immigration changed American society from 1820 to 1860.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large the change was.' },
            { label: 'Context', hint: 'A mostly farming, Protestant country.' },
            { label: 'Change', hint: 'Cities, workforce, religion.' },
            { label: 'Reaction', hint: 'Nativism and a new party.' },
            { label: 'Complexity', hint: 'Compare groups.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Immigration changed who lived in the North.[^ab1-1]', 'It also set off a fear that became a political force.[^ab1-1]'],
    keyEvents: [
      { date: '1820', title: 'Wave begins', detail: 'Arrivals climb.' },
      { date: '1845', title: 'Famine years', detail: 'Irish flight surges.' },
      { date: '1854', title: 'Know Nothings', detail: 'Nativists organize.' },
      { date: '1855', title: 'Decline', detail: 'Arrivals fall.' },
    ],
  },
  washington: {
    keyActors: ['Irish and German immigrants'],
    strategicObjective: 'Build a life in a new country.',
    underlyingAssumptions: ['Work and land are available.[^ab1-1]'],
    internalDebates: ['Where to settle.[^ab1-1]'],
    homeFrontConstraints: ['Little money and hostility.[^ab1-1]'],
  },
  hanoi: {
    keyActors: ['Nativists'],
    strategicObjective: 'Limit immigrants’ numbers and influence.',
    underlyingAssumptions: ['Catholics threaten the nation.[^ab1-1]'],
    internalDebates: ['Whether to form a party.[^ab1-1]'],
    homeFrontConstraints: ['Immigrants kept coming.[^ab1-1]'],
  },
  causalChain: {
    decision: { actor: 'Nativists', action: 'They formed a party against newcomers.', date: '1850s' },
    assumption: { premise: 'It would slow immigration and Catholic influence.', blindSpot: 'It would split over other issues.' },
    result: { immediate: 'The party won some elections.', counterAction: 'Immigration fell after 1855.' },
    unintendedConsequence: 'Slavery soon took over politics.',
    nextDecision: 'Who counted as an American?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did people and goods move across this growing nation?',
    framing: 'Roads, canals and rails were changing distance itself.',
  },
  citations: ['AB01', 'AB02', 'ab1-1', 'ab1-2', 'ab1-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
