import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-city',
  number: 5,
  timeframe: '1865–1900',
  leadImageId: 'brooklyn-bridge',
  title: 'The age of the city',
  subtitle: 'Tenements, political machines and the Brooklyn Bridge',
  summary: 'Cities grew very fast as immigrants and rural Americans moved in. Many families crowded into tenements. Political machines such as Tammany Hall traded help for votes and took money on the side. Reformers like Jacob Riis wanted the public to see how the poor lived.',
  layout: 'layered',
  sideLabels: ['Promise of the city', 'Problems of the city'],
  story: {
    objectives: {
      ah1: ['Explain why cities grew so fast', 'Describe life in tenements', 'Explain how political machines worked'],
      apush: [
        'Explain the causes of urban growth (Topic 6.8)',
        'Explain how machines and reformers responded to city problems (Topic 6.11)',
        'Explain the significance of a source’s point of view (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'growth',
        imageId: 'brooklyn-bridge',
        kicker: '1865–1920',
        headline: 'Cities grow',
        body: [
          'The number of people in cities grew sevenfold in the fifty years after the Civil War.[^ga5-1]',
          'Chicago reached 1.7 million people by 1900. By 1920 most Americans lived in cities.[^ga5-1]',
        ],
        checkId: 'ga5-q1',
      },
      {
        id: 'tenements',
        imageId: 'riis-tenement',
        kicker: '1890',
        headline: 'The other half',
        body: [
          'Many families crowded into tenements, cramped buildings with little light or air. In 1890 reporter Jacob Riis wrote about them.[^ga5-3]',
          'He said that “one half of the world does not know how the other half lives”.[^GA06]',
        ],
        visual: { kind: 'quote', citationId: 'GA06' },
        checkId: 'ga5-q2',
      },
      {
        id: 'machine',
        imageId: 'tweed-cartoon',
        kicker: '1860s–1900s',
        headline: 'The political machine',
        body: [
          'New York’s Tammany Hall helped immigrants find jobs, housing and bail. In return they voted for its candidates.[^ga5-2]',
          'Under Boss Tweed it was also deeply corrupt.[^ga5-2]',
        ],
        checkId: 'ga5-q3',
      },
      {
        id: 'graft',
        kicker: '1905',
        headline: 'Honest graft?',
        body: [
          'A Tammany leader, George Washington Plunkitt, defended what he called honest graft.[^GA07]',
          'He put it this way: “I seen my opportunities and I took ’em.”[^GA07]',
        ],
        visual: { kind: 'quote', citationId: 'GA07' },
        checkId: 'ga5-q4',
      },
      {
        id: 'built',
        kicker: '1870s–1880s',
        headline: 'Building the city',
        body: [
          'Machine projects also paid for roads, parks, schools and the Brooklyn Bridge.[^ga5-2]',
          'Reformers wanted cleaner government and better housing. Their fight would grow in the next era.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'ga5-q5',
      },
    ],
    debate: {
      question: 'Did political machines help or hurt cities?',
      agreed: 'Machines ran many big cities in this era.[^ga5-2]',
      positions: [
        {
          label: 'They helped',
          claim: 'Machines gave immigrants help no one else offered and built public works.',
          evidence: ['They found jobs and housing for newcomers.[^ga5-2]', 'They built parks, schools and bridges.[^ga5-2]'],
        },
        {
          label: 'They hurt',
          claim: 'Machines stole public money and bought votes.',
          evidence: [
            'Tweed’s machine was deeply corrupt.[^ga5-2]',
            'Plunkitt openly defended taking his chances to profit.[^GA07]',
          ],
        },
      ],
    },
    evidence: ['GA06', 'GA07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Boss Tweed leads Tammany Hall', date: '1860s' },
            { label: 'Riis publishes How the Other Half Lives', date: '1890' },
            { label: 'Chicago reaches 1.7 million people', date: '1900' },
            { label: 'Plunkitt’s talks are published', date: '1905' },
            { label: 'Most Americans live in cities', date: '1920' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did political machines win votes?',
          starters: ['Machines', 'In return', 'This worked because'],
          checklist: ['Mentions help for immigrants', 'Mentions votes'],
          model: 'Machines gave immigrants jobs, housing and help with the law. In return, people voted for machine candidates. This worked because city governments offered little else.',
        },
        {
          kind: 'explain',
          prompt: 'What did Riis want readers to see?',
          starters: ['Riis wrote about', 'He believed', 'He hoped'],
          checklist: ['Mentions tenements', 'Mentions the comfortable public'],
          model: 'Riis wrote about crowded tenements. He believed comfortable people did not know how the poor lived. He hoped they would care.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GA07',
          intro: 'Read Plunkitt’s words, then answer the questions.',
          questions: [
            {
              id: 'ga5-s1',
              question: 'What does Plunkitt admit?',
              options: [
                'He gave away his wealth',
                'He used his chances to profit',
                'He refused all money',
                'He opposed Tammany Hall',
              ],
              correctIndex: 1,
              rationale: 'He took his opportunities.',
            },
            {
              id: 'ga5-s2',
              question: 'Why did voters support machines like his?',
              options: [
                'Machines helped them with jobs and housing',
                'Machines banned immigration',
                'Machines lowered all taxes to zero',
                'Machines ran the railroads',
              ],
              correctIndex: 0,
              rationale: 'Help won loyalty.',
            },
            {
              id: 'ga5-s3',
              question: 'Which group later fought machine politics?',
              options: ['Railroad owners', 'Populist farmers in Kansas', 'City reformers', 'Gold miners'],
              correctIndex: 2,
              rationale: 'Reformers pushed for clean government.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA06',
          intro: 'Answer (a), (b), and (c) using Riis’s statement.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Riis’s claim.', model: 'Comfortable people did not know how the poor in tenements lived.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE cause of crowded tenements.',
              model: 'Millions of immigrants and rural Americans moved to cities for work.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE response to city problems.',
              model: 'Machines like Tammany Hall gave help in return for votes.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which political machines met the needs of city residents from 1865 to 1900.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Say how well they met needs.' },
            { label: 'Context', hint: 'Fast city growth.' },
            { label: 'Evidence one', hint: 'Help for immigrants and public works.' },
            { label: 'Evidence two', hint: 'Corruption and graft.' },
            { label: 'Complexity', hint: 'Compare with what reformers offered.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Cities grew fast and many families crowded into tenements.[^ga5-1][^ga5-3]',
      'Political machines helped newcomers and also stole.[^ga5-2]',
    ],
    keyEvents: [
      { date: '1883', title: 'Brooklyn Bridge', detail: 'A great bridge links two cities.' },
      { date: '1890', title: 'How the Other Half Lives', detail: 'Riis exposes tenement life.' },
      { date: '1905', title: 'Plunkitt of Tammany Hall', detail: 'A machine politician explains graft.' },
    ],
  },
  washington: {
    keyActors: ['Immigrant families', 'Workers', 'Reformers'],
    strategicObjective: 'Find work, housing and fair treatment.',
    underlyingAssumptions: ['The city offered a better life.[^ga5-1]'],
    internalDebates: ['Whether to trust the machine.[^ga5-2]'],
    homeFrontConstraints: ['Rents were high and housing crowded.[^ga5-3]'],
  },
  hanoi: {
    keyActors: ['Tammany Hall', 'Ward bosses', 'Landlords'],
    strategicObjective: 'Hold power and profit from city growth.',
    underlyingAssumptions: ['Helping voters would keep them loyal.[^ga5-2]'],
    internalDebates: ['How much graft the public would accept.[^GA07]'],
    homeFrontConstraints: ['Reformers and newspapers exposed them.[^ga5-3]'],
  },
  causalChain: {
    decision: { actor: 'Political machines', action: 'They traded help for votes.', date: '1860s–1900s' },
    assumption: { premise: 'Voters would stay loyal.', blindSpot: 'Graft angered taxpayers and reformers.' },
    result: { immediate: 'Machines won elections and built public works.', counterAction: 'Reformers pushed for clean government.' },
    unintendedConsequence: 'A reform movement that grew after 1900.',
    nextDecision: 'What was happening in the South at the same time?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Was there a New South?',
    framing: 'Southern leaders promised a new economy, but Jim Crow laws took hold. Chapter 6 looks south.',
  },
  citations: ['GA06', 'GA07', 'ga5-1', 'ga5-2', 'ga5-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
