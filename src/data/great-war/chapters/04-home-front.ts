import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'war-home-front',
  number: 4,
  timeframe: '1917–1918',
  leadImageId: 'food-poster',
  title: 'The home front',
  subtitle: 'Government boards, war bonds, new jobs and a move north',
  summary: 'Washington steered farms, factories and railroads for war. Bonds and taxes paid for it. Women and Black workers found new jobs. Many Black families moved north and met both chances and violence.',
  layout: 'layered',
  sideLabels: ['New chances', 'Old limits'],
  story: {
    objectives: {
      ah1: ['Explain how government ran the war economy', 'Explain new work for women', 'Explain the Great Migration and its limits'],
      apush: ['Explain economic mobilization (Topic 7.6)', 'Explain migration (Topic 7.6)', 'Explain changes for women and Black Americans (Topic 7.6)'],
    },
    beats: [
      {
        id: 'boards',
        kicker: 'Washington steps in',
        headline: 'War boards',
        body: [
          'Fighting a modern war meant running the whole economy toward one goal. Congress and the president created new agencies with wide powers, a sharp break from the usual limits on government.[^gw4-1]',
          'The War Industries Board, led by the banker Bernard Baruch, decided where raw materials went and what factories made. The Railroad Administration ran the nation’s railroads so that troops and goods could move.[^gw4-1] Most of these bodies closed after the war. Later leaders, facing the Depression and a second world war, looked back to them as a model.',
        ],
        checkId: 'gw4-q1',
      },
      {
        id: 'food',
        imageId: 'food-poster',
        kicker: 'Kitchen duty',
        headline: 'Saving food',
        body: [
          'American farms had to feed the army and also the Allies. Herbert Hoover ran the Food Administration. He chose to ask people to save food and did not order rationing. His message was that “food will win the war.”[^GW08]',
          'Families were asked to skip meat or wheat on some days.[^gw4-1] Posters and pledge cards made saving food a sign of loyalty. Farmers were offered good prices and plowed more land. The extra output helped win the war, but it left many farmers in debt when demand fell.',
        ],
        visual: { kind: 'quote', citationId: 'GW08' },
        checkId: 'gw4-q2',
      },
      {
        id: 'paying',
        imageId: 'liberty-loan',
        kicker: 'The bill',
        headline: 'Bonds and taxes',
        body: [
          'The war cost more than 32 billion dollars, a vast sum for that time.[^gw4-1] The government raised it in two main ways, by borrowing and by taxing.',
          'People bought Liberty bonds, which were loans to the government that paid interest. Rallies and posters helped sell them, and there was social pressure to buy. Higher income taxes paid much of the rest, with the heaviest rates on large incomes.[^gw4-1] The income tax, still new, now became a major source of federal money.',
        ],
        checkId: 'gw4-q3',
      },
      {
        id: 'women',
        imageId: 'women-workers',
        kicker: 'At work',
        headline: 'Women’s jobs',
        body: [
          'With millions of men in uniform, employers turned to others. Textbook authors write that “wartime presented new opportunities for women in the workplace.”[^GW09] More than a million women took paid jobs for the first time, and many others moved into better paid work.[^gw4-2]',
          'They built goods in factories and worked on railroads. Unions grew too, after labor leaders promised not to strike.[^gw4-2] The gains were limited. Women were often paid less than men, and many were pushed out when the men came home.[^gw4-2] Their war work did help the case for the vote.',
        ],
        visual: { kind: 'quote', citationId: 'GW09' },
        checkId: 'gw4-q4',
      },
      {
        id: 'migration',
        kicker: 'Going north',
        headline: 'The Great Migration',
        body: [
          'The war opened another door. Northern factories had orders to fill just as the flow of workers from Europe nearly stopped. Hundreds of thousands of Black people left the South for jobs in northern cities.[^gw4-3]',
          'This movement is known as the Great Migration. People left low pay, sharecropping, Jim Crow laws and the threat of lynching. Word of better wages spread. The move changed city life and politics. It was a choice made by many families, each hoping for more freedom.[^gw4-3]',
        ],
        checkId: 'gw4-q5',
      },
      {
        id: 'violence',
        kicker: 'Backlash',
        headline: 'Riots',
        body: [
          'The North was not free of racism. Black newcomers were often crowded into poor housing and kept out of better jobs. Some white workers saw them as rivals.',
          'Tension broke into violence. In East Saint Louis in 1917, white mobs attacked Black neighborhoods, and 39 Black people died.[^gw4-2] Black Americans noted the gap between a war said to be for democracy and their treatment at home. The demand for equal rights grew stronger in these years.',
        ],
        checkId: 'gw4-q6',
      },
    ],
    debate: {
      question: 'Did the war open doors or only for a while?',
      agreed: 'Gains and losses came together.[^gw4-2]',
      positions: [
        {
          label: 'Opened doors',
          claim: 'New work and new cities changed lives.',
          evidence: ['Women took new jobs.[^gw4-2]', 'Black families moved north.[^gw4-3]'],
        },
        { label: 'For a while', claim: 'Many gains faded.', evidence: ['Women lost jobs afterward.[^gw4-2]', 'Riots met new arrivals.[^gw4-2]'] },
      ],
    },
    evidence: ['GW08', 'GW09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Great Migration is under way', date: '1910 to 1920' },
            { label: 'A riot strikes East Saint Louis', date: '1917' },
            { label: 'Unions make a no-strike pledge', date: '1918' },
            { label: 'Fighting ends and jobs shift', date: 'November 1918' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did Washington manage the war economy?',
          starters: ['It', 'It also', 'This'],
          checklist: ['Mentions a board or agency', 'Mentions bonds or taxes'],
          model: 'It set up boards for supplies and food. It also sold bonds and raised taxes. This gave the government a much larger role.',
        },
        {
          kind: 'explain',
          prompt: 'Why did many Black Americans move?',
          starters: ['Factories', 'They', 'Yet'],
          checklist: ['Mentions jobs', 'Mentions the South or racism'],
          model: 'Factories needed workers. They also hoped to escape southern oppression. Yet racism met them in the North.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GW08',
          intro: 'Read this slogan, then answer the questions.',
          questions: [
            {
              id: 'gw4-s1',
              question: 'The slogan was meant to',
              options: ['raise the price that farmers got for wheat', 'end all farming', 'send families to France', 'get households to save food'],
              correctIndex: 3,
              rationale: 'It linked kitchens to the war.',
            },
            {
              id: 'gw4-s2',
              question: 'It reflects a government that',
              options: ['sought broad public cooperation', 'played no part at all in the economy', 'refused to use publicity', 'served only the navy'],
              correctIndex: 0,
              rationale: 'It relied on persuasion.',
            },
            {
              id: 'gw4-s3',
              question: 'A similar tool used to pay for the war was',
              options: ['the pledge of the Teller Amendment', 'the Open Door note', 'the Liberty bond drive', 'the gag rule'],
              correctIndex: 2,
              rationale: 'Bonds also asked citizens to help.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GW09',
          intro: 'Answer (a), (b), and (c) using the claim and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the authors’ claim.', model: 'War work opened new jobs to women.' },
            { label: 'b', prompt: 'Briefly explain ONE limit on that change.', model: 'Lower pay or losing jobs when men returned.' },
            { label: 'c', prompt: 'Briefly explain ONE change for another group.', model: 'Black families moved north for industrial work.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which World War I changed opportunities for women and Black Americans.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how lasting the change was.' },
            { label: 'Context', hint: 'Jim Crow and limited jobs for women.' },
            { label: 'Change', hint: 'New work and migration.' },
            { label: 'Continuity', hint: 'Segregation, violence, job losses.' },
            { label: 'Complexity', hint: 'Compare the two groups.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['War reached into kitchens, banks and factories.[^gw4-1]', 'It moved people and opened jobs, though old barriers stayed.[^gw4-2]'],
    keyEvents: [
      { date: '1917', title: 'Food drive', detail: 'Households save.' },
      { date: '1917', title: 'Riot', detail: 'East Saint Louis.' },
      { date: '1918', title: 'Labor board', detail: 'Workers bargain.' },
      { date: '1919', title: 'Union peak', detail: 'Membership high.' },
    ],
  },
  washington: {
    keyActors: ['Herbert Hoover', 'Bernard Baruch'],
    strategicObjective: 'Supply the army and the Allies.',
    underlyingAssumptions: ['Planning prevents shortages.[^gw4-1]'],
    internalDebates: ['How much to compel.[^gw4-1]'],
    homeFrontConstraints: ['Private interests.[^gw4-1]'],
  },
  hanoi: {
    keyActors: ['Black migrants'],
    strategicObjective: 'Find better work and safety.',
    underlyingAssumptions: ['The North offers more.[^gw4-3]'],
    internalDebates: ['Whether to leave home.[^gw4-3]'],
    homeFrontConstraints: ['Violence and bias.[^gw4-2]'],
  },
  causalChain: {
    decision: { actor: 'War industries', action: 'They needed more workers.', date: '1917' },
    assumption: { premise: 'Old hiring lines would hold.', blindSpot: 'New workers would be hired.' },
    result: { immediate: 'Black families and women took jobs.', counterAction: 'Some cities exploded in violence.' },
    unintendedConsequence: 'Some gains faded after 1918.',
    nextDecision: 'What happened to people who objected?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened to critics of the war?', framing: 'The government wanted one voice.' },
  citations: ['GW08', 'GW09', 'gw4-1', 'gw4-2', 'gw4-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
