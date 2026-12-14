import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'progressive-cities',
  number: 3,
  timeframe: '1900–1921',
  leadImageId: 'triangle-fire',
  title: 'Cleaning up cities and states',
  subtitle: 'The Triangle fire, experts and voters, and the fight over immigration',
  summary: 'Reformers wanted honest, efficient government. After disasters, some cities replaced bosses with commissions or expert managers. States such as Wisconsin let voters pick candidates in primaries. Others let voters pass laws themselves. In 1913 the 17th Amendment let voters elect senators.',
  layout: 'layered',
  sideLabels: ['Reformers', 'Bosses and owners'],
  story: {
    objectives: {
      ah1: [
        'Explain how the Triangle fire led to calls for reform',
        'Describe new forms of city government',
        'Explain why progressives disagreed about experts and about immigrants',
        'Explain the initiative, referendum, direct primary and 17th Amendment',
      ],
      apush: [
        'Explain how reformers changed state and local government (Topic 7.4)',
        'Explain how Progressive reforms expanded democracy (Topic 7.4)',
        'Explain how progressives split over efficiency and immigration (Topic 7.4)',
        'Explain a historical development in its context (Skill 4.A)',
      ],
    },
    beats: [
      {
        id: 'fire',
        imageId: 'triangle-fire',
        kicker: '1911',
        headline: 'The Triangle fire',
        body: [
          'In March 1911 a fire broke out at the Triangle Shirtwaist Factory in New York. The managers had chained the doors shut to stop workers from taking breaks. The fire ladder collapsed, and women jumped from the windows of the ten-story building. 146 workers died, most of them young women.[^pe3-1]',
          'A year earlier these same workers had gone on strike for safer shops, and the owners had called the police on them. After the fire the owners were tried for manslaughter, and a jury found them not guilty in less than two hours.[^pe3-1] Rose Schneiderman, a former Triangle worker, said “the life of men and women is so cheap and property is so sacred”.[^PE07] The fire convinced many Americans that government had to act.[^pe3-1]',
        ],
        visual: { kind: 'quote', citationId: 'PE07' },
        checkId: 'pe3-q1',
      },
      {
        id: 'galveston',
        imageId: 'galveston-1900',
        kicker: '1900–1914',
        headline: 'New city governments',
        body: [
          'Reformers also wanted to take cities away from party bosses. In 1900 a hurricane wrecked Galveston, Texas. The next year a small elected commission took over the city.[^pe3-2]',
          'Other cities copied the idea. By 1914, 383 cities used commissions. Later, reformers turned to hiring trained city managers to run cities day to day.[^pe3-2]',
        ],
        checkId: 'pe3-q2',
      },
      {
        id: 'experts',
        kicker: '1911',
        headline: 'Experts or voters?',
        body: [
          'Some reformers trusted trained experts more than voters. The engineer Frederick W. Taylor timed workers shoveling and lifting iron at Bethlehem Steel to find the most efficient way to do each job. In 1911 he published The Principles of Scientific Management, and the next year he explained his system to Congress.[^pe3-8]',
          'Reformers wanted government to run the same way. City commissions and hired managers put a few experts in charge.[^pe3-2] Other progressives wanted to give more power to voters instead.',
        ],
        checkId: 'pe3-q8',
      },
      {
        id: 'wisconsin',
        kicker: '1901–1906',
        headline: 'The Wisconsin Idea',
        body: [
          'Robert La Follette became governor of Wisconsin in 1901 and later served in the Senate for almost twenty years.[^pe3-4]',
          'He wanted voters, not party bosses, to choose candidates. His allies in the legislature put the question to the public, and in 1904 Wisconsin voters approved his plan for a direct primary. The state held its first primary in 1906.[^pe3-7]',
        ],
        checkId: 'pe3-q3',
      },
      {
        id: 'voters',
        kicker: '1898–1913',
        headline: 'Power to the voters',
        body: [
          'In 1898 South Dakota became the first state to let voters pass laws directly, by initiative and referendum. Oregon followed in 1902.[^pe3-3]',
          'Senators were still chosen by state legislatures, which deadlocked 45 times over Senate seats between 1891 and 1905. Oregon began letting voters choose senators in 1907.[^pe3-5] The 17th Amendment, ratified in 1913, made it national: “Senators shall be elected by the people of the several States”.[^PE06][^pe3-5]',
        ],
        visual: { kind: 'quote', citationId: 'PE06' },
        checkId: 'pe3-q4',
      },
      {
        id: 'immigration',
        kicker: '1917–1921',
        headline: 'Who should come in?',
        body: [
          'Progressives also split over immigration. Many wanted fewer newcomers. In 1917, Congress made immigrants over 16 pass a reading test. The law also barred most people from a large part of Asia.[^pe3-9]',
          'Senator William Dillingham, an immigration expert, then proposed quotas. Each year, each nationality could send only 3 percent of the number of its people living here in 1910. Wilson blocked the bill, but it became law in 1921.[^pe3-9]',
        ],
        checkId: 'pe3-q9',
      },
      {
        id: 'children',
        kicker: '1916–1918',
        headline: 'Limits of reform',
        body: [
          'In 1916 Congress passed the Keating-Owen Act, which limited child labor in goods sold across state lines.[^pe3-6]',
          'In 1918 the Supreme Court struck the law down in Hammer v. Dagenhart.[^pe3-6] Reform at the national level could still be undone by the courts.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pe3-q5',
      },
    ],
    debate: {
      question: 'Did Progressive reforms give power to the people?',
      agreed: 'Reformers changed how cities and states were governed.[^pe3-2][^pe3-7]',
      positions: [
        {
          label: 'Yes',
          claim: 'Voters gained new ways to choose leaders and make laws.',
          evidence: [
            'The direct primary let voters pick candidates.[^pe3-7]',
            'The 17th Amendment let voters elect senators.[^PE06]',
          ],
        },
        {
          label: 'Not always',
          claim: 'Some reforms gave power to experts and business leaders instead.',
          evidence: [
            'Commissions and managers were run by a few people.[^pe3-2]',
            'The Court struck down a child labor law.[^pe3-6]',
          ],
        },
      ],
    },
    evidence: ['PE06', 'PE07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'South Dakota adopts the initiative and referendum', date: '1898' },
            { label: 'A hurricane wrecks Galveston', date: '1900' },
            { label: 'Wisconsin voters approve a direct primary', date: '1904' },
            { label: 'The Triangle fire', date: '1911' },
            { label: 'The 17th Amendment is ratified', date: '1913' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What were the initiative and referendum?',
          starters: ['The initiative', 'The referendum', 'Both'],
          checklist: ['Explains each term', 'Mentions voters'],
          model: 'The initiative let voters propose a law. The referendum let voters approve or reject a law. Both gave voters power that lawmakers once held alone.',
        },
        {
          kind: 'explain',
          prompt: 'Why did reformers want the direct primary?',
          starters: ['Before,', 'The direct primary', 'This weakened'],
          checklist: ['Mentions party bosses', 'Mentions voters choosing'],
          model: 'Before, party bosses chose the candidates. The direct primary let voters choose them. This weakened the bosses.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PE07',
          intro: 'Read Rose Schneiderman’s words, then answer the questions.',
          questions: [
            {
              id: 'pe3-s1',
              question: 'What does she say the system values most?',
              options: ['Human life', 'Property', 'Education', 'Free speech'],
              correctIndex: 1,
              rationale: 'She says property is sacred.',
            },
            {
              id: 'pe3-s2',
              question: 'What event was she speaking about?',
              options: ['The Triangle fire', 'The Pullman strike', 'The Chicago fire', 'The Panic of 1907'],
              correctIndex: 0,
              rationale: 'She spoke after the 1911 fire.',
            },
            {
              id: 'pe3-s3',
              question: 'What result did reformers seek after the fire?',
              options: ['Higher tariffs', 'Closing all factories', 'Safer workplaces and labor laws', 'An end to immigration'],
              correctIndex: 2,
              rationale: 'They pushed for safety laws.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PE06',
          intro: 'Answer (a), (b), and (c) using the 17th Amendment.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the amendment changed.', model: 'Voters, not state legislatures, would now elect senators.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason reformers wanted this change.',
              model: 'Legislatures often deadlocked or were bribed when choosing senators.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE other reform that gave voters more power.',
              model: 'The direct primary let voters choose party candidates.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Progressive reforms made government more democratic from 1900 to 1918.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much more democratic.' },
            { label: 'Context', hint: 'Bosses and machines before reform.' },
            { label: 'Evidence one', hint: 'Primaries, initiatives and the 17th Amendment.' },
            { label: 'Evidence two', hint: 'Commissions, managers and the courts.' },
            { label: 'Complexity', hint: 'Compare who gained power.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Disasters pushed cities to try new kinds of government.[^pe3-1][^pe3-2]',
      'States gave voters new powers, and the 17th Amendment let them elect senators.[^pe3-3][^pe3-5]',
    ],
    keyEvents: [
      { date: '1898', title: 'Initiative and referendum', detail: 'South Dakota leads the way.' },
      { date: '1911', title: 'Scientific management', detail: 'Frederick Taylor publishes his book on efficiency.' },
      { date: '1911', title: 'Triangle fire', detail: '146 workers die in New York.' },
      { date: '1913', title: '17th Amendment', detail: 'Voters elect senators.' },
      { date: '1917', title: 'Reading test for immigrants', detail: 'Congress makes immigrants over 16 prove they can read.' },
    ],
  },
  washington: {
    keyActors: ['City reformers', 'Robert La Follette', 'Labor leaders'],
    strategicObjective: 'Make government honest and safe for workers.',
    underlyingAssumptions: ['Voters and experts should replace bosses.[^pe3-4]'],
    internalDebates: ['Which reforms to try first.[^pe3-2]'],
    homeFrontConstraints: ['Bosses and courts resisted.[^pe3-6]'],
  },
  hanoi: {
    keyActors: ['Party bosses', 'Factory owners', 'Some judges'],
    strategicObjective: 'Keep power and profits.',
    underlyingAssumptions: ['The old ways worked for them.[^pe3-1]'],
    internalDebates: ['How to fight new laws.[^pe3-6]'],
    homeFrontConstraints: ['Disasters turned the public against them.[^pe3-1]'],
  },
  causalChain: {
    decision: { actor: 'Wisconsin reformers', action: 'They won a direct primary.', date: '1904' },
    assumption: { premise: 'Voters would pick better candidates than bosses.', blindSpot: 'Money and fame still mattered in primaries.' },
    result: { immediate: 'Voters chose party candidates.', counterAction: 'Other states copied Wisconsin.' },
    unintendedConsequence: 'Primaries spread across the country.',
    nextDecision: 'Who did Progressive reform leave out?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Did reform include Black Americans?',
    framing: 'Southern states took away Black votes even as reformers spoke of democracy. Chapter 4 looks at the color line.',
  },
  citations: ['PE06', 'PE07', 'pe3-1', 'pe3-2', 'pe3-3', 'pe3-4', 'pe3-5', 'pe3-6', 'pe3-7', 'pe3-8', 'pe3-9'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
