import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-populists',
  number: 7,
  timeframe: '1877–1900',
  leadImageId: 'bryan-1896',
  title: 'Politics, panic and the Populists',
  subtitle: 'Reform laws, a farmers’ party and the election of 1896',
  summary: 'After a president was killed by a job seeker, Congress began hiring by merit. It also passed a law on railroad rates. Farmers formed the People’s Party in 1892. A deep depression hit in 1893. In 1896 William Jennings Bryan ran on free silver, but William McKinley won.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Reformers', 'Defenders of order'],
  story: {
    objectives: {
      ah1: [
        'Explain what the Pendleton Act and Interstate Commerce Act did',
        'Describe what the Populists wanted',
        'Explain why the 1896 election mattered',
      ],
      apush: [
        'Explain how government responded to economic change (Topic 6.12)',
        'Explain how farmers and reformers organized (Topic 6.11)',
        'Explain the causes and effects of the 1896 election (Topic 6.13)',
      ],
    },
    beats: [
      {
        id: 'pendleton',
        imageId: 'garfield-shooting',
        kicker: '1881–1883',
        headline: 'Jobs by merit',
        body: [
          'For decades, the party that won an election handed out government jobs to its supporters. People called this the spoils system.[^ga7-1] Every president elected from 1876 to 1892 won with less than half the popular vote, and each paid back his backers with jobs. Republicans split over the system. The Stalwarts, led by Senator Roscoe Conkling of New York, defended it. The Half-Breeds, led by Senator James Blaine of Maine, wanted some reform.[^ga7-9]',
          'In 1881 Charles Guiteau, who had wanted to be named an ambassador, shot President James Garfield. Many people blamed the spoils system.[^ga7-1][^ga7-9]',
          'Garfield’s death pushed Congress to pass the Pendleton Act, which the new president, Chester Arthur, signed in 1883. Some federal jobs now went to people who passed a test, an idea called the merit system, and those workers could not be fired for political reasons. At first it covered only about one job in ten.[^ga7-1]',
        ],
        checkId: 'ga7-q1',
      },
      {
        id: 'tariff',
        kicker: '1884–1893',
        headline: 'Tariffs and silver',
        body: [
          'In 1884 some Republicans broke with their party over stories of Blaine’s corrupt deals. These Mugwumps helped the Democrat Grover Cleveland win by fewer than 30,000 votes.[^ga7-9]',
          'The parties fought hardest over the tariff. A high tariff raised the price of imports. It protected American companies but cost farmers and working families more. Cleveland wanted lower rates. The Republican Benjamin Harrison ran on a high tariff and won in 1888, and in 1890 the McKinley Tariff raised some rates as much as 50 percent.[^ga7-9]',
          'Farmers cared even more about money. In 1873 the government had stopped coining silver and kept the country on gold alone, which held down how much money there was. An 1890 law had the Treasury buy 4.5 million ounces of silver a month for coins, but Cleveland, back in office, had it repealed in 1893.[^ga7-9]',
        ],
        checkId: 'ga7-q7',
      },
      {
        id: 'icc',
        kicker: '1867–1887',
        headline: 'Railroad rates',
        body: [
          'Farmers needed railroads to ship their crops, and they paid high rates while big companies got secret rebates.[^ga7-2] In 1867 farmers founded the Patrons of Husbandry, known as the Grange. Within ten years it had more than 1.5 million members, who set up cooperatives to buy supplies and ship crops together. Grangers got four Midwestern states to pass laws limiting railroad and grain elevator rates. Some also backed the Greenback Party, which wanted more paper money and elected fifteen members of Congress.[^ga7-10]',
          'But in the Wabash case of 1886 the Supreme Court ruled that states could not regulate shipping between states. Only the national government could.[^ga7-2][^ga7-10]',
          'So in 1887 Congress passed the Interstate Commerce Act. Rates had to be reasonable and just, rebates were banned, and the Interstate Commerce Commission, the first federal agency of its kind, would enforce the law.[^ga7-2]',
        ],
        checkId: 'ga7-q2',
      },
      {
        id: 'omaha',
        imageId: 'populist-button',
        kicker: '1892',
        headline: 'The People’s Party',
        body: [
          'Farmers were sinking. Crop prices kept falling while their debts kept rising, and they blamed bankers, railroads and monopolies.[^ga7-8] They formed Farmers’ Alliances to share machines, buy supplies together and get better prices. The Alliances grew to 1.5 million members.[^ga7-8][^ga7-4]',
          'In 1892 Alliance members met in Omaha, Nebraska, and formed the People’s Party, also called the Populists.[^ga7-4] Their platform warned that “we meet in the midst of a nation brought to the verge of moral, political, and material ruin”.[^GA11] It called for government ownership of the railroads, loans to farmers, more silver coins, an income tax and direct election of senators.[^ga7-8] Their candidate won more than a million votes, but in the South, racial division weakened the party.[^ga7-4][^ga7-7]',
        ],
        visual: { kind: 'quote', citationId: 'GA11' },
        checkId: 'ga7-q3',
      },
      {
        id: 'panic',
        kicker: '1893',
        headline: 'The Panic of 1893',
        body: [
          'In 1893 a financial panic set off a deep depression. More than 600 banks and 16,000 businesses failed that year, and unemployment may have reached 20 percent.[^ga7-5] Hard times made the Populists look right to many voters, and in 1894 they elected six senators and seven members of the House.[^ga7-8] The depression also put the money question at the center of the next election.[^ga7-6]',
          'In the spring of 1894 a businessman, Jacob Coxey, led a march of jobless Ohioans to Washington. They asked Congress to hire unemployed workers to build roads. Coxey’s Army grew from 100 to 500 marchers on the way. Congress ignored them, and Coxey was arrested for walking on the Capitol grass.[^ga7-11]',
        ],
        checkId: 'ga7-q6',
      },
      {
        id: 'bryan',
        imageId: 'bryan-1896',
        kicker: '1896',
        headline: 'A cross of gold',
        body: [
          'U.S. money was backed by gold, which limited how much money there could be. With money scarce, prices stayed low and debts were hard to pay. Farmers wanted the government to coin silver too, to put more money in circulation.[^ga7-6][^ga7-8]',
          'In 1896 the Democrats chose William Jennings Bryan, a young Nebraska congressman and a powerful speaker, who wanted free silver.[^ga7-6] He ended his speech at the party convention: “You shall not crucify mankind upon a cross of gold.”[^GA12] The crowd went wild.[^ga7-6] The Populists backed him too, but Republicans outspent him about five to one, and William McKinley won. In 1900 Congress put the country firmly on the gold standard.[^ga7-6] The Populist Party faded, but many of its ideas, such as the income tax and the direct election of senators, later became law.[^ga7-8]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'ga7-q4',
      },
    ],
    debate: {
      question: 'Did the Populists fail?',
      agreed: 'The People’s Party faded after 1896.[^ga7-6]',
      positions: [
        {
          label: 'Yes',
          claim: 'They lost the 1896 election and their party broke apart.',
          evidence: ['McKinley defeated Bryan.[^ga7-6]', 'Racial division weakened them.[^ga7-7]'],
        },
        {
          label: 'No',
          claim: 'Many of their ideas became law in later decades.',
          evidence: [
            'They pushed new ideas about government’s role.[^ga7-4]',
            'Congress had begun to regulate railroads.[^ga7-2]',
          ],
        },
      ],
    },
    evidence: ['GA11', 'GA12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Garfield is shot', date: '1881' },
            { label: 'Congress passes the Pendleton Act', date: '1883' },
            { label: 'Congress passes the Interstate Commerce Act', date: '1887' },
            { label: 'The People’s Party meets in Omaha', date: '1892' },
            { label: 'McKinley defeats Bryan', date: '1896' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did farmers form the People’s Party?',
          starters: ['Farmers faced', 'The two parties', 'So'],
          checklist: ['Mentions debt or prices', 'Mentions dissatisfaction with both parties'],
          model: 'Farmers faced falling prices, debt and high railroad rates. The two parties did little. So they formed their own party in 1892.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the 1896 election matter?',
          starters: ['Bryan stood for', 'McKinley stood for', 'McKinley’s win'],
          checklist: ['Mentions silver and gold', 'Mentions the result'],
          model: 'Bryan stood for free silver and farmers. McKinley stood for gold and business. McKinley’s win kept the gold standard.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GA11',
          intro: 'Read the opening of the Omaha Platform, then answer the questions.',
          questions: [
            {
              id: 'ga7-s1',
              question: 'How does the platform describe the nation?',
              options: ['Peaceful and prosperous', 'Close to ruin', 'Ruled by farmers', 'Free of corruption'],
              correctIndex: 1,
              rationale: 'It says the nation is near ruin.',
            },
            {
              id: 'ga7-s2',
              question: 'Who wrote and backed this platform?',
              options: ['Farmers and reformers in the People’s Party', 'Railroad owners', 'The Supreme Court', 'Eastern bankers'],
              correctIndex: 0,
              rationale: 'It was the Populist platform.',
            },
            {
              id: 'ga7-s3',
              question: 'Which event soon seemed to confirm their warning?',
              options: ['The Brooklyn Bridge opening', 'The end of Reconstruction', 'The Panic of 1893', 'The Pendleton Act'],
              correctIndex: 2,
              rationale: 'A deep depression followed.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA12',
          intro: 'Answer (a), (b), and (c) using Bryan’s words.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Bryan opposed.', model: 'He opposed the gold standard.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason farmers supported him.',
              model: 'More silver money could raise prices and ease farm debts.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE reason he lost.',
              model: 'Republicans outspent him and won the Northeast and Great Lakes states.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the federal government responded to the problems of industrial America from 1877 to 1900.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it responded.' },
            { label: 'Context', hint: 'Corruption and railroad power.' },
            { label: 'Evidence one', hint: 'The Pendleton and Interstate Commerce Acts.' },
            { label: 'Evidence two', hint: 'The Populists and the 1896 election.' },
            { label: 'Complexity', hint: 'Weigh new laws against their limits.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'A cross of gold',
    dateline: '1896',
    location: 'Chicago',
    quote: CITATION_REGISTRY.GA12.exactQuotation!,
    quoteCitationId: 'GA12',
    quoteSpeaker: 'William Jennings Bryan',
    quoteContext: 'The last line of Bryan’s speech at the Democratic convention',
  },
  whatHappened: {
    narrative: [
      'Congress passed the first reform laws on jobs and railroads.[^ga7-1][^ga7-2]',
      'Farmers formed the People’s Party, but McKinley won in 1896.[^ga7-4][^ga7-6]',
    ],
    keyEvents: [
      { date: '1883', title: 'Pendleton Act', detail: 'Some federal jobs go by merit.' },
      { date: '1887', title: 'Interstate Commerce Act', detail: 'Railroad rates must be reasonable.' },
      { date: '1892', title: 'Omaha Platform', detail: 'The People’s Party forms.' },
      { date: '1896', title: 'McKinley defeats Bryan', detail: 'The gold standard stays.' },
    ],
  },
  washington: {
    keyActors: ['Farmers', 'Populist leaders', 'William Jennings Bryan'],
    strategicObjective: 'Raise farm prices and limit big business.',
    underlyingAssumptions: ['Government should act for ordinary people.[^ga7-4]'],
    internalDebates: ['Whether to join with the Democrats.[^ga7-6]'],
    homeFrontConstraints: ['Racial division and less money.[^ga7-7]'],
  },
  hanoi: {
    keyActors: ['Republicans', 'Eastern bankers', 'William McKinley'],
    strategicObjective: 'Keep the gold standard and protect business.',
    underlyingAssumptions: ['Sound money would bring prosperity.[^ga7-6]'],
    internalDebates: ['How much to regulate railroads.[^ga7-2]'],
    homeFrontConstraints: ['The depression made voters angry.[^ga7-5]'],
  },
  causalChain: {
    decision: { actor: 'Farmers', action: 'They formed their own party in 1892.', date: '1892' },
    assumption: { premise: 'A new party could break the hold of the old ones.', blindSpot: 'The two big parties were still strong.' },
    result: { immediate: 'The Populists won some seats.', counterAction: 'Democrats took up free silver and Bryan.' },
    unintendedConsequence: 'The Populists faded, but many ideas lived on.',
    nextDecision: 'How would reformers carry on the fight?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What came next?',
    framing: 'Many Populist ideas were taken up by Progressive reformers after 1900. That story comes in a later unit.',
  },
  citations: ['GA11', 'GA12', 'ga7-1', 'ga7-2', 'ga7-3', 'ga7-4', 'ga7-5', 'ga7-6', 'ga7-7', 'ga7-8', 'ga7-9', 'ga7-10', 'ga7-11'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
