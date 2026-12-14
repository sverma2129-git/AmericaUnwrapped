import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'progressive-roosevelt',
  number: 5,
  timeframe: '1901–1909',
  leadImageId: 'roosevelt-muir',
  title: 'Theodore Roosevelt’s Square Deal',
  subtitle: 'Trusts, a coal strike, safe food and public lands',
  summary: 'Theodore Roosevelt became president in 1901. He said he wanted a square deal for business, workers and consumers. He sued a railroad trust and stepped into a coal strike. After The Jungle, he signed laws for safer food and medicine. He protected about 230 million acres of public land.',
  layout: 'layered',
  sideLabels: ['Roosevelt’s government', 'Big business'],
  story: {
    objectives: {
      ah1: [
        'Explain what the Square Deal meant',
        'Describe Roosevelt’s actions on trusts, food safety and conservation',
        'Compare conservation and preservation',
      ],
      apush: [
        'Explain how Roosevelt expanded federal power (Topic 7.4)',
        'Explain debates over the use of natural resources (Topic 7.4)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'coal',
        kicker: '1901–1902',
        headline: 'The coal strike',
        body: [
          'Theodore Roosevelt became president in September 1901, after President William McKinley was shot and killed. He believed big companies were a normal part of a growing economy. But he also believed the government should step in to protect the public.[^pe5-7]',
          'His first big test came in 1902. Coal miners in Pennsylvania went on strike, and winter was coming. Without coal, homes across the country could run short of heat.[^pe5-1]',
          'The mine owners refused even to talk with the union. Roosevelt then threatened to send troops to take over the mines and run them. The owners gave in and agreed to let a commission settle the strike.[^pe5-7] Roosevelt called the result a square deal: fair to owners, workers and the public alike.[^pe5-1]',
        ],
        checkId: 'pe5-q1',
      },
      {
        id: 'trusts',
        imageId: 'standard-oil-octopus',
        kicker: '1902–1906',
        headline: 'Taking on trusts',
        body: [
          'Congress had passed the Sherman Antitrust Act in 1890, but earlier presidents had rarely used it.[^pe5-7] In 1902 Roosevelt’s government sued Northern Securities, a giant railroad company put together by the banker J. P. Morgan. In 1904 the Supreme Court ordered it broken up.[^pe5-1][^pe5-7]',
          'The case earned Roosevelt the name trust buster. But he did not want to break up every big company. He thought some trusts were good and some were bad, and he would rather regulate big firms than destroy them.[^pe5-6]',
          'So he turned to rules. Railroads often gave big companies secret discounts, so small businesses paid more to ship their goods. The Hepburn Act of 1906 let a federal agency, the Interstate Commerce Commission, set railroad rates.[^pe5-2][^pe5-7]',
        ],
        checkId: 'pe5-q2',
      },
      {
        id: 'food',
        kicker: '1906',
        headline: 'The Jungle',
        body: [
          'Since 1879, nearly 100 bills to make food and medicine safer had failed in Congress.[^pe5-3] Then a novel changed the debate.',
          'In 1906 Upton Sinclair published The Jungle, about workers in Chicago’s meatpacking plants. He described the plants as “like some horrible crime committed in a dungeon, all unseen and unheeded”.[^PE10] Readers learned that rats and spoiled meat could end up in their sausage.[^pe5-7]',
          'Roosevelt read the book and pushed Congress to act. That year he signed the Food and Drugs Act and a meat inspection law.[^pe5-3] For the first time, the national government checked what Americans ate.',
        ],
        visual: { kind: 'quote', citationId: 'PE10' },
        checkId: 'pe5-q3',
      },
      {
        id: 'land',
        imageId: 'roosevelt-muir',
        kicker: '1901–1909',
        headline: 'Saving public land',
        body: [
          'Roosevelt loved the outdoors. He worried that Americans were cutting forests and using up land faster than it could recover. He wanted the country to manage its natural resources, not just use them up.[^pe5-7]',
          'In 1905 he created the Forest Service and put his friend Gifford Pinchot in charge.[^pe5-4][^pe5-7] As president, he protected about 230 million acres of public land.[^pe5-4]',
          'He made 150 national forests, 5 national parks and 18 national monuments.[^pe5-4] This idea, using land carefully so it lasts, is called conservation.',
        ],
        checkId: 'pe5-q4',
      },
      {
        id: 'dam',
        imageId: 'hetch-hetchy',
        kicker: '1913',
        headline: 'Hetch Hetchy',
        body: [
          'Not everyone who loved nature agreed on how to protect it. Pinchot wanted resources used wisely, so they would last. The writer John Muir, who founded the Sierra Club, wanted wild places kept wild, with no logging or building at all.[^pe5-5]',
          'They clashed over Hetch Hetchy, a valley in Yosemite National Park. Engineers wanted to dam the valley to supply water for San Francisco. Muir wrote: “Dam Hetch Hetchy! As well dam for water-tanks the people’s cathedrals and churches”.[^PE11] He meant the valley was as sacred as a church.',
          'Congress approved the dam in 1913.[^pe5-5] The fight between using nature wisely and leaving it alone still goes on today.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pe5-q5',
      },
    ],
    debate: {
      question: 'Was Roosevelt a trust buster?',
      agreed: 'Roosevelt was the first president to go after the trusts in a big way.[^pe5-1]',
      positions: [
        {
          label: 'Yes',
          claim: 'He used the courts and new laws to rein in big business.',
          evidence: ['The Court broke up Northern Securities.[^pe5-1]', 'The Hepburn Act regulated railroad rates.[^pe5-2]'],
        },
        {
          label: 'Not really',
          claim: 'He wanted to regulate big business more than break it up.',
          evidence: ['He judged some trusts good and some bad.[^pe5-6]', 'Taft brought more breakups than he did.[^pe5-6]'],
        },
      ],
    },
    evidence: ['PE10', 'PE11'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Roosevelt becomes president', date: '1901' },
            { label: 'Roosevelt steps into the coal strike', date: '1902' },
            { label: 'The Court breaks up Northern Securities', date: '1904' },
            { label: 'The Food and Drugs Act is signed', date: '1906' },
            { label: 'Congress approves the Hetch Hetchy dam', date: '1913' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did Roosevelt mean by a square deal?',
          starters: ['A square deal', 'He applied it', 'For example'],
          checklist: ['Explains fairness to all sides', 'Gives an example'],
          model: 'A square deal meant fair treatment for business, workers and consumers. He applied it to strikes, trusts and food safety. For example, he pushed coal owners to accept a commission.',
        },
        {
          kind: 'explain',
          prompt: 'How did Muir and Pinchot disagree?',
          starters: ['Muir wanted', 'Pinchot wanted', 'At Hetch Hetchy'],
          checklist: ['Describes preservation', 'Describes conservation'],
          model: 'Muir wanted wild places preserved for their beauty. Pinchot wanted resources used wisely for people. At Hetch Hetchy, Pinchot’s side won, and the valley was dammed.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PE11',
          intro: 'Read John Muir’s words, then answer the questions.',
          questions: [
            {
              id: 'pe5-s1',
              question: 'What does Muir compare the valley to?',
              options: ['A factory', 'A place of worship', 'A city park', 'A farm'],
              correctIndex: 1,
              rationale: 'He compares it to cathedrals.',
            },
            {
              id: 'pe5-s2',
              question: 'Who wanted the dam built?',
              options: [
                'San Francisco, for its water',
                'Railroad owners in Chicago',
                'The Sierra Club',
                'Native nations of Yosemite',
              ],
              correctIndex: 0,
              rationale: 'The city needed water.',
            },
            {
              id: 'pe5-s3',
              question: 'Which idea did the dam’s supporters hold?',
              options: [
                'Preservation of all wild land',
                'Ending all logging',
                'Conservation for wise use',
                'Closing national parks',
              ],
              correctIndex: 2,
              rationale: 'Pinchot stressed wise use.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PE10',
          intro: 'Answer (a), (b), and (c) using Sinclair’s words.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe Sinclair’s view of the meatpacking plant.',
              model: 'It was a hidden, cruel place that the public did not see.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE result of his novel.',
              model: 'Congress passed the Food and Drugs Act and a meat inspection law in 1906.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE other way Roosevelt used federal power.',
              model: 'He sued the Northern Securities railroad company.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Theodore Roosevelt expanded the power of the federal government from 1901 to 1909.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it grew.' },
            { label: 'Context', hint: 'Earlier presidents and big business.' },
            { label: 'Evidence one', hint: 'Trusts and the coal strike.' },
            { label: 'Evidence two', hint: 'Food laws and conservation.' },
            { label: 'Complexity', hint: 'Weigh change against limits.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Roosevelt used federal power on trusts, strikes and food safety.[^pe5-1][^pe5-3]',
      'He protected millions of acres, but reformers split over how to use the land.[^pe5-4][^pe5-5]',
    ],
    keyEvents: [
      { date: '1902', title: 'Coal strike', detail: 'Roosevelt steps in.' },
      { date: '1905', title: 'Forest Service', detail: 'Forests are managed for use.' },
      { date: '1906', title: 'Food and Drugs Act', detail: 'Safer food and medicine.' },
      { date: '1913', title: 'Hetch Hetchy', detail: 'Congress approves a dam.' },
    ],
  },
  washington: {
    keyActors: ['Theodore Roosevelt', 'Gifford Pinchot', 'Reformers'],
    strategicObjective: 'Make business fair and protect resources.',
    underlyingAssumptions: ['A strong government should act for the public.[^pe5-1]'],
    internalDebates: ['Which trusts to fight.[^pe5-2]'],
    homeFrontConstraints: ['Courts and Congress moved slowly.[^pe5-2]'],
  },
  hanoi: {
    keyActors: ['J. P. Morgan', 'Railroad owners', 'Meatpackers'],
    strategicObjective: 'Keep control of their companies.',
    underlyingAssumptions: ['Business should run itself.[^pe5-1]'],
    internalDebates: ['Whether to accept regulation.[^pe5-3]'],
    homeFrontConstraints: ['Public anger after The Jungle.[^pe5-3]'],
  },
  causalChain: {
    decision: { actor: 'Theodore Roosevelt', action: 'He stepped into a national coal strike.', date: '1902' },
    assumption: { premise: 'The president could protect the public in a crisis.', blindSpot: 'Owners might refuse.' },
    result: { immediate: 'Owners and the union accepted a commission.', counterAction: 'The square deal became his program.' },
    unintendedConsequence: 'Presidents became more active in the economy.',
    nextDecision: 'Who would carry on Roosevelt’s reforms?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who came next?', framing: 'Roosevelt chose Taft to follow him, then turned against him. Chapter 6 follows the split.' },
  citations: ['PE10', 'PE11', 'pe5-1', 'pe5-2', 'pe5-3', 'pe5-4', 'pe5-5', 'pe5-6', 'pe5-7'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
