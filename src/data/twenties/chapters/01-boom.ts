import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'twenties-boom',
  number: 1,
  timeframe: '1920–1929',
  leadImageId: 'model-t',
  title: 'The consumer boom',
  subtitle: 'Cheap cars, buying on credit, advertising and the people left out',
  summary: 'Factories turned out cars and home machines. Many people bought them on credit. Ads taught them what to want. Farmers and many workers did not share the good times.',
  layout: 'layered',
  sideLabels: ['Boom', 'Left out'],
  story: {
    objectives: {
      ah1: ['Explain mass production', 'Explain buying on credit', 'Explain who missed the boom'],
      apush: ['Explain economic change in the 1920s (Topic 7.7)', 'Explain consumer culture (Topic 7.7)', 'Explain unequal prosperity (Topic 7.7)'],
    },
    beats: [
      {
        id: 'line',
        imageId: 'assembly-line',
        kicker: 'Making cars',
        headline: 'The moving line',
        body: [
          'The 1920s are remembered as a time of new goods and new habits. Much of that began in the factory. Henry Ford did not invent the car, but he found a far faster way to build it.[^tw1-1]',
          'Ford moved the car past the workers on an assembly line. Each worker did one simple step over and over.[^tw1-1] A job that had taken many hours now took very few. Other industries copied the method. Work became faster and cheaper, but also dull and tightly timed, and many workers quit after a short while.',
        ],
        checkId: 'tw1-q1',
      },
      {
        id: 'price',
        imageId: 'model-t',
        kicker: '1908–1924',
        headline: 'A car for many',
        body: [
          'Faster work brought lower prices. The price of a Model T fell from 850 dollars in 1908 to 300 dollars in 1924.[^tw1-1] A machine that had been a toy for the rich was now within reach of many families.',
          'Ford also paid five dollars for an eight hour day, high pay for factory work at the time. It helped him keep workers and let some of them buy cars. But he barred unions and watched his workers closely.[^tw1-1] The deal offered more money in return for less say on the job.',
        ],
        checkId: 'tw1-q2',
      },
      {
        id: 'road',
        kicker: 'By 1929',
        headline: 'A nation on wheels',
        body: [
          'By 1929 there were over 23 million cars.[^tw1-1] Few inventions have changed daily life so much. The car needed steel, glass, rubber and oil, so its growth lifted whole industries.',
          'Governments built roads. Gas stations, repair shops and roadside stops appeared. New suburbs spread beyond the reach of streetcars.[^tw1-1] Farm families could get to town more easily, and young people could slip away from watchful parents. The car gave people a new freedom of movement. It also began to drain business from trains and from some small town centers.',
        ],
        checkId: 'tw1-q3',
      },
      {
        id: 'credit',
        kicker: 'Buy now',
        headline: 'Pay later',
        body: [
          'Many families could not pay the full price at once. Stores and car dealers let them take goods home and pay a little each month. “By 1927, more than 60 percent of American automobiles were sold on credit.”[^TW01] [^tw1-2]',
          'The same plan sold radios, washing machines and furniture. Spending on home appliances more than doubled between 1919 and 1929.[^tw1-2] Buying now and paying later kept factories busy. It also meant that many households were in debt. If jobs vanished, payments would stop, and sales would fall fast. That risk mattered greatly after 1929.',
        ],
        visual: { kind: 'quote', citationId: 'TW01' },
        checkId: 'tw1-q4',
      },
      {
        id: 'ads',
        imageId: 'soap-ad',
        kicker: 'Selling wants',
        headline: 'Advertising',
        body: [
          'Makers had to persuade people to buy. Advertising grew into a large business of its own. Ads in magazines and on the radio pushed soap, cars and new machines at middle class homes.[^tw1-1]',
          'Good ads did more than list what a product did. They tied it to youth, health, beauty or success, and they played on the fear of falling behind. Electric irons and vacuum cleaners promised to save time. Homes with electric power could use them, but many rural homes had none. A shared national market was growing, with the same brands from coast to coast.',
        ],
        checkId: 'tw1-q5',
      },
      {
        id: 'outside',
        kicker: 'Behind the glitter',
        headline: 'Who missed out',
        body: [
          'The good times were real, but they were not shared by all. Farmers, many minorities and union workers “did not share in 1920s prosperity.”[^TW02] [^tw1-2]',
          'Farmers had grown extra crops to feed the Allies. When that demand ended, prices fell, and many could not pay their debts. Coal and textile towns struggled. Unions lost members as employers fought them.[^tw1-2] Wealth gathered at the top. A history of the decade has to hold both facts: rising comfort for many and hard times for millions of others. These weak spots helped make the later crash so severe.',
        ],
        visual: { kind: 'quote', citationId: 'TW02' },
        checkId: 'tw1-q6',
      },
    ],
    debate: {
      question: 'Was the boom built on solid ground?',
      agreed: 'Growth was real and also uneven.[^tw1-2]',
      positions: [
        { label: 'Solid', claim: 'New industries made goods cheaper.', evidence: ['Car prices fell.[^tw1-1]', 'Appliance buying grew.[^tw1-2]'] },
        { label: 'Shaky', claim: 'Debt and gaps were growing.', evidence: ['Many bought on credit.[^tw1-2]', 'Farmers were left behind.[^tw1-2]'] },
      ],
    },
    evidence: ['TW01', 'TW02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Ford brings out the Model T', date: '1908' },
            { label: 'The Model T costs 300 dollars', date: '1924' },
            { label: 'Most cars are sold on credit', date: '1927' },
            { label: 'Over 23 million cars are on the road', date: '1929' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why could more families own cars?',
          starters: ['Ford', 'Also', 'So'],
          checklist: ['Mentions price or the line', 'Mentions credit'],
          model: 'Ford made cars cheaply. Also buyers could pay over time. So many more families owned one.',
        },
        {
          kind: 'explain',
          prompt: 'Why was the boom not for everyone?',
          starters: ['Farmers', 'Also', 'So'],
          checklist: ['Mentions a group', 'Mentions income or debt'],
          model: 'Farmers struggled. Also some workers and minorities gained little. So prosperity was uneven.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'TW01',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'tw1-s1',
              question: 'The sentence shows the growth of',
              options: ['barter between farms', 'government ownership', 'installment buying', 'cash only sales'],
              correctIndex: 2,
              rationale: 'Credit spread.',
            },
            {
              id: 'tw1-s2',
              question: 'A cause of this trend was',
              options: ['a law that banned saving money', 'the end of all car factories', 'a shortage of new cars', 'easy credit offered to buyers'],
              correctIndex: 3,
              rationale: 'Dealers offered terms.',
            },
            {
              id: 'tw1-s3',
              question: 'A later risk of the trend was',
              options: [
                'far too few goods left for sale in any of the stores',
                'an end to all advertising',
                'debts that were hard to repay in bad times',
                'a fall in the number of roads',
              ],
              correctIndex: 2,
              rationale: 'Debt bites in a slump.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'TW02',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe one group the authors mean.', model: 'Farmers, racial minorities or union workers.' },
            { label: 'b', prompt: 'Briefly explain ONE source of the prosperity others enjoyed.', model: 'Mass production and consumer credit.' },
            { label: 'c', prompt: 'Briefly explain ONE way advertising shaped buying.', model: 'It created wants for new goods.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the economy of the 1920s broke with the past.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how new it was.' },
            { label: 'Context', hint: 'Gilded Age industry.' },
            { label: 'Change', hint: 'Cars, credit, ads.' },
            { label: 'Continuity', hint: 'Uneven gains and big business.' },
            { label: 'Complexity', hint: 'Compare city and farm.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Cheaper goods and easy payments filled many homes.[^tw1-1]', 'The same years left farmers and others behind.[^tw1-2]'],
    keyEvents: [
      { date: '1908', title: 'Model T', detail: 'A car for many.' },
      { date: '1924', title: 'Low price', detail: 'It costs 300 dollars.' },
      { date: '1927', title: 'Credit', detail: 'Most cars bought this way.' },
      { date: '1929', title: 'Cars', detail: 'Over 23 million.' },
    ],
  },
  washington: {
    keyActors: ['Henry Ford'],
    strategicObjective: 'Make cars cheaply and sell many.',
    underlyingAssumptions: ['Efficiency lowers cost.[^tw1-1]'],
    internalDebates: ['How to keep workers.[^tw1-1]'],
    homeFrontConstraints: ['High turnover.[^tw1-1]'],
  },
  hanoi: {
    keyActors: ['Farm families'],
    strategicObjective: 'Stay solvent.',
    underlyingAssumptions: ['Low prices and debt hurt.[^tw1-2]'],
    internalDebates: ['Whether to leave the land.[^tw1-2]'],
    homeFrontConstraints: ['Falling incomes.[^tw1-2]'],
  },
  causalChain: {
    decision: { actor: 'Ford', action: 'He used the moving line.', date: '1910s' },
    assumption: { premise: 'Cars would stay a luxury.', blindSpot: 'They would become common.' },
    result: { immediate: 'Prices fell.', counterAction: 'Credit spread.' },
    unintendedConsequence: 'A car culture grew.',
    nextDecision: 'What filled people’s free time?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What did people do for fun?', framing: 'Screens, radios and stars arrived.' },
  citations: ['TW01', 'TW02', 'tw1-1', 'tw1-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
