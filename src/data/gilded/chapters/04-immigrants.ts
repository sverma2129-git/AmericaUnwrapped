import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-immigrants',
  number: 4,
  timeframe: '1870–1900',
  leadImageId: 'ellis-island',
  title: 'The new immigrants',
  subtitle: 'New arrivals, new neighborhoods and Ellis Island',
  summary: 'Millions of people came to the United States to find work. More came from southern and eastern Europe than before. They built neighborhoods, churches and newspapers in their own languages. Ellis Island opened in 1892 to process arrivals in New York.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Coming to America', 'Making a home'],
  story: {
    objectives: {
      ah1: [
        'Explain why immigrants came to the United States',
        'Describe how immigrant communities helped newcomers',
        'Explain what Ellis Island was',
      ],
      apush: [
        'Explain the causes of migration to the United States (Topic 6.8)',
        'Explain how immigrants built communities (Topic 6.8)',
        'Explain the significance of a source’s audience (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'numbers',
        kicker: '1870–1920',
        headline: 'Millions arrive',
        body: [
          'The new factories needed more workers than American farms and towns could supply. Between 1870 and 1920 more than 25 million immigrants arrived in the United States.[^ga4-1]',
          'Earlier in the 1800s, most immigrants had come from Ireland and Germany. By 1900 more were coming from Italy, from Poland and from Jewish communities in eastern Europe. Historians call them the new immigrants.[^ga4-1] Not all meant to stay. Many young men, especially from Italy and the Balkans, came to work for a few years and go home with money to buy land.[^ga4-5]',
        ],
        checkId: 'ga4-q1',
      },
      {
        id: 'why',
        imageId: 'immigrant-family',
        kicker: '1880s–1900s',
        headline: 'Why they came',
        body: [
          'Historians sort the reasons people moved into push factors, which drove them from home, and pull factors, which drew them to America. A Jewish family in Russia might flee pogroms, violent attacks on Jewish towns. A Swedish couple who could not afford a farm at home might come for cheap land in the Midwest, and a Japanese farmer might hear about good land in California.[^ga4-5][^ga4-1]',
          'The strongest pull was work. Immigrants filled jobs in steel mills, textile mills and meatpacking plants.[^ga4-1][^ga4-5] A young Italian man might spend a few years in a Pittsburgh mill, saving to buy land back home.[^ga4-5]',
        ],
        checkId: 'ga4-q2',
      },
      {
        id: 'poem',
        imageId: 'statue-liberty',
        kicker: '1883',
        headline: 'A poet’s welcome',
        body: [
          'In 1883 the poet Emma Lazarus wrote a poem about the Statue of Liberty. In it, the statue tells the old countries of Europe: “Give me your tired, your poor, Your huddled masses yearning to breathe free”.[^GA05] Lazarus pictured America as a safe home for people other nations did not want. In 1903 the poem went up on a plaque inside the statue’s base.[^ga4-4]',
          'The welcome did not last. In 1921 and 1924 Congress set quotas, limits on how many people could come from each country, and immigration dropped sharply.[^ga4-3]',
        ],
        visual: { kind: 'quote', citationId: 'GA05' },
        checkId: 'ga4-q5',
      },
      {
        id: 'ellis',
        imageId: 'ellis-island',
        kicker: '1892',
        headline: 'Ellis Island',
        body: [
          'Most European immigrants landed in New York. In 1892 the federal government opened an immigration station on Ellis Island in the harbor, where officials examined each newcomer before letting anyone in. Before a ship sailed, the steamship company had to list every passenger and answer questions about each one. People with contagious diseases could be held in hospital wards on the island.[^ga4-3]',
          'The first person processed was Annie Moore, from Ireland. More than 400,000 people passed through in the first year, and in the busiest year, 1907, 1.2 million did.[^ga4-3]',
        ],
        checkId: 'ga4-q3',
      },
      {
        id: 'neighborhoods',
        imageId: 'mulberry-street',
        kicker: '1890s',
        headline: 'New neighborhoods',
        body: [
          'By 1890 immigrants and their children made up about 60 percent of the people in most large Northern cities.[^ga4-2][^ga4-5] Newcomers settled near people from the same country, often the same village. They built Polish Catholic churches, Italian workmen’s clubs and Jewish aid societies, and printed newspapers in dozens of languages.[^ga4-2]',
          'Then they wrote home and urged relatives to follow, a pattern called chain migration.[^ga4-5] Historians say immigrants both blended into American life, a process called assimilation, and held on to their old ways. Many of their neighborhoods were also crowded slums, as the next chapter shows.[^ga4-5]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'ga4-q4',
      },
      {
        id: 'nativism',
        kicker: '1885–1917',
        headline: 'A backlash',
        body: [
          'Many native-born Americans resented the newcomers. Fear and dislike of immigrants is called nativism. In 1885 a minister named Josiah Strong published a bestseller, Our Country. In a later edition he named immigrants from southern and eastern Europe as a threat to the nation’s morals.[^ga4-6]',
          'Several thousand Americans formed the American Protective Association to push Congress to limit immigration. Its main goal was a literacy test, a reading test that newcomers would have to pass. Congress finally passed one in 1917, and the group’s work helped lay the ground for the quota laws of the 1920s.[^ga4-6]',
        ],
        checkId: 'ga4-q7',
      },
    ],
    debate: {
      question: 'Did immigrants become American or stay apart?',
      agreed: 'Immigrants settled in large numbers in northern cities.[^ga4-2]',
      positions: [
        {
          label: 'They joined American life',
          claim: 'Work and city life drew newcomers into the wider country.',
          evidence: ['Most came for industrial jobs.[^ga4-1]', 'Their children grew up in American cities.[^ga4-2]'],
        },
        {
          label: 'They kept their own ways',
          claim: 'Newcomers built communities that kept language, faith and custom.',
          evidence: ['They built ethnic neighborhoods.[^ga4-2]', 'They printed newspapers in many languages.[^ga4-2]'],
        },
      ],
    },
    evidence: ['GA05'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The immigrant wave begins to grow', date: '1870' },
            { label: 'Lazarus writes The New Colossus', date: '1883' },
            { label: 'Ellis Island opens', date: '1892' },
            { label: 'Immigrants and their children fill northern cities', date: '1890s' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did so many immigrants come?',
          starters: ['At home', 'In America', 'Most came'],
          checklist: ['Mentions a push factor', 'Mentions work as a pull'],
          model: 'At home, many faced poverty or violence. In America, factories needed workers. Most came for jobs.',
        },
        {
          kind: 'explain',
          prompt: 'How did immigrant communities help newcomers?',
          starters: ['New arrivals', 'Communities offered', 'This helped'],
          checklist: ['Mentions churches, clubs or newspapers', 'Explains why it helped'],
          model: 'New arrivals often knew little English. Communities offered churches, clubs and newspapers. This helped people find work and feel at home.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GA05',
          intro: 'Read these lines from Emma Lazarus, then answer the questions.',
          questions: [
            {
              id: 'ga4-s1',
              question: 'Who does the poem welcome?',
              options: [
                'Only wealthy travelers',
                'The poor and tired of other lands',
                'Soldiers returning home',
                'American citizens abroad',
              ],
              correctIndex: 1,
              rationale: 'It names the poor and tired.',
            },
            {
              id: 'ga4-s2',
              question: 'Why did many immigrants actually come?',
              options: ['To find work', 'To join the army', 'To buy land in Europe', 'To escape American cities'],
              correctIndex: 0,
              rationale: 'Work was the strongest pull.',
            },
            {
              id: 'ga4-s3',
              question: 'Which development shows a different attitude?',
              options: ['Ellis Island processing', 'Immigrant newspapers', 'The Chinese Exclusion Act', 'Factory hiring'],
              correctIndex: 2,
              rationale: 'Exclusion barred a whole group.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA05',
          intro: 'Answer (a), (b), and (c) using the poem.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the message of the excerpt.',
              model: 'America welcomes poor and struggling people from other lands.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason immigrants came in this era.',
              model: 'Factories needed workers, so people came for jobs.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way reality differed from the poem.',
              model: 'Many immigrants faced suspicion, and Chinese workers were barred.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which immigration changed American cities from 1870 to 1900.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much cities changed.' },
            { label: 'Context', hint: 'Earlier immigration from Ireland and Germany.' },
            { label: 'Evidence one', hint: 'New arrivals from southern and eastern Europe.' },
            { label: 'Evidence two', hint: 'Ethnic neighborhoods and institutions.' },
            { label: 'Complexity', hint: 'Compare old and new immigrants.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'A welcome in verse',
    dateline: '1883',
    location: 'New York',
    quote: CITATION_REGISTRY.GA05.exactQuotation!,
    quoteCitationId: 'GA05',
    quoteSpeaker: 'Emma Lazarus',
    quoteContext: 'The poem later placed in the pedestal of the Statue of Liberty',
  },
  whatHappened: {
    narrative: ['Millions of immigrants came for work.[^ga4-1]', 'They built communities in northern cities.[^ga4-2]'],
    keyEvents: [
      { date: '1883', title: 'The New Colossus', detail: 'Lazarus writes her poem.' },
      { date: '1892', title: 'Ellis Island', detail: 'A new station opens in New York.' },
      { date: '1890s', title: 'Immigrant cities', detail: 'Newcomers fill northern cities.' },
    ],
  },
  washington: {
    keyActors: ['Italian workers', 'Jewish families', 'Polish workers'],
    strategicObjective: 'Find work and build a better life.',
    underlyingAssumptions: ['America offered jobs and safety.[^ga4-1]'],
    internalDebates: ['Whether to stay or return home.[^ga4-1]'],
    homeFrontConstraints: ['Language and money were barriers.[^ga4-2]'],
  },
  hanoi: {
    keyActors: ['Factory owners', 'Federal officials', 'Native-born Americans'],
    strategicObjective: 'Fill jobs and control who enters.',
    underlyingAssumptions: ['Immigrant labor would keep industry growing.[^ga4-1]'],
    internalDebates: ['How to inspect new arrivals.[^ga4-3]'],
    homeFrontConstraints: ['Some feared newcomers would not fit in.[^ga4-2]'],
  },
  causalChain: {
    decision: { actor: 'Millions of immigrants', action: 'They crossed the ocean to work in American industry.', date: '1870–1900' },
    assumption: { premise: 'Jobs would bring a better life.', blindSpot: 'Cities were not ready for so many people.' },
    result: { immediate: 'Cities grew very fast.', counterAction: 'Immigrants built their own communities.' },
    unintendedConsequence: 'Crowded neighborhoods and new city politics.',
    nextDecision: 'What were these growing cities like?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What was life like in the city?',
    framing: 'Cities grew up and out, with tenements, machines and skyscrapers. Chapter 5 explores them.',
  },
  citations: ['GA05', 'ga4-1', 'ga4-2', 'ga4-3', 'ga4-4', 'ga4-5', 'ga4-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
