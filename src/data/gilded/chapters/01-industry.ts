import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-industry',
  number: 1,
  timeframe: '1865–1900',
  leadImageId: 'steel-mill',
  title: 'The new industrial economy',
  subtitle: 'Railroads, electricity and mass production',
  summary: 'After the Civil War, railroads linked the country into one market. Factories learned to make goods in huge numbers. Electric power lit cities and ran machines. By 1900 the United States made more goods than any other country. Great fortunes grew next to deep poverty.',
  layout: 'layered',
  sideLabels: ['Growth', 'Who gained'],
  story: {
    objectives: {
      ah1: [
        'Explain how railroads created a national market',
        'Describe new technology such as electric power',
        'Explain why the era is called the Gilded Age',
      ],
      apush: [
        'Explain how technology changed the economy (Topic 6.5)',
        'Explain the rise of industrial capitalism (Topic 6.6)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'rails',
        kicker: '1865–1900',
        headline: 'Rails across the land',
        body: [
          'Before the Civil War, most Americans bought goods made in their own region. Railroads changed that. The country’s railroad mileage tripled in the twenty years after 1861, then tripled again over the next forty years. The tracks tied the country into one national market, and trains even led to the time zones Americans still use.[^ga1-1]',
          'Railroads became the largest businesses in the country. They raised money by selling shares and organized as corporations, so an investor could lose only what he put in. Governments helped too, giving railroads hundreds of millions of acres of land and millions of dollars in loans.[^ga1-1][^ga1-6]',
        ],
        checkId: 'ga1-q1',
      },
      {
        id: 'steel',
        kicker: '1860–1910',
        headline: 'The age of steel',
        body: [
          'Builders wanted steel, which is stronger and lasts longer than iron, but it was hard to make in large amounts. After the Civil War two new methods, the Bessemer process and the open-hearth process, let furnaces turn out steel in huge batches for less money.[^ga1-7]',
          'The country made 13,000 tons of steel in 1860 and 10 million tons in 1900, and the price fell by more than 80 percent. Construction and other industries came to depend on cheap steel. By 1910 the United States made more of it than any other country.[^ga1-7]',
        ],
        checkId: 'ga1-q7',
      },
      {
        id: 'mass',
        imageId: 'steel-mill',
        kicker: '1880–1913',
        headline: 'Making more, faster',
        body: [
          'Factories learned to make goods in huge numbers. The engineer Frederick Taylor told owners to split each job into small, simple steps, an approach called scientific management. Cyrus McCormick’s reaper company showed the result. After it brought in machines that made identical parts, it went from 21,000 reapers in 1880 to more than 100,000 a year by 1889.[^ga1-3]',
          'Goods got cheaper, but skilled craft workers often ended up in simple, low-paid factory jobs, and fewer could hope to open their own shop.[^ga1-6][^ga1-1] The country as a whole grew rich. By 1900 the United States led the world in manufacturing.[^ga1-3]',
        ],
        checkId: 'ga1-q2',
      },
      {
        id: 'power',
        imageId: 'edison-lab',
        kicker: '1882',
        headline: 'Electric light',
        body: [
          'Thomas Edison ran his laboratory in Menlo Park, New Jersey, like a business, promising a small invention every ten days. He did more than invent a light bulb. He built and sold a whole electric system. In September 1882 his Pearl Street station began lighting about a square mile of Manhattan.[^ga1-2]',
          'Electricity let factories run anywhere and at any hour. Electric streetcars let cities spread out, and electric elevators let them grow up.[^ga1-2]',
        ],
        checkId: 'ga1-q3',
      },
      {
        id: 'meat',
        kicker: '1880s',
        headline: 'A national market',
        body: [
          'Railroads changed even what Americans ate. From 1866 to 1886, ranchers drove about a million cattle a year from Texas to railroad towns in Kansas. Trains carried them to Chicago’s giant meatpacking plants, and refrigerated rail cars carried the beef to butcher shops across the country.[^ga1-4]',
          'A family in Boston could now eat beef from a steer raised on the Plains and packed in Chicago. In meatpacking, as in steel and oil, a few giant companies took over work that many small ones used to do.[^ga1-4]',
        ],
      },
      {
        id: 'gilded',
        kicker: '1873–1890',
        headline: 'Gilded, not golden',
        body: [
          'In 1873 Mark Twain and Charles Warner published a novel mocking greed and corruption called The Gilded Age. Something gilded has a thin coat of gold over cheap metal, and the name came to stand for the whole era: shiny on top, troubled underneath.[^ga1-5]',
          'At the top were business leaders such as Rockefeller, Carnegie and the banker J. P. Morgan. In 1890 the richest 10 percent of Americans owned over 70 percent of the nation’s wealth.[^ga1-5][^ga1-6] Republicans, the party most business leaders backed, kept a high tariff, a tax on imported goods that protected American companies.[^ga1-6]',
          'Millions of workers, meanwhile, lived in crowded slums. In his 1879 bestseller, Progress and Poverty, the economist Henry George wrote: “This association of poverty with progress is the great enigma of our times.”[^GA01] He wanted to know why a country that kept getting richer still had so many poor people.',
        ],
        visual: { kind: 'quote', citationId: 'GA01' },
        checkId: 'ga1-q5',
      },
    ],
    debate: {
      question: 'Did industry make life better for most Americans?',
      agreed: 'The economy grew very fast after 1865.[^ga1-3]',
      positions: [
        {
          label: 'Yes, over time',
          claim: 'Cheaper goods, electric light and new jobs reached millions of people.',
          evidence: ['Mass production made goods in huge numbers.[^ga1-3]', 'Railroads brought goods to every region.[^ga1-1]'],
        },
        {
          label: 'Not for many',
          claim: 'The gains went mostly to a few, while many workers stayed poor.',
          evidence: [
            'A small group owned a large share of wealth.[^ga1-5]',
            'A writer of the time called poverty next to progress a great puzzle.[^GA01]',
          ],
        },
      ],
    },
    evidence: ['GA01'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Twain and Warner publish The Gilded Age', date: '1873' },
            { label: 'Henry George publishes Progress and Poverty', date: '1879' },
            { label: 'Edison’s Pearl Street station opens', date: '1882' },
            { label: 'McCormick makes over 100,000 machines a year', date: '1889' },
            { label: 'The United States leads the world in manufacturing', date: '1900' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did railroads change the economy?',
          starters: ['Railroads', 'This meant', 'As a result'],
          checklist: ['Mentions a national market', 'Mentions government aid or new industries'],
          model: 'Railroads linked distant places. This meant one company could sell goods across the country. As a result, businesses grew much larger.',
        },
        {
          kind: 'explain',
          prompt: 'Why is it called the Gilded Age?',
          starters: ['Gilded means', 'The era had', 'But'],
          checklist: ['Explains the word gilded', 'Mentions wealth and poverty'],
          model: 'Gilded means a thin gold coat over something cheaper. The era had great fortunes and new inventions. But many people lived in poverty underneath.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GA01',
          intro: 'Read this line from Henry George, then answer the questions.',
          questions: [
            {
              id: 'ga1-s1',
              question: 'What puzzle does George describe?',
              options: [
                'Why railroads ran on time',
                'Why poverty grew alongside progress',
                'Why farmers left the South',
                'Why cities built parks',
              ],
              correctIndex: 1,
              rationale: 'He links poverty and progress.',
            },
            {
              id: 'ga1-s2',
              question: 'Which development best fits his concern?',
              options: [
                'Great fortunes next to widespread poverty',
                'The end of slavery in 1865',
                'The building of new schools',
                'The closing of the frontier',
              ],
              correctIndex: 0,
              rationale: 'The gap between rich and poor troubled many.',
            },
            {
              id: 'ga1-s3',
              question: 'Which later group shared his worry?',
              options: [
                'Supporters of the gold standard',
                'Owners of large trusts',
                'Populists and labor reformers',
                'Railroad presidents',
              ],
              correctIndex: 2,
              rationale: 'They blamed big business for inequality.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA01',
          intro: 'Answer (a), (b), and (c) using George’s statement.',
          parts: [
            { label: 'a', prompt: 'Briefly describe George’s main concern.', model: 'Poverty was growing even as the economy made great progress.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE cause of the progress he saw.',
              model: 'Railroads and mass production made the economy grow fast.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE piece of evidence that supports his concern.',
              model: 'By 1890 the richest 1 percent owned about a fourth of the wealth.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which technology changed the American economy from 1865 to 1900.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large the change was.' },
            { label: 'Context', hint: 'The economy before the Civil War.' },
            { label: 'Evidence one', hint: 'Railroads and a national market.' },
            { label: 'Evidence two', hint: 'Electric power and mass production.' },
            { label: 'Complexity', hint: 'Who gained and who did not.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Railroads, electric power and mass production remade the economy.[^ga1-1][^ga1-3]',
      'The new wealth was spread very unevenly.[^ga1-5]',
    ],
    keyEvents: [
      { date: '1873', title: 'The Gilded Age', detail: 'Twain and Warner name the era.' },
      { date: '1882', title: 'Pearl Street station', detail: 'Electric power lights part of Manhattan.' },
      { date: '1900', title: 'First in manufacturing', detail: 'The United States leads the world.' },
    ],
  },
  washington: {
    keyActors: ['Industrialists', 'Investors', 'Inventors'],
    strategicObjective: 'Build bigger firms and reach national markets.',
    underlyingAssumptions: ['Growth would benefit everyone in time.[^ga1-3]'],
    internalDebates: ['How to cut costs and beat rivals.[^ga1-3]'],
    homeFrontConstraints: ['They needed huge sums of money.[^ga1-1]'],
  },
  hanoi: {
    keyActors: ['Factory workers', 'Small shopkeepers', 'Farmers'],
    strategicObjective: 'Earn a living in a fast-changing economy.',
    underlyingAssumptions: ['Hard work should be rewarded fairly.[^ga1-5]'],
    internalDebates: ['Whether to move to cities for wages.[^ga1-1]'],
    homeFrontConstraints: ['Few owned much of the new wealth.[^ga1-5]'],
  },
  causalChain: {
    decision: { actor: 'Governments and investors', action: 'They poured land and money into railroads.', date: '1860s–1880s' },
    assumption: { premise: 'A connected country would grow rich.', blindSpot: 'Riches might go to only a few.' },
    result: { immediate: 'A national market and giant firms appeared.', counterAction: 'Workers and farmers began to organize.' },
    unintendedConsequence: 'Great inequality became a political issue.',
    nextDecision: 'How did the biggest firms get so big?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did a few companies grow so large?',
    framing: 'Carnegie and Rockefeller built giant firms and defended their wealth. Chapter 2 follows them.',
  },
  citations: ['GA01', 'ga1-1', 'ga1-2', 'ga1-3', 'ga1-4', 'ga1-5', 'ga1-6', 'ga1-7'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
