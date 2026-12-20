import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-city',
  number: 5,
  timeframe: '1865–1900',
  leadImageId: 'brooklyn-bridge',
  title: 'The age of the city',
  subtitle: 'Tenements, a new middle class, new ways to shop and play, and political machines',
  summary: 'Cities grew very fast as immigrants and rural Americans moved in. Many families crowded into tenements. A middle class grew, with new stores, colleges and ways to have fun. Political machines such as Tammany Hall traded help for votes and took money on the side. Reformers like Jacob Riis wanted the public to see how the poor lived.',
  layout: 'layered',
  sideLabels: ['Promise of the city', 'Problems of the city'],
  story: {
    objectives: {
      ah1: ['Explain why cities grew so fast', 'Describe life in tenements', 'Describe how the middle class shopped, studied and had fun', 'Explain how political machines worked'],
      apush: [
        'Explain the causes of urban growth (Topic 6.8)',
        'Explain how a new middle class and consumer culture took shape (Topic 6.10)',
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
          'Factories drew people to cities. In the fifty years after the Civil War the number of Americans living in cities grew sevenfold. Chicago had 1.7 million people by 1900, and by 1920 most Americans lived in cities.[^ga5-1]',
          'New inventions made it possible. Electric trolleys, first built in 1887, let cities spread out, and Boston opened the first American subway in 1897. Steel frames and electric elevators let cities grow up. Chicago’s ten-story Home Insurance Building, finished in 1885, was the first skyscraper.[^ga5-9]',
        ],
        checkId: 'ga5-q1',
      },
      {
        id: 'tenements',
        imageId: 'riis-tenement',
        kicker: '1890',
        headline: 'The other half',
        body: [
          'Most working families lived in tenements, cramped apartment buildings with little light or air and few toilets. A family of six was lucky to have two bedrooms, and diseases such as typhoid and cholera spread quickly.[^ga5-9]',
          'Jacob Riis, a Danish immigrant and police reporter, photographed these rooms using exploding flash powder.[^ga5-9] In 1890 he published a book whose title came from an old saying, that “one half of the world does not know how the other half lives”.[^GA06][^ga5-3] Riis blamed greedy landlords and weak laws, and his pictures helped bring new state housing laws.[^ga5-9]',
        ],
        visual: { kind: 'quote', citationId: 'GA06' },
        checkId: 'ga5-q3',
      },
      {
        id: 'middle-class',
        kicker: '1862–1900',
        headline: 'A new middle class',
        body: [
          'Big companies needed managers, clerks and salespeople, and a city middle class slowly grew.[^ga5-5] Many young women worked as bookkeepers, secretaries and store clerks, for less pay than men.[^ga5-4]',
          'The Morrill Act of 1862 gave states federal land to pay for public colleges, much of it taken from Native nations. A second act in 1890 led to several historically Black colleges.[^ga5-7] Women’s colleges such as Vassar, which opened in 1865, gave women the kind of education once open only to men.[^ga5-8]',
        ],
        checkId: 'ga5-q7',
      },
      {
        id: 'shopping',
        kicker: '1870s–1900',
        headline: 'Shopping by train and by mail',
        body: [
          'Shoppers took trains to huge department stores such as Macy’s in New York and Marshall Field’s in Chicago. Farm families shopped by mail. Montgomery Ward started the first big mail-order business in 1872, and Sears followed in 1886.[^ga5-5]',
          'By 1900 companies spent almost $100 million a year on advertising. Stores let people buy on credit, and many families fell into debt.[^ga5-5]',
        ],
        checkId: 'ga5-q8',
      },
      {
        id: 'leisure',
        kicker: '1869–1905',
        headline: 'Time off',
        body: [
          'City workers found new ways to spend free time. The Cincinnati Red Stockings became the first professional baseball team in 1869, and the National League formed in 1876. A day at the ballpark could cost less than a dollar. Vaudeville theaters mixed singing, comedy and magic, the first Coney Island amusement park opened in 1895, and the first nickelodeon movie theater opened in Pittsburgh in 1905.[^ga5-6]',
        ],
      },
      {
        id: 'realism',
        kicker: '1880s–1900s',
        headline: 'Showing the city as it was',
        body: [
          'Writers and artists tried to show American life as it really was, a style called realism. Stephen Crane wrote stark stories about life in the slums. Painters of the Ashcan School, such as Robert Henri, George Bellows and Edward Hopper, painted working-class city streets, tenements and crowds at play.[^ga5-10]',
          'Mark Twain mocked Horatio Alger’s rags-to-riches tales. Other critics went further. Edward Bellamy’s 1888 novel Looking Backward pictured a peaceful America in the year 2000 that had given up capitalism for socialism. Among books of the late 1800s, only Uncle Tom’s Cabin and Ben-Hur sold more copies. Eugene Debs later said it helped turn him toward socialism.[^ga5-10]',
        ],
        checkId: 'ga5-q9',
      },
      {
        id: 'machine',
        imageId: 'tweed-cartoon',
        kicker: '1860s–1900s',
        headline: 'The political machine',
        body: [
          'City governments could not keep up with all the newcomers, and political machines filled the gap. A machine was a party organization that traded help for votes. New York’s Tammany Hall was the most famous.[^ga5-2]',
          'A 1903 book followed one Tammany boss, George Washington Plunkitt, through a single day. He bailed a saloonkeeper out of jail, found rooms for families burned out by a fire, got four men jobs, and went to an Italian funeral and a Jewish wedding. Machines also stole, above all under William Tweed, known as Boss Tweed.[^ga5-2]',
        ],
        checkId: 'ga5-q2',
      },
      {
        id: 'graft',
        kicker: '1905',
        headline: 'Honest graft?',
        body: [
          'Plunkitt defended what he called honest graft. He said he never blackmailed gamblers or saloonkeepers. Instead, when he was tipped off that the city planned a new park, he bought the land first and sold it to the city at a profit. He summed it up: “I seen my opportunities and I took ’em.”[^GA07]',
        ],
        visual: { kind: 'quote', citationId: 'GA07' },
        checkId: 'ga5-q4',
      },
      {
        id: 'built',
        kicker: '1870s–1880s',
        headline: 'Building the city',
        body: [
          'Machine projects also built much of the modern city: water and sewer lines, schools, hospitals, Central Park and the Brooklyn Bridge.[^ga5-2] Others tried to help the poor without asking for votes. In the 1890s Jane Addams in Chicago and Lillian Wald in New York opened settlement houses offering child care, classes and libraries.[^ga5-9]',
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
      { date: '1872', title: 'Mail-order shopping', detail: 'Montgomery Ward starts the first big mail-order business.' },
      { date: '1883', title: 'Brooklyn Bridge', detail: 'A great bridge links two cities.' },
      { date: '1890', title: 'How the Other Half Lives', detail: 'Riis exposes tenement life.' },
      { date: '1895', title: 'Coney Island', detail: 'The first amusement park opens there.' },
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
  citations: ['GA06', 'GA07', 'ga5-1', 'ga5-2', 'ga5-3', 'ga5-4', 'ga5-5', 'ga5-6', 'ga5-7', 'ga5-8', 'ga5-9', 'ga5-10'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
