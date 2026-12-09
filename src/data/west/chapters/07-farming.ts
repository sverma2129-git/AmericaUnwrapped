import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'west-farming',
  number: 7,
  timeframe: '1862–1892',
  leadImageId: 'sod-house-family',
  title: 'Farming the Plains',
  subtitle: 'Sod, drought, falling prices and farmers who organized',
  summary: 'Plains farmers broke tough sod and faced drought and pests. New fences and farming methods helped. Prices for farm goods fell, and many farmers fell into debt. They joined together in groups such as the Farmers’ Alliances. The Supreme Court let states limit some charges.',
  layout: 'layered',
  sideLabels: ['New tools', 'New troubles'],
  story: {
    objectives: {
      ah1: [
        'Describe the problems of farming on the Plains',
        'Explain why falling prices hurt farmers',
        'Describe how farmers organized',
      ],
      apush: [
        'Explain how mechanization and markets changed farming (Topic 6.2)',
        'Explain how farmers organized in response to markets and railroads (Topic 6.2)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'sod',
        imageId: 'sod-house-family',
        kicker: '1860s–1880s',
        headline: 'Breaking the sod',
        body: [
          'The first job was to break the thick prairie sod with a heavy plow.[^we7-1]',
          'Then came the dangers. Drought, grasshoppers and frost could destroy a crop.[^we7-1]',
        ],
        checkId: 'we7-q1',
      },
      {
        id: 'methods',
        kicker: '1870s–1890s',
        headline: 'Coping with a dry land',
        body: [
          'Barbed wire gave farmers a cheap way to fence their fields.[^we7-3]',
          'Some tried dryland farming. This meant working the soil in ways that saved water.[^we7-2]',
        ],
        checkId: 'we7-q2',
      },
      {
        id: 'prices',
        kicker: '1870–1890',
        headline: 'Prices fall',
        body: [
          'A measure of farm product prices fell from 112 to 71 between 1870 and 1890.[^we7-4]',
          'Many farmers owed money on their land. When prices fell, debts became harder to pay.[^we7-4]',
        ],
        checkId: 'we7-q3',
      },
      {
        id: 'court',
        imageId: 'grange-print',
        kicker: '1877',
        headline: 'Can states set limits?',
        body: [
          'Farmers paid to store grain in large warehouses. Illinois limited those charges, and the Supreme Court upheld the law.[^we7-5]',
          'The Court said: “Property does become clothed with a public interest when used in a manner to make it of public consequence, and affect the community at large.”[^WE13]',
        ],
        visual: { kind: 'quote', citationId: 'WE13' },
        checkId: 'we7-q4',
      },
      {
        id: 'alliance',
        kicker: '1880s–1890',
        headline: 'Joining forces',
        body: [
          'Farmers formed Alliances. By 1890, the Southern Alliance claimed over 1,200,000 members.[^we7-4]',
          'About one in four Alliance members was a woman.[^we7-4] Their demands would soon shake national politics.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'we7-q5',
      },
    ],
    debate: {
      question: 'What hurt farmers most?',
      agreed: 'Farm prices fell and many farmers were in debt.[^we7-4]',
      positions: [
        {
          label: 'Markets and money',
          claim: 'Falling prices and debts squeezed even farmers who grew good crops.',
          evidence: ['Prices dropped sharply over twenty years.[^we7-4]', 'Many farms carried heavy debt.[^we7-4]'],
        },
        {
          label: 'Nature and place',
          claim: 'A dry, harsh region made farming risky whatever the price.',
          evidence: ['Drought and pests threatened crops.[^we7-1]', 'Farmers needed special methods to save water.[^we7-2]'],
        },
      ],
    },
    evidence: ['WE13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Homesteaders gain a path to western land', date: '1862' },
            { label: 'Glidden patents barbed wire', date: '1874' },
            { label: 'The Court rules in Munn v. Illinois', date: '1877' },
            { label: 'The Southern Alliance claims over a million members', date: '1890' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why was farming on the Plains risky?',
          starters: ['The land', 'The weather', 'Prices'],
          checklist: ['Mentions a natural danger', 'Mentions money or prices'],
          model: 'The land was hard to break. The weather brought drought and frost. Prices could fall, leaving farmers unable to pay debts.',
        },
        {
          kind: 'explain',
          prompt: 'Why did farmers organize?',
          starters: ['Alone', 'Together', 'This led to'],
          checklist: ['Mentions a shared problem', 'Mentions an Alliance or a law'],
          model: 'Alone, a farmer had little power over prices or charges. Together, farmers could press for change. This led to large Alliances.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WE13',
          intro: 'Read this part of Munn v. Illinois, then answer the questions.',
          questions: [
            {
              id: 'we7-s1',
              question: 'What does the Court say can happen to private property?',
              options: [
                'It must be handed to the army',
                'It can take on a public interest',
                'It can never be touched by any law',
                'It belongs to the first person to farm it',
              ],
              correctIndex: 1,
              rationale: 'Use that affects the community can be regulated.',
            },
            {
              id: 'we7-s2',
              question: 'Which group would most likely welcome this ruling?',
              options: [
                'Farmers paying storage charges',
                'Owners of grain warehouses',
                'Show audiences',
                'Mining companies in Nevada',
              ],
              correctIndex: 0,
              rationale: 'It upheld limits on charges.',
            },
            {
              id: 'we7-s3',
              question: 'What larger idea does the ruling support?',
              options: [
                'That Congress cannot pass any laws',
                'That farming should be banned',
                'That states may regulate some businesses',
                'That prices can only be set by kings',
              ],
              correctIndex: 2,
              rationale: 'The state’s law was upheld.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WE13',
          intro: 'Answer (a), (b), and (c) using the Court’s statement.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the principle in the excerpt.',
              model: 'Property used in ways that affect the public can be regulated.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE problem that led farmers to seek such laws.',
              model: 'Farmers faced high charges while crop prices fell.',
            },
            { label: 'c', prompt: 'Briefly explain ONE other way farmers responded.', model: 'They joined Alliances to act together.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which changes in markets and technology affected farmers from 1865 to 1892.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Name the biggest effect.' },
            { label: 'Context', hint: 'Land laws and railroads.' },
            { label: 'Evidence one', hint: 'Fences, machines and distant markets.' },
            { label: 'Evidence two', hint: 'Drought and debt.' },
            { label: 'Complexity', hint: 'Link economics to farmer protest.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Plains farmers struggled with sod, drought and falling prices.[^we7-1][^we7-4]',
      'Many organized and sought laws to protect themselves.[^we7-4][^we7-5]',
    ],
    keyEvents: [
      { date: '1874', title: 'Barbed wire', detail: 'Farmers gain a cheap fence.' },
      { date: '1877', title: 'Munn v. Illinois', detail: 'States may limit warehouse charges.' },
      { date: '1890', title: 'Farmers’ Alliances', detail: 'Membership passes a million in the South.' },
    ],
  },
  washington: {
    keyActors: ['Homesteaders', 'Farm women', 'Alliance leaders'],
    strategicObjective: 'Keep their farms and earn a fair return.',
    underlyingAssumptions: ['Acting together would give them power.[^we7-4]'],
    internalDebates: ['Whether to enter politics.[^we7-4]'],
    homeFrontConstraints: ['Debt and low prices limited them.[^we7-4]'],
  },
  hanoi: {
    keyActors: ['Warehouse owners', 'Lenders', 'Courts'],
    strategicObjective: 'Profit from storing, moving and financing crops.',
    underlyingAssumptions: ['Their charges were private business.[^we7-5]'],
    internalDebates: ['How far states could regulate.[^WE13]'],
    homeFrontConstraints: ['The Court upheld some state limits.[^we7-5]'],
  },
  causalChain: {
    decision: { actor: 'Farmers', action: 'They broke the Plains and grew crops for distant markets.', date: '1860s–1880s' },
    assumption: { premise: 'Larger harvests would mean more income.', blindSpot: 'Falling prices and debt could erase the gain.' },
    result: { immediate: 'Many fell behind on payments.', counterAction: 'Farmers organized and asked for laws.' },
    unintendedConsequence: 'A national movement for reform.',
    nextDecision: 'Who held power in the new industrial economy?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Who held the power?',
    framing: 'Farmers blamed railroads, banks and big business. The Gilded Age, a later unit, takes up that fight.',
  },
  citations: ['WE13', 'we7-1', 'we7-2', 'we7-3', 'we7-4', 'we7-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
